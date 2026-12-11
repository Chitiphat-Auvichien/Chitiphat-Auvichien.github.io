// Builds public/cv.pdf with XeLaTeX from the same data as the website.
//   content: src/data/cv.ts + src/data/profile.ts   (single source of truth)
//   design:  cv/cv-style.sty
// Usage: npm run cv-pdf     (needs a TeX distribution with xelatex, e.g. MiKTeX)
//
// The build runs in a temp folder outside OneDrive: OneDrive sync can revert .aux files between
// LaTeX passes. The generated cv.tex stays there for debugging (path printed below).

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

import { profile, links } from '../src/data/profile.ts';
import {
  education,
  research,
  awards,
  publications,
  talks,
  workshops,
  teaching,
  outreach,
  skills,
} from '../src/data/cv.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public', 'cv.pdf');
const buildDir = path.join(os.tmpdir(), 'chitiphat-cv-build');
const siteUrl = 'https://chitiphat-auvichien.github.io';

// ---------- LaTeX escaping ----------
const tex = (s = '') =>
  String(s)
    .replace(/\\/g, '\u0000')
    .replace(/([&%$#_{}])/g, '\\$1')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}')
    .replace(/\u0000/g, '\\textbackslash{}');

const bare = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
const itemize = (items = []) =>
  items.length ? `\n\\begin{itemize}\n${items.map((b) => `  \\item ${tex(b)}`).join('\n')}\n\\end{itemize}` : '';

const entry = (e) =>
  `\\cventry{${tex(e.period)}}{\\cvtitle{${tex(e.title)}}` +
  (e.org ? `\\cvorg{${tex(e.org)}}` : '') +
  (e.detail ? `\\cvnote{${tex(e.detail)}}` : '') +
  itemize(e.bullets) +
  '}';

const item = (date, body) => `\\cvitem{${date}}{${body}}`;

// ---------- document ----------
const email = `${profile.email.user}@${profile.email.domain}`;
const contacts = [
  `\\cvcontact{\\faEnvelope[regular]}{mailto:${email}}{${tex(email)}}`,
  ...links
    .filter((l) => l.url)
    .map((l) => {
      const icon = { GitHub: '\\faGithub', LinkedIn: '\\faLinkedin', 'Google Scholar': '\\faGraduationCap' }[l.label] ?? '\\faLink';
      return `\\cvcontact{${icon}}{${l.url}}{${tex(bare(l.url))}}`;
    }),
  `\\cvcontact{\\faGlobe}{${siteUrl}}{${tex(bare(siteUrl))}}`,
].join('\\cvsep ');

const updated = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

const sections = [];
const section = (title, body) => sections.push(`\\section{${tex(title)}}\n${body}`);

section('Education', education.map(entry).join('\n'));
section('Research Experience', research.map(entry).join('\n'));

if (publications.length) {
  section(
    'Publications',
    `\\begin{enumerate}[leftmargin=1.6em, label={[\\arabic*]}, itemsep=3pt]\n` +
      publications
        .map(
          (p) =>
            `  \\item ${tex(p.authors)} ${tex(p.title)}. \\textit{${tex(p.venue)}} \\textbf{${p.year}}.` +
            (p.doi ? ` \\href{https://doi.org/${p.doi}}{doi:${tex(p.doi)}}` : ''),
        )
        .join('\n') +
      `\n\\end{enumerate}`,
  );
}

section('Scholarships and Awards', awards.map((a) => item(tex(a.period), tex(a.title))).join('\n'));

section(
  'Presentations',
  talks
    .map((t) =>
      item(
        tex(t.date),
        `${tex(t.title)}\\cvorg{\\small ${tex(t.event)}, ${tex(t.place)}}` + (t.award ? `\\cvaward{${tex(t.award)}}` : ''),
      ),
    )
    .join('\n'),
);

section(
  'Workshops Attended',
  workshops.map((w) => item(tex(w.date), `${tex(w.title)}\\cvorg{\\small ${tex(w.detail)}}`)).join('\n'),
);

section(
  'Teaching',
  item(
    'Teaching Assistant',
    `{\\color{muted}Department of Chemistry, Chulalongkorn University}\\par\\vspace{2pt}\n` +
      `\\begin{tabular}{@{}l@{\\hspace{0.9em}}l@{}}\n` +
      teaching.ta.map((c) => `  {\\color{muted}\\small ${tex(c.code)}} & ${tex(c.name)} \\\\`).join('\n') +
      `\n\\end{tabular}`,
  ) +
    '\n\\vspace{2pt}\n' +
    teaching.olympiad.map((o) => item('Chemistry Olympiad', tex(o))).join('\n'),
);

section(
  'Outreach and Academic Activities',
  outreach
    .map((o) => item(tex(o.period), `${tex(o.title)}{\\color{muted}\\small\\ \\textperiodcentered\\ ${tex(o.org)}}`))
    .join('\n'),
);

section('Skills', skills.map((s) => item(tex(s.area), tex(s.items))).join('\n'));

const doc = String.raw`\documentclass[10pt]{article}
\usepackage{cv-style}
\hypersetup{
  pdftitle    = {${tex(profile.name)} -- Curriculum Vitae},
  pdfauthor   = {${tex(profile.name)}},
  pdfsubject  = {Curriculum Vitae},
  pdfkeywords = {chemistry, theoretical chemistry, computational chemistry, CV},
}
\renewcommand{\cvfootleft}{${tex(profile.name)} \textperiodcentered{} Curriculum Vitae \textperiodcentered{} ${updated}}
\pagestyle{cv}

\begin{document}
\cvheader{${tex(profile.name)}}{${tex(profile.position)}}{${tex(profile.affiliation)}, ${tex(profile.location)}}{${contacts}}

${sections.join('\n\n')}

\end{document}
`;

// ---------- build ----------
fs.rmSync(buildDir, { recursive: true, force: true });
fs.mkdirSync(buildDir, { recursive: true });
fs.copyFileSync(path.join(root, 'cv', 'cv-style.sty'), path.join(buildDir, 'cv-style.sty'));
fs.writeFileSync(path.join(buildDir, 'cv.tex'), doc, 'utf8');

// Two passes so "page x / y" (lastpage) resolves.
for (let pass = 1; pass <= 2; pass++) {
  const r = spawnSync('xelatex', ['-interaction=nonstopmode', '-halt-on-error', 'cv.tex'], {
    cwd: buildDir,
    encoding: 'utf8',
    timeout: 180000,
  });
  if (r.error || r.status !== 0) {
    const log = fs.existsSync(path.join(buildDir, 'cv.log')) ? fs.readFileSync(path.join(buildDir, 'cv.log'), 'utf8') : '';
    const firstError = log.split('\n').findIndex((l) => l.startsWith('!'));
    console.error(`XeLaTeX failed on pass ${pass}.`);
    if (r.error) console.error(r.error.message);
    if (firstError >= 0) console.error(log.split('\n').slice(firstError, firstError + 8).join('\n'));
    console.error(`Full log: ${path.join(buildDir, 'cv.log')}`);
    process.exit(1);
  }
}

const log = fs.readFileSync(path.join(buildDir, 'cv.log'), 'utf8');
const warnings = log.split('\n').filter((l) => /Overfull|undefined|Rerun to get|Missing character/.test(l));
if (warnings.length) {
  console.warn(`LaTeX warnings (${warnings.length}):\n  ${warnings.slice(0, 10).join('\n  ')}`);
}

fs.copyFileSync(path.join(buildDir, 'cv.pdf'), out);
const pages = (log.match(/Output written on .*?\((\d+) pages?/) || [])[1] ?? '?';
console.log(`Wrote ${path.relative(root, out)}: ${pages} page(s), ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
console.log(`Generated LaTeX source: ${path.join(buildDir, 'cv.tex')}`);
