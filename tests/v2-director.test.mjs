import test from 'node:test';
import assert from 'node:assert/strict';
import {autoDirectProject,exportSpec,hookVariants,qualityReport} from '../public/scene-director-v2.js';
const draft={title:'A strange phone',hook:'Your phone knows tomorrow',captions:true,lines:[
{speaker:'clove',text:'My phone received a photo from tomorrow.'},
{speaker:'vesper',text:'Look at the clock in the background.'},
{speaker:'clove',text:'That was the clue nobody noticed.'},
{speaker:'vesper',text:'The future photo was sent by us.'}]};
test('auto director creates story beats, safe shots and cutaways',()=>{
const result=autoDirectProject(draft);
assert.deepEqual(result.lines.map(line=>line.beat),['hook','build','turn','payoff']);
assert.ok(result.lines.some(line=>line.cutaway.enabled));
assert.ok(result.lines.every(line=>!line.mood.includes('point')));
});
test('hook lab returns three bounded alternatives',()=>{
const hooks=hookVariants(draft);assert.equal(hooks.length,3);assert.ok(hooks.every(hook=>hook.length<=70));
});
test('quality gate and presets expose real export requirements',()=>{
assert.equal(qualityReport(autoDirectProject(draft)).ready,true);
assert.deepEqual(exportSpec('fullhd'),{width:1080,height:1920,fps:30,label:'1080 × 1920 · 30 FPS'});
});
