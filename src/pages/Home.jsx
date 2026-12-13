import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [activeDock, setActiveDock] = useState('dockit');

  // Contact form states
  const [selectedPlan, setSelectedPlan] = useState('Business Pro (₹6,999)');
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [businessType, setBusinessType] = useState('');

  useEffect(() => {
    async function loadProjects() {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('id', { ascending: false });

      if (!error && data) {
        setProjects(data);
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
      endpoint: '/batch-maker',
      url: '/batch-maker',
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

  const categories = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))];
  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const services = [
    {
      tag: '01 / WEB APPS',
      title: 'Custom Business Websites',
      desc: 'Fast, responsive multi-page websites tailored for clinics, gyms, coaching centers, real estate, and local brands.',
      chips: ['Mobile-First', 'SEO Ready', 'Custom Branding'],
    },
    {
      tag: '02 / STOREFRONTS',
      title: 'Digital Catalogs & Ordering Portals',
      desc: 'Interactive QR-ready business catalogs designed for instant mobile browsing and zero-commission enquiries.',
      chips: ['QR Ready', 'Zero Commission', 'Instant Updates'],
    },
    {
      tag: '03 / FULL-STACK',
      title: 'React & Cloud Web Applications',
      desc: 'Dynamic applications with user authentication, live PostgreSQL databases, and real-time admin dashboards.',
      chips: ['React.js', 'Supabase', 'Scalable'],
    },
    {
      tag: '04 / AUTOMATION',
      title: 'Browser Utilities & PWA Tools',
      desc: 'Specialized client-side utilities like UK DocKit Suite and .BAT Launcher Maker built for speed and zero server lag.',
      chips: ['HTML5 Canvas', 'Offline PWA', 'Fast Execution'],
    },
  ];

  const packages = [
    {
      name: 'Starter Landing Page',
      price: '₹2,999',
      tag: 'Best for Shops & Creators',
      features: [
        '1-Page High-Speed Responsive Design',
        'Direct Email Inquiry Form',
        'Mobile-First UI + Google Maps Embed',
        'Free Cloud Hosting Setup',
        'Delivered in 48 Hours',
      ],
      highlight: false,
    },
    {
      name: 'Business Pro',
      price: '₹6,999',
      tag: 'Most Popular',
      features: [
        'Up to 5 Custom Pages',
        'Live Cloud Database Integration',
        'SEO Optimization + Fast Loading',
        'Custom Domain Connection Support',
        '1 Month Free Priority Support',
      ],
      highlight: true,
    },
    {
      name: 'Custom Web App',
      price: '₹14,999+',
      tag: 'Full-Stack Ecosystem',
      features: [
        'React.js Frontend + Cloud Database',
        'Custom Admin Dashboard',
        'User Authentication & Role Access',
        'API Integrations (Email, Payments, Maps)',
        'Scalable Architecture for High Traffic',
      ],
      highlight: false,
    },
  ];

  const handleSelectPackage = (pkgLabel) => {
    setSelectedPlan(pkgLabel);
    const contactEl = document.getElementById('contact-section');
    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEmailRedirect = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New UK WEBS Inquiry: ${clientName} - ${selectedPlan}`);
    const body = encodeURIComponent(
      `Hi UK WEBS,\n\nClient Name: ${clientName}\nClient Contact: ${clientContact}\nBusiness / Idea: ${businessType}\nSelected Package: ${selectedPlan}\n\nLet's connect!`
    );
    window.location.href = `mailto:udaybhaskarnidigattu@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div id="home-section" className="relative z-10 text-[#1A1B21]">
      {/* ========================================================= */}
      {/* 1. SPIDER-VERSE HERO & INTERACTIVE TOOL DOCK              */}
      {/* ========================================================= */}
      <section
        className="relative overflow-hidden bg-white border-b-2 border-[#1A1B21]"
        style={{
          backgroundImage: 'radial-gradient(rgba(26, 27, 33, 0.065) 1.25px, transparent 1.25px)',
          backgroundSize: '16px 16px',
        }}
      >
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
              SPIDER-WEB SPEED • {projects.length || 5}+ LIVE DEPLOYMENTS
            </span>
          </div>

          <h1 className="font-headline text-3xl sm:text-5xl lg:text-[52px] lg:leading-[56px] text-[#1A1B21] max-w-4xl uppercase tracking-tight">
            Fast Web Apps, Client Portals &amp; Free Public Utilities.
          </h1>

          <p className="text-base sm:text-lg text-[#5C3F3D] max-w-2xl leading-relaxed">
            Every utility tool we build is free for the public—zero sign-ups, zero paywalls. Explore our live web tools and full-stack platforms below, or partner with us to launch your own high-speed website.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <a
              href="#projects-section"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D91E2A] text-white border-2 border-[#1A1B21] font-semibold text-sm hover:-translate-y-0.5 transition-transform"
              style={{ boxShadow: '3px 3px 0px #1A1B21' }}
            >
              <span>Explore All {projects.length || 5}+ Live Projects</span>
              <span className="material-symbols-outlined text-base">arrow_downward</span>
            </a>

            <a
              href="#pricing-section"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[#1A1B21] border-2 border-[#1A1B21] font-semibold text-sm hover:-translate-y-0.5 hover:text-[#B10019] transition-transform"
              style={{ boxShadow: '3px 3px 0px #1A1B21' }}
            >
              <span>View Services &amp; Pricing</span>
            </a>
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

      {/* ========================================================= */}
      {/* 2. ALL LIVE PROJECTS & ECOSYSTEM TOOLS (SUPABASE FEED)    */}
      {/* ========================================================= */}
      <section id="projects-section" className="max-w-7xl mx-auto px-6 py-16 scroll-mt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b-2 border-[#1A1B21]">
          <div>
            <span className="font-mono text-xs font-bold text-[#B10019] uppercase">
              ● COMPLETE ECOSYSTEM ARCHIVE
            </span>
            <h2 className="font-headline text-2xl sm:text-4xl text-[#1A1B21] uppercase mt-1">
              Live Projects &amp; Public Tools
            </h2>
          </div>

          <Link
            to="/batch-maker"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B5BB5] text-white border-2 border-[#1A1B21] font-bold text-xs sm:text-sm hover:-translate-y-0.5 transition-transform shrink-0"
            style={{ boxShadow: '3px 3px 0px #1A1B21' }}
          >
            <span>Open .BAT Launcher Maker</span>
            <span className="material-symbols-outlined text-base">terminal</span>
          </Link>
        </div>

        {/* Category Filter Pills */}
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
            Loading live projects from Supabase...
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

      {/* ========================================================= */}
      {/* 3. SERVICES & CAPABILITIES                                */}
      {/* ========================================================= */}
      <section
        id="services-section"
        className="border-y-2 border-[#1A1B21] bg-white py-16 scroll-mt-16"
        style={{
          backgroundImage: 'radial-gradient(rgba(26, 27, 33, 0.055) 1.25px, transparent 1.25px)',
          backgroundSize: '16px 16px',
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10 pb-5 border-b-2 border-[#1A1B21]">
            <span className="font-mono text-xs font-bold text-[#2B5BB5] uppercase">
              WHAT WE BUILD
            </span>
            <h2 className="font-headline text-2xl sm:text-4xl text-[#1A1B21] uppercase mt-1">
              End-to-End Web Engineering Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.tag}
                className="bg-white border-2 border-[#1A1B21] rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform"
                style={{ boxShadow: '4px 4px 0px #1A1B21' }}
              >
                <div>
                  <div className="font-mono text-xs font-bold text-[#B10019] mb-2">{s.tag}</div>
                  <h3 className="font-headline text-lg text-[#1A1B21] mb-2">{s.title}</h3>
                  <p className="text-sm text-[#5C3F3D] leading-relaxed mb-5">{s.desc}</p>
                </div>
                <div className="flex gap-1.5 flex-wrap">
                  {s.chips.map((c, idx) => (
                    <span
                      key={idx}
                      className="bg-[#F3F3FA] text-[#1A1B21] border border-[#1A1B21] px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. PRICING PACKAGES                                       */}
      {/* ========================================================= */}
      <section id="pricing-section" className="max-w-7xl mx-auto px-6 py-16 scroll-mt-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-mono text-xs font-bold text-[#B10019] uppercase">
            CLEAR &amp; HONEST PRICING
          </span>
          <h2 className="font-headline text-3xl sm:text-4xl uppercase mt-1">
            Packages Built for Growth
          </h2>
          <p className="text-sm sm:text-base text-[#5C3F3D] mt-2">
            Pay once, own your digital asset forever. Zero hidden monthly traps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-8 border-2 flex flex-col justify-between bg-white hover:-translate-y-1 transition-transform ${
                pkg.highlight ? 'border-[#D91E2A]' : 'border-[#1A1B21]'
              }`}
              style={{ boxShadow: pkg.highlight ? '6px 6px 0px #D91E2A' : '4px 4px 0px #1A1B21' }}
            >
              <div>
                <span
                  className={`inline-block px-3.5 py-1 rounded-full font-mono text-xs font-bold mb-4 border border-[#1A1B21] ${
                    pkg.highlight ? 'bg-[#D91E2A] text-white' : 'bg-[#D9E2FF] text-[#002D6F]'
                  }`}
                >
                  {pkg.tag}
                </span>
                <h3 className="font-headline text-xl text-[#1A1B21]">{pkg.name}</h3>
                <div className="font-headline text-4xl text-[#1A1B21] my-4">{pkg.price}</div>
                <ul className="flex flex-col gap-3 mb-7 pt-4 border-t border-[#C6C6CD]">
                  {pkg.features.map((feat, i) => (
                    <li key={i} className="text-sm text-[#5C3F3D] flex items-start gap-2">
                      <span className="text-[#2B5BB5] font-bold">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectPackage(`${pkg.name} (${pkg.price})`)}
                className={`w-full py-3 rounded-full border-2 border-[#1A1B21] font-bold text-sm cursor-pointer transition-transform hover:-translate-y-0.5 ${
                  pkg.highlight ? 'bg-[#D91E2A] text-white' : 'bg-[#2B5BB5] text-white'
                }`}
                style={{ boxShadow: '2px 2px 0px #1A1B21' }}
              >
                Select {pkg.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. ABOUT UK WEBS & 4-STEP PROCESS                         */}
      {/* ========================================================= */}
      <section
        id="about-section"
        className="border-y-2 border-[#1A1B21] bg-white py-16 scroll-mt-16"
        style={{
          backgroundImage: 'radial-gradient(rgba(26, 27, 33, 0.055) 1.25px, transparent 1.25px)',
          backgroundSize: '16px 16px',
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-bold text-[#2B5BB5] uppercase">
                ABOUT UK WEBS
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl uppercase mt-2 mb-4">
                Built in Vizianagaram for Real Users &amp; Growing Brands
              </h2>
              <p className="text-base text-[#5C3F3D] leading-relaxed mb-6">
                Founded by <strong>Nidigattu Uday Bhaskar</strong> in Vizianagaram, Andhra Pradesh,{' '}
                <strong>UK WEBS</strong> combines free public utility engineering (document formatters, media tools, Windows automation) with high-speed custom web development for businesses and startups[cite: 12].
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  className="bg-[#F9F9FF] border-2 border-[#1A1B21] rounded-xl p-5"
                  style={{ boxShadow: '3px 3px 0px #1A1B21' }}
                >
                  <div className="font-headline text-base mb-1">⚡ Modern Cloud Stack</div>
                  <p className="text-xs text-[#5C3F3D] leading-relaxed">
                    React.js, Tailwind CSS, Supabase PostgreSQL, PHP/MySQL &amp; Vercel Global Edge deployment[cite: 12].
                  </p>
                </div>
                <div
                  className="bg-[#F9F9FF] border-2 border-[#1A1B21] rounded-xl p-5"
                  style={{ boxShadow: '3px 3px 0px #1A1B21' }}
                >
                  <div className="font-headline text-base mb-1">🤝 100% Code Ownership</div>
                  <p className="text-xs text-[#5C3F3D] leading-relaxed">
                    Zero vendor lock-in. You own your source code, database, and domain from day one[cite: 12].
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { num: '01', title: 'Scope & Plan', desc: 'Define goals, pages, and features clearly.' },
                { num: '02', title: 'Comic-Fast UI', desc: 'Mobile-first responsive screens & branding.' },
                { num: '03', title: 'Full-Stack Build', desc: 'React frontend + Supabase/MySQL APIs.' },
                { num: '04', title: 'Edge Launch', desc: 'SSL, speed checks & full handover.' },
              ].map((step, idx) => (
                <div
                  key={step.num}
                  className="bg-white border-2 border-[#1A1B21] rounded-xl p-5"
                  style={{ boxShadow: '3px 3px 0px #1A1B21' }}
                >
                  <span
                    className={`font-headline text-xl ${
                      idx % 2 === 0 ? 'text-[#D91E2A]' : 'text-[#2B5BB5]'
                    }`}
                  >
                    {step.num}
                  </span>
                  <h3 className="font-headline text-base mt-2 mb-1">{step.title}</h3>
                  <p className="text-xs text-[#5C3F3D] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. CONTACT / LAUNCH PROJECT FORM                          */}
      {/* ========================================================= */}
      <section id="contact-section" className="max-w-3xl mx-auto px-6 py-16 scroll-mt-16">
        <div
          className="bg-white border-2 border-[#1A1B21] rounded-2xl p-7 sm:p-10"
          style={{ boxShadow: '6px 6px 0px #1A1B21' }}
        >
          <div className="text-center mb-7">
            <span className="font-mono text-xs font-bold text-[#B10019] uppercase">
              START YOUR PROJECT
            </span>
            <h2 className="font-headline text-3xl uppercase mt-1 mb-2">
              Request a Project Quote
            </h2>
            <p className="text-sm text-[#5C3F3D]">
              Fill in your project requirements below to email our engineering team directly[cite: 15].
            </p>
          </div>

          <form onSubmit={handleEmailRedirect} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs font-bold text-[#5C3F3D] mb-1.5">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Rahul Sharma"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full p-3 rounded-lg bg-[#F3F3FA] border-2 border-[#1A1B21] text-sm focus:border-[#D91E2A] focus:ring-0"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-bold text-[#5C3F3D] mb-1.5">
                  YOUR EMAIL OR CONTACT INFO
                </label>
                <input
                  type="text"
                  required
                  placeholder="So we can reply back to you"
                  value={clientContact}
                  onChange={(e) => setClientContact(e.target.value)}
                  className="w-full p-3 rounded-lg bg-[#F3F3FA] border-2 border-[#1A1B21] text-sm focus:border-[#D91E2A] focus:ring-0"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs font-bold text-[#5C3F3D] mb-1.5">
                BUSINESS / WEBSITE IDEA
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Storefront, Clinic, Portfolio, Custom Utility"
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full p-3 rounded-lg bg-[#F3F3FA] border-2 border-[#1A1B21] text-sm focus:border-[#D91E2A] focus:ring-0"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-bold text-[#5C3F3D] mb-1.5">
                SELECTED PACKAGE
              </label>
              <select
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
                className="w-full p-3 rounded-lg bg-[#F3F3FA] border-2 border-[#1A1B21] text-sm focus:border-[#D91E2A] focus:ring-0"
              >
                <option value="Starter Landing Page (₹2,999)">Starter Landing Page (₹2,999)</option>
                <option value="Business Pro (₹6,999)">Business Pro (₹6,999)</option>
                <option value="Custom Web App (₹14,999+)">Custom Web App (₹14,999+)</option>
              </select>
            </div>

            <button
              type="submit"
              className="mt-2 bg-[#D91E2A] text-white border-2 border-[#1A1B21] py-3.5 rounded-full font-bold text-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
              style={{ boxShadow: '3px 3px 0px #1A1B21' }}
            >
              ✉️ Send Inquiry via Email →
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}