import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="relative z-10 max-w-5xl mx-auto px-6 py-14 text-[#1A1B21]">
      <span className="font-mono text-xs font-bold text-[#2B5BB5] uppercase">OUR STORY &amp; MISSION</span>
      <h1 className="font-headline text-3xl sm:text-4xl uppercase mt-2 mb-5">
        Engineering Digital Growth for Businesses &amp; Public Users
      </h1>
      <p className="text-base sm:text-lg text-[#5C3F3D] leading-relaxed mb-9">
        Founded by <strong>Nidigattu Uday Bhaskar</strong> in Vizianagaram, Andhra Pradesh,{' '}
        <strong>UK WEBS</strong> was created with a dual mission: building zero-cost public web utilities that help students and daily users, alongside fast, custom-engineered websites that businesses truly own[cite: 12].
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div
          className="bg-white border-2 border-[#1A1B21] rounded-2xl p-7"
          style={{ boxShadow: '4px 4px 0px #1A1B21' }}
        >
          <h3 className="font-headline text-lg mb-2 text-[#1A1B21]">⚡ Modern Tech Stack</h3>
          <p className="text-sm text-[#5C3F3D] leading-relaxed">
            We build with React.js, Tailwind CSS, Supabase Cloud Databases, PHP/MySQL, and Vercel Global Edge hosting—the exact stack used by modern tech teams[cite: 12].
          </p>
        </div>
        <div
          className="bg-white border-2 border-[#1A1B21] rounded-2xl p-7"
          style={{ boxShadow: '4px 4px 0px #1A1B21' }}
        >
          <h3 className="font-headline text-lg mb-2 text-[#1A1B21]">🤝 Transparent Ownership</h3>
          <p className="text-sm text-[#5C3F3D] leading-relaxed">
            No lock-in contracts or surprise monthly maintenance traps. Once your project is delivered, you hold full ownership of your code and domain[cite: 12].
          </p>
        </div>
      </div>

      <div
        className="bg-white border-2 border-[#1A1B21] rounded-2xl p-8 sm:p-10 text-center"
        style={{
          boxShadow: '4px 4px 0px #D91E2A',
          backgroundImage: 'radial-gradient(rgba(26, 27, 33, 0.06) 1.25px, transparent 1.25px)',
          backgroundSize: '16px 16px',
        }}
      >
        <h2 className="font-headline text-2xl sm:text-3xl mb-3">Ready to take your project online?</h2>
        <p className="text-[#5C3F3D] mb-6">Let’s discuss your idea and launch within days[cite: 12].</p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-[#D91E2A] text-white border-2 border-[#1A1B21] px-7 py-3 rounded-full font-bold text-sm hover:-translate-y-0.5 transition-transform"
          style={{ boxShadow: '3px 3px 0px #1A1B21' }}
        >
          Start a Conversation →
        </Link>
      </div>
    </div>
  );
}