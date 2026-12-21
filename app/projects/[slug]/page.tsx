import type { Metadata } from 'next';
import {notFound} from 'next/navigation';
import {projects} from '../../../data/projects';
import {getCaseStudy} from '../../../data/case-studies';
import {evidence} from '../../../data/evidence';
import {PageFooter} from '../../../components/Header';
import {ProjectVisual} from '../../../components/ProjectGallery';
import QueueSimulation from '../../../components/QueueSimulation';
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const result=getCaseStudy(slug);return result?{title:result.project.name+' — Lekshman S.',description:result.study.summary}:{title:'Project not found'};}
export default async function ProjectPage({params}:Props){
 const {slug}=await params; const result=getCaseStudy(slug); if(!result)notFound();const {project,study}=result;
 const next=projects[(projects.findIndex(p=>p.slug===slug)+1)%projects.length];
 return <><main id="main-content" className="wrap inner-page case-page"><div className="case-top"><div className="page-intro"><a href="/projects/">← All projects</a><p className="project-meta">{study.category} · {evidence[slug].status}</p><h1>{project.name}</h1><p>{study.summary}</p><div className="card-actions">{study.links?.map(l=><a className="outline-button" key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>)}</div></div><ProjectVisual project={project}/></div><div className="case-stack"><strong>Technology</strong><p>{study.stack.join(' · ')}</p></div><section className="inner-section paired"><article><h2>The challenge</h2><p>{study.challenge}</p></article><article><h2>The approach</h2><p>{study.approach}</p></article></section><section className="inner-section"><h2>System architecture</h2><p className="subtle">Simplified workflow</p><ol className="architecture">{study.flow.map((s,i)=><li key={s.label}><div><h3>{s.label}</h3><p>{s.detail}</p></div>{i<study.flow.length-1&&<span aria-hidden="true">→</span>}</li>)}</ol></section>{slug==='muraicare'&&<QueueSimulation/>}<section className="inner-section"><h2>Engineering decisions</h2><div className="decision-list">{study.decisions.map(d=><article key={d.title}><h3>{d.title}</h3><p>{d.text}</p></article>)}</div></section><section className="inner-section"><h2>Project outcome</h2><p>{study.outcome}</p>{study.note&&<p className="case-note">{study.note}</p>}</section><div className="next-project"><a href="/projects/">← All projects</a><a href={'/projects/'+next.slug+'/'}>Next: {next.name} ↗</a></div></main><PageFooter/></>
}
