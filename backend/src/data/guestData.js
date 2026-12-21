// guestData.js

// ================================================================
// GUEST DEMO DATA
// Premade content for the shared guest account.
//
// Entries are anchored to a DAY OF THE CURRENT MONTH, not to a
// fixed date, so the calendar heatmap always has a spread of
// coloured days whenever someone enters as guest. A day that has
// not happened yet this month is placed on the same day of the
// previous month, which also gives the heatmap history to page
// back through.
// ================================================================

export const GUEST_ACCOUNT = {
    name: "GuestUser",
    email: "guest@extra.app",
    phoneNumber: ""
};

export const GUEST_PREFERENCES = {
    payDay: 15,
    payCycle: "semimonthly",
    payDayAnchor: null,
    salary: 32300,
    currency: "PHP",
    savingsGoal: 100000,
    savingsGoalStartedDaysAgo: 60,
    reminderLeadTime: 3,
    quoteChangeHours: 24
};

// ================================================================
// INCOME ENTRIES (12)
// Savings entries total 60,000 of the 100,000 goal (60% complete)
// ================================================================
export const GUEST_INCOME_ENTRIES = [
    {
        title: "Savings Deposit",
        category: "Savings",
        items: [{ name: "", amount: 25000 }],
        dayOfMonth: 3,
        hour: 10
    },
    {
        title: "Allowance",
        category: "Allowance",
        items: [{ name: "", amount: 3000 }],
        dayOfMonth: 5,
        hour: 8
    },
    {
        title: "Freelance Project",
        category: "Freelance",
        items: [
            { name: "Landing page build", amount: 6000 },
            { name: "Revisions", amount: 2500 }
        ],
        dayOfMonth: 7,
        hour: 16
    },
    {
        title: "Stock Dividends",
        category: "Investments",
        items: [{ name: "", amount: 2400 }],
        dayOfMonth: 10,
        hour: 11
    },
    {
        title: "Savings Deposit",
        category: "Savings",
        items: [{ name: "", amount: 20000 }],
        dayOfMonth: 12,
        hour: 9
    },
    {
        title: "Monthly Salary",
        category: "Salary",
        items: [{ name: "", amount: 32300 }],
        dayOfMonth: 15,
        hour: 9
    },
    {
        title: "Tutoring Session",
        category: "Freelance",
        items: [{ name: "", amount: 1800 }],
        dayOfMonth: 17,
        hour: 19
    },
    {
        title: "Christmas Bonus",
        category: "Bonuses",
        items: [{ name: "", amount: 15000 }],
        dayOfMonth: 19,
        hour: 14
    },
    {
        title: "Savings Deposit",
        category: "Savings",
        items: [{ name: "", amount: 15000 }],
        dayOfMonth: 21,
        hour: 10
    },
    {
        title: "Logo Design Payment",
        category: "Freelance",
        items: [{ name: "", amount: 4500 }],
        dayOfMonth: 22,
        hour: 15
    },
    {
        title: "Crypto Payout",
        category: "Investments",
        items: [{ name: "", amount: 1200 }],
        dayOfMonth: 25,
        hour: 13
    },
    {
        title: "Mid-Month Salary",
        category: "Salary",
        items: [{ name: "", amount: 32300 }],
        dayOfMonth: 28,
        hour: 9
    }
];

// ================================================================
// EXPENSE ENTRIES (18)
// Several grouped entries so the demo shows multi-item cards
// ================================================================
export const GUEST_EXPENSE_ENTRIES = [
    {
        title: "Apartment Rent",
        category: "Rent",
        items: [{ name: "", amount: 12000 }],
        dayOfMonth: 1,
        hour: 10
    },
    {
        title: "Grocery Run",
        category: "Groceries",
        items: [
            { name: "Rice", amount: 1200 },
            { name: "Vegetables", amount: 480 },
            { name: "Chicken", amount: 650 },
            { name: "Snacks", amount: 320 }
        ],
        dayOfMonth: 2,
        hour: 17
    },
    {
        title: "Dinner Out",
        category: "Food",
        items: [{ name: "", amount: 1250 }],
        dayOfMonth: 4,
        hour: 20
    },
    {
        title: "Daily Commute",
        category: "Transportation",
        items: [
            { name: "Grab ride", amount: 280 },
            { name: "Jeepney fare", amount: 96 },
            { name: "Bus fare", amount: 120 }
        ],
        dayOfMonth: 6,
        hour: 8
    },
    {
        title: "Internet Bill",
        category: "Internet Bill",
        items: [{ name: "", amount: 1699 }],
        dayOfMonth: 7,
        hour: 21
    },
    {
        title: "Gym Membership",
        category: "Subscriptions",
        items: [{ name: "", amount: 1500 }],
        dayOfMonth: 8,
        hour: 18
    },
    {
        title: "Electricity Bill",
        category: "Electricity Bill",
        items: [{ name: "", amount: 2400 }],
        dayOfMonth: 9,
        hour: 19
    },
    {
        title: "Water Bill",
        category: "Water Bill",
        items: [{ name: "", amount: 650 }],
        dayOfMonth: 9,
        hour: 20
    },
    {
        title: "School Supplies",
        category: "Shopping",
        items: [
            { name: "Notebooks", amount: 320 },
            { name: "Pens", amount: 180 },
            { name: "Folders", amount: 280 }
        ],
        dayOfMonth: 10,
        hour: 15
    },
    {
        title: "Streaming Subscriptions",
        category: "Subscriptions",
        items: [
            { name: "Netflix", amount: 549 },
            { name: "Spotify", amount: 194 }
        ],
        dayOfMonth: 11,
        hour: 22
    },
    {
        title: "New Headphones",
        category: "Shopping",
        items: [{ name: "", amount: 3200 }],
        dayOfMonth: 13,
        hour: 16
    },
    {
        title: "Phone Load",
        category: "Utilities",
        items: [{ name: "", amount: 500 }],
        dayOfMonth: 14,
        hour: 12
    },
    {
        title: "Weekly Groceries",
        category: "Groceries",
        items: [
            { name: "Rice", amount: 900 },
            { name: "Eggs", amount: 260 },
            { name: "Coffee", amount: 380 }
        ],
        dayOfMonth: 16,
        hour: 18
    },
    {
        title: "Coffee and Pastry",
        category: "Food",
        items: [{ name: "", amount: 285 }],
        dayOfMonth: 18,
        hour: 10
    },
    {
        title: "Clinic Checkup",
        category: "Healthcare",
        items: [{ name: "", amount: 1800 }],
        dayOfMonth: 20,
        hour: 11
    },
    {
        title: "Movie Night",
        category: "Entertainment",
        items: [
            { name: "Tickets", amount: 640 },
            { name: "Popcorn", amount: 260 }
        ],
        dayOfMonth: 21,
        hour: 21
    },
    {
        title: "Grab Rides",
        category: "Transportation",
        items: [{ name: "", amount: 640 }],
        dayOfMonth: 22,
        hour: 9
    },
    {
        title: "Charity Donation",
        category: "Charity",
        items: [{ name: "", amount: 1000 }],
        dayOfMonth: 24,
        hour: 14
    }
];

// ================================================================
// TODAY'S ENTRIES (10)
// Spread across the hours of the current local day that have already
// passed, so the TODAY filter and the heatmap's current cell always
// have something in them. Deliberately no Savings category here, so
// the savings goal stays at a clean 60%.
// ================================================================
export const GUEST_TODAY_ENTRIES = [
    {
        title: "Morning Coffee",
        type: "expense",
        category: "Food",
        items: [{ name: "", amount: 180 }]
    },
    {
        title: "Jeepney Fare",
        type: "expense",
        category: "Transportation",
        items: [{ name: "", amount: 48 }]
    },
    {
        title: "Freelance Payment",
        type: "income",
        category: "Freelance",
        items: [{ name: "", amount: 3500 }]
    },
    {
        title: "Lunch at the Canteen",
        type: "expense",
        category: "Food",
        items: [{ name: "", amount: 260 }]
    },
    {
        title: "Grocery Top-up",
        type: "expense",
        category: "Groceries",
        items: [
            { name: "Eggs", amount: 180 },
            { name: "Bread", amount: 95 },
            { name: "Milk", amount: 145 }
        ]
    },
    {
        title: "Phone Load",
        type: "expense",
        category: "Utilities",
        items: [{ name: "", amount: 100 }]
    },
    {
        title: "Allowance",
        type: "income",
        category: "Allowance",
        items: [{ name: "", amount: 1000 }]
    },
    {
        title: "Online Order",
        type: "expense",
        category: "Shopping",
        items: [{ name: "", amount: 1450 }]
    },
    {
        title: "Water Refill",
        type: "expense",
        category: "Utilities",
        items: [{ name: "", amount: 50 }]
    },
    {
        title: "Dinner Delivery",
        type: "expense",
        category: "Food",
        items: [{ name: "", amount: 540 }]
    }
];

// ================================================================
// REMINDERS (5)
// One overdue, one due tomorrow, three upcoming
// ================================================================
export const GUEST_REMINDERS = [
    {
        title: "Gym Membership",
        type: "expense",
        amount: 1500,
        category: "Subscriptions",
        dueInDays: -2,
        notes: "Monthly gym dues, already past due."
    },
    {
        title: "Electricity Bill",
        type: "expense",
        amount: 2400,
        category: "Electricity Bill",
        dueInDays: 1,
        notes: "Pay before the disconnection notice."
    },
    {
        title: "Netflix Subscription",
        type: "expense",
        amount: 549,
        category: "Subscriptions",
        dueInDays: 3,
        notes: "Auto-renews on the card."
    },
    {
        title: "Internet Bill",
        type: "expense",
        amount: 1699,
        category: "Internet Bill",
        dueInDays: 7,
        notes: ""
    },
    {
        title: "Apartment Rent",
        type: "expense",
        amount: 12000,
        category: "Rent",
        dueInDays: 10,
        notes: "Send to the landlord before the 1st."
    }
];
