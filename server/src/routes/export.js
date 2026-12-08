import { Router } from 'express';
import PDFDocument from 'pdfkit';
import Profile from '../models/Profile.js';
import SkillGroup from '../models/SkillGroup.js';
import Experience from '../models/Experience.js';
import Project from '../models/Project.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = Router();

const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present';

async function fetchPortfolioSnapshot() {
  const [profile, skills, experience, projects] = await Promise.all([
    Profile.findOne({ singletonKey: 'main' }).lean(),
    SkillGroup.find().sort({ order: 1, category: 1 }).lean(),
    Experience.find().sort({ order: 1, startDate: -1 }).lean(),
    Project.find().sort({ order: 1, createdAt: -1 }).lean(),
  ]);
  return { profile, skills, experience, projects };
}

function buildMarkdown({ profile, skills, experience, projects }) {
  if (!profile) return '# Portfolio Profile Not Found\n';

  const lines = [
    `# ${profile.name}`,
    `**${profile.role}**`,
    [profile.location, profile.email, profile.github, profile.linkedin].filter(Boolean).join(' | '),
    '',
    `> ${profile.tagline}`,
    '',
  ];

  if (profile.metrics?.length) {
    lines.push('## Key Highlights', '');
    profile.metrics.forEach((m) => lines.push(`- **${m.value}** — ${m.label}`));
    lines.push('');
  }

  if (profile.about?.length) {
    lines.push('## Summary', '');
    profile.about.forEach((p) => lines.push(p, ''));
  }

  if (skills.length) {
    lines.push('## Technical Skills', '');
    skills.forEach((g) => {
      lines.push(`- **${g.category}:** ${(g.items || []).join(', ')}`);
    });
    lines.push('');
  }

  if (experience.length) {
    lines.push('## Experience', '');
    experience.forEach((job) => {
      lines.push(`### ${job.role} — ${job.company}`);
      lines.push(
        `*${fmtDate(job.startDate)} – ${fmtDate(job.endDate)}${job.location ? ` · ${job.location}` : ''}*`
      );
      lines.push('', job.summary, '');
      (job.achievements || []).forEach((a) => lines.push(`- ${a}`));
      lines.push('');
    });
  }

  if (projects.length) {
    lines.push('## Selected Projects', '');
    projects.forEach((p) => {
      const meta = [p.company, p.period].filter(Boolean).join(' · ');
      lines.push(`### ${p.title}${meta ? ` (${meta})` : ''}`);
      lines.push(p.summary);
      if (p.technologies?.length) lines.push(`- **Tech:** ${p.technologies.join(', ')}`);
      if (p.liveUrl) lines.push(`- **Live:** ${p.liveUrl}`);
      if (p.sourceUrl) lines.push(`- **Source:** ${p.sourceUrl}`);
      lines.push('');
    });
  }

  return lines.join('\n');
}

router.get(
  '/markdown',
  asyncHandler(async (req, res) => {
    const snapshot = await fetchPortfolioSnapshot();
    const md = buildMarkdown(snapshot);
    const filename = `${(snapshot.profile?.name || 'resume').toLowerCase().replace(/\s+/g, '-')}.md`;

    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(md);
  })
);

router.get(
  '/pdf',
  asyncHandler(async (req, res) => {
    const { profile, skills, experience, projects } = await fetchPortfolioSnapshot();
    if (!profile) return res.status(404).json({ message: 'Profile not found' });

    const filename = `${profile.name.toLowerCase().replace(/\s+/g, '-')}-resume.pdf`;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

    const doc = new PDFDocument({ margin: 45, size: 'A4' });
    doc.pipe(res);

    doc.fontSize(20).font('Helvetica-Bold').text(profile.name);
    doc.fontSize(11).font('Helvetica-Bold').fillColor('#4338ca').text(profile.role);
    doc
      .fontSize(9)
      .font('Helvetica')
      .fillColor('#4b5563')
      .text(
        [profile.location, profile.email, profile.github, profile.linkedin].filter(Boolean).join('  |  ')
      );
    doc.moveDown(0.8);

    if (profile.about?.length) {
      doc.fontSize(12).font('Helvetica-Bold').fillColor('#111827').text('SUMMARY');
      doc.moveDown(0.25);
      profile.about.forEach((p) => {
        doc.fontSize(9.5).font('Helvetica').fillColor('#1f2937').text(p, { align: 'left' });
        doc.moveDown(0.35);
      });
      doc.moveDown(0.4);
    }

    if (skills.length) {
      doc.fontSize(12).font('Helvetica-Bold').fillColor('#111827').text('TECHNICAL SKILLS');
      doc.moveDown(0.25);
      skills.forEach((g) => {
        doc
          .fontSize(9.5)
          .font('Helvetica-Bold')
          .fillColor('#111827')
          .text(`${g.category}: `, { continued: true })
          .font('Helvetica')
          .fillColor('#374151')
          .text((g.items || []).join(', '));
      });
      doc.moveDown(0.6);
    }

    if (experience.length) {
      doc.fontSize(12).font('Helvetica-Bold').fillColor('#111827').text('EXPERIENCE');
      doc.moveDown(0.3);
      experience.forEach((job) => {
        doc
          .fontSize(10.5)
          .font('Helvetica-Bold')
          .fillColor('#111827')
          .text(`${job.role} · ${job.company}`);
        doc
          .fontSize(8.5)
          .font('Helvetica')
          .fillColor('#6b7280')
          .text(
            `${fmtDate(job.startDate)} – ${fmtDate(job.endDate)}${job.location ? ` · ${job.location}` : ''}`
          );
        doc.fontSize(9.5).font('Helvetica').fillColor('#1f2937').text(job.summary);
        (job.achievements || []).forEach((a) => {
          doc.fontSize(9).font('Helvetica').fillColor('#374151').text(`• ${a}`, { indent: 10 });
        });
        doc.moveDown(0.45);
      });
    }

    const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);
    if (featuredProjects.length) {
      doc.fontSize(12).font('Helvetica-Bold').fillColor('#111827').text('KEY PROJECTS');
      doc.moveDown(0.3);
      featuredProjects.forEach((p) => {
        doc.fontSize(10).font('Helvetica-Bold').fillColor('#111827').text(p.title);
        doc.fontSize(9).font('Helvetica').fillColor('#374151').text(p.summary);
        if (p.technologies?.length) {
          doc
            .fontSize(8.5)
            .font('Helvetica-Oblique')
            .fillColor('#4b5563')
            .text(`Stack: ${p.technologies.join(', ')}`);
        }
        doc.moveDown(0.35);
      });
    }

    doc.end();
  })
);

export default router;
