import { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function Admin() {
  const [passcode, setPasscode] = useState('');
  const [authorized, setAuthorized] = useState(false);
  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Utility Tool');
  const [description, setDescription] = useState('');
  const [techStack, setTechStack] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [saving, setSaving] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode === 'ukwebs2026') {
      setAuthorized(true);
      loadProjects();
    } else {
      alert('Incorrect Admin Passcode');
    }
  };

  async function loadProjects() {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('id', { ascending: true });
    if (error) alert('Error loading projects: ' + error.message);
    if (data) setProjects(data);
  }

  function resetForm() {
    setEditingId(null);
    setTitle('');
    setCategory('Utility Tool');
    setDescription('');
    setTechStack('');
    setLiveUrl('');
  }

  function startEdit(project) {
    setEditingId(project.id);
    setTitle(project.title || '');
    setCategory(project.category || 'Utility Tool');
    setDescription(project.description || '');
    setTechStack(project.tech_stack || '');
    setLiveUrl(project.live_url || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleSaveProject(e) {
    e.preventDefault();
    setSaving(true);

    const payload = {
      title: title.trim(),
      category: category.trim(),
      description: description.trim(),
      tech_stack: techStack.trim(),
      live_url: liveUrl.trim(),
    };

    if (editingId) {
      const { error } = await supabase.from('projects').update(payload).eq('id', editingId);
      if (error) {
        alert('Error updating project (Check Supabase UPDATE RLS policy): ' + error.message);
      } else {
        resetForm();
        loadProjects();
      }
    } else {
      const { error } = await supabase.from('projects').insert([payload]);
      if (error) {
        alert('Error adding project (Check Supabase INSERT RLS policy): ' + error.message);
      } else {
        resetForm();
        loadProjects();
      }
    }

    setSaving(false);
  }

  async function handleDeleteProject(id, projectTitle) {
    if (!window.confirm(`Delete "${projectTitle}" permanently?`)) return;
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
      alert('Error deleting project (Check Supabase DELETE RLS policy): ' + error.message);
    } else {
      if (editingId === id) resetForm();
      loadProjects();
    }
  }

  if (!authorized) {
    return (
      <div
        className="relative z-10 max-w-md mx-auto my-20 p-8 bg-white border-2 border-[#1A1B21] rounded-2xl text-[#1A1B21]"
        style={{ boxShadow: '5px 5px 0px #1A1B21' }}
      >
        <h2 className="font-headline text-xl mb-4">🔒 UK WEBS Admin Access</h2>
        <form onSubmit={handleLogin} className="flex flex-col gap-3.5">
          <input
            type="password"
            placeholder="Enter Admin Passcode"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            className="p-3 rounded-lg bg-[#F3F3FA] border-2 border-[#1A1B21] text-sm"
          />
          <button
            type="submit"
            className="bg-[#D91E2A] text-white border-2 border-[#1A1B21] py-3 rounded-full font-bold text-sm cursor-pointer"
            style={{ boxShadow: '2px 2px 0px #1A1B21' }}
          >
            Unlock Dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-6 py-14 text-[#1A1B21]">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-headline text-2xl sm:text-3xl uppercase">UK WEBS Project Manager</h1>
        <button
          type="button"
          onClick={() => setAuthorized(false)}
          className="px-4 py-2 rounded-full border-2 border-[#1A1B21] bg-white font-bold text-xs cursor-pointer"
        >
          Lock 🔒
        </button>
      </div>

      <form
        onSubmit={handleSaveProject}
        className="bg-white p-7 rounded-2xl border-2 border-[#1A1B21] flex flex-col gap-3.5 mb-10"
        style={{ boxShadow: editingId ? '5px 5px 0px #2B5BB5' : '4px 4px 0px #1A1B21' }}
      >
        <div className="flex justify-between items-center">
          <h3 className="font-headline text-lg text-[#1A1B21]">
            {editingId ? `✏️ Editing Project #${editingId}` : '+ Publish New Live Project'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-[#F3F3FA] border border-[#1A1B21] px-3 py-1 rounded-full text-xs font-bold cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <input
          required
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-2.5 rounded-lg bg-[#F3F3FA] border-2 border-[#1A1B21] text-sm"
        />
        <input
          required
          placeholder="Category (e.g., Utility Tool, Web Platform)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2.5 rounded-lg bg-[#F3F3FA] border-2 border-[#1A1B21] text-sm"
        />
        <textarea
          required
          rows={3}
          placeholder="Short Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="p-2.5 rounded-lg bg-[#F3F3FA] border-2 border-[#1A1B21] text-sm"
        />
        <input
          required
          placeholder="Tech Stack (e.g., React, Vercel, Tailwind)"
          value={techStack}
          onChange={(e) => setTechStack(e.target.value)}
          className="p-2.5 rounded-lg bg-[#F3F3FA] border-2 border-[#1A1B21] text-sm"
        />
        <input
          required
          placeholder="Live URL (https://...)"
          value={liveUrl}
          onChange={(e) => setLiveUrl(e.target.value)}
          className="p-2.5 rounded-lg bg-[#F3F3FA] border-2 border-[#1A1B21] text-sm"
        />

        <button
          type="submit"
          disabled={saving}
          className="bg-[#2B5BB5] text-white border-2 border-[#1A1B21] py-3 rounded-full font-bold text-sm cursor-pointer"
          style={{ boxShadow: '2px 2px 0px #1A1B21' }}
        >
          {saving ? 'Saving...' : editingId ? 'Save Changes to Live Site' : 'Publish to Live Site'}
        </button>
      </form>

      <h3 className="font-headline text-lg mb-4">Currently Live Projects ({projects.length})</h3>
      <div className="flex flex-col gap-3">
        {projects.map((p) => (
          <div
            key={p.id}
            className="bg-white p-4 rounded-xl border-2 border-[#1A1B21] flex justify-between items-center gap-4 flex-wrap"
            style={{ boxShadow: '3px 3px 0px #1A1B21' }}
          >
            <div className="flex-1 min-w-[240px]">
              <div className="font-bold text-base">
                {p.title} <span className="text-[#5C3F3D] font-mono text-xs">• {p.category}</span>
              </div>
              <p className="text-xs text-[#5C3F3D] my-1">{p.description}</p>
              <div className="font-mono text-xs text-[#2B5BB5]">{p.live_url}</div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={p.live_url}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-full bg-[#D9E2FF] text-[#002D6F] border border-[#1A1B21] font-bold text-xs"
              >
                Visit ↗
              </a>
              <button
                type="button"
                onClick={() => startEdit(p)}
                className="px-3 py-1.5 rounded-full bg-amber-100 text-amber-900 border border-[#1A1B21] font-bold text-xs cursor-pointer"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDeleteProject(p.id, p.title)}
                className="px-3 py-1.5 rounded-full bg-[#FFDAD7] text-[#B10019] border border-[#1A1B21] font-bold text-xs cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}