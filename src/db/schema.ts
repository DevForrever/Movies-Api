import { pgTable, integer, text, timestamp } from 'drizzle-orm/pg-core'

export const movies = pgTable('movies', {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    title: text('title').notNull(),
    year: integer('year'),
    description: text('description'),
    createdAt: timestamp('created_at').defaultNow().notNull()
})
