import { Link } from 'react-router-dom';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Discovery & Strategy',
      desc: 'You share your business goals, target users, and reference ideas via our inquiry form.',
    },
    {
      num: '02',
      title: 'UI/UX & Brand Wireframe',
      desc: 'We craft a mobile-first, high-energy visual layout tailored to your brand identity and audience.',
    },
    {
      num: '03',
      title: 'Full-Stack Engineering',
      desc: 'We build your frontend in React/HTML5 and connect live cloud databases, forms, or APIs.',
    },
    {
      num: '04',
      title: 'Testing & Cloud Launch',
      desc: 'After speed optimization and mobile testing, we deploy live with SSL security and edge caching.',
    },
  ];

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 text-[#1A1B21]">
      <span className="font-mono text-xs font-bold text-[#2B5BB5] uppercase">HOW WE WORK</span>
      <h1 className="font-headline text-3xl sm:text-4xl uppercase mt-2 mb-10">
        From Idea to Live Website in 4 Steps
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {steps.map((s, idx) => (
          <div
            key={s.num}
            className="bg-white border-2 border-[#1A1B21] rounded-2xl p-6 hover:-translate-y-1 transition-transform"
            style={{ boxShadow: '4px 4px 0px #1A1B21' }}
          >
            <span
              className={`font-headline text-2xl ${
                idx % 2 === 0 ? 'text-[#D91E2A]' : 'text-[#2B5BB5]'
              }`}
            >
              {s.num}
            </span>
            <h3 className="font-headline text-lg mt-3 mb-2">{s.title}</h3>
            <p className="text-sm text-[#5C3F3D] leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      <Link
        to="/contact"
        className="inline-flex items-center gap-2 bg-[#D91E2A] text-white border-2 border-[#1A1B21] px-7 py-3.5 rounded-full font-bold text-sm hover:-translate-y-0.5 transition-transform"
        style={{ boxShadow: '3px 3px 0px #1A1B21' }}
      >
        Start Step 01 Now →
      </Link>
    </div>
  );
}