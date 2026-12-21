'use client';
import {useState} from 'react';
import {projects, type Project} from '../data/projects';
import {caseStudies} from '../data/case-studies';
import {evidence,featured} from '../data/evidence';
import ProductPreview from './ProductPreview';
export function ProjectVisual({project}:{project:Project}){
 return <ProductPreview project={project}/>;
}
function ProjectCard({project}:{project:Project}){
 const info=evidence[project.slug], study=caseStudies[project.slug];
 return <article className="project-card"><a className="project-image-link" href={'/projects/'+project.slug+'/'} aria-label={'Read '+project.name+' case study'}><ProjectVisual project={project}/></a><div className="project-content"><div className="project-meta">{info.status}</div><h3><a href={'/projects/'+project.slug+'/'}>{project.name}</a></h3><p>{project.description}</p><ul className="highlights">{info.highlights.map(h=><li key={h}>{h}</li>)}</ul><p className="stack">{project.technologies.join(' · ')}</p><div className="card-actions"><a className="text-link" href={'/projects/'+project.slug+'/'}>Case study</a>{study.links?.filter(l=>l.label!=='Original open-source project (attribution)'&&!l.href.includes('linkedin.com')).map(l=><a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label.includes('Live')?'Live site':'Source code'}</a>)}</div></div></article>
}
export default function ProjectGallery({archive=false}:{archive?:boolean}){
 const [filter,setFilter]=useState('All');
 const items=archive?projects.filter(p=>filter==='All'||evidence[p.slug].category.includes(filter)):featured.map(slug=>projects.find(p=>p.slug===slug)!);
 return <section className={archive?'archive-section':'section wrap'} id="work" tabIndex={-1}>
 {archive?<><div className="filter-row" role="group" aria-label="Filter projects">{['All','Full-stack','Backend','Applied AI','Cloud'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><p className="result-count" aria-live="polite">{items.length} {items.length===1?'project':'projects'}</p></>:<div className="section-heading"><div><h2>Selected work</h2><p>Backend, full-stack and applied AI projects.</p></div><a href="/projects/" className="outline-button">All projects</a></div>}
 <div className={'project-grid '+(archive?'archive-grid':'featured-grid')}>{items.map(p=><ProjectCard key={p.slug} project={p}/>)}</div>
 </section>
}
