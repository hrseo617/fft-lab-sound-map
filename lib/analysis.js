import { ROWS, COLS } from '../components/LabGrid';
export function aggregate(records) {
  const out = {}; for (const row of ROWS) for (const col of COLS) out[`${row}${col}`] = { low: [], mid: [], high: [], overall: [] };
  records.forEach(r => { if (!out[r.position]) return; if (typeof r.low_value === 'number') out[r.position].low.push(r.low_value); if (typeof r.mid_value === 'number') out[r.position].mid.push(r.mid_value); if (typeof r.high_value === 'number') out[r.position].high.push(r.high_value); if (typeof r.overall_value === 'number') out[r.position].overall.push(r.overall_value); });
  const avg = {}; Object.entries(out).forEach(([pos,v]) => { avg[pos] = {}; ['low','mid','high','overall'].forEach(k => avg[pos][k] = v[k].length ? v[k].reduce((a,b)=>a+b,0)/v[k].length : null); avg[pos].n = Math.max(v.low.length,v.mid.length,v.high.length,v.overall.length); }); return avg;
}
export function countsByPosition(records) { const c = {}; records.forEach(r => c[r.position]=(c[r.position]||0)+1); return c; }
export function statsFor(avg, band) { const vals = Object.values(avg).map(v=>v[band]).filter(v=>v!==null && !Number.isNaN(v)); if(!vals.length) return {min:null,max:null,range:null}; const min=Math.min(...vals), max=Math.max(...vals); return {min,max,range:max-min}; }
export function recommendation(records) { const avg=aggregate(records); return Object.entries(avg).filter(([_,v])=>v.low!==null&&v.mid!==null&&v.high!==null).map(([pos,v])=>{ const mean=(v.low+v.mid+v.high)/3; const spread=Math.max(v.low,v.mid,v.high)-Math.min(v.low,v.mid,v.high); const col=Number(pos.slice(1)); const rowIdx=ROWS.indexOf(pos[0]); const centerPenalty=Math.abs(col-4.5)+Math.abs(rowIdx-2); return {pos,mean,spread,score:spread+centerPenalty*.7}; }).sort((a,b)=>a.score-b.score).slice(0,3); }
