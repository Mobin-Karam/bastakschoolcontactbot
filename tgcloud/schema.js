import {table,integer,text,index,uniqueIndex} from 'sdk/db';
export const users=table('users',{id:integer('id').primaryKey(),info:text('info')});
export const settings=table('settings',{key:text('key').primaryKey(),value:text('value').notNull()});
export const states=table('states',{id:integer('id').primaryKey(),value:text('value').notNull()});
export const routes=table('routes',{key:text('key').primaryKey(),uid:integer('uid').notNull(),target:text('target').notNull(),mode:text('mode').notNull(),managerId:integer('manager_id').notNull().default(0)});
export const rewards=table('rewards',{key:text('key').primaryKey(),uid:integer('uid').notNull(),day:text('day').notNull()});
export const processed=table('processed',{key:text('key').primaryKey()});

export const inbox=table('inbox',{id:integer('id').primaryKey({autoIncrement:true}),chat:integer('chat').notNull(),mid:integer('mid').notNull(),header:integer('header').notNull(),kind:text('kind').notNull(),target:text('target').notNull(),mode:text('mode').notNull(),created:integer('created').notNull(),seen:integer('seen').notNull().default(0)},t=>({byMessage:uniqueIndex('inbox_chat_mid').on(t.chat,t.mid),byUnread:index('inbox_chat_seen_id').on(t.chat,t.seen,t.id),byHistory:index('inbox_chat_id').on(t.chat,t.id)}));

export const subscribers=table('subscribers',{id:integer('id').primaryKey(),active:integer('active').notNull().default(1)});
export const broadcasts=table('broadcasts',{id:integer('id').primaryKey({autoIncrement:true}),kind:text('kind').notNull(),mid:integer('mid').notNull(),status:text('status').notNull(),cursor:integer('cursor').notNull().default(0),ceiling:integer('ceiling').notNull().default(0),sent:integer('sent').notNull().default(0),failed:integer('failed').notNull().default(0),total:integer('total').notNull().default(0)});
export const contacts=table('contacts',{id:integer('id').primaryKey(),username:text('username').notNull()},t=>({byUsername:index('contacts_username').on(t.username)}));
export const counseling_routes=table('counseling_routes',{key:text('key').primaryKey(),uid:integer('uid').notNull(),counselor:integer('counselor').notNull(),mode:text('mode').notNull()});
export const counseling_forms=table('counseling_forms',{id:integer('id').primaryKey({autoIncrement:true}),counselor:integer('counselor').notNull(),questions:text('questions').notNull(),active:integer('active').notNull().default(1)});
export const gamePlayers=table('game_players',{id:integer('id').primaryKey(),name:text('name').notNull().default(''),username:text('username').notNull().default(''),phone:text('phone').notNull()});
export const gameEvents=table('game_events',{id:integer('id').primaryKey({autoIncrement:true}),kind:text('kind').notNull(),title:text('title').notNull(),body:text('body').notNull(),status:text('status').notNull().default('open')});
export const gameEntries=table('game_entries',{key:text('key').primaryKey(),event:integer('event').notNull(),uid:integer('uid').notNull(),answers:text('answers').notNull(),score:integer('score').notNull(),created:integer('created').notNull()},t=>({rank:index('game_rank').on(t.event,t.score,t.created)}));

export const messageGate=table('message_gate',{key:text('key').primaryKey(),thread:text('thread').notNull(),uid:integer('uid').notNull(),target:text('target').notNull(),actor:integer('actor').notNull(),day:text('day').notNull(),staff:integer('staff').notNull(),status:text('status').notNull()},t=>({daily:index('gate_daily').on(t.actor,t.day,t.staff),pending:index('gate_thread').on(t.thread,t.staff,t.status)}));

export const accessGrants=table('access_grants',{id:integer('id').primaryKey()});
export const accessAttempts=table('access_attempts',{key:text('key').primaryKey(),n:integer('n').notNull()});
