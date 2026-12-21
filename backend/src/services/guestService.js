// guestService.js

// ================================================================
// GUEST SERVICE
// Every click of "Enter as Guest" gets its OWN throwaway account,
// identified by the token it hands back. Two visitors never share
// a workspace, whatever network they are on, and anything they add
// belongs to them alone.
//
// Accounts are disposable: each one carries its own expiry, set a
// day ahead when it is created, and the cleanup schedule removes it
// once that moment passes.
// ================================================================

import crypto from "crypto";
import User from "../models/userModel.js";
import Finance from "../models/financeModel.js";
import Reminder from "../models/reminderModel.js";
import { ENTRY_TYPES } from "../utils/financeConstants.js";
import {
    GUEST_ACCOUNT,
    GUEST_PREFERENCES,
    GUEST_INCOME_ENTRIES,
    GUEST_EXPENSE_ENTRIES,
    GUEST_TODAY_ENTRIES,
    GUEST_REMINDERS
} from "../data/guestData.js";

// How long a guest workspace lives, counted from its own creation,
// so someone arriving late at night still gets a full day with it.
export const GUEST_LIFETIME_HOURS = 24;

// The server keeps UTC while the app is read in Manila, which has no
// daylight saving. This offset is what makes "today" mean the same
// day on the screen as it does in the seed.
const LOCAL_OFFSET_MS = 8 * 60 * 60 * 1000;

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

// Guests never type a password: the route hands out a token
// directly. It still has to satisfy the model's password rules.
const buildGuestPassword = () => {
    return `Gg1${crypto.randomBytes(5).toString("hex")}`;
};

const buildGuestEmail = () => {
    return `guest.${crypto.randomBytes(6).toString("hex")}@extra.app`;
};

// When a workspace created right now falls due for removal.
export const guestExpiryDate = () => {
    return new Date(Date.now() + GUEST_LIFETIME_HOURS * 60 * 60 * 1000);
};

// Place an entry on a day of the current month. A day that has not
// arrived yet is moved to the same day of the previous month, so
// the heatmap gets a full spread of days without inventing future
// activity.
const dateForDayOfMonth = (dayOfMonth, hour = 9) => {
    const now = new Date();
    const date = new Date(now.getFullYear(), now.getMonth(), dayOfMonth, hour, 0, 0, 0);

    if (dayOfMonth > now.getDate()) {
        date.setMonth(date.getMonth() - 1);
        return date;
    }

    // Today, but later in the day than it is now.
    if (date > now) {
        return new Date(now.getTime() - 5 * 60 * 1000);
    }

    return date;
};

// Midnight at the start of the current local day, as a UTC instant.
const localDayStart = () => {
    const local = new Date(Date.now() + LOCAL_OFFSET_MS);

    const startOfLocalDay = Date.UTC(
        local.getUTCFullYear(),
        local.getUTCMonth(),
        local.getUTCDate(),
        0, 0, 0, 0
    );

    return startOfLocalDay - LOCAL_OFFSET_MS;
};

// Place one of today's entries in the part of the local day that has
// already happened, oldest first, never in the future.
const dateWithinToday = (slot, total) => {
    const now = Date.now();
    const start = localDayStart();
    const elapsed = Math.max(now - start - 60 * 1000, 0);

    return new Date(start + Math.round((elapsed * (slot + 1)) / (total + 1)));
};

const dateFromDaysAgo = (daysAgo, hour = 9) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    date.setHours(hour, 0, 0, 0);
    return date;
};

const dateFromDaysAhead = (dueInDays, hour = 12) => {
    const date = new Date();
    date.setDate(date.getDate() + dueInDays);
    date.setHours(hour, 0, 0, 0);
    return date;
};

// --------------------------------------------------
// ACCOUNT
// --------------------------------------------------
const createGuestUser = async () => {

    return User.create({
        name: GUEST_ACCOUNT.name,
        email: buildGuestEmail(),
        password: buildGuestPassword(),
        phoneNumber: GUEST_ACCOUNT.phoneNumber,
        isGuest: true,
        guestExpiresAt: guestExpiryDate(),
        preferences: {
            payDay: GUEST_PREFERENCES.payDay,
            payCycle: GUEST_PREFERENCES.payCycle,
            payDayAnchor: GUEST_PREFERENCES.payDayAnchor,
            salary: GUEST_PREFERENCES.salary,
            currency: GUEST_PREFERENCES.currency,
            savingsGoal: GUEST_PREFERENCES.savingsGoal,
            savingsGoalStartedAt: dateFromDaysAgo(GUEST_PREFERENCES.savingsGoalStartedDaysAgo),
            reminderLeadTime: GUEST_PREFERENCES.reminderLeadTime,
            quoteChangeHours: GUEST_PREFERENCES.quoteChangeHours
        }
    });
};

// --------------------------------------------------
// DEMO CONTENT
// --------------------------------------------------
const seedGuestContent = async (userId) => {

    const seedEntries = [
        ...GUEST_INCOME_ENTRIES.map((entry) => ({
            ...entry,
            type: ENTRY_TYPES.INCOME
        })),
        ...GUEST_EXPENSE_ENTRIES.map((entry) => ({
            ...entry,
            type: ENTRY_TYPES.EXPENSE
        })),
        ...GUEST_TODAY_ENTRIES.map((entry, index) => ({
            ...entry,
            todaySlot: index
        }))
    ];

    // insertMany runs the schema hook that computes totalAmount.
    // systemKey is unique per user, so each seeded entry carries its
    // own key. It also marks the entry as demo content.
    const createdEntries = await Finance.insertMany(
        seedEntries.map((entry, index) => ({
            user: userId,
            title: entry.title,
            type: entry.type,
            category: entry.category,
            items: entry.items,
            systemKey: `guest-seed:${String(index + 1).padStart(2, "0")}`
        }))
    );

    // Mongoose stamps createdAt on insert and treats it as
    // immutable afterwards, so the demo dates are written straight
    // through the driver. Going through the model here would drop
    // the change without raising an error.
    await Finance.collection.bulkWrite(
        createdEntries.map((entry, index) => {
            const seed = seedEntries[index];
            const entryDate = seed.todaySlot === undefined
                ? dateForDayOfMonth(seed.dayOfMonth, seed.hour)
                : dateWithinToday(seed.todaySlot, GUEST_TODAY_ENTRIES.length);

            return {
                updateOne: {
                    filter: { _id: entry._id },
                    update: {
                        $set: {
                            createdAt: entryDate,
                            updatedAt: entryDate
                        }
                    }
                }
            };
        })
    );

    await Reminder.insertMany(
        GUEST_REMINDERS.map((reminder, index) => ({
            user: userId,
            title: reminder.title,
            type: reminder.type,
            amount: reminder.amount,
            category: reminder.category,
            dueDate: dateFromDaysAhead(reminder.dueInDays),
            notes: reminder.notes,
            active: true,
            systemKey: `guest-seed:${String(index + 1).padStart(2, "0")}`
        }))
    );
};

// --------------------------------------------------
// ENTRY POINT
// A fresh guest workspace, filled with the premade demo data
// --------------------------------------------------
export const createGuestSession = async () => {

    const user = await createGuestUser();

    try {
        await seedGuestContent(user._id);
    } catch (error) {
        // Never leave an empty guest account behind.
        await Promise.all([
            Finance.deleteMany({ user: user._id }),
            Reminder.deleteMany({ user: user._id }),
            User.deleteOne({ _id: user._id })
        ]);

        throw error;
    }

    return user;
};
