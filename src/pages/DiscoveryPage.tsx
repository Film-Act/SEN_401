import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight, Search, SlidersHorizontal, UsersRound } from 'lucide-react'
import ActorCard from '../components/ActorCard'
import { actors } from '../data/mockData'

const PAGE_SIZE = 4

export default function DiscoveryPage() {
  const [searchParams,setSearchParams]=useSearchParams()
  const query=searchParams.get('q') ?? ''
  const location=searchParams.get('location') ?? 'All locations'
  const skill=searchParams.get('skill') ?? 'All skills'
  const experience=searchParams.get('experience') ?? 'Any experience'
  const [visibleCount,setVisibleCount]=useState(PAGE_SIZE)
  const updateParam=(key:string,value:string,defaultValue:string,replace=false)=>setSearchParams(current=>{const next=new URLSearchParams(current); if(value===defaultValue)next.delete(key);else next.set(key,value);return next},{replace})
  useEffect(()=>{setVisibleCount(PAGE_SIZE)},[searchParams])
  const filtered=useMemo(()=>actors.filter(a=>{const text=`${a.name} ${a.role} ${a.bio} ${a.skills.join(' ')}`.toLowerCase(); return (!query||text.includes(query.toLowerCase()))&&(location==='All locations'||a.location.startsWith(location))&&(skill==='All skills'||a.skills.includes(skill))&&(experience==='Any experience'||a.experience===experience)}),[query,location,skill,experience])
  const clear=()=>setSearchParams(current=>{const next=new URLSearchParams(current); ['q','location','skill','experience'].forEach(key=>next.delete(key)); return next})
  const visibleActors=filtered.slice(0,visibleCount)
  return <main className="discover-page"><div className="discover-hero"><div className="container discover-hero-inner"><div><div className="eyebrow"><span className="eyebrow-dot"/> THE TALENT DIRECTORY</div><h1>Find the people<br/>behind the <em>story.</em></h1><p>A community of performers, storytellers, and the creative minds in between.</p></div><div className="discover-stats"><UsersRound size={20}/><b>{actors.length.toString().padStart(2,'0')}</b><span>talent profiles<br/>and counting</span></div></div></div><div className="container discover-content"><div className="discover-toolbar"><div className="search-box"><Search size={19}/><input value={query} onChange={e=>updateParam('q',e.target.value,'',true)} placeholder="Search names, skills, or keywords…" aria-label="Search actors"/><kbd>↵</kbd></div><div className="filter-label"><SlidersHorizontal size={16}/> FILTER BY</div><select value={location} onChange={e=>updateParam('location',e.target.value,'All locations')} aria-label="Filter by location"><option>All locations</option><option>Lagos</option><option>Abuja</option><option>Enugu</option><option>Ibadan</option></select><select value={skill} onChange={e=>updateParam('skill',e.target.value,'All skills')} aria-label="Filter by skill"><option>All skills</option>{Array.from(new Set(actors.flatMap(a=>a.skills))).sort().map(s=><option key={s}>{s}</option>)}</select><select value={experience} onChange={e=>updateParam('experience',e.target.value,'Any experience')} aria-label="Filter by experience"><option>Any experience</option>{Array.from(new Set(actors.map(a=>a.experience))).map(s=><option key={s}>{s}</option>)}</select></div><div className="results-row"><span><b>{filtered.length} creative{filtered.length===1?'':'s'}</b> found</span><span>Profiles open to new opportunities <i className="online-dot"/></span></div>{filtered.length?<><div className="actor-grid discover-grid">{visibleActors.map(actor=><ActorCard key={actor.id} actor={actor}/>)}</div>{visibleActors.length<filtered.length&&<div className="load-more-wrap"><button className="button button-outline" onClick={()=>setVisibleCount(count=>count+PAGE_SIZE)}>Load more</button></div>}</>:<div className="empty-state"><span className="empty-icon"><Search/></span><h2>No one on this call sheet yet.</h2><p>Try a different name, skill, or location to find your match.</p><button className="button button-outline" onClick={clear}>Clear filters <ArrowUpRight size={15}/></button></div>}</div></main>
}
