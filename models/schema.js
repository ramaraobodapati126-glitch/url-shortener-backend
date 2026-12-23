const { pgTable, uuid, varchar,text,timestamp } = require("drizzle-orm/pg-core");

const userTable = pgTable("users", {
    id: uuid().primaryKey().defaultRandom(),
    firstname:varchar("first_name",{length:25}).notNull(),
    lastname:varchar("last_name",{length:25}),
    email:varchar({length:255}).notNull().unique(),
    password:text().notNull(),
    salt:text().notNull(),
    createdAt:timestamp('created_at').defaultNow().notNull(),
    updatedAt:timestamp('updated_at').$onUpdate(()=>new Date()),


});

 const urlstable=pgTable("urltable",{
 
id: uuid().primaryKey().defaultRandom(),
shortcode:varchar('code',{length:155}).notNull(),
targetURL: varchar('target_url', { length: 2048 }).notNull(),
userId: uuid('user_id')
    .references(() => userTable.id)
    .notNull(),
createdAt:timestamp('created_at').defaultNow().notNull(),
updatedAt:timestamp('updated_at').$onUpdate(()=>new Date()),

 });

module.exports = { userTable,urlstable};