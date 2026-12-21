// guestLimits.middleware.js

// ================================================================
// GUEST LIMITS
// A guest workspace starts full of demo content, which does not
// count against anything. What a visitor adds by hand does: these
// caps keep a throwaway account from growing without bound before
// the midnight cleanup reaches it.
//
// Seeded content carries a systemKey. Anything a user creates
// through the API has none, so counting systemKey-less documents
// counts exactly what this visitor added.
// ================================================================

import Finance from "../models/financeModel.js";
import Reminder from "../models/reminderModel.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const GUEST_LIMITS = {
    entries: 5,
    reminders: 3
};

const countUserCreated = (model, userId) => {
    return model.countDocuments({
        user: userId,
        systemKey: null
    });
};

// The global error handler reads statusCode off the error, so set
// it there rather than on the response.
const buildLimitError = (limit, noun) => {
    const error = new Error(
        `Guest mode lets you add up to ${limit} ${noun}. ` +
        `Create a free account to keep going — it takes a minute.`
    );

    error.statusCode = 403;

    return error;
};

// --------------------------------------------------
// FINANCE ENTRIES
// --------------------------------------------------
export const enforceGuestEntryLimit = asyncHandler(async (req, res, next) => {

    if (!req.user?.isGuest) {
        return next();
    }

    const added = await countUserCreated(Finance, req.user._id);

    if (added >= GUEST_LIMITS.entries) {
        throw buildLimitError(GUEST_LIMITS.entries, "entries");
    }

    next();
});

// --------------------------------------------------
// REMINDERS
// --------------------------------------------------
export const enforceGuestReminderLimit = asyncHandler(async (req, res, next) => {

    if (!req.user?.isGuest) {
        return next();
    }

    const added = await countUserCreated(Reminder, req.user._id);

    if (added >= GUEST_LIMITS.reminders) {
        throw buildLimitError(GUEST_LIMITS.reminders, "reminders");
    }

    next();
});
