'use client';
const ROWS = ['A','B','C','D','E'];
const COLS = [1,2,3,4,5,6,7,8];
const SPEAKERS = new Set(['C4','C5']);
export { ROWS, COLS, SPEAKERS };
export default function LabGrid({ selected, onSelect, counts = {} }) {
  return <div className="lab-wrap"><div className="board">칠판</div><div className="grid">
    {ROWS.map(row => COLS.map(col => { const pos = `${row}${col}`; const isSpeaker = SPEAKERS.has(pos); const hasData = counts[pos] > 0; return <button type="button" key={pos} className={`cell ${isSpeaker?'speaker':''} ${selected===pos?'selected':''} ${hasData?'hasdata':''}`} onClick={()=>onSelect?.(pos)}><span>{isSpeaker?'🔊 ':''}{pos}</span></button>; }))}
  </div></div>;
}
