import type { Project } from '../data/projects'
import { TechBadge } from './TechBadge'
import { ProjectGallery } from './ProjectGallery'

export function ProjectSection({ project, reverse = false }: { project: Project; reverse?: boolean }) {
  return <article className={`project-detail ${reverse ? 'reverse' : ''}`} id={project.id}>
    <div className="project-copy reveal">
      <div className="project-index"><span>{project.number}</span><span>{project.category}</span><span className="status">{project.status}</span></div>
      <h3>{project.title}{project.subtitle && <small>{project.subtitle}</small>}</h3>
      <p className="project-headline">{project.headline}</p>
      <p className="project-description">{project.description}</p>
      {project.features && <div className="feature-list">
        <p className="feature-list-label">그로스해킹 전략</p>
        <ul>{project.features.map(f => <li key={f}>{f}</li>)}</ul>
      </div>}
      <dl className="project-meta">
        {project.period && <div><dt>PERIOD</dt><dd>{project.period}</dd></div>}
        {project.achievements && <div><dt>실적</dt>{project.achievements.map(a => <dd key={a}>{a}</dd>)}</div>}
        <div><dt>ROLE</dt><dd>{project.roles.join(' · ')}</dd></div>
      </dl>
      <div className="badge-list">{project.stack.map(item => <TechBadge key={item}>{item}</TechBadge>)}</div>
      <div className="project-links">
        {project.url && <a className="text-link" href={project.url} target="_blank" rel="noreferrer">{project.urlLabel ?? (project.appStoreUrl ? '웹사이트 방문' : 'VISIT PROJECT')} <span>↗</span></a>}
        {project.appStoreUrl && <a className="text-link" href={project.appStoreUrl} target="_blank" rel="noreferrer">App Store에서 보기 <span>↗</span></a>}
        {project.instagramHandle && <a className="text-link" href={`https://www.instagram.com/${project.instagramHandle}/`} target="_blank" rel="noreferrer">인스타그램 @{project.instagramHandle} <span>↗</span></a>}
        {!project.url && !project.appStoreUrl && !project.instagramHandle && <span className="text-link disabled">CURRENTLY IN INTERNAL TEST</span>}
      </div>
      {project.demoAccount && <div className="test-account">
        <p className="test-account-label">테스트 계정</p>
        <p><span>이메일</span><code>{project.demoAccount.email}</code></p>
        <p><span>비밀번호</span><code>{project.demoAccount.password}</code></p>
      </div>}
    </div>
    {project.images ? <ProjectGallery project={project} /> : <figure className="project-image reveal">
      <img src={`${import.meta.env.BASE_URL}${project.image}`} alt={project.imageAlt} loading="lazy" />
    </figure>}
  </article>
}
