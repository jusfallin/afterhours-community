const clean = value => String(value || '').replace(/\s+/g,' ').trim();
const CUTAWAY_RULES = [
['phone',/phone|message|text|call|screen|photo|notification/i],
['brain',/brain|mind|memory|remember|thought|dream|feel/i],
['evidence',/proof|evidence|clue|fact|study|research|found|noticed/i],
['clock',/time|second|minute|hour|tomorrow|yesterday|future|past/i],
];
export function inferCutaway(text,index=0,total=1) {
 const value=clean(text);
 const match=CUTAWAY_RULES.find(([,rule])=>rule.test(value));
 const type=match?.[0] || ['evidence','brain','phone','clock'][index%4];
 const words=value.split(' ').filter(Boolean);
 const label=words.slice(0,Math.min(8,words.length)).join(' ') || 'New clue';
 return {type,label,enabled:total>2 && (Boolean(match) || index%3===1)};
}
export function hookVariants(project={}) {
 const first=clean(project.lines?.find(line=>clean(line.text))?.text);
 const seed=clean(project.hook) || first || clean(project.title) || 'This changes what you think you know';
 const core=seed.replace(/[.!?]+$/,'');
 const subject=core.length>56 ? core.slice(0,53).replace(/\s+\S*$/,'')+'…' : core;
 return [subject+(subject.endsWith('…')?'':' — but one detail is wrong.'), 'Most people miss this: '+subject.toLowerCase()+'.', 'Wait. What if '+subject.charAt(0).toLowerCase()+subject.slice(1)+'?'].map(value=>value.slice(0,70));
}
export function autoDirectProject(project={}) {
 const lines=(project.lines || []).map((line,index,array)=>{
 const ratio=array.length<2 ? 0 : index/(array.length-1);
 const beat=ratio<.18?'hook':ratio<.52?'build':ratio<.78?'turn':'payoff';
 const speaker=line.speaker==='vesper'?'vesper':'clove';
 const shot=index===0?'push':beat==='turn'?'talk-pair':'talk-'+speaker;
 const mood=beat==='hook'?'surprised':beat==='turn'?'skeptical':beat==='payoff'?'happy':index%2?'worried':'casual';
 const reaction=beat==='payoff'?'excited':beat==='turn'?'surprised':'casual';
 return {...line,beat,shot,mood,reaction,cutaway:inferCutaway(line.text,index,array.length)};
 });
 return {...project,autoDirect:true,cutaways:true,kineticCaptions:true,audioCues:true,visualStyle:project.visualStyle || 'evidence',channelName:clean(project.channelName) || 'Community Studio',exportPreset:project.exportPreset || 'draft',lines};
}
export function qualityReport(project={}) {
 const lines=(project.lines || []).filter(line=>clean(line.text) || line.recording);
 const words=lines.reduce((sum,line)=>sum+clean(line.text).split(' ').filter(Boolean).length,0);
 const checks=[
 {id:'dialogue',level:lines.length>=2?'pass':'error',label:lines.length>=2?'Dialogue has a real back-and-forth':'Add at least two dialogue lines'},
 {id:'hook',level:clean(project.hook).length>=12?'pass':'warning',label:clean(project.hook).length>=12?'Opening hook is ready':'Opening hook is too weak or missing'},
 {id:'pace',level:words>=18?'pass':'warning',label:words>=18?'Enough substance for a test video':'Script may feel too thin'},
 {id:'cutaways',level:project.cutaways&&lines.some(line=>line.cutaway?.enabled)?'pass':'warning',label:project.cutaways&&lines.some(line=>line.cutaway?.enabled)?'Cutaway moments are directed':'No active cutaway moment'},
 {id:'captions',level:project.captions?'pass':'warning',label:project.captions?'Captions are enabled':'Captions are disabled'},
 {id:'export',level:['draft','fullhd'].includes(project.exportPreset)?'pass':'error',label:project.exportPreset==='fullhd'?'Full HD export selected':'Fast draft export selected'},
 ];
 const errors=checks.filter(item=>item.level==='error');
 const warnings=checks.filter(item=>item.level==='warning');
 return {checks,errors,warnings,score:Math.max(0,100-errors.length*35-warnings.length*10),ready:errors.length===0};
}
export function exportSpec(preset='draft') {
 return preset==='fullhd' ? {width:1080,height:1920,fps:30,label:'1080 × 1920 · 30 FPS'} : {width:480,height:854,fps:24,label:'480 × 854 · 24 FPS'};
}
