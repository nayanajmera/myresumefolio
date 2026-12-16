import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Globe,
  ExternalLink,
  Code2,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Award,
  Trophy,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { normalizeExternalUrl, formatDisplayUrl } from '../utils/url.js';

export default function PortfolioView({ portfolio }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const {
    name = '',
    headline = '',
    about = '',
    contact = {},
    skills = [],
    experience = [],
    projects = [],
    education = [],
    certifications = [],
    achievements = [],
  } = portfolio || {};

  const linkedinUrl = normalizeExternalUrl(contact?.linkedin);
  const githubUrl = normalizeExternalUrl(contact?.github);
  const websiteUrl = normalizeExternalUrl(contact?.website);

  const hasContact = Boolean(
    contact?.email ||
      contact?.phone ||
      contact?.location ||
      linkedinUrl ||
      githubUrl ||
      websiteUrl
  );

  const navSections = [
    about ? { id: 'about', label: 'About' } : null,
    skills.length > 0 ? { id: 'skills', label: 'Skills' } : null,
    experience.length > 0 ? { id: 'experience', label: 'Experience' } : null,
    projects.length > 0 ? { id: 'projects', label: 'Projects' } : null,
    education.length > 0 ? { id: 'education', label: 'Education' } : null,
    certifications.length > 0 ? { id: 'certifications', label: 'Certifications' } : null,
    achievements.length > 0 ? { id: 'achievements', label: 'Achievements' } : null,
    hasContact ? { id: 'contact', label: 'Contact' } : null,
  ].filter(Boolean);

  const displayName = name || 'Portfolio';
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return (
    <div className="min-h-screen bg-slate-50 pb-28 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      {/* Sticky Section Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-xs font-bold text-white">
              {initials || 'PF'}
            </span>
            <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white">
              {displayName}
            </span>
          </a>

          {navSections.length > 0 && (
            <>
              <nav className="hidden md:flex items-center gap-6" aria-label="Portfolio sections">
                {navSections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
                  >
                    {section.label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                aria-label="Toggle section menu"
                className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden dark:border-slate-800 dark:text-slate-200"
              >
                {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </>
          )}
        </div>

        {mobileNavOpen && navSections.length > 0 && (
          <nav className="border-t border-slate-200 bg-white px-6 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950">
            <div className="flex flex-wrap gap-3">
              {navSections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  {section.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6">
        {/* Hero / Header Section */}
        <section className="py-14 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-brand-800/60 dark:bg-brand-950/60 dark:text-brand-300">
            <span>Digital Portfolio</span>
            {contact?.location && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {contact.location}
                </span>
              </>
            )}
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            {displayName}
          </h1>

          {headline && (
            <p className="mt-4 text-xl font-medium text-slate-600 sm:text-2xl dark:text-slate-300">
              {headline}
            </p>
          )}

          {hasContact && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition-colors hover:bg-brand-700"
                >
                  <Mail className="h-4 w-4" />
                  Contact Me
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              )}
              {websiteUrl && (
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Globe className="h-4 w-4" />
                  Website
                </a>
              )}
            </div>
          )}
        </section>

        {/* About Me */}
        {about && (
          <section id="about" className="scroll-mt-20 border-t border-slate-200 py-12 dark:border-slate-800">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              About Me
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {about}
            </p>
          </section>
        )}

        {/* Technical Skills */}
        {skills.length > 0 && (
          <section id="skills" className="scroll-mt-20 border-t border-slate-200 py-12 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <Code2 className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Technical Skills
              </h2>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((group, idx) => (
                <div
                  key={`${group.category}-${idx}`}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                    {group.category}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item, itemIdx) => (
                      <span
                        key={`${item}-${itemIdx}`}
                        className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section id="experience" className="scroll-mt-20 border-t border-slate-200 py-12 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Experience
              </h2>
            </div>

            <div className="mt-6 space-y-6">
              {experience.map((exp, idx) => (
                <article
                  key={`${exp.role}-${exp.company}-${idx}`}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-brand-600 dark:text-brand-400">
                        {exp.company}
                        {exp.location && (
                          <span className="font-normal text-slate-500 dark:text-slate-400">
                            {' '}
                            · {exp.location}
                          </span>
                        )}
                      </p>
                    </div>
                    {exp.duration && (
                      <span className="inline-flex w-fit shrink-0 items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {exp.duration}
                      </span>
                    )}
                  </div>

                  {exp.highlights?.length > 0 && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {exp.highlights.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Featured Projects */}
        {projects.length > 0 && (
          <section id="projects" className="scroll-mt-20 border-t border-slate-200 py-12 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <FolderGit2 className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Projects
              </h2>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {projects.map((project, idx) => {
                const liveUrl = normalizeExternalUrl(project.liveUrl);
                const repoUrl = normalizeExternalUrl(project.repoUrl);

                return (
                  <article
                    key={`${project.title}-${idx}`}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                      {project.description && (
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {project.description}
                        </p>
                      )}
                      {project.techStack?.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.techStack.map((tech, tIdx) => (
                            <span
                              key={`${tech}-${tIdx}`}
                              className="rounded-md bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-950/60 dark:text-brand-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {(liveUrl || repoUrl) && (
                      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-xs font-semibold dark:border-slate-800">
                        {liveUrl && (
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-brand-600 hover:underline dark:text-brand-400"
                          >
                            Live Demo
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {repoUrl && (
                          <a
                            href={repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                          >
                            Source Code
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section id="education" className="scroll-mt-20 border-t border-slate-200 py-12 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Education
              </h2>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {education.map((edu, idx) => (
                <div
                  key={`${edu.degree}-${edu.institution}-${idx}`}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {edu.institution}
                  </p>
                  {(edu.duration || edu.score) && (
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      {edu.duration && <span>{edu.duration}</span>}
                      {edu.score && (
                        <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          {edu.score}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <section id="certifications" className="scroll-mt-20 border-t border-slate-200 py-12 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Certifications
              </h2>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {certifications.map((cert, idx) => {
                const meta = [cert.issuer, cert.date].filter(Boolean).join(' · ');
                return (
                  <div
                    key={`${cert.title}-${idx}`}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    {meta && (
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{meta}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <section id="achievements" className="scroll-mt-20 border-t border-slate-200 py-12 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <Trophy className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Achievements
              </h2>
            </div>

            <ul className="mt-6 space-y-3">
              {achievements.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-600 dark:bg-brand-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Contact & Links */}
        {hasContact && (
          <section id="contact" className="scroll-mt-20 border-t border-slate-200 py-12 dark:border-slate-800">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Contact &amp; Links
            </h2>

            <div className="mt-5 flex flex-wrap gap-3">
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex max-w-full items-center gap-2 break-all rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-500"
                >
                  <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                  {contact.email}
                </a>
              )}
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex max-w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-500"
                >
                  <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                  {contact.phone}
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center gap-2 break-all rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-500"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-slate-400" />
                  {formatDisplayUrl(linkedinUrl)}
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center gap-2 break-all rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-500"
                >
                  <Github className="h-4 w-4 shrink-0 text-slate-400" />
                  {formatDisplayUrl(githubUrl)}
                </a>
              )}
              {websiteUrl && (
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center gap-2 break-all rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-500"
                >
                  <Globe className="h-4 w-4 shrink-0 text-slate-400" />
                  {formatDisplayUrl(websiteUrl)}
                </a>
              )}
              {contact.location && (
                <span className="inline-flex max-w-full items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                  <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                  {contact.location}
                </span>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
