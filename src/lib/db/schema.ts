import { pgTable, text, timestamp, integer, date, boolean, serial, varchar, real } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Users table
export const users = pgTable('users', {
  username: varchar('username', { length: 19 }).primaryKey(),
  password: text('password').notNull(),
  isActive: boolean('is_active').default(true),
  isSu: boolean('is_su').default(false),
  lastConnect: timestamp('last_connect').defaultNow(),
  apiToken: text('api_token'),
  mfaEnabled: boolean('mfa_enabled').default(false),
  mfaSecret: text('mfa_secret'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Images table
export const images = pgTable('images', {
  id: serial('id').primaryKey(),
  filename: text('filename').notNull(),
  userId: varchar('user_id', { length: 19 }).references(() => users.username, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow(),
});

// Bloc categories table
export const blocCategories = pgTable('bloc_categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  color: text('color').notNull(),
  weight: integer('weight').notNull(),
  userId: varchar('user_id', { length: 19 }).references(() => users.username, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow(),
});

// Bloc results table
export const blocResults = pgTable('bloc_results', {
  id: serial('id').primaryKey(),
  value: text('value').notNull(),
  comment: text('comment'),
  key: text('key', { enum: ['kg', 'rep', 'time'] }).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Blocs table
export const blocs = pgTable('blocs', {
  id: serial('id').primaryKey(),
  content: text('content').notNull(),
  duration: integer('duration'),
  cdate: date('cdate').defaultNow(),
  userId: varchar('user_id', { length: 19 }).references(() => users.username, { onDelete: 'cascade' }),
  resultId: integer('result_id').references(() => blocResults.id),
  categoryId: integer('category_id').references(() => blocCategories.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow(),
});

// Personal records table
export const personalRecords = pgTable('personal_records', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  key: text('key', { enum: ['kg', 'rep', 'time'] }).notNull(),
  userId: varchar('user_id', { length: 19 }).references(() => users.username, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow(),
});

// Personal record values table
export const personalRecordValues = pgTable('personal_record_values', {
  id: serial('id').primaryKey(),
  value: text('value').notNull(),
  cdate: date('cdate').defaultNow(),
  prId: integer('pr_id').references(() => personalRecords.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow(),
});

// Programs table
export const programs = pgTable('programs', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  cdate: date('cdate').defaultNow(),
  userId: varchar('user_id', { length: 19 }).references(() => users.username, { onDelete: 'cascade' }),
  imageId: integer('image_id').references(() => images.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow(),
});

// Program steps table
export const programSteps = pgTable('program_steps', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  repeat: integer('repeat').default(0),
  nextIn: integer('next_in').default(1),
  cdate: date('cdate').defaultNow(),
  userId: varchar('user_id', { length: 19 }).references(() => users.username, { onDelete: 'cascade' }),
  programId: integer('program_id').references(() => programs.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow(),
});

// Program step blocs table
export const programStepBlocs = pgTable('program_step_blocs', {
  id: serial('id').primaryKey(),
  content: text('content').notNull(),
  duration: integer('duration'),
  nextIn: integer('next_in').notNull(),
  userId: varchar('user_id', { length: 19 }).references(() => users.username, { onDelete: 'cascade' }),
  categoryId: integer('category_id').references(() => blocCategories.id, { onDelete: 'cascade' }),
  programStepId: integer('program_step_id').references(() => programSteps.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow(),
});

// Stash table
export const stash = pgTable('stash', {
  id: serial('id').primaryKey(),
  content: text('content').notNull(),
  cdate: date('cdate').defaultNow(),
  userId: varchar('user_id', { length: 19 }).references(() => users.username, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow(),
});

// Health watch data table
export const healthWatchData = pgTable('health_watch_data', {
  id: serial('id').primaryKey(),
  cdate: date('cdate').notNull(),
  userId: varchar('user_id', { length: 19 }).references(() => users.username, { onDelete: 'cascade' }),
  steps: integer('steps'),
  standTime: integer('stand_time'),
  hrMin: integer('hr_min'),
  hrMax: integer('hr_max'),
  hrAvg: integer('hr_avg'),
  hrResting: integer('hr_resting'),
  hrv: integer('hrv'),
  sleepAsleep: integer('sleep_asleep'),
  sleepStart: text('sleep_start'),
  sleepEnd: text('sleep_end'),
  sleepTotal: integer('sleep_total'),
  whoopRecovery: integer('whoop_recovery'),
  whoopStrain: real('whoop_strain'),
  whoopSleepScore: integer('whoop_sleep_score'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  blocs: many(blocs),
  blocCategories: many(blocCategories),
  personalRecords: many(personalRecords),
  programs: many(programs),
  programSteps: many(programSteps),
  programStepBlocs: many(programStepBlocs),
  stash: many(stash),
  healthWatchData: many(healthWatchData),
  images: many(images),
}));

export const blocCategoriesRelations = relations(blocCategories, ({ one, many }) => ({
  user: one(users, {
    fields: [blocCategories.userId],
    references: [users.username],
  }),
  blocs: many(blocs),
  programStepBlocs: many(programStepBlocs),
}));

export const blocsRelations = relations(blocs, ({ one }) => ({
  user: one(users, {
    fields: [blocs.userId],
    references: [users.username],
  }),
  result: one(blocResults, {
    fields: [blocs.resultId],
    references: [blocResults.id],
  }),
  category: one(blocCategories, {
    fields: [blocs.categoryId],
    references: [blocCategories.id],
  }),
}));

export const blocResultsRelations = relations(blocResults, ({ one }) => ({
  bloc: one(blocs, {
    fields: [blocResults.id],
    references: [blocs.resultId],
  }),
}));

export const personalRecordsRelations = relations(personalRecords, ({ one, many }) => ({
  user: one(users, {
    fields: [personalRecords.userId],
    references: [users.username],
  }),
  values: many(personalRecordValues),
}));

export const personalRecordValuesRelations = relations(personalRecordValues, ({ one }) => ({
  pr: one(personalRecords, {
    fields: [personalRecordValues.prId],
    references: [personalRecords.id],
  }),
}));

export const programsRelations = relations(programs, ({ one, many }) => ({
  user: one(users, {
    fields: [programs.userId],
    references: [users.username],
  }),
  image: one(images, {
    fields: [programs.imageId],
    references: [images.id],
  }),
  steps: many(programSteps),
}));

export const programStepsRelations = relations(programSteps, ({ one, many }) => ({
  user: one(users, {
    fields: [programSteps.userId],
    references: [users.username],
  }),
  program: one(programs, {
    fields: [programSteps.programId],
    references: [programs.id],
  }),
  blocs: many(programStepBlocs),
}));

export const programStepBlocsRelations = relations(programStepBlocs, ({ one }) => ({
  user: one(users, {
    fields: [programStepBlocs.userId],
    references: [users.username],
  }),
  category: one(blocCategories, {
    fields: [programStepBlocs.categoryId],
    references: [blocCategories.id],
  }),
  programStep: one(programSteps, {
    fields: [programStepBlocs.programStepId],
    references: [programSteps.id],
  }),
}));

export const stashRelations = relations(stash, ({ one }) => ({
  user: one(users, {
    fields: [stash.userId],
    references: [users.username],
  }),
}));

export const healthWatchDataRelations = relations(healthWatchData, ({ one }) => ({
  user: one(users, {
    fields: [healthWatchData.userId],
    references: [users.username],
  }),
}));

export const imagesRelations = relations(images, ({ one, many }) => ({
  user: one(users, {
    fields: [images.userId],
    references: [users.username],
  }),
  programs: many(programs),
}));
