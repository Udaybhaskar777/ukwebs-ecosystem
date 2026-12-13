import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t-2 border-[#1A1B21] bg-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <div className="font-headline text-lg text-[#1A1B21] tracking-wide">
            UK <span className="text-[#D91E2A]">WEBS</span>
          </div>
          <p className="text-sm text-[#5C3F3D]">
            © {new Date().getFullYear()} UK WEBS Digital Ecosystem. Crafted by Uday Bhaskar N.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs font-semibold">
          <Link to="/projects" className="text-[#5C3F3D] hover:text-[#B10019] transition-colors">
            Projects
          </Link>
          <Link to="/services" className="text-[#5C3F3D] hover:text-[#B10019] transition-colors">
            Services
          </Link>
          <Link to="/pricing" className="text-[#5C3F3D] hover:text-[#B10019] transition-colors">
            Pricing
          </Link>
          <Link to="/batch-generator" className="text-[#5C3F3D] hover:text-[#B10019] transition-colors">
            Batch Maker
          </Link>
          <Link to="/faq" className="text-[#5C3F3D] hover:text-[#B10019] transition-colors">
            FAQ
          </Link>
          <Link to="/contact" className="text-[#5C3F3D] hover:text-[#B10019] transition-colors">
            Contact
          </Link>
          <a
            href="https://github.com/Udaybhaskar777"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[#2B5BB5] hover:underline"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/uday-bhaskar-nidigattu"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[#2B5BB5] hover:underline"
          >
            LinkedIn ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}