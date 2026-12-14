import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, Printer } from 'lucide-react';
import { education, experience, profile, projects, resumeSkills, schoolHistory, socials } from './data/portfolio';
import './styles/tokens.css';
import './styles/resume.css';

const sectionLinks = [
  ['resume-education', 'Education'], ['resume-experience', 'Community'],
  ['resume-projects', 'Projects'], ['resume-skills', 'Skills'], ['resume-achievements', 'Achievements'],
];

function SectionNavigation() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const headings = sectionLinks.map(([id]) => document.getElementById(id)!);
    function update() {
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = headings.filter(heading => heading.getBoundingClientRect().top <= 120).at(-1);
      setActive(atBottom ? headings[headings.length - 1].id : current?.id ?? '');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <nav className="resume-sections" aria-label="Résumé sections">
      {sectionLinks.map(([id, label]) => <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{label}</a>)}
    </nav>
  );
}

function Resume() {
  return (
    <>
      <nav className="resume-toolbar" aria-label="Résumé tools">
        <a href={import.meta.env.BASE_URL + '#about'}><ArrowLeft size={17} aria-hidden="true" /> Portfolio</a>
        <button type="button" onClick={() => window.print()}><Printer size={17} aria-hidden="true" /> Print résumé</button>
      </nav>

      <main className="resume-sheet">
        <header className="resume-header">
          <h1>{profile.name}</h1>
          <p>{profile.degree} with a minor in {profile.minor}</p>
          <ul className="resume-contact" aria-label="Contact information">
            <li><a href={'mailto:' + profile.email}>{profile.email}</a></li>
            {socials.map(({ name, href }) => <li key={name}><a href={href}>{name}</a></li>)}
          </ul>
        </header>
        <SectionNavigation />

        <section aria-labelledby="resume-education">
          <h2 id="resume-education">Education</h2>
          {education.map(item => (
            <div className="resume-entry" key={item.name}>
              <div className="entry-heading"><h3>{item.name}</h3><p>{item.period}</p></div>
              <p>{item.detail}</p>
              <p className="entry-detail">{item.result} · {item.location}</p>
            </div>
          ))}
          {schoolHistory.map(item => (
            <div className="resume-entry" key={item.name}>
              <div className="entry-heading"><h3>{item.name}</h3><p>{item.period}</p></div>
              <p>{item.detail} · {item.location}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="resume-experience">
          <h2 id="resume-experience">Community Involvement &amp; Social Impact</h2>
          {experience.map(item => (
            <div className="resume-entry" key={item.name}>
              <div className="entry-heading"><h3>{item.name}</h3><p>{item.period}</p></div>
              <p>{item.detail} · {item.location}</p>
              <ul>{item.highlights.map(note => <li key={note}>{note}</li>)}</ul>
            </div>
          ))}
        </section>

        <section aria-labelledby="resume-projects">
          <h2 id="resume-projects">Projects</h2>
          {projects.map(project => (
            <div className="resume-entry" key={project.name}>
              <h3><a href={project.href}>{project.name}</a></h3>
              <p className="entry-detail">{project.details}</p>
              <p>{project.summary}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="resume-skills">
          <h2 id="resume-skills">Technical Skills</h2>
          <dl className="skills-list">
            {resumeSkills.map(([label, values]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{values}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="resume-achievements">
          <h2 id="resume-achievements">Achievements</h2>
          <ul>
            <li><strong>JEE Main</strong> · All India Rank 9,872</li>
            <li><strong>ACPC 2024</strong> · Rank 304</li>
          </ul>
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><Resume /></StrictMode>);
