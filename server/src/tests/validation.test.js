import test from 'node:test';
import assert from 'node:assert/strict';
import { validateTransition } from '../services/ticketService.js';

test('agents can move open tickets to in progress',()=>{assert.equal(validateTransition('open','in_progress','agent'),true)});
test('agents can resolve in progress tickets',()=>{assert.equal(validateTransition('in_progress','resolved','agent'),true)});
test('employees can reopen resolved tickets',()=>{assert.equal(validateTransition('resolved','open','employee'),true)});
test('employees cannot resolve tickets directly',()=>{assert.equal(validateTransition('in_progress','resolved','employee'),false)});
test('closed tickets cannot transition further',()=>{assert.equal(validateTransition('closed','open','admin'),false)});