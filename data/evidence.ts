export const evidence: Record<string,{category:string[];status:string;highlights:string[]}> = {
 muraicare:{category:['Full-stack','Backend'],status:'Clinic workflow',highlights:['Transactional token allocation and role-based access','Bilingual voice announcements and public queue display']},
 'smartfood-ai':{category:['Backend','Applied AI','Full-stack'],status:'Backend project',highlights:['35+ documented REST APIs across four roles','JWT access control and Gemini recommendations']},
 equival:{category:['Full-stack','Backend'],status:'Internship project',highlights:['ZIP-code market data and property modifiers','Authenticated estimates and history']},
 'policy-desk':{category:['Applied AI','Backend'],status:'Public source',highlights:['Access-controlled RAG with cited answers','Human-confirmed ticket triage and evaluation scripts']},
 'lexguard-ai':{category:['Applied AI'],status:'Team hackathon',highlights:['Legal information retrieval and document review','Risk visualization and retrieval-grounded suggestions']},
 cloudvault:{category:['Cloud','Full-stack'],status:'Local emulator tested',highlights:['File validation and storage CRUD','GCS-compatible emulator and attributed extension']},
};
export const featured = ['muraicare','smartfood-ai','policy-desk'];
export const credentials: {name:string;issuer:string;date:string;score:string;href?:string}[] = [
 {name:'Google Cloud Computing Foundations Certificate',issuer:'Google Cloud',date:'2026',score:'',href:'https://www.linkedin.com/feed/update/urn:li:activity:7507671453585010688/'},
 {name:'Java Business Application Training',issuer:'EduPyramids, SINE, IIT Bombay · Spoken Tutorial',date:'Jun 2026',score:'95%'},
 {name:'RDBMS PostgreSQL Training',issuer:'EduPyramids, SINE, IIT Bombay · Spoken Tutorial',date:'Jun 2025',score:'97.50%'},
 {name:'SQL and Relational Databases 101',issuer:'IBM SkillsBuild',date:'May 2026',score:''},
 {name:'Java Training',issuer:'EduPyramids, SINE, IIT Bombay · Spoken Tutorial',date:'Dec 2025',score:'87.50%'},
 {name:'EF SET English Certificate',issuer:'EF SET',date:'2025',score:'C1 · 63/100',href:'https://www.linkedin.com/feed/update/urn:li:activity:7375573383599575040/'},
];
export const capabilities = [
 {title:'Backend engineering',text:'Java, Spring Boot, REST API design, JWT authentication and application state.',project:'SmartFood AI',slug:'smartfood-ai'},
 {title:'Data & reliability',text:'PostgreSQL, MySQL, database transactions, access rules and consistent workflows.',project:'MuraiCare',slug:'muraicare'},
 {title:'Applied AI',text:'Retrieval, grounded answers, permission-aware policy Q&A and human confirmation.',project:'PolicyDesk',slug:'policy-desk'},
 {title:'Full-stack delivery',text:'React, TypeScript, frontend/backend integration, Docker-based development.',project:'EquiVal',slug:'equival'},
];
