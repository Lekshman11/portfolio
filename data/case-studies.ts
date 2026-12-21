import { projects } from './projects';

export type FlowStep = { label: string; detail: string };
export type CaseStudy = {
  category: string;
  context: string;
  headline: string;
  summary: string;
  stack: readonly string[];
  challenge: string;
  approach: string;
  flow: readonly FlowStep[];
  decisions: readonly {title:string; text:string}[];
  outcome: string;
  links?: readonly {label:string; href:string}[];
  note?: string;
};

export const caseStudies: Record<string, CaseStudy> = {
  muraicare: {
    category:'Healthcare / Full-stack',
    context:'Clinic queue management',
    headline:'Making the waiting room easier to navigate.',
    summary:'MuraiCare connects clinic reception, doctors and patient-facing queue information. It brings check-ins, token allocation, queue progression and bilingual voice announcements into one application.',
    stack:['React','TypeScript','Supabase','PostgreSQL'],
    challenge:'When multiple reception desks register patients, token allocation needs to remain consistent. Doctors and reception staff also need access to the operations relevant to their roles, while patients need a clear view of the current queue.',
    approach:'The frontend supports reception and doctor workflows. Database functions manage queue operations, with transactional token allocation and row-level security in PostgreSQL to help protect clinic data and maintain consistent queue state.',
    flow:[
      {label:'React + TypeScript',detail:'Reception, doctor workflows and public queue display'},
      {label:'Supabase',detail:'Authentication and database RPC functions'},
      {label:'PostgreSQL',detail:'Transactional tokens, visits and row-level security'},
    ],
    decisions:[
      {title:'Reliable token allocation',text:'Keep token generation in the database transaction to reduce the risk of duplicate tokens during concurrent registrations.'},
      {title:'Role-based access',text:'Separate staff workflows and enforce access rules at the database layer through row-level security.'},
      {title:'Clear patient communication',text:'Support the public queue display and bilingual voice announcements to communicate which token is being served.'},
    ],
    outcome:'A deployed clinic queue application that demonstrates full-stack workflow design, database-backed consistency and controlled access. The live application and source repository are linked in this case study.',
    links:[{label:'Live application',href:'https://clinicflow-lejju.vercel.app/'},{label:'Source repository',href:'https://github.com/Lekshman11/clinic-queue-system'}],
  },
  'smartfood-ai':{
    category:'Applied AI / Backend engineering',
    context:'Multi-role food platform',
    headline:'Connecting food discovery with a multi-role backend.',
    summary:'SmartFood AI is a food platform with customer, restaurant, delivery and administrator workflows, built around a Spring Boot backend with AI-powered recommendations.',
    stack:['Java','Spring Boot','React','MySQL','Gemini API','Spring Security','JWT','Docker','Nginx','GitHub Actions'],
    challenge:'Each role needs its own set of operations and permissions. Recommendations also need to fit into the application without compromising the existing API and database workflows.',
    approach:'The React application communicates with Spring Boot REST endpoints through Nginx. JWT access control and MySQL support the core workflows, while Gemini provides recommendations. The technical documentation also describes Docker Compose, JPA, rate limiting and caching.',
    flow:[
      {label:'React + Nginx',detail:'Customer, restaurant, delivery and administrator workflows'},
      {label:'Spring Boot',detail:'REST endpoints, business logic and JWT access control'},
      {label:'MySQL + Gemini',detail:'Persistent data and AI recommendations'},
    ],
    decisions:[
      {title:'Role-specific API design',text:'Built more than 35 REST APIs spanning customer, restaurant, delivery and administrator operations.'},
      {title:'AI as an application feature',text:'Integrated Gemini recommendations into the platform as part of the backend workflow.'},
      {title:'Consistent order workflows',text:'The documented order state machine defines eligible status transitions and uses database transactions for related writes.'},
      {title:'Repeatable local infrastructure',text:'Docker Compose connects the frontend, backend and MySQL services; GitHub Actions supports automated builds.'},
    ],
    outcome:'A backend project demonstrating Java, Spring Boot, role-specific access, REST API design, database migrations and integration with an AI service.',
    note:'Public repository and deployment links have not been provided.',
  },
  'lexguard-ai':{
    category:'Applied AI / Team hackathon',
    context:'Legal information retrieval',
    headline:'Grounding document review in relevant legal information.',
    summary:'LexGuard AI was a team hackathon project for PDF document analysis and risk visualization. My work included retrieving relevant Indian Penal Code sections to ground application suggestions.',
    stack:['Python','Flask','MySQL','SQLAlchemy','TF-IDF retrieval','Flask-Login','Chart.js'],
    challenge:'Document review can require locating supporting legal information in addition to processing the original document. A generic generated response may lack relevant supporting context.',
    approach:'The project README describes a Flask application using MySQL and SQLAlchemy, with TF-IDF retrieval over a legal corpus containing 51 IPC and special-law sections. The team included document risk analysis, role-based access and a Chart.js risk visualization.',
    flow:[
      {label:'PDF documents',detail:'Scan and extract information for review'},
      {label:'Retrieval',detail:'Rank relevant legal sections using TF-IDF'},
      {label:'Grounded suggestions',detail:'Use retrieved information as context for the review'},
    ],
    decisions:[
      {title:'Retrieve supporting context',text:'Use a small structured legal corpus and TF-IDF retrieval to surface relevant sections for review.'},
      {title:'Document-first workflow',text:'Start with the uploaded PDF and surface information related to the document being reviewed.'},
      {title:'Visual risk review',text:'The team included a risk heatmap to make areas of interest easier to identify.'},
    ],
    outcome:'A practical team project demonstrating retrieval-grounded legal information review. We presented a working prototype at GCC Converge 1.0 to industry experts, whose feedback highlighted the value of focusing on a single legal domain.',
    links:[{label:'Public hackathon repository',href:'https://github.com/Lekshman11/lexguard-ai'},{label:'Industry presentation',href:'https://www.linkedin.com/feed/update/urn:li:activity:7454058628682256384/'}],
    note:'Educational project. It does not provide legal advice. The legal corpus is a historical project dataset; this case study does not establish current law or legal accuracy. A related public hackathon repository is linked; its implementation may differ from the supplied documentation.',
  },
  equival:{
    category:'Full-stack / Internship',
    context:'Work On Progress · Jun–Jul 2026',
    headline:'Turning location-based data into property estimates.',
    summary:'EquiVal is a property-value estimator built during my one-month full-stack development internship at Work On Progress, from 3 June to 3 July 2026. It uses US ZIP-code market data to estimate property values.',
    stack:['Java','Spring Boot','React','MySQL','REST APIs'],
    challenge:'Users need a straightforward way to enter market-related information, request a property estimate and revisit earlier results. The application needs to connect a clear frontend experience with authenticated backend operations.',
    approach:'React provides the user-facing workflow, Spring Boot exposes the backend REST APIs and MySQL stores the application data. The application supports authentication and estimate history, age and layout adjustments, property-type modifiers and a ten-year illustrative forecast visualization.',
    flow:[
      {label:'React interface',detail:'Input, estimate display and history'},
      {label:'Spring Boot REST APIs',detail:'Authenticated application and estimation workflows'},
      {label:'MySQL',detail:'Persistent application and estimate data'},
    ],
    decisions:[
      {title:'Location-based market information',text:'Use US ZIP-code market data within the property estimation workflow.'},
      {title:'Authenticated user workflows',text:'Implement authentication and integrate user-specific estimate history.'},
      {title:'Frontend and backend integration',text:'Connect the React interface to REST APIs backed by a relational database.'},
    ],
    outcome:'The internship project demonstrates hands-on frontend and backend development, database integration, API design and application authentication.',
    links:[{label:'Source repository',href:'https://github.com/Lekshman11/PropertyEstimator'},{label:'Project announcement',href:'https://www.linkedin.com/feed/update/urn:li:activity:7456927762142875648/'}],
    note:'Public evaluation results and a live project link have not been provided. The project is an estimator, and this portfolio does not provide real property valuations.',
  },
  'policy-desk':{
    category:'Applied AI / Backend engineering',
    context:'Public repository · fictional company data',
    headline:'Answers grounded in authorized documents.',
    summary:'PolicyDesk combines internal policy question answering with cited, access-controlled retrieval and a helpdesk assistant that drafts tickets before human confirmation.',
    stack:['Python','FastAPI','RAG','SQLite','Docker'],
    challenge:'An internal assistant must respect access boundaries, show where answers came from, and avoid creating tickets without approval.',
    approach:'The application retrieves documents within permitted access, returns citations, and separates ticket drafting from confirmed ticket creation. The public repository includes seed scripts, evaluation, tests, a threat model and deployment documentation.',
    flow:[{label:'Question or request',detail:'Signed-in user asks about policy or requests assistance'},{label:'Access-controlled retrieval',detail:'Retrieve authorized policy documents and provide citations'},{label:'Answer or ticket draft',detail:'Human confirmation is needed before creation'}],
    decisions:[{title:'Permission-aware retrieval',text:'Limit document access before producing answers.'},{title:'Human confirmation',text:'Keep ticket drafting separate from creation.'},{title:'Evaluation and threat model',text:'The repository includes evaluation scripts, tests and security documentation.'}],
    outcome:'A public engineering demonstration with fictional company data and a reproducible local setup.',
    note:'The repository documents SQLite on a single server, per-process rate limiting and caching, and no SSO or MFA. Production deployment and evaluation metrics are not verified here.',
    links:[{label:'Source repository',href:'https://github.com/Lekshman11/policy-desk'}],
  },
  cloudvault:{
    category:'Cloud / Full-stack extension',
    context:'Local emulator tested · Cloud deployment unverified',
    headline:'Making cloud file management testable without a cloud bill.',
    summary:'CloudVault extends an existing open-source file uploader into a file management application with upload, listing, download and deletion. It supports a local GCS-compatible emulator and configuration for production Google Cloud Storage.',
    stack:['React','Vite','Python','Flask','Google Cloud Storage SDK','Docker','Gunicorn'],
    challenge:'Cloud file storage development can depend on active billing and cloud credentials. A local storage environment should enable testing the same application workflows without requiring production resources.',
    approach:'A React file manager calls Flask REST endpoints. The backend validates file types, size and filenames, then uses the Google Cloud Storage SDK with either a local emulator or a configured GCS bucket. Docker volumes preserve local emulator data.',
    flow:[
      {label:'React interface',detail:'Upload, list, download and delete files'},
      {label:'Flask REST API',detail:'Validation, storage access and download proxy'},
      {label:'Storage adapter',detail:'Local GCS-compatible emulator or Google Cloud Storage'},
    ],
    decisions:[
      {title:'Dual storage modes',text:'Switch between the local emulator and production storage through environment configuration.'},
      {title:'File handling safeguards',text:'Use server-side extension and size validation, UUID-prefixed sanitized filenames, and backend download handling.'},
      {title:'Containerized development',text:'Use Docker and persistent volumes for the emulator, with a Gunicorn-based deployment configuration.'},
    ],
    outcome:'The supplied README reports successful end-to-end testing using the local emulator. It explicitly states that production Google Cloud deployment has not been verified.',
    links:[{label:'Original open-source project (attribution)',href:'https://github.com/kdrd004/cloud-file-uploader'}],
    note:'Based on Cloud File Uploader by kdrd004; CloudVault extends that project. A public repository for this extension has not been provided.',
  },
};

export function getCaseStudy(slug: string) {
  const project = projects.find(p => p.slug === slug);
  const study = caseStudies[slug];
  return project && study ? {project, study} : undefined;
}
