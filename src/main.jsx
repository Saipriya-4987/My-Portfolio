import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {motion,MotionConfig} from 'framer-motion'
import {links,skills,jobs,projects,strengths,areas} from './data'
import './style.css'
const Section=({id,title,children})=><motion.section id={id} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.05}}><h2>{title}</h2>{children}</motion.section>
const Tags=({items})=><ul className="tags">{items.map(t=><li key={t}>{t}</li>)}</ul>
const Out=({href,children,...p})=><a href={href} target="_blank" rel="noreferrer" {...p}>{children}</a>
const roles=['Full Stack Developer','Native Telugu Speaker','AI Data Contributor','AI/ML Enthusiast']
function Typing(){
 const [s,set]=useState({i:0,n:0,del:false})
 useEffect(()=>{const w=roles[s.i]
  const t=setTimeout(()=>set(!s.del&&s.n===w.length?{...s,del:true}:s.del&&s.n===0?{i:(s.i+1)%roles.length,n:0,del:false}:{...s,n:s.n+(s.del?-1:1)}),!s.del&&s.n===w.length?1600:s.del?35:70)
  return()=>clearTimeout(t)},[s])
 return <p className="typing" aria-label={roles.join(', ')}><span aria-hidden="true">{roles[s.i].slice(0,s.n)}<i/></span></p>}
const glyphs=['తెలుగు','</>','AI','అ','{ }','భాష']
function Orbit(){return <div className="orbit" aria-hidden="true">
 <motion.strong animate={{y:[0,-8,0]}} transition={{duration:6,repeat:Infinity}}>తె</motion.strong>
 {glyphs.map((g,i)=><span key={g} style={{'--a':`${i*60}deg`}}><b style={{'--a':`${i*60}deg`}}>{g}</b></span>)}</div>}
function Contact(){
 const send=e=>{e.preventDefault();const f=new FormData(e.target)
  location.href=`mailto:${links.email}?subject=${encodeURIComponent('Portfolio enquiry from '+f.get('name'))}&body=${encodeURIComponent(f.get('msg'))}`}
 return <form className="card" onSubmit={send}><label>Your name<input name="name" required/></label><label>Message<textarea name="msg" rows="5" required/></label>
 <button className="btn main">Open in email app</button><small>This opens a draft in your email app. Send it from there.</small></form>}
function App(){return <MotionConfig reducedMotion="user">
<nav><a href="#top">Saipriya</a><div>{['about','telugu','skills','experience','projects','contact'].map(x=><a key={x} href={'#'+x}>{x[0].toUpperCase()+x.slice(1)}</a>)}</div></nav>
<main id="top">
<header className="hero"><div>
 <h1>Saipriya Parimalla</h1><h3>Software Developer | Telugu Language Specialist | AI Data Contributor</h3><Typing/>
 <p className="lead">Bridging technology, language and artificial intelligence.</p>
 <p>Computer Science graduate specializing in AI and Machine Learning, with hands-on full-stack development experience and a native command of Telugu. Interested in contributing to AI through language data, linguistic evaluation, data annotation and technology-driven solutions.</p>
 <div className="row"><Out className="btn main" href={links.resume}>View my resume</Out><a className="btn" href={links.resume} download>Download resume</a><a className="btn" href="#projects">Explore my work</a><a className="btn" href="#contact">Contact me</a></div>
 <div className="row"><Out href={links.linkedin}>LinkedIn</Out><Out href={links.github}>GitHub</Out></div></div><Orbit/></header>
<Section id="about" title="About me"><p>I completed a B.Tech in Computer Science and Engineering (AI and ML) in 2026 with a 77% aggregate. Through internships in a real-time community platform and a healthcare startup, I have worked on React interfaces, APIs, databases and product launches.</p><p>I am interested in how AI handles language. As a native Telugu speaker, I want to help make language technology sound right to the people who use it.</p></Section>
<Section id="telugu" title="Telugu Language & Linguistic Expertise">
 <div className="card telugu"><motion.div className="script" lang="te" animate={{backgroundPosition:['0%','200%']}} transition={{duration:12,repeat:Infinity,ease:'linear'}}>తెలుగు</motion.div>
 <div><h3>Native Telugu speaker</h3><ul>{strengths.map(x=><li key={x}>{x}</li>)}</ul></div></div>
 <h3>Where I would like to contribute</h3><p>These are areas of interest, not previous professional roles.</p><Tags items={areas}/></Section>
<Section id="skills" title="Technical skills"><div className="grid">{Object.entries(skills).map(([k,v])=><div className="card" key={k}><h3>{k}</h3><Tags items={v}/></div>)}</div></Section>
<Section id="experience" title="Experience"><div className="timeline">{jobs.map(j=><article className="card" key={j.co}><h3>{j.co}</h3><p><b>{j.role}</b><br/>{j.when}<br/>{j.about}</p><ul>{j.points.map(x=><li key={x}>{x}</li>)}</ul><Tags items={j.tech}/></article>)}</div></Section>
<Section id="projects" title="Projects"><div className="grid">{projects.map(p=><motion.article whileHover={{y:-6}} className="card" key={p.name}><h3>{p.name}</h3><p><b>{p.sub}</b></p><p>{p.text}</p><p><small>{p.tech}</small></p><div className="row"><Out href={p.code}>GitHub code</Out>{p.live&&<Out href={p.live}>Live site</Out>}</div></motion.article>)}</div></Section>
<Section id="education" title="Education and achievements"><div className="card"><h3>B.Tech, Computer Science and Engineering (AI & ML)</h3><p>Sumathi Reddy Institute of Technology for Women, 2022 – 2026<br/>Aggregate: 77% (CGPA 8.35)</p><ul><li>TCS CodeVita Season 13: global rank 9391 among 146,000+ participants</li><li><Out href="https://smartinterviews.in/certificate/a7abf5a1">Smart Interviews Silver certification, Data Structures and Algorithms (Intermediate)</Out></li></ul></div></Section>
<Section id="languages" title="Languages"><div className="grid"><div className="card"><h3>Telugu</h3><p>Native</p></div><div className="card"><h3>English</h3><p>Fluent in reading and comprehension</p></div></div></Section>
<Section id="contact" title="Contact me"><p><a href={'mailto:'+links.email}>{links.email}</a></p><div className="row"><Out href={links.linkedin}>LinkedIn</Out><Out href={links.github}>GitHub</Out><Out href={links.leetcode}>LeetCode</Out></div><Contact/></Section>
</main></MotionConfig>}
createRoot(document.getElementById('root')).render(<App/>)
