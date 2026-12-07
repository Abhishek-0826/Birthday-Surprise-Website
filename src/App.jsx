import { Routes, Route } from 'react-router-dom'
import { Shell } from './components/Layout'
import Welcome from './pages/Welcome'
import Birthday from './pages/Birthday'
import Memories from './pages/Memories'
import Story from './pages/Story'
import Letter from './pages/Letter'
import Surprise from './pages/Surprise'
export default function App(){return <Shell><Routes><Route path="/" element={<Welcome/>}/><Route path="/birthday" element={<Birthday/>}/><Route path="/memories" element={<Memories/>}/><Route path="/story" element={<Story/>}/><Route path="/letter" element={<Letter/>}/><Route path="/surprise" element={<Surprise/>}/><Route path="*" element={<Welcome/>}/></Routes></Shell>}
