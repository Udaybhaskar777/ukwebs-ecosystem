import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      title: 'Custom Business Websites',
      desc: 'Fast, responsive multi-page websites tailored for clinics, gyms, coaching centers, real estate, and local brands.',
      tags: ['Mobile-First', 'SEO Ready', 'Custom Branding'],
    },
    {
      title: 'Digital Storefronts & Menu Portals',
      desc: 'Interactive QR-ready restaurant and local business catalogs designed for instant mobile browsing and zero-commission enquiries.',
      tags: ['QR Menu', 'Zero Commission', 'Instant Updates'],
    },
    {
      title: 'Full-Stack React & Cloud Web Apps',
      desc: 'Dynamic applications with user authentication, live PostgreSQL databases, and real-time dashboards.',
      tags: ['React.js', 'Supabase', 'Scalable'],
    },
    {
      title: 'Custom Admin Dashboards',
      desc: 'Manage your products, portfolio items, prices, or announcements yourself without touching a single line of code.',
      tags: ['Role Access', 'Easy UI', 'Cloud Sync'],
    },
    {
      title: 'Utility & Browser Tools',
      desc: 'Specialized browser-based utilities (like UK DocKit Suite) built for high-speed client-side processing.',
      tags: ['HTML5 Canvas', 'Fast Execution', 'Zero Server Lag'],
    },
    {
      title: 'Website Redesign & Speed Optimization',
      desc: 'Upgrade slow legacy websites into modern, lightning-fast experiences hosted on global edge networks.',
      tags: ['Vercel CI/CD', 'Core Web Vitals', 'SSL Security'],
    },
  ];

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 text-[#1A1B21]">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="font-mono text-xs font-bold text-[#2B5BB5] uppercase">WHAT WE BUILD</span>
        <h1 className="font-headline text-3xl sm:text-4xl uppercase mt-2 mb-3">
          End-to-End Web Solutions
        </h1>
        <p className="text-base text-[#5C3F3D]">
          Everything you need to launch, manage, and scale your digital presence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, idx) => (
          <div
            key={idx}
            className="bg-white border-2 border-[#1A1B21] rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform"
            style={{ boxShadow: '4px 4px 0px #1A1B21' }}
          >
            <div>
              <h3 className="font-headline text-lg text-[#1A1B21] mb-2">{s.title}</h3>
              <p className="text-sm text-[#5C3F3D] leading-relaxed mb-5">{s.desc}</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {s.tags.map((t, i) => (
                <span
                  key={i}
                  className="bg-[#F3F3FA] text-[#1A1B21] border border-[#1A1B21] px-2.5 py-1 rounded-full font-mono text-xs font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          to="/pricing"
          className="inline-flex items-center gap-2 bg-[#D91E2A] text-white border-2 border-[#1A1B21] px-7 py-3.5 rounded-full font-bold text-sm hover:-translate-y-0.5 transition-transform"
          style={{ boxShadow: '3px 3px 0px #1A1B21' }}
        >
          View Packages &amp; Pricing →
        </Link>
      </div>
    </div>
  );
}