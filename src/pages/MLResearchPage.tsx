import React, { useState } from 'react';
import { Activity, BrainCircuit, FlaskConical, GitBranch, Leaf, ShieldCheck, Target, Waves } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const models = [
  { id: 'M1', name: 'VOC only', input: 'VOC features', auc: 0.819, sd: 0.012, detail: 'Conventional VOC-only classification baseline.' },
  { id: 'M2', name: 'VOC + environment', input: 'VOC + environmental covariates', auc: 0.858, sd: 0.009, detail: 'Tests whether environmental context improves classification.' },
  { id: 'M3', name: 'Environment-corrected VOC', input: 'Residual VOC features', auc: null, sd: null, detail: 'Uses observed VOC minus expected healthy VOC. No five-seed AUC is shown in the available summary.' },
  { id: 'M4', name: 'VOC + plant baseline', input: 'VOC + plant-specific baseline', auc: 0.943, sd: 0.007, detail: 'Adds each plant’s healthy reference profile.' },
  { id: 'M5', name: 'VOC + environment + baseline', input: 'VOC + environment + baseline', auc: 0.952, sd: 0.007, detail: 'Combines environmental context and plant-specific baseline.' },
  { id: 'M6', name: 'Corrected VOC + plant baseline', input: 'Residual VOC + plant baseline', auc: 0.978, sd: 0.008, detail: 'Proposed environment-aware configuration.' },
];
const results = models.filter(m => m.auc !== null).map(m => ({ model: m.id, auc: +(m.auc! * 100).toFixed(1) }));
const stages = [
  ['01', 'Input data', 'VOC channels · Environment · Plant metadata'],
  ['02', 'Preprocessing', 'Validation · Scaling · Plant-wise organisation'],
  ['03', 'Healthy reference', 'First 72 h baseline per simulated plant'],
  ['04', 'VOC correction', 'Expected healthy VOC = f(environment, baseline)'],
  ['05', 'Feature sets', 'M1 · M2 · M3 · M4 · M5 · M6'],
  ['06', 'Train & evaluate', 'Unseen weather · Threshold · ROC metrics'],
  ['07', 'Robustness', '5-seed runs · Ablation · Sensitivity'],
];
const experiments = [
  ['Baseline parameters', '5 seeds'], ['No soil-moisture effect', '2 seeds'], ['No LOX / hexenol burst', '2 seeds'],
  ['Noisy sensor (25%)', '2 seeds'], ['High plant variability', '2 seeds'], ['Short baseline (24 h)', '2 seeds'],
];

export const MLResearchPage: React.FC = () => {
  const [activeModel, setActiveModel] = useState('M6');
  const active = models.find(m => m.id === activeModel)!;
  return <div className="space-y-8 animate-fadeIn">
    <section className="relative overflow-hidden rounded-[2rem] bg-[#10291f] text-white p-6 md:p-9">
      <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="relative max-w-4xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-200"><BrainCircuit size={14}/> RESEARCH & MODEL EVALUATION</div>
        <h2 className="mt-4 text-3xl md:text-4xl font-black tracking-tight">Environment-aware VOC Intelligence</h2>
        <p className="mt-3 max-w-3xl text-sm md:text-base leading-7 text-emerald-50/80">A machine-learning framework that accounts for environmental and plant-specific variation before interpreting VOC patterns for tomato grey mould infection assessment.</p>
        <div className="mt-6 flex flex-wrap gap-2">{['Tomato · Solanum lycopersicum','Pathogen · Botrytis cinerea','6 feature configurations','5-seed benchmark'].map(x=><span key={x} className="rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold">{x}</span>)}</div>
      </div>
    </section>

    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {[
        [<GitBranch size={18}/>, 'Model configurations', '06', 'M1–M6 comparison'],
        [<Target size={18}/>, 'Best reported ROC-AUC', '97.8%', 'M6 · mean across 5 seeds'],
        [<Activity size={18}/>, 'Baseline robustness', '5 seeds', 'Repeated randomized runs'],
        [<Waves size={18}/>, 'VOC feature groups', '4', 'Compound-level channels in benchmark'],
      ].map(([icon,label,value,note],i)=><div key={i} className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm"><div className="text-emerald-700 dark:text-emerald-400">{icon}</div><p className="mt-4 text-xs font-semibold text-slate-500">{label}</p><p className="mt-1 text-3xl font-black text-slate-900 dark:text-white">{value}</p><p className="mt-1 text-xs text-slate-400">{note}</p></div>)}
    </div>

    <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-7">
      <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-emerald-700 dark:text-emerald-400">01 · Research motivation</p><h3 className="mt-1 text-xl md:text-2xl font-black text-slate-900 dark:text-white">Why environment-aware VOC analysis?</h3>
      <p className="mt-1 text-sm text-slate-500">VOC emissions are influenced by infection, plant physiology and growing conditions. Environmental variation can therefore complicate disease interpretation.</p>
      <div className="mt-5 grid md:grid-cols-3 gap-3">
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 p-4"><Leaf className="text-emerald-600"/><b className="block mt-2 text-sm">Plant response</b><p className="mt-1 text-sm text-slate-500">VOC patterns vary with plant age, physiological state and infection progression.</p></div>
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 p-4"><Waves className="text-emerald-600"/><b className="block mt-2 text-sm">Environmental response</b><p className="mt-1 text-sm text-slate-500">Temperature, light, humidity and soil moisture influence healthy VOC behaviour.</p></div>
        <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 p-4"><BrainCircuit className="text-emerald-700"/><b className="block mt-2 text-sm">Research approach</b><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Estimate expected healthy VOC behaviour, calculate residuals, then classify the remaining pattern.</p></div>
      </div>
    </section>

    <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-7">
      <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-emerald-700 dark:text-emerald-400">02 · ML pipeline</p><h3 className="mt-1 text-xl md:text-2xl font-black text-slate-900 dark:text-white">Environment-aware model architecture</h3>
      <p className="mt-1 text-sm text-slate-500">End-to-end workflow from data preparation to comparative evaluation.</p>
      <div className="mt-5 overflow-x-auto pb-2"><div className="min-w-[900px] grid grid-cols-7 gap-2">{stages.map(([n,t,d],i)=><div key={n} className={`relative rounded-2xl border p-3 ${i===3?'border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40':'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70'}`}><span className="text-[10px] font-black text-emerald-700 dark:text-emerald-400">{n}</span><b className="block mt-2 text-xs text-slate-900 dark:text-white">{t}</b><p className="mt-2 text-[10px] leading-4 text-slate-500">{d}</p>{i<6&&<span className="absolute -right-2 top-1/2 z-10 text-slate-400">›</span>}</div>)}</div></div>
      <div className="mt-5 grid lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4"><b className="text-xs uppercase tracking-wider text-slate-500">Environmental response and residual calculation</b><div className="mt-3 rounded-xl bg-slate-50 dark:bg-slate-800 p-3 text-center"><b className="text-sm">Environment + plant baseline</b><p className="text-xs text-slate-500 mt-1">Temperature · RH · PAR · VPD · soil moisture · plant age</p></div><div className="text-center py-1 text-slate-400">↓</div><div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-3 text-center text-emerald-800 dark:text-emerald-300 font-bold text-sm">Expected healthy VOC = f(environment, baseline)</div><div className="text-center py-1 text-slate-400">↓</div><div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3 text-center text-sm font-semibold">Residual = observed VOC − expected healthy VOC</div></div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4"><b className="text-xs uppercase tracking-wider text-slate-500">Explore model configurations</b><div className="mt-3 grid grid-cols-2 gap-2">{models.map(m=><button key={m.id} onClick={()=>setActiveModel(m.id)} className={`rounded-xl border p-3 text-left ${activeModel===m.id?'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40':'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'}`}><span className="text-xs font-black text-emerald-700 dark:text-emerald-400">{m.id}</span><b className="block mt-1 text-[11px] text-slate-800 dark:text-slate-100">{m.name}</b></button>)}</div><div className="mt-3 rounded-xl bg-slate-900 dark:bg-black p-3 text-white"><b className="text-xs">{active.id} · {active.input}</b><p className="mt-1 text-xs text-slate-300">{active.detail}</p></div></div>
      </div>
    </section>

    <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-7">
      <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-emerald-700 dark:text-emerald-400">03 · Benchmark results</p><h3 className="mt-1 text-xl md:text-2xl font-black text-slate-900 dark:text-white">Model performance comparison</h3><p className="mt-1 text-sm text-slate-500">Reported ROC-AUC mean ± standard deviation from five baseline random-seed runs.</p>
      <div className="mt-5 grid lg:grid-cols-[1.5fr_1fr] gap-5"><div className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={results} margin={{top:10,right:12,left:0,bottom:0}}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#94a3b8" opacity={0.25}/><XAxis dataKey="model" tick={{fontSize:12}}/><YAxis domain={[70,100]} tick={{fontSize:11}} unit="%"/><Tooltip formatter={(v:number)=>[`${v.toFixed(1)}%`,'Mean ROC-AUC']}/><Bar dataKey="auc" fill="#15966a" radius={[7,7,0,0]} maxBarSize={54}/></BarChart></ResponsiveContainer></div><div className="space-y-2">{models.map(m=><div key={m.id} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 px-3 py-2.5"><div><b className="text-xs text-slate-800 dark:text-white">{m.id} · {m.name}</b><p className="text-[10px] text-slate-500">{m.id==='M6'?'Proposed configuration':m.input}</p></div><b className="text-sm text-emerald-700 dark:text-emerald-400">{m.auc===null?'—':`${(m.auc*100).toFixed(1)}%`}</b></div>)}</div></div>
      <div className="mt-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900 p-4"><b className="text-sm text-emerald-900 dark:text-emerald-200">Key observation</b><p className="mt-1 text-sm text-emerald-900/80 dark:text-emerald-100/80">M6 recorded the strongest reported mean ROC-AUC (0.978 ± 0.008) in the five-seed benchmark.</p></div>
      <p className="mt-3 text-[11px] text-slate-400">M3 is included in the six-model methodology but its value was not present in the summarized five-seed results available for this website update.</p>
    </section>

    <div className="grid lg:grid-cols-2 gap-5">
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-7"><p className="text-[11px] font-bold tracking-[0.18em] uppercase text-emerald-700 dark:text-emerald-400">04 · Generalisation</p><h3 className="mt-1 text-xl font-black text-slate-900 dark:text-white">Unseen-weather evaluation</h3><p className="mt-1 text-sm text-slate-500">Weather regimes are held out from model fitting to assess generalisation.</p><ol className="mt-4 space-y-3">{['Train using selected weather regimes','Hold out a weather regime','Generate scores on held-out observations','Evaluate ROC-AUC and low-FPR performance','Repeat across random seeds'].map((x,i)=><li key={x} className="flex gap-3 text-sm text-slate-600 dark:text-slate-300"><span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center text-xs font-black shrink-0">{i+1}</span>{x}</li>)}</ol></section>
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-7"><p className="text-[11px] font-bold tracking-[0.18em] uppercase text-emerald-700 dark:text-emerald-400">05 · Robustness</p><h3 className="mt-1 text-xl font-black text-slate-900 dark:text-white">Sensitivity and ablation</h3><p className="mt-1 text-sm text-slate-500">Selected tests of uncertain simulator assumptions and input-factor contribution.</p><div className="mt-4 space-y-2">{experiments.map(([name,seeds])=><div key={name} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-700 p-3"><span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{name}</span><span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">{seeds}</span></div>)}</div></section>
    </div>

    <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-7"><p className="text-[11px] font-bold tracking-[0.18em] uppercase text-emerald-700 dark:text-emerald-400">06 · Interpretation</p><h3 className="mt-1 text-xl md:text-2xl font-black text-slate-900 dark:text-white">What these results establish</h3><div className="mt-4 grid md:grid-cols-2 gap-4"><div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 p-4"><div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400"><ShieldCheck size={18}/><b className="text-sm">Supported by current work</b></div><ul className="mt-3 pl-5 list-disc space-y-2 text-sm text-slate-600 dark:text-slate-300"><li>Comparison of six VOC/environment/baseline feature strategies.</li><li>Evaluation on held-out weather regimes.</li><li>Repeated baseline runs and parameter sensitivity experiments.</li><li>Promising feasibility of environment-aware correction in this benchmark.</li></ul></div><div className="rounded-2xl bg-amber-50 dark:bg-amber-950/25 border border-amber-100 dark:border-amber-900 p-4"><div className="flex items-center gap-2 text-amber-800 dark:text-amber-300"><FlaskConical size={18}/><b className="text-sm">Validation boundary</b></div><ul className="mt-3 pl-5 list-disc space-y-2 text-sm text-amber-900/80 dark:text-amber-100/80"><li>Benchmark is literature-informed and synthetic, not live plant measurements.</li><li>ROC-AUC does not establish real-world diagnostic accuracy.</li><li>Hardware gas sensors do not directly measure the four compound-level VOC channels.</li><li>Real sensor calibration and biological validation remain necessary.</li></ul></div></div><p className="mt-4 text-[11px] leading-5 text-slate-400">A random seed is a repeatable randomisation setting for an experiment; five seeds are five repeated benchmark runs, not five individual plants. ROC-AUC measures ranking/discrimination across thresholds, not classification accuracy.</p></section>
  </div>;
};
