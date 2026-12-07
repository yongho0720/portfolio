import { useState } from 'react'

export function Header({ webProjects = false }: { webProjects?: boolean }) {
  const [open, setOpen] = useState(false)
  const base = import.meta.env.BASE_URL
  const aiPage = webProjects ? base : ''
  return <header className="site-header">
    <a className="brand" href={`${aiPage}#top`} aria-label="첫 화면으로">yongho roh<span /></a>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-label="메뉴" aria-expanded={open} aria-controls="navigation"><span /><span /></button>
    <nav id="navigation" className={open ? 'open' : ''} aria-label="주요 메뉴">
      <a href={`${aiPage}#projects`} aria-current={webProjects ? undefined : 'page'} onClick={() => setOpen(false)}>AI PROJECTS</a>
      <a href={`${base}web-projects/`} aria-current={webProjects ? 'page' : undefined} onClick={() => setOpen(false)}>WEB PROJECTS</a>
      <a href={`${aiPage}#ai-system`} onClick={() => setOpen(false)}>AI SYSTEM</a>
      <a href={`${aiPage}#workflow`} onClick={() => setOpen(false)}>WORKFLOW</a>
      <a href={`${aiPage}#last-machine-app`} onClick={() => setOpen(false)}>LAST MACHINE</a>
      <a href={`${aiPage}#contact`} onClick={() => setOpen(false)}>BUILT BY</a>
    </nav>
  </header>
}
