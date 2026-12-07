import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
export function FloatingHearts() {
  const [hearts] = useState(() => Array.from({ length: 16 }, (_, i) => ({ id:i, left: `${(i*67)%100}%`, delay:(i%7)*1.2, duration:10+(i%5)*2, size:12+(i%4)*5 })))
  return <div className="hearts-layer" aria-hidden="true">{hearts.map(h => <motion.span key={h.id} className="float-heart" style={{left:h.left,fontSize:h.size}} initial={{y:'105vh',opacity:0}} animate={{y:'-12vh',opacity:[0,.5,.45,0]}} transition={{duration:h.duration,delay:h.delay,repeat:Infinity,ease:'linear'}}>♥</motion.span>)}</div>
}
export function Confetti({ active }) {
  if (!active) return null
  return <div className="confetti-layer" aria-hidden="true">{Array.from({length:75},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${(i%15)*.08}s`,transform:`rotate(${i*29}deg)`}}/>)}</div>
}
