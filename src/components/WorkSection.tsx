import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { projects, type Project } from '../data/portfolio';
import { useScrollReveal } from '../useScrollReveal';
import { TypingHeading } from './TypingHeading';

const categories = ['All projects', ...new Set(projects.map(project => project.category))];

function ProjectCard({ project }: { project: Project }) {
  const card = useScrollReveal<HTMLElement>();
  const content = (
    <>
      <div className="project-image">
        <img src={project.image} alt="" width={1000} height={625} loading="lazy" decoding="async" />
      </div>
      <div className="project-caption">
        <div><h3>{project.name}</h3><p>{project.details}</p><p className="project-summary">{project.summary}</p></div>
        <span className="project-arrow"><ArrowUpRight aria-hidden="true" /></span>
      </div>
    </>
  );
  return (
    <article ref={card} className="project-card">
      <a className="project-link" href={project.href} aria-label={project.name + " on GitHub"}>{content}</a>
    </article>
  );
}

export function WorkSection() {
  const heading = useScrollReveal<HTMLDivElement>();
  const [category, setCategory] = useState(categories[0]);
  const visible = category === categories[0] ? projects : projects.filter(project => project.category === category);
  return (
    <section className="section-container work" id="work" tabIndex={-1} aria-labelledby="work-title">
      <div ref={heading} className="work-heading">
        <p className="eyebrow">Selected Work</p>
        <TypingHeading id="work-title" text="PORTFOLIO" />
        <div className="work-controls">
          <div className="work-filters" role="group" aria-label="Filter projects by specialty">
            {categories.map(item => (
              <button key={item} type="button" aria-pressed={category === item} aria-controls="project-results"
                onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
          <span className="work-count" role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</span>
        </div>
      </div>
      <div className="project-grid" id="project-results">
        {visible.map(project => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  );
}
