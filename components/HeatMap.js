'use client';
import { ROWS, COLS } from './LabGrid';
import { statsFor } from '../lib/analysis';
function colorFor(v,min,max){ if(v===null||min===null||max===null||max===min) return '#eef3f8'; const t=(v-min)/(max-min); if(t<.25)return '#e0f2fe'; if(t<.5)return '#fef08a'; if(t<.75)return '#fb923c'; return '#ef4444'; }
export default function HeatMap({ title, band, avg }) { const st=statsFor(avg,band); return <div className="heatmap-card"><div className="heatmap-title"><h3>{title}</h3><span className="badge">{st.range===null?'데이터 없음':`차이 ${st.range.toFixed(1)}`}</span></div><div className="heatgrid">{ROWS.map(row=>COLS.map(col=>{ const pos=`${row}${col}`; const v=avg[pos]?.[band]??null; return <div className="hcell" key={pos} style={{background:colorFor(v,st.min,st.max)}}><span>{pos}<br/>{v===null?'-':v.toFixed(1)}</span></div>; }))}</div><div className="legend" /></div>; }
