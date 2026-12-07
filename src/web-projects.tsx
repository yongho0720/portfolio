import { createRoot } from 'react-dom/client'
import { Header } from './components/Header'
import { TechBadge } from './components/TechBadge'
import { WebProjectGallery } from './components/WebProjectGallery'
import { webProjects } from './data/webProjects'
import './styles/global.css'
import './styles/web-projects.css'

const skills = [
  ['백엔드', 'PHP · Laravel · CodeIgniter · Node.js · Express · Nest.js · Python · Django'],
  ['프론트엔드', 'HTML · CSS · JavaScript · jQuery · React · Vue'],
  ['데이터베이스', 'MySQL · MariaDB · SQL · 데이터베이스 모델링'],
  ['모바일', 'React Native · WebView · Android 및 iOS 스토어 관리'],
  ['클라우드', 'AWS · NHN Cloud · Azure'],
  ['버전 관리', 'Git · SVN · CVS'],
]

createRoot(document.getElementById('root')!).render(
  <>
    <Header webProjects />
    <main id="top" className="web-portfolio section">
      <header className="web-intro">
        <h1>WEB PROJECTS</h1>
        <p>예약·매칭·커머스·교육 분야에서 백엔드 설계부터 프론트엔드 개발과 외부 API 연동까지 담당한 웹 프로젝트입니다.</p>
      </header>

      <nav aria-label="웹 개발 프로젝트 목차" className="web-project-index">
        {webProjects.map(project => (
          <a key={project.id} href={`#${project.id}`}>{project.title} <span aria-hidden="true">↓</span></a>
        ))}
      </nav>

      <section className="web-skills" aria-labelledby="web-skills-title">
        <h2 id="web-skills-title">보유 기술</h2>
        <dl>{skills.map(([area, stack]) => <div key={area}><dt>{area}</dt><dd>{stack}</dd></div>)}</dl>
      </section>

      <div className="web-project-list">
        {webProjects.map(project => (
          <article className="web-project" key={project.id} id={project.id}>
            <div className="web-project-copy">
              <p className="web-project-subtitle">{project.subtitle}</p>
              <h2>{project.title}</h2>
              <p className="web-project-description">{project.description}</p>
              <div className="badge-list">{project.stack.map(tech => <TechBadge key={tech}>{tech}</TechBadge>)}</div>
              <h3>담당 업무</h3>
              <ul>{project.roles.map(role => <li key={role}>{role}</li>)}</ul>
              <h3>주요 기능</h3>
              <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
              {project.url && <a className="text-link" href={project.url} target="_blank" rel="noreferrer">웹사이트 방문 <span aria-hidden="true">↗</span></a>}
            </div>
            <WebProjectGallery title={project.title} screenshots={project.screenshots} />
          </article>
        ))}
      </div>
    </main>
  </>,
)
