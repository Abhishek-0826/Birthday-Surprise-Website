import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { content } from '../data/content'
import { PageNav } from '../components/Layout'
export default function Story(){return <section className="content-page story-page"><p className="eyebrow">a journey made of little moments</p><h1>Our Love Story</h1><p className="script-line">And every chapter is my favourite</p><div className="timeline">{content.story.map((s,i)=><motion.article initial={{opacity:0,x:i%2?-25:25}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.3}} transition={{duration:.5}} className={`timeline-item ${i%2?'right':''}`} key={s.title}><div className="timeline-dot"><Heart size={13} fill="currentColor"/></div><div className="timeline-card"><small>{s.date}</small><h3>{s.title}</h3><p>{s.text}</p><span>♡</span></div></motion.article>)}</div><PageNav prev={{to:'/memories',label:'Memories'}} next={{to:'/letter',label:'A letter for you'}}/></section>}
