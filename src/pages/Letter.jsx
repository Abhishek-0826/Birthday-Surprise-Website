import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Heart } from 'lucide-react'
import { content } from '../data/content'
import { PageNav } from '../components/Layout'
export default function Letter(){const [open,setOpen]=useState(false),[typed,setTyped]=useState('')
 useEffect(()=>{if(!open){setTyped('');return}let i=0;const timer=setInterval(()=>{i++;setTyped(content.letter.slice(0,i));if(i>=content.letter.length)clearInterval(timer)},24);return()=>clearInterval(timer)},[open])
 return <section className="center-page letter-page"><p className="eyebrow">a few words from my heart</p><h1>A Letter For You</h1><p className="script-line">Something I wanted you to know</p><motion.button className={`envelope ${open?'opened':''}`} whileHover={{y:-4}} onClick={()=>setOpen(v=>!v)} aria-label={open?'Close letter':'Open letter'}><div className="envelope-flap"/><div className="envelope-paper"><Heart fill="currentColor"/><span>{open?'With love':'A letter for you'}</span></div><div className="envelope-seal"><Heart size={20} fill="currentColor"/></div></motion.button><button className="btn btn-primary" onClick={()=>setOpen(v=>!v)}><Mail size={15}/>{open?'Fold the letter':'Open my little letter'}</button>{open&&<motion.article className="letter-content" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><p>{typed}<span className="cursor">|</span></p></motion.article>}<PageNav prev={{to:'/story',label:'Love story'}} next={{to:'/surprise',label:'Final surprise'}}/></section>}
