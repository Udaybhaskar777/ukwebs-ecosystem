import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAllProjects() {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('id', { ascending: false });

      if (!error && data) setProjects(data);
      setLoading(false);
    }
    fetchAllProjects();
  }, []);

  const categories = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))];
  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="relative z-10 text-[#1A1B21]">
      {/* HEADER */}
      <section
        className="border-b-2 border-[#1A1B21] bg-white"
        style={{
          backgroundImage: 'radial-gradient(rgba(26, 27, 33, 0.065) 1.25px, transparent 1.25px)',
          backgroundSize: '16px 16px',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold text-[#B10019] uppercase">
              ● COMPLETE DEPLOYMENT ARCHIVE
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl text-[#1A1B21] uppercase mt-1 mb-3">
              Live Projects &amp; Ecosystem Tools
            </h1>
            <p className="text-base text-[#5C3F3D] leading-relaxed">
              Explore every web platform, community app, and free browser utility built and maintained under UK WEBS.
            </p>
          </div>

          <Link
            to="/batch-generator"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B5BB5] text-white border-2 border-[#1A1B21] font-bold text-xs sm:text-sm hover:-translate-y-0.5 transition-transform shrink-0"
            style={{ boxShadow: '3px 3px 0px #1A1B21' }}
          >
            <span>Open .BAT Launcher Maker</span>
            <span className="material-symbols-outlined text-base">terminal</span>
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        {/* CATEGORY FILTER CHIPS */}
        <div className="flex gap-2.5 flex-wrap mb-8">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold border-2 border-[#1A1B21] cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#D91E2A] text-white'
                    : 'bg-white text-[#1A1B21] hover:border-[#D91E2A]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div
            className="bg-white border-2 border-[#1A1B21] rounded-xl p-12 text-center font-mono text-sm text-[#5C3F3D]"
            style={{ boxShadow: '4px 4px 0px #1A1B21' }}
          >
            Loading projects...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="h-full p-6 rounded-xl bg-white border-2 border-[#1A1B21] flex flex-col justify-between gap-6 hover:-translate-y-1.5 hover:border-[#D91E2A] transition-transform"
                style={{ boxShadow: '4px 4px 0px #1A1B21' }}
              >
                <header className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-0.5 rounded-full bg-[#D91E2A] text-white font-mono text-xs font-semibold">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#2B5BB5]">
                      <span className="w-2 h-2 rounded-full bg-[#D91E2A]" /> LIVE
                    </span>
                  </div>

                  <h3 className="font-headline text-xl text-[#1A1B21]">{project.title}</h3>
                  <p className="text-sm text-[#5C3F3D] leading-relaxed">{project.description}</p>
                </header>

                <footer className="pt-4 border-t border-[#C6C6CD] flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#5C3F3D] truncate max-w-[170px]">
                    {project.tech_stack}
                  </span>
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-sm text-[#B10019] hover:underline shrink-0"
                  >
                    <span>Launch Site</span>
                    <span className="material-symbols-outlined text-base">arrow_outward</span>
                  </a>
                </footer>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}