import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [selectedPlan, setSelectedPlan] = useState('Business Pro (₹6,999)');
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [businessType, setBusinessType] = useState('');

  useEffect(() => {
    const planParam = searchParams.get('plan');
    if (planParam) setSelectedPlan(planParam);
  }, [searchParams]);

  const handleEmailRedirect = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New UK WEBS Inquiry: ${clientName} - ${selectedPlan}`);
    const body = encodeURIComponent(
      `Hi UK WEBS,\n\nClient Name: ${clientName}\nClient Contact: ${clientContact}\nBusiness / Idea: ${businessType}\nSelected Package: ${selectedPlan}\n\nLet's connect!`
    );
    window.location.href = `mailto:udaybhaskarnidigattu@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="relative z-10 max-w-2xl mx-auto px-6 py-14 text-[#1A1B21]">
      <div
        className="bg-white border-2 border-[#1A1B21] rounded-2xl p-7 sm:p-10"
        style={{ boxShadow: '5px 5px 0px #1A1B21' }}
      >
        <div className="text-center mb-7">
          <span className="font-mono text-xs font-bold text-[#2B5BB5] uppercase">LAUNCH YOUR PROJECT</span>
          <h1 className="font-headline text-3xl uppercase mt-1 mb-2">Request a Project Quote</h1>
          <p className="text-sm text-[#5C3F3D]">
            Fill in your project requirements below to email our engineering team directly[cite: 15].
          </p>
        </div>

        <form onSubmit={handleEmailRedirect} className="flex flex-col gap-4">
          <div>
            <label className="block font-mono text-xs font-bold text-[#5C3F3D] mb-1.5">YOUR NAME</label>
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
    </div>
  );
}