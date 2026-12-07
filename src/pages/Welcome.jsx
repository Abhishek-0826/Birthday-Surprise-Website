import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { content } from '../data/content'
export default function Welcome(){return <section className="center-page welcome-page"><motion.div className="welcome-orb" animate={{scale:[1,1.06,1],rotate:[0,4,0]}} transition={{duration:5,repeat:Infinity}}><span>♡</span></motion.div><p className="eyebrow"><Sparkles size={13}/> a little surprise for you</p><h1>{content.welcomeTitle} <span>♥</span></h1><p className="script-line">You make every day feel magical</p><p className="intro-copy">{content.welcomeText}</p><Link to="/birthday" className="btn btn-primary">Open your surprise <span>♡</span></Link><p className="tiny-note">made with love, just for you</p></section>}
