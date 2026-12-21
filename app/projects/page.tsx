import ProjectGallery from '../../components/ProjectGallery';
import {PageFooter} from '../../components/Header';
export const metadata={title:'Projects — Lekshman S.',description:'Explore six software projects across backend, full-stack, cloud and applied AI engineering.'};
export default function Projects(){return <><main className="wrap inner-page" id="main-content"><div className="page-intro"><a href="/">← Home</a><h1>Projects</h1><p>Explore the systems I've built, from healthcare workflows and Java backends to retrieval-augmented AI.</p></div><ProjectGallery archive/></main><PageFooter/></>}
