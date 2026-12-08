import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminApi, publicApi, setToken } from '../lib/api.js';

const inputStyle = {
  width: '100%',
  padding: '0.55rem 0.7rem',
  borderRadius: '0.5rem',
  border: '1px solid #d1d5db',
  font: 'inherit',
  background: '#fff',
};

const EMPTY_PROJECT = {
  title: '',
  slug: '',
  category: 'professional',
  company: '',
  period: '',
  summary: '',
  description: '',
  technologies: '',
  liveUrl: '',
  sourceUrl: '',
  imageUrl: '',
  featured: false,
  order: 0,
};

const EMPTY_EXPERIENCE = {
  role: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  summary: '',
  achievements: '',
  order: 0,
};

const EMPTY_SKILL = {
  category: '',
  items: '',
  order: 0,
};

export default function AdminPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('projects');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState({ type: '', text: '' });

  // Data states
  const [projects, setProjects] = useState([]);
  const [experience, setExperience] = useState([]);
  const [skillGroups, setSkillGroups] = useState([]);
  const [profileForm, setProfileForm] = useState(null);

  // Form states
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT);

  const [editingExpId, setEditingExpId] = useState(null);
  const [expForm, setExpForm] = useState(EMPTY_EXPERIENCE);

  const [editingSkillId, setEditingSkillId] = useState(null);
  const [skillForm, setSkillForm] = useState(EMPTY_SKILL);

  function flash(type, text) {
    setNotice({ type, text });
    setTimeout(() => setNotice({ type: '', text: '' }), 4000);
  }

  async function loadAll() {
    try {
      const [prof, skillsList, projList, expList] = await Promise.all([
        publicApi.getProfile(),
        publicApi.getSkills('list'),
        publicApi.getProjects(),
        publicApi.getExperience(),
      ]);
      setProfileForm({
        ...prof,
        aboutText: (prof.about || []).join('\n\n'),
        terminalText: (prof.terminalStack || []).map((r) => `${r.label}: ${r.value}`).join('\n'),
        metricsText: (prof.metrics || []).map((m) => `${m.value} | ${m.label}`).join('\n'),
      });
      setSkillGroups(skillsList);
      setProjects(projList);
      setExperience(expList);
    } catch (err) {
      flash('error', err.message || 'Failed to load admin data');
    } finally {
      setLoading(false);
    }
  }

  async function reloadAll() {
    setLoading(true);
    await loadAll();
  }

  useEffect(() => {
    async function initialize() {
      await loadAll();
    }

    initialize();
  }, []);

  function handleLogout() {
    setToken('');
    navigate('/login', { replace: true });
  }

  // --- PROJECT HANDLERS ---
  function startEditProject(p) {
    setEditingProjectId(p._id);
    setProjectForm({
      title: p.title || '',
      slug: p.slug || '',
      category: p.category || 'professional',
      company: p.company || '',
      period: p.period || '',
      summary: p.summary || '',
      description: p.description || '',
      technologies: (p.technologies || []).join(', '),
      liveUrl: p.liveUrl || '',
      sourceUrl: p.sourceUrl || '',
      imageUrl: p.imageUrl || '',
      featured: Boolean(p.featured),
      order: p.order ?? 0,
    });
  }

  async function saveProject(e) {
    e.preventDefault();
    const payload = {
      ...projectForm,
      slug:
        projectForm.slug.trim() ||
        projectForm.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
      technologies: projectForm.technologies
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      order: Number(projectForm.order) || 0,
    };
    try {
      if (editingProjectId) {
        await adminApi.updateProject(editingProjectId, payload);
        flash('success', 'Project updated');
      } else {
        await adminApi.createProject(payload);
        flash('success', 'Project created');
      }
      setEditingProjectId(null);
      setProjectForm(EMPTY_PROJECT);
      await reloadAll();
    } catch (err) {
      flash('error', err.message);
    }
  }

  async function removeProject(id) {
    if (!window.confirm('Delete this project?')) return;
    try {
      await adminApi.deleteProject(id);
      flash('success', 'Project deleted');
      await reloadAll();
    } catch (err) {
      flash('error', err.message);
    }
  }

  // --- EXPERIENCE HANDLERS ---
  function startEditExp(item) {
    setEditingExpId(item._id);
    setExpForm({
      role: item.role || '',
      company: item.company || '',
      location: item.location || '',
      startDate: item.startDate ? item.startDate.slice(0, 10) : '',
      endDate: item.endDate ? item.endDate.slice(0, 10) : '',
      summary: item.summary || '',
      achievements: (item.achievements || []).join('\n'),
      order: item.order ?? 0,
    });
  }

  async function saveExperience(e) {
    e.preventDefault();
    const payload = {
      ...expForm,
      endDate: expForm.endDate || null,
      achievements: expForm.achievements
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      order: Number(expForm.order) || 0,
    };
    try {
      if (editingExpId) {
        await adminApi.updateExperience(editingExpId, payload);
        flash('success', 'Experience updated');
      } else {
        await adminApi.createExperience(payload);
        flash('success', 'Experience created');
      }
      setEditingExpId(null);
      setExpForm(EMPTY_EXPERIENCE);
      await reloadAll();
    } catch (err) {
      flash('error', err.message);
    }
  }

  async function removeExperience(id) {
    if (!window.confirm('Delete this experience entry?')) return;
    try {
      await adminApi.deleteExperience(id);
      flash('success', 'Experience deleted');
      await reloadAll();
    } catch (err) {
      flash('error', err.message);
    }
  }

  // --- SKILL GROUP HANDLERS ---
  function startEditSkill(g) {
    setEditingSkillId(g._id);
    setSkillForm({
      category: g.category || '',
      items: (g.items || []).join(', '),
      order: g.order ?? 0,
    });
  }

  async function saveSkill(e) {
    e.preventDefault();
    const payload = {
      category: skillForm.category.trim(),
      items: skillForm.items
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      order: Number(skillForm.order) || 0,
    };
    try {
      if (editingSkillId) {
        await adminApi.updateSkillGroup(editingSkillId, payload);
        flash('success', 'Skill group updated');
      } else {
        await adminApi.createSkillGroup(payload);
        flash('success', 'Skill group created');
      }
      setEditingSkillId(null);
      setSkillForm(EMPTY_SKILL);
      await reloadAll();
    } catch (err) {
      flash('error', err.message);
    }
  }

  async function removeSkill(id) {
    if (!window.confirm('Delete this skill category?')) return;
    try {
      await adminApi.deleteSkillGroup(id);
      flash('success', 'Skill group deleted');
      await reloadAll();
    } catch (err) {
      flash('error', err.message);
    }
  }

  // --- PROFILE HANDLER ---
  async function saveProfile(e) {
    e.preventDefault();
    if (!profileForm) return;
    const about = profileForm.aboutText
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    const terminalStack = profileForm.terminalText
      .split('\n')
      .map((line) => {
        const idx = line.indexOf(':');
        if (idx === -1) return null;
        return { label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() };
      })
      .filter((r) => r && r.label && r.value);

    const metrics = profileForm.metricsText
      .split('\n')
      .map((line) => {
        const [value, ...rest] = line.split('|');
        const label = rest.join('|').trim();
        if (!value?.trim() || !label) return null;
        return { value: value.trim(), label };
      })
      .filter(Boolean);

    try {
      await adminApi.updateProfile({
        name: profileForm.name,
        role: profileForm.role,
        statusText: profileForm.statusText,
        tagline: profileForm.tagline,
        location: profileForm.location,
        email: profileForm.email,
        github: profileForm.github,
        linkedin: profileForm.linkedin,
        resumeUrl: profileForm.resumeUrl,
        contactHeading: profileForm.contactHeading,
        contactSubtext: profileForm.contactSubtext,
        about,
        terminalStack,
        metrics,
      });
      flash('success', 'Profile, Hero, About & Contact updated');
      await reloadAll();
    } catch (err) {
      flash('error', err.message);
    }
  }

  return (
    <section className='section'>
      <div className='container'>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '1.5rem',
          }}
        >
          <div>
            <h1 style={{ fontSize: '1.75rem', margin: 0 }}>Portfolio Admin</h1>
            <p className='muted' style={{ margin: '0.25rem 0 0' }}>
              Manage live MongoDB Atlas content across all portfolio sections.
            </p>
          </div>
          <div className='actions' style={{ marginTop: 0 }}>
            <Link to='/' className='btn secondary'>
              View live site
            </Link>
            <button type='button' className='btn secondary' onClick={handleLogout}>
              Sign out
            </button>
          </div>
        </div>

        {notice.text && (
          <div
            role='status'
            style={{
              background: notice.type === 'error' ? '#fee2e2' : '#dcfce7',
              color: notice.type === 'error' ? '#991b1b' : '#166534',
              padding: '0.7rem 1rem',
              borderRadius: '0.5rem',
              marginBottom: '1.25rem',
              fontWeight: 500,
            }}
          >
            {notice.text}
          </div>
        )}

        <div className='actions' style={{ marginBottom: '1.5rem' }}>
          {[
            ['projects', `Projects (${projects.length})`],
            ['experience', `Experience (${experience.length})`],
            ['skills', `Skills (${skillGroups.length})`],
            ['profile', 'Profile, Hero & Contact'],
          ].map(([key, label]) => (
            <button
              key={key}
              type='button'
              className={tab === key ? 'btn' : 'btn secondary'}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className='muted'>Loading dashboard data...</p>
        ) : (
          <>
            {/* TAB 1: PROJECTS */}
            {tab === 'projects' && (
              <div className='stack'>
                <form onSubmit={saveProject} className='card stack' style={{ gap: '0.85rem' }}>
                  <h2 style={{ margin: 0, fontSize: '1.2rem' }}>
                    {editingProjectId ? 'Edit Project' : 'Add New Project'}
                  </h2>
                  <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
                    <label>
                      Title *
                      <input
                        style={inputStyle}
                        required
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                      />
                    </label>
                    <label>
                      Slug (auto if blank)
                      <input
                        style={inputStyle}
                        value={projectForm.slug}
                        onChange={(e) => setProjectForm({ ...projectForm, slug: e.target.value })}
                      />
                    </label>
                    <label>
                      Category
                      <select
                        style={inputStyle}
                        value={projectForm.category}
                        onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                      >
                        <option value='professional'>Professional</option>
                        <option value='independent'>Independent</option>
                      </select>
                    </label>
                    <label>
                      Company / Context
                      <input
                        style={inputStyle}
                        value={projectForm.company}
                        onChange={(e) => setProjectForm({ ...projectForm, company: e.target.value })}
                      />
                    </label>
                    <label>
                      Period
                      <input
                        style={inputStyle}
                        value={projectForm.period}
                        onChange={(e) => setProjectForm({ ...projectForm, period: e.target.value })}
                      />
                    </label>
                    <label>
                      Order
                      <input
                        type='number'
                        style={inputStyle}
                        value={projectForm.order}
                        onChange={(e) => setProjectForm({ ...projectForm, order: e.target.value })}
                      />
                    </label>
                  </div>

                  <label>
                    Summary *
                    <textarea
                      rows={2}
                      required
                      style={inputStyle}
                      value={projectForm.summary}
                      onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })}
                    />
                  </label>

                  <label>
                    Technologies (comma-separated)
                    <input
                      style={inputStyle}
                      placeholder='Laravel, MySQL, React, Redis'
                      value={projectForm.technologies}
                      onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
                    />
                  </label>

                  <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
                    <label>
                      Live URL
                      <input
                        type='url'
                        style={inputStyle}
                        placeholder='https://...'
                        value={projectForm.liveUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                      />
                    </label>
                    <label>
                      Source URL
                      <input
                        type='url'
                        style={inputStyle}
                        placeholder='https://github.com/...'
                        value={projectForm.sourceUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, sourceUrl: e.target.value })}
                      />
                    </label>
                  </div>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input
                      type='checkbox'
                      checked={projectForm.featured}
                      onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                    />
                    Featured project
                  </label>

                  <div className='actions' style={{ marginTop: 0 }}>
                    <button type='submit' className='btn'>
                      {editingProjectId ? 'Update project' : 'Create project'}
                    </button>
                    {editingProjectId && (
                      <button
                        type='button'
                        className='btn secondary'
                        onClick={() => {
                          setEditingProjectId(null);
                          setProjectForm(EMPTY_PROJECT);
                        }}
                      >
                        Cancel edit
                      </button>
                    )}
                  </div>
                </form>

                <div className='stack'>
                  {projects.map((p) => (
                    <div key={p._id} className='card' style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <div>
                        <strong>{p.title}</strong>{' '}
                        <span className='muted'>
                          ({p.category} · order {p.order}{p.featured ? ' · Featured' : ''})
                        </span>
                        <p className='muted' style={{ margin: '0.25rem 0 0' }}>{p.summary}</p>
                      </div>
                      <div className='actions' style={{ marginTop: 0 }}>
                        <button type='button' className='btn secondary' onClick={() => startEditProject(p)}>
                          Edit
                        </button>
                        <button type='button' className='btn secondary' onClick={() => removeProject(p._id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: EXPERIENCE */}
            {tab === 'experience' && (
              <div className='stack'>
                <form onSubmit={saveExperience} className='card stack' style={{ gap: '0.85rem' }}>
                  <h2 style={{ margin: 0, fontSize: '1.2rem' }}>
                    {editingExpId ? 'Edit Experience' : 'Add Experience'}
                  </h2>
                  <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
                    <label>
                      Role *
                      <input
                        style={inputStyle}
                        required
                        value={expForm.role}
                        onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                      />
                    </label>
                    <label>
                      Company *
                      <input
                        style={inputStyle}
                        required
                        value={expForm.company}
                        onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                      />
                    </label>
                    <label>
                      Location
                      <input
                        style={inputStyle}
                        value={expForm.location}
                        onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
                      />
                    </label>
                    <label>
                      Start Date *
                      <input
                        type='date'
                        style={inputStyle}
                        required
                        value={expForm.startDate}
                        onChange={(e) => setExpForm({ ...expForm, startDate: e.target.value })}
                      />
                    </label>
                    <label>
                      End Date (blank = Present)
                      <input
                        type='date'
                        style={inputStyle}
                        value={expForm.endDate}
                        onChange={(e) => setExpForm({ ...expForm, endDate: e.target.value })}
                      />
                    </label>
                    <label>
                      Order
                      <input
                        type='number'
                        style={inputStyle}
                        value={expForm.order}
                        onChange={(e) => setExpForm({ ...expForm, order: e.target.value })}
                      />
                    </label>
                  </div>

                  <label>
                    Summary *
                    <textarea
                      rows={2}
                      required
                      style={inputStyle}
                      value={expForm.summary}
                      onChange={(e) => setExpForm({ ...expForm, summary: e.target.value })}
                    />
                  </label>

                  <label>
                    Achievements (one bullet per line)
                    <textarea
                      rows={4}
                      style={inputStyle}
                      value={expForm.achievements}
                      onChange={(e) => setExpForm({ ...expForm, achievements: e.target.value })}
                    />
                  </label>

                  <div className='actions' style={{ marginTop: 0 }}>
                    <button type='submit' className='btn'>
                      {editingExpId ? 'Update experience' : 'Create experience'}
                    </button>
                    {editingExpId && (
                      <button
                        type='button'
                        className='btn secondary'
                        onClick={() => {
                          setEditingExpId(null);
                          setExpForm(EMPTY_EXPERIENCE);
                        }}
                      >
                        Cancel edit
                      </button>
                    )}
                  </div>
                </form>

                <div className='stack'>
                  {experience.map((item) => (
                    <div key={item._id} className='card' style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <div>
                        <strong>{item.role}</strong> · {item.company}{' '}
                        <span className='muted'>(order {item.order})</span>
                        <p className='muted' style={{ margin: '0.25rem 0 0' }}>{item.summary}</p>
                      </div>
                      <div className='actions' style={{ marginTop: 0 }}>
                        <button type='button' className='btn secondary' onClick={() => startEditExp(item)}>
                          Edit
                        </button>
                        <button type='button' className='btn secondary' onClick={() => removeExperience(item._id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: SKILLS */}
            {tab === 'skills' && (
              <div className='stack'>
                <form onSubmit={saveSkill} className='card stack' style={{ gap: '0.85rem' }}>
                  <h2 style={{ margin: 0, fontSize: '1.2rem' }}>
                    {editingSkillId ? 'Edit Skill Category' : 'Add Skill Category'}
                  </h2>
                  <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
                    <label>
                      Category Name *
                      <input
                        style={inputStyle}
                        required
                        placeholder='Backend'
                        value={skillForm.category}
                        onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                      />
                    </label>
                    <label>
                      Order
                      <input
                        type='number'
                        style={inputStyle}
                        value={skillForm.order}
                        onChange={(e) => setSkillForm({ ...skillForm, order: e.target.value })}
                      />
                    </label>
                  </div>
                  <label>
                    Skills (comma-separated) *
                    <input
                      style={inputStyle}
                      required
                      placeholder='PHP 8, Laravel, Yii2, Node.js, Express'
                      value={skillForm.items}
                      onChange={(e) => setSkillForm({ ...skillForm, items: e.target.value })}
                    />
                  </label>
                  <div className='actions' style={{ marginTop: 0 }}>
                    <button type='submit' className='btn'>
                      {editingSkillId ? 'Update skill group' : 'Create skill group'}
                    </button>
                    {editingSkillId && (
                      <button
                        type='button'
                        className='btn secondary'
                        onClick={() => {
                          setEditingSkillId(null);
                          setSkillForm(EMPTY_SKILL);
                        }}
                      >
                        Cancel edit
                      </button>
                    )}
                  </div>
                </form>

                <div className='stack'>
                  {skillGroups.map((g) => (
                    <div key={g._id} className='card' style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <div>
                        <strong>{g.category}</strong> <span className='muted'>(order {g.order})</span>
                        <p className='muted' style={{ margin: '0.25rem 0 0' }}>
                          {(g.items || []).join(' · ')}
                        </p>
                      </div>
                      <div className='actions' style={{ marginTop: 0 }}>
                        <button type='button' className='btn secondary' onClick={() => startEditSkill(g)}>
                          Edit
                        </button>
                        <button type='button' className='btn secondary' onClick={() => removeSkill(g._id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: PROFILE, HERO, ABOUT & CONTACT */}
            {tab === 'profile' && profileForm && (
              <form onSubmit={saveProfile} className='card stack' style={{ gap: '0.9rem' }}>
                <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Hero, About &amp; Contact Settings</h2>

                <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
                  <label>
                    Full Name *
                    <input
                      style={inputStyle}
                      required
                      value={profileForm.name || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    />
                  </label>
                  <label>
                    Role Title *
                    <input
                      style={inputStyle}
                      required
                      value={profileForm.role || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, role: e.target.value })}
                    />
                  </label>
                  <label>
                    Hero Availability Pill
                    <input
                      style={inputStyle}
                      value={profileForm.statusText || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, statusText: e.target.value })}
                    />
                  </label>
                  <label>
                    Location
                    <input
                      style={inputStyle}
                      value={profileForm.location || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                    />
                  </label>
                </div>

                <label>
                  Hero Tagline *
                  <textarea
                    rows={2}
                    required
                    style={inputStyle}
                    value={profileForm.tagline || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, tagline: e.target.value })}
                  />
                </label>

                <label>
                  About Paragraphs (separate paragraphs with a blank line)
                  <textarea
                    rows={5}
                    style={inputStyle}
                    value={profileForm.aboutText || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, aboutText: e.target.value })}
                  />
                </label>

                <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
                  <label>
                    Hero Terminal Card Lines (`Label: Value` per line)
                    <textarea
                      rows={5}
                      style={inputStyle}
                      value={profileForm.terminalText || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, terminalText: e.target.value })}
                    />
                  </label>
                  <label>
                    Hero Metrics Strip (`Value | Label` per line)
                    <textarea
                      rows={5}
                      style={inputStyle}
                      value={profileForm.metricsText || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, metricsText: e.target.value })}
                    />
                  </label>
                </div>

                <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
                  <label>
                    Email *
                    <input
                      type='email'
                      style={inputStyle}
                      required
                      value={profileForm.email || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    />
                  </label>
                  <label>
                    GitHub URL
                    <input
                      style={inputStyle}
                      value={profileForm.github || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, github: e.target.value })}
                    />
                  </label>
                  <label>
                    LinkedIn URL
                    <input
                      style={inputStyle}
                      value={profileForm.linkedin || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, linkedin: e.target.value })}
                    />
                  </label>
                  <label>
                    Résumé URL
                    <input
                      style={inputStyle}
                      value={profileForm.resumeUrl || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, resumeUrl: e.target.value })}
                    />
                  </label>
                </div>

                <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
                  <label>
                    Footer Contact Heading
                    <input
                      style={inputStyle}
                      value={profileForm.contactHeading || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, contactHeading: e.target.value })}
                    />
                  </label>
                  <label>
                    Footer Contact Subtext
                    <input
                      style={inputStyle}
                      value={profileForm.contactSubtext || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, contactSubtext: e.target.value })}
                    />
                  </label>
                </div>

                <div className='actions' style={{ marginTop: 0 }}>
                  <button type='submit' className='btn'>
                    Save profile &amp; hero changes
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </section>
  );
}
