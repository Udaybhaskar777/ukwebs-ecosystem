import { Link } from 'react-router-dom';

export default function Pricing() {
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

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 text-[#1A1B21]">
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="font-mono text-xs font-bold text-[#B10019] uppercase">
          CLEAR &amp; HONEST PRICING
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl uppercase mt-2">
          Packages Built for Growth
        </h1>
        <p className="text-base text-[#5C3F3D] mt-2">
          Pay once, own your digital asset forever. Zero hidden charges.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {packages.map((pkg, idx) => (
          <div
            key={idx}
            className={`rounded-2xl p-8 border-2 flex flex-col justify-between hover:-translate-y-1 transition-transform ${
              pkg.highlight
                ? 'bg-white border-[#D91E2A]'
                : 'bg-white border-[#1A1B21]'
            }`}
            style={{ boxShadow: pkg.highlight ? '6px 6px 0px #D91E2A' : '4px 4px 0px #1A1B21' }}
          >
            <div>
              <span
                className={`inline-block px-3.5 py-1 rounded-full font-mono text-xs font-bold mb-4 border border-[#1A1B21] ${
                  pkg.highlight
                    ? 'bg-[#D91E2A] text-white'
                    : 'bg-[#D9E2FF] text-[#002D6F]'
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

            <Link
              to={`/contact?plan=${encodeURIComponent(`${pkg.name} (${pkg.price})`)}`}
              className={`block text-center py-3 rounded-full border-2 border-[#1A1B21] font-bold text-sm transition-transform hover:-translate-y-0.5 ${
                pkg.highlight
                  ? 'bg-[#D91E2A] text-white'
                  : 'bg-[#2B5BB5] text-white'
              }`}
              style={{ boxShadow: '2px 2px 0px #1A1B21' }}
            >
              Select {pkg.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}