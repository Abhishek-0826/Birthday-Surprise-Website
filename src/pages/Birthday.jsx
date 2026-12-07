import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cake, PartyPopper, Flame, Sparkles } from 'lucide-react'
import { content } from '../data/content'
import { Confetti } from '../components/Decor'
import { PageNav } from '../components/Layout'
export default function Birthday(){const [lit,setLit]=useState(true),[celebrate,setCelebrate]=useState(false)
 return <section className="content-page birthday-page"><p className="eyebrow">today is all about you</p><h1>{content.birthdayTitle}</h1><p className="script-line">Today the whole world celebrates you</p>
 <div className="cake-card"><button className="cake-interaction" onClick={()=>{setLit(v=>!v);setCelebrate(true)}} aria-label="Blow out or light the candles"><div className="candles">{[0,1,2].map(i=><span key={i} className="candle"><i className={lit?'flame':'flame off'}/></span>)}</div><div className="cake-top">♡ ♡ ♡</div><div className="cake-layer layer-one"/><div className="cake-layer layer-two"/><div className="cake-plate"/></button><p className="cake-hint"><Cake size={14}/> {lit?'Tap the cake to make a wish':'Tap again to relight the candles'}</p></div>
 <p className="birthday-wish">{content.birthdayWish}</p><div className="feature-row"><article><span>♡</span><b>Endless joy</b><p>May your heart always be full of happiness.</p></article><article><span>✿</span><b>Incredible love</b><p>You deserve all the beautiful things.</p></article><article><span>✧</span><b>Magical adventures</b><p>May every dream find its way to you.</p></article></div>
 <button className="btn btn-soft" onClick={()=>setCelebrate(true)}><PartyPopper size={15}/> Celebrate again</button><Confetti active={celebrate}/><PageNav prev={{to:'/',label:'Back'}} next={{to:'/memories',label:'Our memories'}}/></section>}
