// guestCleanupService.js

// ================================================================
// GUEST CLEANUP
// A guest workspace lives for 24 hours from the moment it is
// created. The hourly schedule below removes each account once its
// own time is up, together with the entries and reminders it owns,
// so nothing a visitor leaves behind piles up in the database.
// ================================================================

import cron from "node-cron";
import User from "../models/userModel.js";
import Finance from "../models/financeModel.js";
import Reminder from "../models/reminderModel.js";
import { logInfo, logError } from "../utils/logger.js";

// The single shared guest account used before guests became
// per-visitor. Removed on sight.
const LEGACY_GUEST_EMAIL = "guest@extra.app";

// A guest account with no expiry stamp is still cleared once it is
// clearly stale, so nothing can linger through a bad write.
const STALE_AFTER_HOURS = 48;

export const purgeExpiredGuests = async () => {

    const now = new Date();
    const staleBefore = new Date(now.getTime() - STALE_AFTER_HOURS * 60 * 60 * 1000);

    const expiredGuests = await User.find({
        $or: [
            { isGuest: true, guestExpiresAt: { $lte: now } },
            { isGuest: true, guestExpiresAt: null, createdAt: { $lte: staleBefore } },
            { email: LEGACY_GUEST_EMAIL }
        ]
    }).select("_id");

    if (expiredGuests.length === 0) {
        return { accounts: 0, entries: 0, reminders: 0 };
    }

    const guestIds = expiredGuests.map((guest) => guest._id);

    // Owned documents first: a half-finished purge should never
    // leave entries pointing at a user that no longer exists.
    const [entryResult, reminderResult] = await Promise.all([
        Finance.deleteMany({ user: { $in: guestIds } }),
        Reminder.deleteMany({ user: { $in: guestIds } })
    ]);

    const userResult = await User.deleteMany({ _id: { $in: guestIds } });

    return {
        accounts: userResult.deletedCount ?? 0,
        entries: entryResult.deletedCount ?? 0,
        reminders: reminderResult.deletedCount ?? 0
    };
};

const runPurge = async (reason) => {
    try {
        const result = await purgeExpiredGuests();

        if (result.accounts > 0) {
            logInfo(
                `Guest cleanup (${reason}): removed ${result.accounts} account(s), ` +
                `${result.entries} entries, ${result.reminders} reminders`
            );
        }
    } catch (error) {
        logError(`Guest cleanup (${reason}) failed: ${error.message}`);
    }
};

export const startGuestCleanupSchedule = () => {

    // On the hour, every hour: each account goes once its own
    // 24 hours are up, not at a shared cut-off.
    cron.schedule("0 * * * *", () => runPurge("hourly"));

    // Catch anything that expired while the server was down.
    runPurge("startup");
};
