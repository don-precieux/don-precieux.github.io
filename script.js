// Portfolio Don-Précieux — menu, animations, FR/EN
const EN = {
skip:"Skip to content",nav_about:"About",nav_skills:"Skills",nav_projects:"Projects",nav_certs:"Certificates",nav_journey:"Journey",nav_contact:"Contact me ↗",
hero_eyebrow:"● ARTIFICIAL INTELLIGENCE · DATA SCIENCE · BENIN",
hero_role:"First-year Bachelor's student in Artificial Intelligence at IFRI (UAC) — Future data scientist",
hero_motto:"Turning data into useful solutions.",
hero_copy:"I am building, step by step, a profile in data science and artificial intelligence, through concrete projects, constant curiosity and a clear ambition: to learn, create and make an impact.",
live1t:"Artificial intelligence in practice",live1p:"WhatsApp assistant for shopkeepers, with real Gemini AI connected",live2t:"Websites for businesses — 50,000 FCFA",live2p:"Half upfront, half on delivery · mockup first, you approve",btn_projects:"View my projects ↓",btn_cv:"My CV ↗",btn_cv_pdf:"Download my CV (PDF) ↓",
stat1_v:"100,000",stat1_l:"telecom customers analysed",stat2_v:"AUC 0.692",stat2_l:"HistGradientBoosting model",stat3_v:"2 certificates",stat3_l:"Kaggle Learn · Sept. 2026",stat4_v:"GCI World 2026",stat4_l:"completed · Tokyo / JICA",
portrait_caption:"Year 1 Artificial Intelligence · IFRI (UAC)",
about_kicker:"01 · ABOUT ME",about_title:"An ambition built through practice.",
about_p1:"I am <strong>Don-Précieux KOUSSEDOH</strong>, a first-year Bachelor's student in Artificial Intelligence at IFRI (University of Abomey-Calavi), in Benin.",
about_p2:"I train in data science through practice: published projects, certificates and international programmes. I completed GCI World 2026 September, an online data science and AI programme of the Matsuo-Iwasawa Laboratory at the University of Tokyo, supported by JICA.",
about_p3:"My goal: to become a data scientist and pursue a Master's in AI and data abroad with a fully funded scholarship (Europe, Asia or South Africa).",
q1t:"Curious",q1p:"I love understanding how things work and exploring new ideas.",q2t:"Persistent",q2p:"I search, try, correct and improve until I find a solution.",q3t:"Ambitious",q3p:"I aim for a strong international path in data science and artificial intelligence.",
skills_kicker:"02 · SKILLS",skills_title:"Solid foundations, steadily growing.",skills_intro:"My current skills, developed through practice, certificates and published projects.",
sk1t:"Programming",sk1main:"Python (Kaggle certified)",sk1a:"C language (in progress at IFRI)",sk2t:"Data analysis",sk3t:"Artificial intelligence",sk4t:"Tools",sk5t:"Languages",lang_fr:"French",lang_fr_l:"Native language",lang_en:"English",lang_en_l:"Improving",
proj_kicker:"03 · PROJECTS",proj_title:"Learning by creating, proving by delivering.",proj_intro:"Six projects that show my journey: artificial intelligence, an international programme, a dashboard, certificates, an AI assistant and websites for businesses.",
p1_big:"100,000",p1_big_l:"telecom customers",p1_chip:"20% most at risk",
p1_meta:"01 / 06 · GCI WORLD 2026 FINAL PROJECT · UNIVERSITY OF TOKYO / JICA",
p1_title:"The Silent Disengagement — detecting telecom customers who drift away in silence",
p1_desc:"GCI World 2026 final project (University of Tokyo / JICA), report submitted and published. From 100,000 telecom customers, a HistGradientBoosting model (AUC 0.692) identifies the 20% of customers most at risk, with a reading of the Beninese market: MTN, Moov, Celtiis and mobile money.",
p1_a:"100,000 telecom customers",p1_b:"HistGradientBoosting · AUC 0.692",sk_git:"Git and GitHub",p1_c:"20% of customers most at risk",p1_link:"View the project on GitHub ↗",
p2_big_l:"Revenue · Sales · Stock",p2_meta:"02 / 06 · DASHBOARD · GOOGLE SHEETS",p2_title:"Shop management dashboard",
p2_desc:"A business management dashboard built in Google Sheets, with automated tracking of revenue, sales, orders and stock. This project taught me to turn raw data into indicators that help decision-making.",
p2_a:"Revenue tracking",p2_b:"Order and stock management",p2_c:"Visual indicators for decisions",p2_tag:"Data analysis",p2_link1:"View the dashboard ↗",p2_link2:"View the shop ↗",
p3_meta:"03 / 06 · CERTIFICATE COURSE · KAGGLE LEARN",p3_title:"Kaggle certificates in Python and programming",
p3_desc:"Two Kaggle Learn courses completed in September 2026: Python (17 September 2026) and Intro to Programming (4 September 2026), with official certificates verifiable online.",
p3_a:"Python — Kaggle certificate, 17 September 2026",p3_b:"Intro to Programming — Kaggle certificate, 4 September 2026",p3_c:"Hands-on exercises and online validation",p3_tag:"Programming",p3_link1:"Official Python certificate ↗",p3_link2:"Official Intro to Programming certificate ↗",
p4_meta:"04 / 06 · INTERNATIONAL PROGRAMME · DATA SCIENCE & AI",p4_title:"GCI World 2026 September — University of Tokyo / JICA",
p4_desc:"GCI World 2026 September completed: an online data science and AI programme of the Matsuo-Iwasawa Laboratory at the University of Tokyo, supported by JICA. Final report submitted, attendance validated and project published. Certificate pending.",
p4_a:"Programme completed in December 2026",p4_b:"Report submitted and attendance validated",p4_c:"Final project published on GitHub",p4_d:"Certificate pending",p4_tag:"Artificial intelligence",p4_tag2:"International programme",
cert_kicker:"04 · CERTIFICATES",cert_title:"Concrete proof of progress.",cert_intro:"Two Kaggle Learn certificates earned in September 2026, verifiable through their official links.",
c1_status:"KAGGLE LEARN · 17 SEPTEMBER 2026",c1_desc:"Official Kaggle Learn certificate, verifiable online.",c2_status:"KAGGLE LEARN · 4 SEPTEMBER 2026",c2_desc:"Official Kaggle Learn certificate, verifiable online.",
journey_kicker:"05 · MILESTONES & DISTINCTIONS",journey_title:"The road so far, and the road ahead.",
t1_type:"PARTICIPATION",t1_title:"IOAI — AI Olympiad",t1_desc:"Past participation in the IOAI, a first experience of an international artificial intelligence competition.",
t2_date:"SEPT. 2026",t2_type:"KAGGLE CERTIFICATES",t2_title:"Kaggle certificates earned",
t2_desc:"<a href=\"https://www.kaggle.com/learn/certification/mmbestksd/intro-to-programming\" target=\"_blank\" rel=\"noopener noreferrer\">Intro to Programming</a> on 4 September 2026 and <a href=\"https://www.kaggle.com/learn/certification/mmbestksd/python\" target=\"_blank\" rel=\"noopener noreferrer\">Python</a> on 17 September 2026, official Kaggle Learn certificates.",
t3_date:"DEC. 2026",t3_type:"GCI WORLD COMPLETED",t3_title:"GCI World 2026 completed",
t3_desc:"Programme of the Matsuo-Iwasawa Laboratory at the University of Tokyo, supported by JICA: report submitted, attendance validated and <a href=\"https://github.com/don-precieux/telecom-churn-silent-disengagement\" target=\"_blank\" rel=\"noopener noreferrer\">project published</a>. Certificate pending.",
t4_date:"IN PROGRESS",t4_type:"UNIVERSITY STUDIES",t4_title:"Year 1 Artificial Intelligence at IFRI",t4_desc:"Studies in progress at IFRI, University of Abomey-Calavi (UAC), Benin.",
t5_date:"GOAL",t5_type:"MASTER'S ABROAD",t5_title:"Master's in AI and data abroad",t5_desc:"Pursue a Master's in AI and data abroad with a fully funded scholarship (Europe, Asia or South Africa).",
contact_kicker:"06 · CONTACT",contact_title:"Let's build what comes next, together.",
contact_copy:"Do you have a project, a training opportunity, an internship, or simply an idea to discuss around data and AI? Write to me — I reply with pleasure.",
link_cv:"My CV ↗",footer_role:"First-year Bachelor's student in Artificial Intelligence at IFRI (UAC) — Future data scientist",footer_motto:"Turning data into useful solutions.",sk3_gemini:"Generative AI (Gemini)",
p5_big_l:"Merchant assistant",p5_meta:"05 / 06 · ARTIFICIAL INTELLIGENCE · WHATSAPP ASSISTANT",
p5_title:"WhatsApp assistant for merchants, with real Gemini AI",
p5_desc:"An assistant that helps merchants track their sales: the merchant writes in simple French, and the Gemini AI connected to the project turns the sentence into structured data for the dashboard. This is my practical proof that I work in artificial intelligence, not only in theory.",
p5_a:"Real Gemini AI connected to the project",p5_b:"Simple French sentence → structured data",p5_c:"Designed for merchants in French-speaking Africa",p5_tag:"Artificial intelligence",p5_link:"View the assistant ↗",
p6_chip:"Launch price",p6_meta:"06 / 06 · WEBSITES FOR BUSINESSES · DONNOVAX",
p6_title:"Websites for businesses — DonNovaX",p6_motto:"DonNovaX — Turning data into useful solutions.",
p6_desc:"I build websites for businesses in French-speaking Africa: products, prices, opening hours and a WhatsApp button to order. Launch price: 50,000 FCFA, half before, half on delivery, mockup first and you approve before publishing.",
p6_a:"All businesses: shop, restaurant, salon, bakery, services",p6_b:"50,000 FCFA, half before, half on delivery",p6_c:"Example mockup: Maison Soleil bakery",p6_tag:"Websites",p6_tag2:"French-speaking Africa",p6_link1:"View DonNovaX ↗",p6_link2:"View the Maison Soleil mockup ↗",
back_top:"Back to top ↑",ioai_caption:"IOAI 2025, competition hall, Beijing",gci_caption:"GCI World 2026, The Silent Disengagement project, report submitted, certificate pending",ioai_alt:"IOAI 2025, competition hall, Beijing",gci_alt:"First slide of The Silent Disengagement project, GCI World 2026",kaggle_python_alt:"Kaggle Learn Python certificate of Don-Précieux Missimahu KOUSSEDOH",kaggle_intro_alt:"Kaggle Learn Intro to Programming certificate of Don-Précieux Missimahu KOUSSEDOH"
};
const META={fr:{title:"Don-Précieux Missimahu KOUSSEDOH — Étudiant IA & Futur Data Scientist",desc:"Portfolio de Don-Précieux Missimahu KOUSSEDOH, étudiant en Licence 1 Intelligence Artificielle à l'IFRI (UAC), futur data scientist. Projet GCI World 2026 Université de Tokyo / JICA, certificats Kaggle Python."},en:{title:"Don-Précieux Missimahu KOUSSEDOH — AI Student & Future Data Scientist",desc:"Portfolio of Don-Précieux Missimahu KOUSSEDOH, first-year Artificial Intelligence student at IFRI (UAC), future data scientist. GCI World 2026 project, University of Tokyo / JICA, Kaggle Python certificates."}};
const nodes=[...document.querySelectorAll('[data-i18n]')];const altNodes=[...document.querySelectorAll('[data-i18n-alt]')];const FR_ALT={};altNodes.forEach(n=>{FR_ALT[n.dataset.i18nAlt]=n.alt});
const FR={};nodes.forEach(n=>{FR[n.dataset.i18n]=n.innerHTML});
function setLang(lang){
  const dict=lang==='en'?EN:FR;
  nodes.forEach(n=>{const v=dict[n.dataset.i18n];if(v!==undefined)n.innerHTML=v});altNodes.forEach(n=>{const v=dict[n.dataset.i18nAlt];n.alt=(lang==='en'&&v!==undefined)?v:(FR_ALT[n.dataset.i18nAlt]||n.alt)});
  document.documentElement.lang=lang;
  document.title=META[lang].title;
  const m=document.querySelector('meta[name="description"]');if(m)m.setAttribute('content',META[lang].desc);
  document.querySelectorAll('.lang-btn').forEach(b=>{const on=b.dataset.lang===lang;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on))});
  document.querySelectorAll('a[href^="cv.html"]').forEach(a=>{a.setAttribute('href',lang==='en'?'cv.html?lang=en':'cv.html')});
  const cvPdf=document.getElementById('cv-pdf');if(cvPdf)cvPdf.setAttribute('href',lang==='en'?'CV-Don-Precieux-KOUSSEDOH-EN.pdf':'CV-Don-Precieux-KOUSSEDOH-FR.pdf');
  try{localStorage.setItem('portfolio-lang',lang)}catch(e){}
  const url=new URL(location.href);if(lang==='en')url.searchParams.set('lang','en');else url.searchParams.delete('lang');history.replaceState(null,'',url);
}
document.querySelectorAll('.lang-btn').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
const param=new URLSearchParams(location.search).get('lang');
let saved=null;try{saved=localStorage.getItem('portfolio-lang')}catch(e){}
setLang(param==='en'||param==='fr'?param:(saved==='en'?'en':'fr'));
const menuToggle=document.querySelector('.menu-toggle');
const navigation=document.querySelector('.navigation');
if(menuToggle&&navigation){
  menuToggle.addEventListener('click',()=>{const open=navigation.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open))});
  navigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navigation.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}));
}
const year=document.querySelector('#annee');if(year)year.textContent=String(new Date().getFullYear());
const revealEls=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}})},{threshold:.12});revealEls.forEach(el=>io.observe(el))}else{revealEls.forEach(el=>el.classList.add('is-visible'))}
