import {test} from "node:test";
import assert from "node:assert/strict";
import {allocateWorkspace} from "../src/lib/cre-workspace.js";
const requests=[4000,3500,2000,3000];
test("default priority and partial allocation",()=>assert.deepEqual(allocateWorkspace(10000,requests,"treasury",true),[4000,3500,2000,500]));
test("payment first",()=>assert.deepEqual(allocateWorkspace(3000,requests,"payment",true),[1000,0,2000,0]));
test("smallest first",()=>assert.deepEqual(allocateWorkspace(5000,requests,"smallest",true),[0,0,2000,3000]));
test("no partial allocation",()=>assert.deepEqual(allocateWorkspace(5000,requests,"treasury",false),[4000,0,0,0]));
test("zero capacity",()=>assert.deepEqual(allocateWorkspace(0,requests,"treasury",true),[0,0,0,0]));
