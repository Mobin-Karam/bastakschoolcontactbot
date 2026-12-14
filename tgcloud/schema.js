import {table,integer,text} from 'sdk/db';
export const users=table('users',{id:integer('id').primaryKey(),info:text('info')});
export const settings=table('settings',{key:text('key').primaryKey(),value:text('value').notNull()});
export const states=table('states',{id:integer('id').primaryKey(),value:text('value').notNull()});
export const routes=table('routes',{key:text('key').primaryKey(),uid:integer('uid').notNull(),target:text('target').notNull(),mode:text('mode').notNull()});
export const rewards=table('rewards',{key:text('key').primaryKey(),uid:integer('uid').notNull(),day:text('day').notNull()});
export const processed=table('processed',{key:text('key').primaryKey()});
