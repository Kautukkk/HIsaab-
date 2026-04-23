import { pgTable, text, timestamp, doublePrecision, uuid } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
    id: uuid('id').primaryKey().defaultRandom(), // Auto-generating UUID
    clerkId: text('clerk_id').unique().notNull(), // Matching with Clerk system
    email: text('email').notNull(),
    firstName: text('first_name'),
    lastName: text('last_name'),
    imageUrl: text('image_url'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const organizations = pgTable('organizations', {
    id: uuid('id').primaryKey().defaultRandom(), // Auto-generating UUID
    clerkOrgId: text('clerk_org_id').unique().notNull(), // Matching with Clerk system
    name: text('name').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const expenses = pgTable('expenses', {
    id: uuid('id').primaryKey().defaultRandom(),
    description: text('description').notNull(),
    amount: doublePrecision('amount').notNull(),
    currency: text('currency').default('USD').notNull(),
    payerId: uuid('payer_id').references(() => users.id).notNull(),
    organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const memberExpenses = pgTable('member_expenses', {
    id: uuid('id').primaryKey().defaultRandom(),
    expenseId: uuid('expense_id').references(() => expenses.id).notNull(),
    userId: uuid('user_id').references(() => users.id).notNull(),
    amount: doublePrecision('amount').notNull(),
});
