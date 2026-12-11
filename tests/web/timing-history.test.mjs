import assert from 'node:assert/strict';
import test from 'node:test';
import {TimingHistory} from '../../web-client/src/timing-history.js';

test('undo and redo track saved states, ignored edits and replacement branches',()=>{
  const history=new TimingHistory();
  history.reset({bpm:100});
  history.record({bpm:110});
  history.markSaved({bpm:110});
  history.record({bpm:120});
  assert.ok(history.step(-1));
  assert.equal(history.dirty,false);
  assert.ok(history.step(-1));
  assert.equal(history.dirty,true);
  assert.equal(history.record({bpm:100}),false);
  assert.ok(history.step(1));
  history.record({bpm:130});
  assert.equal(history.canRedo,false);
  assert.deepEqual(history.entries.at(-1).changes,['bpm: 110 → 130']);
  for(let bpm=140;bpm<240;bpm++) history.record({bpm});
  assert.equal(history.entries.length,61);
  for(let i=0;i<60;i++) assert.ok(history.step(-1));
  assert.equal(history.step(-1),false);
  history.reset({bpm:90});
  assert.equal(history.canRedo,false);
});

test('one edit describes every affected line and word by ID',()=>{
  const history=new TimingHistory();
  history.reset({lines:[{id:'l1',text:'Hello',start_frame:10}],words:[{id:'w1',word:'Hello',start_frame:10}]});
  history.record({lines:[{id:'l1',text:'Hello',start_frame:15}],words:[{id:'w1',word:'Hello',start_frame:15}]});
  assert.deepEqual(history.entries[1].changes,[
    'Line l1 (Hello) · start_frame: 10 → 15','Word w1 (Hello) · start_frame: 10 → 15'
  ]);
});
