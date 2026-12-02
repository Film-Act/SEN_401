import { ArrowUpRight, Search, SlidersHorizontal } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import OpportunityCard from '../components/OpportunityCard'
import { opportunities } from '../data/mockData'

const PAGE_SIZE = 2

export default function OpportunitiesPage() {
 const [searchParams,setSearchParams]=useSearchParams()
 const query=searchParams.get('q') ?? ''
 const type=searchParams.get('type') ?? 'All projects'
 const [visibleCount,setVisibleCount]=useState(PAGE_SIZE)
 const updateParam=(key:string,value:string,defaultValue:string,replace=false)=>setSearchParams(current=>{const next=new URLSearchParams(current); if(value===defaultValue)next.delete(key);else next.set(key,value);return next},{replace})
 useEffect(()=>{setVisibleCount(PAGE_SIZE)},[searchParams])
 const list=useMemo(()=>opportunities.filter(o=>(type==='All projects'||o.type===type)&&(!query||`${o.title} ${o.production} ${o.description} ${o.skills.join(' ')}`.toLowerCase().includes(query.toLowerCase()))),[query,type])
 const visibleOpportunities=list.slice(0,visibleCount)
 return <main className="opportunities-page"><section className="opportunities-hero"><div className="container opportunities-hero-inner"><div><div className="eyebrow"><span className="eyebrow-dot"/> THE CALL SHEET</div><h1>Find your next<br/><em>opening.</em></h1><p>Fresh roles and creative collaborations from film communities near you.</p></div><div className="call-sheet-mark"><span>OPEN<br/>CALLS</span><b>{String(opportunities.length).padStart(2,'0')}</b><small>AND COUNTING</small></div></div></section><section className="container opp-listing"><div className="discover-toolbar"><div className="search-box"><Search size={19}/><input value={query} onChange={e=>updateParam('q',e.target.value,'',true)} placeholder="Search projects, production, skills…" aria-label="Search opportunities"/></div><div className="filter-label"><SlidersHorizontal size={16}/> FILTER</div><select value={type} onChange={e=>updateParam('type',e.target.value,'All projects')} aria-label="Filter by project type"><option>All projects</option>{Array.from(new Set(opportunities.map(o=>o.type))).map(t=><option key={t}>{t}</option>)}</select></div><div className="results-row"><span><b>{list.length} open call{list.length===1?'':'s'}</b> to explore</span><span>Updated regularly · Demo listings</span></div>{list.length?<><div className="opportunity-grid all-opportunities">{visibleOpportunities.map(item=><OpportunityCard item={item} key={item.id}/>)}</div>{visibleOpportunities.length<list.length&&<div className="load-more-wrap"><button className="button button-outline" onClick={()=>setVisibleCount(count=>count+PAGE_SIZE)}>Load more</button></div>}</>:<div className="empty-state"><span className="empty-icon"><Search/></span><h2>No open calls match just yet.</h2><p>Try a different search or clear the project type filter.</p><button className="button button-outline" onClick={()=>setSearchParams(current=>{const next=new URLSearchParams(current);next.delete('q');next.delete('type');return next})}>Clear filters <ArrowUpRight size={15}/></button></div>}<div className="simulated-banner"><span className="simulation-dot"/> All opportunities are sample listings for this frontend demo.</div></section></main>
}
