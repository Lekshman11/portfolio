from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pathlib import Path
import sys
base=Path(__file__).resolve().parents[1]
pdfmetrics.registerFont(TTFont('Inter',str(base/'public/assets/inter-regular.ttf')))
pdfmetrics.registerFont(TTFont('Inter-Bold',str(base/'public/assets/inter-bold.ttf')))
pdfmetrics.registerFontFamily('Inter',normal='Inter',bold='Inter-Bold')
ink=colors.HexColor('#242522'); muted=colors.HexColor('#404643')
styles={
'name':ParagraphStyle('name',fontName='Inter-Bold',fontSize=23,leading=26,textColor=ink,spaceAfter=2),
'role':ParagraphStyle('role',fontName='Inter-Bold',fontSize=10.8,leading=14,textColor=ink,spaceAfter=4),
'links':ParagraphStyle('links',fontName='Inter',fontSize=9,leading=12,textColor=muted,spaceAfter=6),
'heading':ParagraphStyle('heading',fontName='Inter-Bold',fontSize=11,leading=14,textColor=ink,spaceAfter=2),
'body':ParagraphStyle('body',fontName='Inter',fontSize=9.7,leading=13.5,textColor=ink,spaceAfter=3),
'item':ParagraphStyle('item',fontName='Inter-Bold',fontSize=10.1,leading=13.5,textColor=ink,spaceBefore=3,spaceAfter=2),
'bullet':ParagraphStyle('bullet',fontName='Inter',fontSize=9.7,leading=13.2,leftIndent=10,firstLineIndent=-10,textColor=ink,spaceAfter=2),
}
story=[]
def p(t,s='body'):story.append(Paragraph(t,styles[s]))
def head(t):
    story.append(Spacer(1,5))
    cell=Table([[Paragraph(t.upper(),styles['heading'])]],colWidths=[A4[0]-92])
    cell.setStyle(TableStyle([('LINEBELOW',(0,0),(-1,-1),0.65,colors.HexColor('#91978e')),('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),0),('TOPPADDING',(0,0),(-1,-1),0),('BOTTOMPADDING',(0,0),(-1,-1),2)]))
    story.append(cell);story.append(Spacer(1,4))
def bullet(t):p('• '+t,'bullet')
p('LEKSHMAN S.','name')
p('Software Engineering | Java Backend | Full-Stack &amp; Applied AI','role')
p('Trichy, Tamil Nadu, India  ·  <link href="mailto:senthillakshman11@gmail.com">senthillakshman11@gmail.com</link><br/><link href="https://github.com/Lekshman11">github.com/Lekshman11</link>  ·  <link href="https://www.linkedin.com/in/lekshman-s/">linkedin.com/in/lekshman-s</link>','links')
p('B.Tech AI &amp; Data Science student graduating in 2027, building Java backend and React applications, relational database workflows and retrieval-augmented AI systems.')
head('Education')
p('<b>J.J. College of Engineering and Technology, Trichy</b> | 2023–2027<br/>B.Tech, Artificial Intelligence and Data Science | CGPA: 8.33/10')
head('Technical skills')
p('<b>Languages:</b> Java, Python, TypeScript, JavaScript, SQL<br/><b>Frameworks:</b> Spring Boot, Spring Security, React, Flask, FastAPI, REST APIs<br/><b>Data &amp; tools:</b> MySQL, PostgreSQL, Supabase, Git, Docker, GitHub Actions<br/><b>Applied AI:</b> Retrieval-augmented generation, Gemini API, TF-IDF retrieval')
head('Experience')
p('Work On Progress — Full Stack Development Intern | Jun–Jul 2026','item')
bullet('Built EquiVal using React, Spring Boot and MySQL, integrating ZIP-code market data, property modifiers, JWT authentication and estimate history.')
bullet('Integrated property estimation APIs and a 10-year forecast visualization. <link href="https://github.com/Lekshman11/PropertyEstimator"><u>Repository</u></link>')
head('Selected projects')
p('MuraiCare | React, TypeScript, Supabase, PostgreSQL','item')
bullet('Built a clinic queue system with reception and doctor workflows, transactional token allocation, role-based access and bilingual voice announcements.')
bullet('Used database RPCs and row-level security to manage queue state and access. <link href="https://github.com/Lekshman11/clinic-queue-system"><u>Repository</u></link>')
p('SmartFood AI | Java, Spring Boot, MySQL, React, Gemini API','item')
bullet('Developed 35+ documented REST APIs for customer, restaurant, delivery and administrator workflows with JWT access control and AI-powered recommendations.')
bullet('Designed order state transitions and containerized local services with Docker Compose; documented CI workflows.')
p('PolicyDesk | Python, FastAPI, RAG, SQLite','item')
bullet('Developed an internal policy Q&amp;A and helpdesk assistant with access-controlled retrieval, cited answers and human-confirmed ticket creation.')
bullet('Repository includes test and evaluation scripts, architecture documentation and a threat model using fictional data. <link href="https://github.com/Lekshman11/policy-desk"><u>Repository</u></link>')
head('Leadership &amp; achievements')
bullet('<b>President, AI &amp; DS Department</b> (Apr 2025–present): coordinated student activities and helped organize AIROX 2026, a national-level symposium with nine events.')
bullet('<b>Placement Cell Student Coordinator</b> (Aug 2025–Oct 2026): supported campus drives, interview scheduling, recruiter communication and eligibility screening.')
bullet('Presented LexGuard AI prototype to industry experts at GCC Converge 1.0; solved 200+ LeetCode problems and earned the 2026 50 Days Badge.')
head('Selected training')
p('<b>Google Cloud:</b> Computing Foundations Certificate (2026). <b>IBM SkillsBuild:</b> SQL and Relational Databases 101 (2026).<br/><b>EduPyramids, SINE, IIT Bombay (Spoken Tutorial):</b> Java Business Application (95%); PostgreSQL (97.50%). <b>EF SET:</b> C1 Advanced (63/100).')
out=Path(sys.argv[1]) if len(sys.argv)>1 else base/'public/assets/Lekshman_S_Resume.pdf'
doc=SimpleDocTemplate(str(out),pagesize=A4,rightMargin=40,leftMargin=40,topMargin=32,bottomMargin=30,title='Lekshman S. | Software Engineering Resume',author='Lekshman S.')
doc.build(story)
