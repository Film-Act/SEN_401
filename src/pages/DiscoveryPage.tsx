import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Search, SlidersHorizontal, UsersRound } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import ActorCard from '../components/ActorCard'
import { actors } from '../data/mockData'

const PAGE_SIZE = 4
const DEFAULT_LOCATION = 'All locations'
const DEFAULT_SKILL = 'All skills'
const DEFAULT_EXPERIENCE = 'Any experience'
const DEFAULT_LANGUAGE = 'All languages'
const FILTER_PARAMS = ['q', 'location', 'skill', 'experience', 'language']

export default function DiscoveryPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const location = searchParams.get('location') ?? DEFAULT_LOCATION
  const skill = searchParams.get('skill') ?? DEFAULT_SKILL
  const experience = searchParams.get('experience') ?? DEFAULT_EXPERIENCE
  const languages = useMemo(() => Array.from(new Set(actors.flatMap(actor => actor.languages))).sort(), [])
  const language = languages.find(option => option === searchParams.get('language')) ?? DEFAULT_LANGUAGE
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const updateParam = (key: string, value: string, defaultValue: string, replace = false) => {
    setSearchParams(current => {
      const next = new URLSearchParams(current)
      if (value === defaultValue) next.delete(key)
      else next.set(key, value)
      return next
    }, { replace })
  }

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [searchParams])

  const filtered = useMemo(() => actors.filter(actor => {
    const text = `${actor.name} ${actor.role} ${actor.bio} ${actor.skills.join(' ')} ${actor.languages.join(' ')}`.toLowerCase()
    return (!query || text.includes(query.toLowerCase()))
      && (location === DEFAULT_LOCATION || actor.location.startsWith(location))
      && (skill === DEFAULT_SKILL || actor.skills.includes(skill))
      && (experience === DEFAULT_EXPERIENCE || actor.experience === experience)
      && (language === DEFAULT_LANGUAGE || actor.languages.includes(language))
  }), [query, location, skill, experience, language])
  const visibleActors = filtered.slice(0, visibleCount)
  const clear = () => setSearchParams(current => {
    const next = new URLSearchParams(current)
    FILTER_PARAMS.forEach(param => next.delete(param))
    return next
  })

  return <main className="discover-page">
    <div className="discover-hero">
      <div className="container discover-hero-inner">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> THE TALENT DIRECTORY</div>
          <h1>Find the people<br />behind the <em>story.</em></h1>
          <p>A community of performers, storytellers, and the creative minds in between.</p>
        </div>
        <div className="discover-stats">
          <UsersRound size={20} />
          <b>{actors.length.toString().padStart(2, '0')}</b>
          <span>talent profiles<br />and counting</span>
        </div>
      </div>
    </div>
    <div className="container discover-content">
      <div className="discover-toolbar">
        <div className="search-box">
          <Search size={19} />
          <input value={query} onChange={event => updateParam('q', event.target.value, '', true)} placeholder="Search names, skills, or keywords…" aria-label="Search actors" />
          <kbd>↵</kbd>
        </div>
        <div className="filter-label"><SlidersHorizontal size={16} /> FILTER BY</div>
        <select value={location} onChange={event => updateParam('location', event.target.value, DEFAULT_LOCATION)} aria-label="Filter by location">
          <option>{DEFAULT_LOCATION}</option>
          <option>Lagos</option>
          <option>Abuja</option>
          <option>Enugu</option>
          <option>Ibadan</option>
        </select>
        <select value={skill} onChange={event => updateParam('skill', event.target.value, DEFAULT_SKILL)} aria-label="Filter by skill">
          <option>{DEFAULT_SKILL}</option>
          {Array.from(new Set(actors.flatMap(actor => actor.skills))).sort().map(option => <option key={option}>{option}</option>)}
        </select>
        <select value={experience} onChange={event => updateParam('experience', event.target.value, DEFAULT_EXPERIENCE)} aria-label="Filter by experience">
          <option>{DEFAULT_EXPERIENCE}</option>
          {Array.from(new Set(actors.map(actor => actor.experience))).map(option => <option key={option}>{option}</option>)}
        </select>
        <select value={language} onChange={event => updateParam('language', event.target.value, DEFAULT_LANGUAGE)} aria-label="Filter by language">
          <option>{DEFAULT_LANGUAGE}</option>
          {languages.map(option => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div className="results-row">
        <span><b>{filtered.length} creative{filtered.length === 1 ? '' : 's'}</b> found</span>
        <span>Profiles open to new opportunities <i className="online-dot" /></span>
      </div>
      {filtered.length ? <>
        <div className="actor-grid discover-grid">
          {visibleActors.map(actor => <ActorCard key={actor.id} actor={actor} />)}
        </div>
        {visibleActors.length < filtered.length && <div className="load-more-wrap">
          <button className="button button-outline" onClick={() => setVisibleCount(count => count + PAGE_SIZE)}>Load more</button>
        </div>}
      </> : <div className="empty-state">
        <span className="empty-icon"><Search /></span>
        <h2>No one on this call sheet yet.</h2>
        <p>Try a different name, skill, or location to find your match.</p>
        <button className="button button-outline" onClick={clear}>Clear filters <ArrowUpRight size={15} /></button>
      </div>}
    </div>
  </main>
}
