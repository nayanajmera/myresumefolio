import { normalizeExternalUrl, formatDisplayUrl } from './url.js';

const escapeHtml = (value) => {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

const renderNavLinks = (sections) =>
  sections
    .map(
      (sec) =>
        `<a href="#${sec.id}" class="text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">${escapeHtml(sec.label)}</a>`
    )
    .join('\n          ');

/**
 * Generates a standalone, self-contained index.html file using Tailwind CSS CDN
 * with every available portfolio section and an interactive Light/Dark mode toggle.
 */
export const generatePortfolioHtml = (portfolio, initialTheme = 'light') => {
  const name = portfolio.name || 'Portfolio';
  const headline = portfolio.headline || '';
  const about = portfolio.about || '';
  const contact = portfolio.contact || {};
  const skills = Array.isArray(portfolio.skills) ? portfolio.skills : [];
  const experience = Array.isArray(portfolio.experience) ? portfolio.experience : [];
  const projects = Array.isArray(portfolio.projects) ? portfolio.projects : [];
  const education = Array.isArray(portfolio.education) ? portfolio.education : [];
  const certifications = Array.isArray(portfolio.certifications) ? portfolio.certifications : [];
  const achievements = Array.isArray(portfolio.achievements) ? portfolio.achievements : [];

  const linkedinUrl = normalizeExternalUrl(contact.linkedin);
  const githubUrl = normalizeExternalUrl(contact.github);
  const websiteUrl = normalizeExternalUrl(contact.website);
  const hasContact = Boolean(
    contact.email || contact.phone || contact.location || linkedinUrl || githubUrl || websiteUrl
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

  const aboutHtml = about
    ? `
    <section id="about" class="py-12 border-t border-slate-200 dark:border-slate-800">
      <h2 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">About Me</h2>
      <p class="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">${escapeHtml(about)}</p>
    </section>`
    : '';

  const skillsHtml =
    skills.length > 0
      ? `
    <section id="skills" class="py-12 border-t border-slate-200 dark:border-slate-800">
      <h2 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">Technical Skills</h2>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        ${skills
          .map(
            (group) => `
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 class="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3">${escapeHtml(group.category)}</h3>
          <div class="flex flex-wrap gap-2">
            ${group.items
              .map(
                (item) =>
                  `<span class="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">${escapeHtml(item)}</span>`
              )
              .join('')}
          </div>
        </div>`
          )
          .join('')}
      </div>
    </section>`
      : '';

  const experienceHtml =
    experience.length > 0
      ? `
    <section id="experience" class="py-12 border-t border-slate-200 dark:border-slate-800">
      <h2 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">Experience</h2>
      <div class="space-y-6">
        ${experience
          .map(
            (exp) => `
        <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
            <div>
              <h3 class="text-lg font-semibold text-slate-900 dark:text-white">${escapeHtml(exp.role)}</h3>
              <p class="text-sm font-medium text-blue-600 dark:text-blue-400">${escapeHtml(exp.company)}${exp.location ? ` · <span class="text-slate-500 dark:text-slate-400 font-normal">${escapeHtml(exp.location)}</span>` : ''}</p>
            </div>
            ${exp.duration ? `<span class="inline-flex w-fit items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">${escapeHtml(exp.duration)}</span>` : ''}
          </div>
          ${
            exp.highlights?.length > 0
              ? `<ul class="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 list-disc pl-5">
            ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>`
              : ''
          }
        </article>`
          )
          .join('')}
      </div>
    </section>`
      : '';

  const projectsHtml =
    projects.length > 0
      ? `
    <section id="projects" class="py-12 border-t border-slate-200 dark:border-slate-800">
      <h2 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">Featured Projects</h2>
      <div class="grid gap-6 md:grid-cols-2">
        ${projects
          .map((proj) => {
            const liveUrl = normalizeExternalUrl(proj.liveUrl);
            const repoUrl = normalizeExternalUrl(proj.repoUrl);
            return `
        <article class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h3 class="text-lg font-semibold text-slate-900 dark:text-white">${escapeHtml(proj.title)}</h3>
            ${proj.description ? `<p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${escapeHtml(proj.description)}</p>` : ''}
            ${
              proj.techStack?.length > 0
                ? `<div class="mt-4 flex flex-wrap gap-1.5">
              ${proj.techStack
                .map(
                  (tech) =>
                    `<span class="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">${escapeHtml(tech)}</span>`
                )
                .join('')}
            </div>`
                : ''
            }
          </div>
          ${
            liveUrl || repoUrl
              ? `<div class="mt-5 flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold">
            ${liveUrl ? `<a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline dark:text-blue-400">Live Demo &rarr;</a>` : ''}
            ${repoUrl ? `<a href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" class="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">Source Code &rarr;</a>` : ''}
          </div>`
              : ''
          }
        </article>`;
          })
          .join('')}
      </div>
    </section>`
      : '';

  const educationHtml =
    education.length > 0
      ? `
    <section id="education" class="py-12 border-t border-slate-200 dark:border-slate-800">
      <h2 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">Education</h2>
      <div class="grid gap-5 md:grid-cols-2">
        ${education
          .map(
            (edu) => `
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 class="text-base font-semibold text-slate-900 dark:text-white">${escapeHtml(edu.degree)}</h3>
          <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">${escapeHtml(edu.institution)}</p>
          <div class="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            ${edu.duration ? `<span>${escapeHtml(edu.duration)}</span>` : ''}
            ${edu.score ? `<span class="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">${escapeHtml(edu.score)}</span>` : ''}
          </div>
        </div>`
          )
          .join('')}
      </div>
    </section>`
      : '';

  const certificationsHtml =
    certifications.length > 0
      ? `
    <section id="certifications" class="py-12 border-t border-slate-200 dark:border-slate-800">
      <h2 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">Certifications</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        ${certifications
          .map(
            (cert) => `
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 class="text-sm font-semibold text-slate-900 dark:text-white">${escapeHtml(cert.title)}</h3>
          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">${[cert.issuer, cert.date].filter(Boolean).map(escapeHtml).join(' · ')}</p>
        </div>`
          )
          .join('')}
      </div>
    </section>`
      : '';

  const achievementsHtml =
    achievements.length > 0
      ? `
    <section id="achievements" class="py-12 border-t border-slate-200 dark:border-slate-800">
      <h2 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">Achievements</h2>
      <ul class="space-y-3">
        ${achievements
          .map(
            (item) => `
        <li class="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"></span>
          <span>${escapeHtml(item)}</span>
        </li>`
          )
          .join('')}
      </ul>
    </section>`
      : '';

  const contactItems = [
    contact.email
      ? `<a href="mailto:${escapeHtml(contact.email)}" class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 transition-colors">${escapeHtml(contact.email)}</a>`
      : null,
    contact.phone
      ? `<a href="tel:${escapeHtml(contact.phone)}" class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 transition-colors">${escapeHtml(contact.phone)}</a>`
      : null,
    linkedinUrl
      ? `<a href="${escapeHtml(linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 transition-colors">LinkedIn (${escapeHtml(formatDisplayUrl(linkedinUrl))})</a>`
      : null,
    githubUrl
      ? `<a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 transition-colors">GitHub (${escapeHtml(formatDisplayUrl(githubUrl))})</a>`
      : null,
    websiteUrl
      ? `<a href="${escapeHtml(websiteUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 transition-colors">Website (${escapeHtml(formatDisplayUrl(websiteUrl))})</a>`
      : null,
    contact.location
      ? `<span class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">${escapeHtml(contact.location)}</span>`
      : null,
  ].filter(Boolean);

  const contactHtml = hasContact
    ? `
    <section id="contact" class="py-12 border-t border-slate-200 dark:border-slate-800">
      <h2 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">Contact &amp; Links</h2>
      <div class="flex flex-wrap gap-3">
        ${contactItems.join('\n        ')}
      </div>
    </section>`
    : '';

  const darkClass = initialTheme === 'dark' ? ' class="dark"' : '';

  return `<!doctype html>
<html lang="en"${darkClass}>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(name)}${headline ? ` — ${escapeHtml(headline)}` : ''}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {
        darkMode: 'class',
        theme: {
          extend: {
            fontFamily: {
              sans: ['Inter', 'system-ui', 'sans-serif'],
            },
          },
        },
      };
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    <style>html { scroll-behavior: smooth; }</style>
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100 transition-colors">
    <header class="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" class="text-base font-bold tracking-tight text-slate-900 dark:text-white">${escapeHtml(name)}</a>
        <nav class="hidden md:flex items-center gap-6">
          ${renderNavLinks(navSections)}
        </nav>
        <button
          type="button"
          onclick="document.documentElement.classList.toggle('dark')"
          class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Toggle Theme
        </button>
      </div>
    </header>

    <main id="top" class="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <section class="pb-12">
        <p class="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">Portfolio</p>
        <h1 class="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">${escapeHtml(name)}</h1>
        ${headline ? `<p class="mt-3 text-xl font-medium text-slate-600 sm:text-2xl dark:text-slate-300">${escapeHtml(headline)}</p>` : ''}
        ${
          hasContact
            ? `<div class="mt-6 flex flex-wrap gap-3">
          ${contact.email ? `<a href="mailto:${escapeHtml(contact.email)}" class="inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">Get in Touch</a>` : ''}
          ${githubUrl ? `<a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors">GitHub</a>` : ''}
          ${linkedinUrl ? `<a href="${escapeHtml(linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors">LinkedIn</a>` : ''}
        </div>`
            : ''
        }
      </section>
      ${aboutHtml}
      ${skillsHtml}
      ${experienceHtml}
      ${projectsHtml}
      ${educationHtml}
      ${certificationsHtml}
      ${achievementsHtml}
      ${contactHtml}
    </main>

    <footer class="border-t border-slate-200 py-8 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
      Generated with myresumefolio
    </footer>
  </body>
</html>
`;
};

/**
 * Triggers a browser download for the standalone generated portfolio HTML file.
 */
export const downloadPortfolioHtml = (portfolio, theme = 'light') => {
  const html = generatePortfolioHtml(portfolio, theme);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'index.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
