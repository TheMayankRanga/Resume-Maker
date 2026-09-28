'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';

type Entry = { company?: string; title?: string; dates?: string; bullets?: string };
type SavedResume = { summary?: string; skills?: string; experience?: Entry[]; projects?: Entry[]; education?: Entry[]; certifications?: Entry[] };

const words = (value: string) => Array.from(new Set((value.toLowerCase().match(/[a-z][a-z+#.-]{2,}/g) || []).filter(w => w.length > 3)));
const resumeText = (r: SavedResume) => [r.summary, r.skills, ...(r.experience || []), ...(r.projects || []), ...(r.education || []), ...(r.certifications || [])].map(x => typeof x === 'string' ? x : Object.values(x || {}).join(' ')).join(' ');

export default function Tailor() {
  const [job, setJob] = useState(''); const [resume, setResume] = useState(''); const [error, setError] = useState('');
  const [result, setResult] = useState<{matching:string[]; missing:string[]; score:number} | null>(null);
  const [bullet, setBullet] = useState<{original:string; suggested:string} | null>(null);
  const [choice, setChoice] = useState<'suggested'|'original'|null>(null);
  useEffect(() => { try { const saved = localStorage.getItem('resumeforge'); if (saved) setResume(resumeText(JSON.parse(saved))); } catch { /* empty state is safe */ } }, []);
  const suggestions = useMemo(() => bullet ? [`Keep the verified outcome and context in your original bullet.`, `Consider adding a measurable result only if you can verify it.`, `Check that the first words clearly describe your contribution.`] : [], [bullet]);
  const analyze = () => {
    if (!resume.trim()) { setError('Build and save a resume before analyzing a job description.'); setResult(null); return; }
    if (!job.trim()) { setError('Add a job description before analyzing.'); setResult(null); return; }
    setError(''); const jobWords = words(job); const resumeWords = new Set(words(resume));
    const matching = jobWords.filter(w => resumeWords.has(w)).slice(0, 24); const missing = jobWords.filter(w => !resumeWords.has(w)).slice(0, 16);
    setResult({ matching, missing, score: Math.min(99, Math.round((matching.length / Math.max(1, Math.min(jobWords.length, 30))) * 100)) });
  };
  const openImprove = () => { const original = (resume.match(/[^.\n]+[.!?]?/) || [''])[0].trim(); if (original) { setBullet({ original, suggested: original.charAt(0).toUpperCase() + original.slice(1).replace(/[.!?]?$/, '.') + ' Review for a measurable result you can verify.' }); setChoice(null); } };
  return <main className="page-wrap"><div className="eyebrow">Tailor your resume</div><h1>Make the match.</h1><p>Paste a job description and compare it with your saved ResumeForge resume. Your resume is loaded from localStorage and analysis stays in your browser.</p>
    <div className="tailor-grid"><section className="panel"><div className="field"><label htmlFor="job">Job description</label><textarea id="job" style={{minHeight:310}} value={job} onChange={e=>{setJob(e.target.value);setError('')}} placeholder="Paste the complete role description here…" aria-invalid={!!error}/>{error && <div className="error-text" role="alert">{error}</div>}</div><div className="saved-resume"><strong>Saved resume</strong><span>{resume ? 'Loaded automatically from your builder.' : 'No saved resume yet — build one first.'}</span></div>{!resume && <Link className="button secondary" href="/builder">Open Builder →</Link>}<button type="button" className="button" onClick={analyze}>Analyze match →</button></section>
      <section className="panel">{result ? <><div className="eyebrow">Your results</div><div className="score">{result.score}%</div><p className="result-caption">Keyword coverage based on exact local matches.</p><h2>Matching skills & language</h2>{result.matching.length ? result.matching.map(x=><span className="tag" key={x}>{x}</span>) : <p>No exact matches yet.</p>}<h2>Missing skills & language</h2>{result.missing.length ? result.missing.map(x=><span className="tag missing-tag" key={x}>{x}</span>) : <p>Great — no obvious missing terms from this comparison.</p>}<button className="button secondary improve-button" onClick={openImprove}>Improve a bullet →</button><p className="notice">Suggestions never add metrics, employers, tools, or claims. Verify every change before sending.</p></> : <><h2>How it works</h2><p>We identify language from the role, show what matches your saved resume, and surface terms you may want to address truthfully.</p><p>Nothing is uploaded or stored. Edit your source resume in the Builder.</p></>}</section></div>
    {bullet && <section className="panel improve-panel"><div className="eyebrow">Improve a bullet</div><h2>Review before you use it</h2><div className="bullet-columns"><div><label>Original</label><p className="bullet-box">{bullet.original}</p></div><div><label>Suggested</label><p className="bullet-box">{bullet.suggested}</p></div></div><ul className="suggestions">{suggestions.map(s=><li key={s}>{s}</li>)}</ul><div className="hero-actions"><button className="button" onClick={()=>setChoice('suggested')}>Use Suggestion</button><button className="button secondary" onClick={()=>setChoice('original')}>Keep Original</button></div>{choice && <p className="notice" role="status">{choice === 'suggested' ? 'Suggestion selected for review. Update the bullet in Builder after verifying it.' : 'Original kept unchanged.'}</p>}</section>}
  </main>;
}
