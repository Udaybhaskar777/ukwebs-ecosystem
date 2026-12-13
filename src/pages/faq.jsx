import { useState } from 'react';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'How fast will my website be delivered?',
      a: 'Starter Landing Pages are typically delivered within 48 hours. Multi-page Business Pro sites take 4–5 days, and custom full-stack web apps take 7–14 days[cite: 16].',
    },
    {
      q: 'Is domain registration included in the package?',
      a: 'We set up free cloud hosting (.vercel.app / .netlify.app) at zero monthly cost. If you want a custom .com or .in domain, we help you connect it at the registrar price (~₹500–₹900/year)[cite: 16].',
    },
    {
      q: 'Can I update my website content later?',
      a: 'Yes! For Business Pro and Custom Web App packages, we integrate a live cloud database so you can update projects, menus, or prices anytime without touching code[cite: 16].',
    },
    {
      q: 'How do payments and revisions work?',
      a: 'We start with a 50% advance after approving the initial design concept, and the remaining 50% upon final live launch. Every package includes 2 rounds of free revisions[cite: 16].',
    },
  ];

  return (
    <div className="relative z-10 max-w-3xl mx-auto px-6 py-14 text-[#1A1B21]">
      <span className="font-mono text-xs font-bold text-[#B10019] uppercase">GOT QUESTIONS?</span>
      <h1 className="font-headline text-3xl sm:text-4xl uppercase mt-2 mb-8">
        Frequently Asked Questions
      </h1>

      <div className="flex flex-col gap-4">
        {faqs.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
            className="bg-white border-2 border-[#1A1B21] rounded-2xl p-5 cursor-pointer"
            style={{ boxShadow: '4px 4px 0px #1A1B21' }}
          >
            <div className="flex justify-between items-center font-bold text-base sm:text-lg">
              <span>{item.q}</span>
              <span className="font-mono text-[#D91E2A] text-xl font-bold">
                {openIdx === idx ? '−' : '+'}
              </span>
            </div>
            {openIdx === idx && (
              <p className="mt-3 pt-3 border-t border-[#C6C6CD] text-sm text-[#5C3F3D] leading-relaxed">
                {item.a}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}