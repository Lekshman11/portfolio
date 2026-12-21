import {capabilities,credentials} from '../data/evidence';
export function Capabilities(){return <div className="capability-grid">{capabilities.map(c=><article key={c.title}><h3>{c.title}</h3><p>{c.text}</p><a className="text-link" href={'/projects/'+c.slug+'/'}>{c.project} ↗</a></article>)}</div>}
export function Credentials(){
 return <div className="credential-list credential-tiles">
  {credentials.map(c=><article key={c.name}>
    <div className="credential-meta"><span>{c.date}</span>{c.score&&<strong>{c.score}</strong>}</div>
    <h3>{c.name}</h3>
    <p>{c.issuer}</p>
    {c.href&&<a className="text-link credential-evidence" href={c.href} target="_blank" rel="noreferrer">View credential post</a>}
  </article>)}
 </div>
}
const experience = [
 {date:'Jun – Jul 2026',title:'Full Stack Development Intern',organization:'Work On Progress',description:'Built EquiVal, a property estimator using React, Spring Boot and MySQL. Integrated authenticated workflows, location-based market data and estimate history.',links:[{label:'View internship project',href:'/projects/equival/'},{label:'Internship announcement',href:'https://www.linkedin.com/feed/update/urn:li:activity:7538551375945785344/'}]},
 {date:'Apr 2025 – Present',title:'President · AI & DS Department',organization:'J.J. College of Engineering and Technology',description:'Lead student activities and coordinate academic initiatives, technical events, volunteer teams and faculty collaboration.'},
 {date:'Aug 2025 – Oct 2026',title:'Student Coordinator · Placement Cell',description:'Supported recruitment drives, assessment and interview scheduling, student eligibility screening, recruiter communication and event logistics.'},
 {date:'22 Aug 2026',title:'Student Coordinator · AIROX 2026',description:'Helped organize a national-level symposium with nine technical and non-technical events, coordinating registrations, schedules, venues, volunteers and promotions.',links:[{label:'Event announcement',href:'https://www.linkedin.com/feed/update/urn:li:activity:7493504893501161472/'}]},
];
export function Experience(){
 return <div className="experience-tiles">
  {experience.map(item=><article key={item.title}>
    <p className="experience-date">{item.date}</p>
    <h3>{item.title}</h3>
    {item.organization&&<p className="experience-organization">{item.organization}</p>}
    <p className="experience-description">{item.description}</p>
    {item.links&&<div className="experience-links">{item.links.map(link=><a key={link.href} className="text-link" href={link.href} {...(link.href.startsWith('https:')?{target:'_blank',rel:'noreferrer'}:{})}>{link.label}</a>)}</div>}
  </article>)}
 </div>
}
export function Milestones(){return <div className="timeline">
<article><div className="timeline-date">2026</div><div><h3>LexGuard AI · GCC Converge 1.0</h3><p>Presented our working legal-document review prototype to industry experts and received feedback to narrow the product focus to a specific legal domain.</p><a className="text-link" href="https://www.linkedin.com/feed/update/urn:li:activity:7454058628682256384/" target="_blank" rel="noreferrer">Presentation post ↗</a></div></article>
<article><div className="timeline-date">2026</div><div><h3>LeetCode 50 Days Badge</h3><p>Recognized for solving coding problems consistently on at least 50 days.</p><a className="text-link" href="https://www.linkedin.com/feed/update/urn:li:activity:7459491944893665282/" target="_blank" rel="noreferrer">Badge announcement ↗</a></div></article>
<article><div className="timeline-date">2025</div><div><h3>BERT Emotion Detection</h3><p>Built and presented a text-based emotion classifier with a Streamlit interface, using Python, PyTorch and Transformers.</p><a className="text-link" href="https://github.com/Lekshman11/emotion-detection-using-NLP" target="_blank" rel="noreferrer">Source ↗</a> · <a className="text-link" href="https://www.linkedin.com/feed/update/urn:li:activity:7373004482034458625/" target="_blank" rel="noreferrer">Project presentation ↗</a></div></article>
<article><div className="timeline-date">2026</div><div><h3>Student Representative · Communication Training</h3><p>Delivered a speech at the CHISEL communication skills training program at JJCET.</p><a className="text-link" href="https://www.linkedin.com/feed/update/urn:li:activity:7414667275812655105/" target="_blank" rel="noreferrer">Reflection ↗</a></div></article>
</div>}
export function Stats(){return <dl className="stats"><div><dt>Academic CGPA</dt><dd><span>8.33</span><small> / 10</small></dd></div><div><dt>LeetCode problems solved</dt><dd>200+</dd></div><div><dt>Graduating class</dt><dd>2027</dd></div></dl>}
export function CareerSections(){return <div id="experience" className="career-sections"><section className="career-section" aria-labelledby="experience-title"><h2 id="experience-title">Experience &amp; leadership</h2><Experience/></section><section className="career-section" aria-labelledby="credential-title"><h2 id="credential-title">Selected credentials</h2><Credentials/></section></div>}
export default function Profile(){return <><section className="section soft-section"><div className="wrap"><div className="section-heading"><div><h2>Engineering focus</h2><p>What I build and the decisions behind it.</p></div><a className="outline-button" href="/engineering/">Explore engineering ↗</a></div><Capabilities/></div></section><section className="section wrap" id="about"><div className="about-grid"><div><h2>A little about me.</h2><p className="about-intro">I’m Lekshman, a B.Tech AI & Data Science student in Trichy. I work on software that connects practical interfaces with reliable backend systems.</p><a className="text-link" href="/about/">More about me ↗</a></div><Stats/></div><CareerSections/></section></>}
