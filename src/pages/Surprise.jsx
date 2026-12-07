import { useState } from 'react'
import { motion } from 'framer-motion'
import { Gift, Sparkles } from 'lucide-react'
import { content } from '../data/content'
import { Confetti } from '../components/Decor'
import { PageNav } from '../components/Layout'
export default function Surprise(){const [open,setOpen]=useState(false)
 return <section className="center-page surprise-page"><p className="eyebrow">one last little thing</p><h1>The Final Surprise</h1><p className="script-line">A little gift waiting for you</p><button className={`gift-stage ${open?'gift-open':''}`} onClick={()=>setOpen(v=>!v)} aria-label="Open the gift"><motion.div className="gift-box" animate={open?{y:8,rotate:0}:{y:[0,-5,0]}} transition={{duration:2,repeat:open?0:Infinity}}><div className="gift-lid"><span/></div><div className="gift-body"><span className="gift-ribbon-v"/><span className="gift-ribbon-h"/></div><div className="gift-bow">♡</div></motion.div><span className="gift-caption">{open?'Your surprise is here!':'Tap to open your gift'}</span></button>{open&&<motion.div className="final-message" initial={{opacity:0,scale:.85,y:15}} animate={{opacity:1,scale:1,y:0}}><Sparkles size={20}/><h2>For my favourite person</h2><p>{content.finalMessage}</p><span>With love, always ♥</span></motion.div>}<Confetti active={open}/><PageNav prev={{to:'/letter',label:'Read the letter'}} next={{to:'/',label:'Start again'}}/></section>}
