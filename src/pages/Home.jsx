import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [totalCount, setTotalCount] = useState(5);
  const [loading, setLoading] = useState(true);
  const [activeDock, setActiveDock] = useState('dockit');

  useEffect(() => {
    async function loadProjects() {
      const { data, count, error } = await supabase
        .from('projects')
        .select('*', { count: 'exact' })
        .order('id', { ascending: false });

      if (!error && data) {
        setTotalCount(count || data.length);
        setFeaturedProjects(data.slice(0, 3));
      }
      setLoading(false);
    }
    loadProjects();
  }, []);

  const dockTools = {
    dockit: {
      tab: 'UK DocKit Suite',
      title: 'UK DocKit Suite',
      stack: 'React • pdf-lib • HTML5 Canvas',
      desc: 'All-in-one client-side document studio: SSC/RRB/UPSC photo & signature exact-KB formatter, blank white page PDF remover, PDF merger, and certificate compressor.',
      endpoint: 'ukdockit-react.vercel.app',
      url: 'https://ukdockit-react.vercel.app/',
      internal: false,
    },
    downloaders: {
      tab: 'UK Downloaders',
      title: 'UK Downloaders',
      stack: 'React • Vercel Edge • MP3 Engine',
      desc: 'Paste any Instagram Reel, Post, Carousel, Story, Highlight, YouTube, or X link to extract HD MP4 video, clean MP3 audio, or crisp slide images.',
      endpoint: 'ukdownloaders-react.vercel.app',
      url: 'https://ukdownloaders-react.vercel.app/',
      internal: false,
    },
    batch: {
      tab: 'Batch Maker (.BAT)',
      title: 'Instant .BAT Launcher Maker',
      stack: 'React • Supabase • Windows Automation',
      desc: 'Build one-click Windows .bat launchers for websites, .exe apps, and study PDFs—or download Job Aspirant Hub & Close All Apps packs.',
      endpoint: '/batch-generator',
      url: '/batch-generator',
      internal: true,
    },
    bharatyatra: {
      tab: 'UK Bharat Yatra',
      title: 'UK Bharat Yatra',
      stack: 'React • Supabase PostgreSQL',
      desc: 'State-wise tourism explorer cataloging Indian destinations, heritage guides, and travel logistics.',
      endpoint: 'uk-bharat-yatra.vercel.app',
      url: 'https://uk-bharat-yatra.vercel.app/',
      internal: false,
    },
  };

  const currentTool = dockTools[activeDock];

  const coreCapabilities = [
    {
      tag: '01 / WEB APPS',
      title: 'Full-Stack React & PHP Platforms',
      desc: 'Fast, database-backed web applications with Supabase, authentication, and live admin dashboards.',
    },
    {
      tag: '02 / LOCAL BUSINESS',
      title: 'Digital Storefronts & Menu Portals',
      desc: 'Zero-commission digital catalogs and responsive portals for clinics, cafés, and local brands.',
    },
    {
      tag: '03 / BROWSER TOOLS',
      title: 'High-Speed Utility & PWA Tools',
      desc: 'Installable Progressive Web Apps, document formatters, and automation utilities engineered for speed.',
    },
  ];

  return (
    <div className="relative z-10 text-[#1A1B21]">
      {/* SPIDER-VERSE HERO SECTION */}
      <section
        className="relative overflow-hidden bg-white border-b-2 border-[#1A1B21]"
        style={{
          backgroundImage: 'radial-gradient(rgba(26, 27, 33, 0.065) 1.25px, transparent 1.25px)',
          backgroundSize: '16px 16px',
        }}
      >
        {/* Top-Right Crimson Spiderweb */}
        <svg
          className="pointer-events-none absolute -top-6 -right-6 w-80 h-80 text-[#D91E2A]/15"
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
        >
          <path d="M240 0L120 120M240 0L240 240M240 0L0 0M240 0L40 180M240 0L180 220M240 0L60 80" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="240" cy="0" r="48" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="240" cy="0" r="96" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="240" cy="0" r="144" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="240" cy="0" r="192" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        {/* Top-Left Cobalt Blue Spiderweb */}
        <svg
          className="pointer-events-none absolute -top-6 -left-6 w-72 h-72 text-[#2B5BB5]/15"
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 0L120 120M0 0L0 240M0 0L240 0M0 0L200 180M0 0L60 220M0 0L180 80" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="48" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="96" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="144" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-14 pb-16 flex flex-col items-center text-center gap-6">
          <div
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#2B5BB5] text-white border-2 border-[#1A1B21]"
            style={{ boxShadow: '2px 2px 0px #1A1B21' }}
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="font-mono text-xs font-semibold">
              SPIDER-WEB SPEED • {totalCount}+ LIVE DEPLOYMENTS
            </span>
          </div>

          <h1 className="font-headline text-3xl sm:text-5xl lg:text-[52px] lg:leading-[56px] text-[#1A1B21] max-w-4xl uppercase tracking-tight">
            Fast Web Apps, Client Portals &amp; Free Public Utilities.
          </h1>

          <p className="text-base sm:text-lg text-[#5C3F3D] max-w-2xl leading-relaxed">
            Every utility tool we build is free for the public—zero sign-ups, zero paywalls. Explore our live web tools and full-stack platforms, or partner with us to launch your own high-speed website.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D91E2A] text-white border-2 border-[#1A1B21] font-semibold text-sm hover:-translate-y-0.5 transition-transform"
              style={{ boxShadow: '3px 3px 0px #1A1B21' }}
            >
              <span>Explore All {totalCount}+ Live Projects</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>

            <Link
              to="/pricing"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[#1A1B21] border-2 border-[#1A1B21] font-semibold text-sm hover:-translate-y-0.5 hover:text-[#B10019] transition-transform"
              style={{ boxShadow: '3px 3px 0px #1A1B21' }}
            >
              <span>View Packages &amp; Pricing</span>
            </Link>
          </div>

          {/* INTERACTIVE LIVE TOOL DOCK */}
          <div
            className="w-full mt-6 rounded-2xl bg-white border-2 border-[#1A1B21] p-4 md:p-6 text-left"
            style={{ boxShadow: '4px 4px 0px #1A1B21' }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b-2 border-[#1A1B21]">
              <div className="flex flex-wrap items-center gap-1.5 bg-[#F3F3FA] p-1.5 rounded-full border-2 border-[#1A1B21]">
                {Object.entries(dockTools).map(([key, item]) => {
                  const active = activeDock === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveDock(key)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#D91E2A] text-white'
                          : 'text-[#1A1B21] hover:text-[#B10019]'
                      }`}
                    >
                      {item.tab}
                    </button>
                  );
                })}
              </div>

              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D9E2FF] text-[#002D6F] border border-[#2B5BB5] font-mono text-xs font-semibold self-start md:self-auto">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2B5BB5]" />
                FREE • PUBLIC ACCESS
              </span>
            </div>

            <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8 flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-headline text-xl sm:text-2xl text-[#1A1B21]">{currentTool.title}</h2>
                  <span className="px-3 py-0.5 rounded-full bg-[#F3F3FA] border border-[#1A1B21] font-mono text-xs text-[#2B5BB5] font-semibold">
                    {currentTool.stack}
                  </span>
                </div>
                <p className="text-sm text-[#5C3F3D] max-w-2xl leading-relaxed">{currentTool.desc}</p>
              </div>

              <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end justify-end gap-3">
                <span className="font-mono text-xs text-[#5C3F3D]">{currentTool.endpoint}</span>
                {currentTool.internal ? (
                  <Link
                    to={currentTool.url}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#2B5BB5] text-white border-2 border-[#1A1B21] font-semibold text-sm hover:-translate-y-0.5 transition-transform"
                    style={{ boxShadow: '2px 2px 0px #1A1B21' }}
                  >
                    <span>Open Live Tool</span>
                    <span className="material-symbols-outlined text-base">arrow_outward</span>
                  </Link>
                ) : (
                  <a
                    href={currentTool.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#2B5BB5] text-white border-2 border-[#1A1B21] font-semibold text-sm hover:-translate-y-0.5 transition-transform"
                    style={{ boxShadow: '2px 2px 0px #1A1B21' }}
                  >
                    <span>Open Live Tool</span>
                    <span className="material-symbols-outlined text-base">arrow_outward</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED LIVE DEPLOYMENTS (SUPABASE FEED) */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-5 border-b-2 border-[#1A1B21]">
          <div>
            <span className="font-mono text-xs font-bold text-[#B10019] uppercase">● LIVE PRODUCTION FEED</span>
            <h2 className="font-headline text-2xl sm:text-3xl text-[#1A1B21] mt-1">
              Featured Live Deployments
            </h2>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-bold text-sm text-[#2B5BB5] hover:text-[#B10019] transition-colors"
          >
            <span>Open Full Portfolio ({totalCount}+ Live Builds)</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>

        {loading ? (
          <div
            className="bg-white border-2 border-[#1A1B21] rounded-xl p-12 text-center font-mono text-sm text-[#5C3F3D]"
            style={{ boxShadow: '4px 4px 0px #1A1B21' }}
          >
            Loading live deployments from Supabase...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {featuredProjects.map((project) => (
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
                    <span>Launch App</span>
                    <span className="material-symbols-outlined text-base">arrow_outward</span>
                  </a>
                </footer>
              </article>
            ))}
          </div>
        )}

        {/* ECOSYSTEM EXPLORE BANNER */}
        <div
          className="mt-8 p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#1A1B21] flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
          style={{
            boxShadow: '4px 4px 0px #1A1B21',
            backgroundImage: 'radial-gradient(rgba(26, 27, 33, 0.06) 1.25px, transparent 1.25px)',
            backgroundSize: '16px 16px',
          }}
        >
          <div>
            <div className="font-headline text-lg sm:text-xl text-[#1A1B21] mb-1">
              Explore Complete Ecosystem &amp; Automation Tools ({totalCount}+ Live Builds)
            </div>
            <p className="text-sm text-[#5C3F3D]">
              Includes <strong>UK DocKit Suite</strong>, <strong>UK Downloaders</strong>,{' '}
              <strong>UK Bharat Yatra</strong>, <strong>Matladukundham</strong>, and the{' '}
              <strong>.BAT Launcher Maker</strong>.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D91E2A] text-white border-2 border-[#1A1B21] font-semibold text-sm hover:-translate-y-0.5 transition-transform shrink-0"
            style={{ boxShadow: '3px 3px 0px #1A1B21' }}
          >
            <span>Open Full Portfolio →</span>
          </Link>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="max-w-7xl mx-auto px-6 pb-12">
        <div className="mb-8">
          <span className="font-mono text-xs font-bold text-[#2B5BB5] uppercase">CAPABILITIES</span>
          <h2 className="font-headline text-2xl sm:text-3xl text-[#1A1B21] mt-1">
            Built for Speed &amp; Real Users
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coreCapabilities.map((item) => (
            <div
              key={item.tag}
              className="p-6 rounded-xl bg-white border-2 border-[#1A1B21]"
              style={{ boxShadow: '4px 4px 0px #1A1B21' }}
            >
              <div className="font-mono text-xs font-bold text-[#B10019] mb-2">{item.tag}</div>
              <h3 className="font-headline text-lg text-[#1A1B21] mb-2">{item.title}</h3>
              <p className="text-sm text-[#5C3F3D] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}