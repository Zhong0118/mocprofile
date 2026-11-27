import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import {
  allAwards,
  allProjects,
  featuredProjects,
  formatDate,
  homepageExperience,
  homepagePublications,
  homepageRepositories,
  isModuleEnabled,
} from '@/content/selectors';
import type { ModuleId } from '@/content/types';
import { useSite } from '@/site/context';
import { aboutPath, cvPath, projectsPath, publicationsPath, repositoriesPath } from '@/routing/paths';
import { projectTarget } from '@/site/links';
import { ResearchMap } from '@/components/ResearchMap';
import { DirectionCards } from '@/components/DirectionCards';
import { ProjectCard } from '@/components/ProjectCard';
import { PublicationEntry } from '@/components/PublicationEntry';
import { SkillExplorer } from '@/components/SkillExplorer';
import { RepositoryCard } from '@/components/RepositoryCard';
import { ExperienceEntry } from '@/components/ExperienceEntry';
import { AwardEntry } from '@/components/AwardEntry';
import { ContactBlock } from '@/components/ContactBlock';
import { EmptyState, ModuleSection } from '@/components/ui';

function Hero() {
  const { bundle, locale, t } = useSite();
  const { person } = bundle;
  const ui = t.ui;

  return (
    <section id="about" data-section aria-labelledby="about-title" className="hero">
      <div className="grid-layout items-stretch">
        <div className="card col-span-full justify-between gap-5 lg:col-span-7">
          <div className="flex items-center gap-4">
            {person.avatar && (
              <img
                src={person.avatar.src}
                width={68}
                height={68}
                alt={person.displayName}
                className="size-[68px] shrink-0 rounded-[var(--radius)] border-[length:var(--border-w)] border-border object-cover"
              />
            )}
            <div className="min-w-0">
              {t.person.identity?.map((line) => (
                <p key={line} className="t-caption font-semibold text-accent">
                  {line}
                </p>
              ))}
              <div className="mt-0.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h1 id="about-title" className="t-display">
                  {person.displayName}
                </h1>
                {person.handle && (
                  <span className="t-mono text-muted" lang="en">
                    @{person.handle}
                  </span>
                )}
              </div>
            </div>
          </div>

          <p className="t-tagline">
            {t.person.tagline.map((line, i) => (
              <span key={line} className="block">
                {line}
                {i < t.person.tagline.length - 1 && <span className="sr-only">，</span>}
              </span>
            ))}
          </p>

          <p className="t-body text-fg-2">{t.person.intro}</p>

          <ul className="flex flex-wrap gap-2" aria-label={ui.hero.directionsLabel}>
            {bundle.directions.map((d) => (
              <li key={d.id}>
                <Link to={`#direction-${d.id}`} className="tag tag-accent h-8 px-3 text-[0.84rem] hover:text-accent-hover">
                  {t.directions[d.id].label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {isModuleEnabled(bundle, 'projects') && (
              <Link to={projectsPath(locale)} className="btn btn-primary">
                {ui.hero.primary}
                <ArrowRight size={17} strokeWidth={1.85} aria-hidden="true" />
              </Link>
            )}
            {isModuleEnabled(bundle, 'cv') && (
              <Link to={cvPath(locale)} className="btn btn-secondary btn-hero">
                <FileText size={17} strokeWidth={1.75} aria-hidden="true" />
                {ui.hero.secondary}
              </Link>
            )}
            {person.links.blog && (
              <a href={person.links.blog} className="btn btn-secondary btn-hero">
                {ui.nav.blog}
                <ArrowUpRight size={15} strokeWidth={1.85} aria-hidden="true" />
              </a>
            )}
            {person.links.github && (
              <a href={person.links.github} className="btn btn-secondary btn-hero">
                {ui.resources.github}
                <ArrowUpRight size={15} strokeWidth={1.85} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="col-span-full lg:col-span-5">
          <ResearchMap />
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const { bundle, locale, t } = useSite();
  const ui = t.ui;
  const on = (id: ModuleId) => isModuleEnabled(bundle, id);
  const featured = featuredProjects(bundle);
  const featuredIds = new Set(featured.map((p) => p.id));
  const secondaryProjects = allProjects(bundle)
    .filter((p) => !featuredIds.has(p.id))
    .slice(0, 6);
  const [main, ...side] = featured;
  const repos = homepageRepositories(bundle);
  const pubs = homepagePublications(bundle);
  const experience = homepageExperience(bundle);
  const awards = allAwards(bundle);
  const allThreeEmpty = pubs.length === 0 && experience.length === 0 && awards.length === 0;

  return (
    <div className="page-wrap">
      <Hero />

      {on('projects') && (
        <ModuleSection
          id="projects"
          title={ui.modules.projects}
          lead={ui.moduleLead.projects}
          action={{ label: ui.more.projects(bundle.projects.length), to: projectsPath(locale) }}
        >
          {main ? (
            <div className="space-y-5">
              <div className="grid-layout">
                <ProjectCard project={main} variant="feature" className="col-span-full lg:col-span-7" anchor={false} />
                <div className="col-span-full grid gap-[var(--gap)] md:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                  {side.map((p) => (
                    <ProjectCard key={p.id} project={p} variant="side" anchor={false} />
                  ))}
                </div>
              </div>

              {secondaryProjects.length > 0 && (
                <div className="card dir-list">
                  {secondaryProjects.map((p) => {
                    const target = projectTarget(bundle, locale, p.id);
                    const text = t.projects[p.id];
                    return (
                      <div key={p.id} className="dir-row">
                        <span className="font-bold text-fg" lang="en">
                          {target ? (
                            <Link to={target.href} className="plain-link text-fg hover:text-accent">
                              {p.name}
                            </Link>
                          ) : (
                            p.name
                          )}
                        </span>
                        <span className="t-small dir-row-desc text-fg-2">{text?.summary}</span>
                        <span className="inline-flex shrink-0 items-center gap-2">
                          <span className="badge">{text?.role ?? ui.project.kind[p.kind]}</span>
                          <ArrowRight size={14} strokeWidth={1.85} className="text-muted" aria-hidden="true" />
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <EmptyState />
          )}
        </ModuleSection>
      )}

      {on('research') && (
        <ModuleSection id="research" title={ui.modules.research} lead={ui.moduleLead.research} action={{ label: ui.more.about, to: aboutPath(locale) }}>
          <DirectionCards />
        </ModuleSection>
      )}

      {on('skills') && (
        <ModuleSection id="skills" title={ui.modules.skills} lead={ui.moduleLead.skills}>
          <SkillExplorer idPrefix="home-skills" />
        </ModuleSection>
      )}

      {on('repositories') && (
        <ModuleSection
          id="github"
          title={ui.modules.repositories}
          lead={ui.moduleLead.repositories}
          action={{ label: ui.more.repositories(bundle.repositories.length), to: repositoriesPath(locale) }}
        >
          {repos.length ? (
            <ul className="grid-layout">
              {repos.map((r) => (
                <li key={r.id} className="col-span-full md:col-span-4 lg:col-span-3">
                  <RepositoryCard repo={r} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState />
          )}
        </ModuleSection>
      )}

      {/* When publications / experience / awards are all empty, fold them into one sleek 3-column status card
          while keeping every anchor (#publications, #experience, #awards), title, and empty-state declaration intact. */}
      {allThreeEmpty && on('publications') && on('experience') && on('awards') ? (
        <div className="module">
          <div className="card compact-status">
            <section id="publications" data-section aria-labelledby="publications-title" className="status-cell">
              <div className="flex items-center justify-between gap-2">
                <h2 id="publications-title" className="t-h4">
                  {ui.modules.publications}
                </h2>
                <Link to={publicationsPath(locale)} className="plain-link t-caption">
                  {ui.more.publications}
                </Link>
              </div>
              <EmptyState />
            </section>
            <section id="experience" data-section aria-labelledby="experience-title" className="status-cell">
              <h2 id="experience-title" className="t-h4">
                {ui.modules.experience}
              </h2>
              <EmptyState />
            </section>
            <section id="awards" data-section aria-labelledby="awards-title" className="status-cell">
              <h2 id="awards-title" className="t-h4">
                {ui.modules.awards}
              </h2>
              <EmptyState />
            </section>
          </div>
        </div>
      ) : (
        <>
          {on('publications') && (
            <ModuleSection
              id="publications"
              title={ui.modules.publications}
              action={pubs.length ? { label: ui.more.publications, to: publicationsPath(locale) } : undefined}
            >
              {pubs.length ? (
                <ol className="space-y-6">
                  {pubs.map((p) => (
                    <li key={p.id}>
                      <PublicationEntry pub={p} />
                    </li>
                  ))}
                </ol>
              ) : (
                <EmptyState />
              )}
            </ModuleSection>
          )}
          {on('experience') && (
            <ModuleSection id="experience" title={ui.modules.experience}>
              {experience.length ? (
                <div className="space-y-6">
                  {experience.map((e) => (
                    <ExperienceEntry key={e.id} item={e} />
                  ))}
                </div>
              ) : (
                <EmptyState />
              )}
            </ModuleSection>
          )}
          {on('awards') && (
            <ModuleSection id="awards" title={ui.modules.awards}>
              {awards.length ? (
                <div className="space-y-5">
                  {awards.map((a) => (
                    <AwardEntry key={a.id} award={a} />
                  ))}
                </div>
              ) : (
                <EmptyState />
              )}
            </ModuleSection>
          )}
        </>
      )}

      {on('cv') && (
        <ModuleSection id="cv" title={ui.modules.cv}>
          <div className="card flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="t-small">{ui.cv.summary}</p>
              <p className="t-caption mt-1 text-muted">{ui.cv.updatedAt(formatDate(bundle.cv.updatedAt, locale))}</p>
            </div>
            <Link to={cvPath(locale)} className="btn btn-primary shrink-0 self-start md:self-auto">
              <FileText size={17} strokeWidth={1.75} aria-hidden="true" />
              {ui.more.cv}
            </Link>
          </div>
        </ModuleSection>
      )}

      {on('contact') && (
        <ModuleSection id="contact" title={ui.modules.contact} lead={ui.moduleLead.contact}>
          <ContactBlock />
        </ModuleSection>
      )}
    </div>
  );
}
