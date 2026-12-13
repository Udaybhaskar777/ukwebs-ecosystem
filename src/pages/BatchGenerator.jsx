import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Trash2,
  Download,
  Terminal,
  Globe,
  AppWindow,
  FileText,
  ArrowLeft,
  CheckCircle2,
  Briefcase,
  Power,
} from 'lucide-react';
import { supabase } from '../supabaseClient';

const JOB_SEEKER_BAT = `@echo off\r
title Job Aspirant Hub - All-in-One Workspace\r
echo Opening Study Materials, Job Portals, and Aptitude Platforms...\r
\r
:: 1. Open Offline Notes / Material / Resume Folder (Mee folder path tho replace cheyyandi)\r
start "" explorer "D:\\Competitive_Exams\\Study_PDFs"\r
start "" explorer "D:\\Jobs\\Resume_and_Docs"\r
\r
:: 2. Private Jobs & Hiring Platforms\r
start "" chrome "https://www.linkedin.com/jobs" "https://www.naukri.com" "https://www.indeed.com"\r
\r
:: 3. Government Job Notifications & Alerts\r
start "" chrome "https://www.freejobalert.com" "https://www.sarkariresult.com"\r
\r
:: 4. Aptitude & Reasoning Visual/Concept Learning Sites\r
start "" chrome "https://www.indiabix.com" "https://www.geeksforgeeks.org/aptitude-questions-and-answers/" "https://prepinsta.com/learn-aptitude/"\r
\r
:: 5. Mock Tests & Practice Portals\r
start "" chrome "https://testbook.com" "https://www.oliveboard.in"\r
\r
:: 6. AI for Instant Doubts & Reasoning Explanations (Standalone App)\r
start "" chrome --app="https://gemini.google.com"\r
\r
exit`;

const CLOSE_ALL_BAT = `@echo off\r
title Close All Workspace Apps - UK WEBS\r
echo Closing all open browsers, PDFs, and workspace apps...\r
\r
taskkill /F /IM chrome.exe /T >nul 2>&1\r
taskkill /F /IM msedge.exe /T >nul 2>&1\r
taskkill /F /IM AcroRd32.exe /T >nul 2>&1\r
taskkill /F /IM Acrobat.exe /T >nul 2>&1\r
taskkill /F /IM notepad.exe /T >nul 2>&1\r
\r
echo All workspace applications closed cleanly!\r
timeout /t 2 >nul\r
exit`;

export default function BatchGenerator() {
  const [fileName, setFileName] = useState('UKWEBS_Workspace');
  const [delay, setDelay] = useState(1);
  const [items, setItems] = useState([
    { id: 1, type: 'website', label: 'YouTube', value: 'https://www.youtube.com' },
    { id: 2, type: 'website', label: 'Gemini AI', value: 'https://gemini.google.com' },
  ]);
  const [totalCreated, setTotalCreated] = useState(100);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    fetchCount();
  }, []);

  const fetchCount = async () => {
    const { data } = await supabase
      .from('tool_stats')
      .select('count')
      .eq('tool_name', 'batch_generator')
      .single();
    if (data) setTotalCreated(data.count);
  };

  const triggerBatDownload = async (scriptText, downloadName) => {
    const blob = new Blob([scriptText], { type: 'application/x-bat' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = downloadName.endsWith('.bat') ? downloadName : `${downloadName}.bat`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    const { data } = await supabase.rpc('increment_batch_count');
    if (data) setTotalCreated(data);
  };

  const addItem = (type) => {
    setItems([...items, { id: Date.now(), type, label: '', value: '' }]);
  };

  const updateItem = (id, field, val) => {
    setItems(items.map((item) => (item.id === id ? { ...item, [field]: val } : item)));
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const generateBatContent = () => {
    let script = `@echo off\r\n`;
    script += `title ${fileName} - Powered by UK WEBS\r\n`;
    script += `echo ==========================================\r\n`;
    script += `echo    Launching ${fileName} via UK WEBS\r\n`;
    script += `echo ==========================================\r\n\r\n`;

    items.forEach((item) => {
      if (!item.value.trim()) return;
      const cleanVal = item.value.trim().replace(/^"|"$/g, '');

      if (item.type === 'website') {
        const url = cleanVal.startsWith('http') ? cleanVal : `https://${cleanVal}`;
        script += `echo Opening Website: ${item.label || url}...\r\n`;
        script += `start "" "${url}"\r\n`;
      } else {
        script += `echo Launching: ${item.label || cleanVal}...\r\n`;
        script += `start "" "${cleanVal}"\r\n`;
      }

      if (delay > 0) {
        script += `timeout /t ${delay} /nobreak >nul\r\n\r\n`;
      }
    });

    script += `echo Done! Closing window...\r\n`;
    script += `timeout /t 2 >nul\r\n`;
    script += `exit\r\n`;
    return script;
  };

  const handleDownload = async () => {
    const validItems = items.filter((i) => i.value.trim() !== '');
    if (validItems.length === 0) {
      return alert('Kachitanga oka website, app, or file path add cheyi mawa!');
    }

    setIsGenerating(true);
    const safeName = `${fileName.replace(/[^a-zA-Z0-9_-]/g, '_') || 'UKWEBS_Launcher'}.bat`;
    await triggerBatDownload(generateBatContent(), safeName);
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-[#F9F9FF] text-[#1A1B21] py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-semibold text-sm text-[#5C3F3D] hover:text-[#B10019] mb-5 transition-colors"
        >
          <ArrowLeft size={16} /> Back to UK WEBS
        </Link>

        {/* Spider-Verse Comic Hero Header */}
        <div
          className="bg-white border-2 border-[#1A1B21] rounded-2xl p-6 sm:p-8 mb-7 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
          style={{
            boxShadow: '4px 4px 0px #1A1B21',
            backgroundImage: 'radial-gradient(rgba(26, 27, 33, 0.06) 1.25px, transparent 1.25px)',
            backgroundSize: '16px 16px',
          }}
        >
          <div>
            <div className="inline-flex items-center gap-2 bg-[#2B5BB5] text-white border-2 border-[#1A1B21] text-xs font-mono font-semibold px-3.5 py-1 rounded-full mb-3">
              <Terminal size={13} /> FREE WINDOWS AUTOMATION UTILITY
            </div>
            <h1 className="font-headline text-3xl sm:text-4xl text-[#1A1B21] uppercase tracking-tight mb-2">
              Instant <span className="text-[#D91E2A]">.BAT</span> Launcher Maker
            </h1>
            <p className="text-sm sm:text-base text-[#5C3F3D] max-w-2xl leading-relaxed">
              Zero coding tho mee daily websites, PC apps, and study PDFs anni okate double-click tho launch chese batch file create cheskondi—leda kindha ready-made packs direct download cheskondi.
            </p>
          </div>

          <div
            className="bg-[#D9E2FF] border-2 border-[#1A1B21] rounded-2xl px-7 py-4 text-center shrink-0"
            style={{ boxShadow: '3px 3px 0px #1A1B21' }}
          >
            <div className="font-headline text-3xl text-[#2B5BB5]">{totalCreated.toLocaleString()}+</div>
            <div className="font-mono text-[11px] font-bold text-[#1A1B21] tracking-wider mt-1">
              BATCH FILES CREATED
            </div>
          </div>
        </div>

        {/* Ready-Made Download Packs */}
        <div className="mb-7">
          <div className="font-mono text-xs font-bold text-[#B10019] uppercase tracking-wider mb-3">
            READY-TO-USE DIRECT DOWNLOAD PACKS
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Pack 1: Job Seekers */}
            <div
              className="bg-white border-2 border-[#1A1B21] rounded-2xl p-6 flex flex-col justify-between"
              style={{ boxShadow: '4px 4px 0px #1A1B21' }}
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 rounded-xl bg-[#D9E2FF] text-[#2B5BB5] border-2 border-[#1A1B21] flex items-center justify-center">
                    <Briefcase size={18} />
                  </span>
                  <h3 className="font-headline text-lg text-[#1A1B21]">Job Aspirant Hub (.BAT)</h3>
                </div>
                <p className="text-sm text-[#5C3F3D] leading-relaxed mb-5">
                  LinkedIn, Naukri, Indeed, FreeJobAlert, SarkariResult, IndiaBIX, Testbook, Gemini &amp; local study/resume folders anni okate click tho open avtai.
                </p>
              </div>
              <button
                type="button"
                onClick={() => triggerBatDownload(JOB_SEEKER_BAT, 'Job_Aspirant_Hub.bat')}
                className="w-full py-3 px-4 rounded-full bg-[#2B5BB5] text-white border-2 border-[#1A1B21] font-semibold text-sm flex items-center justify-center gap-2 hover:-translate-y-0.5 transition-transform cursor-pointer"
                style={{ boxShadow: '2px 2px 0px #1A1B21' }}
              >
                <Download size={16} /> Download Job_Aspirant_Hub.bat
              </button>
            </div>

            {/* Pack 2: Close All Files */}
            <div
              className="bg-white border-2 border-[#1A1B21] rounded-2xl p-6 flex flex-col justify-between"
              style={{ boxShadow: '4px 4px 0px #1A1B21' }}
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 rounded-xl bg-[#FFDAD7] text-[#B10019] border-2 border-[#1A1B21] flex items-center justify-center">
                    <Power size={18} />
                  </span>
                  <h3 className="font-headline text-lg text-[#1A1B21]">Close All Workspace Apps (.BAT)</h3>
                </div>
                <p className="text-sm text-[#5C3F3D] leading-relaxed mb-5">
                  Study or work ayipoyaka open lo unna Chrome, Edge, PDF readers &amp; Notepad windows anni okate double-click tho clean ga close chestundhi.
                </p>
              </div>
              <button
                type="button"
                onClick={() => triggerBatDownload(CLOSE_ALL_BAT, 'Close_All_Apps.bat')}
                className="w-full py-3 px-4 rounded-full bg-[#D91E2A] text-white border-2 border-[#1A1B21] font-semibold text-sm flex items-center justify-center gap-2 hover:-translate-y-0.5 transition-transform cursor-pointer"
                style={{ boxShadow: '2px 2px 0px #1A1B21' }}
              >
                <Download size={16} /> Download Close_All_Apps.bat
              </button>
            </div>
          </div>
        </div>

        {/* Custom Builder Card */}
        <div
          className="bg-white border-2 border-[#1A1B21] rounded-2xl p-6 sm:p-7 mb-7"
          style={{ boxShadow: '4px 4px 0px #1A1B21' }}
        >
          <div className="font-headline text-base text-[#1A1B21] uppercase mb-5">
            OR BUILD YOUR OWN CUSTOM .BAT FILE
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-5 mb-5 border-b-2 border-[#1A1B21]">
            <div>
              <label className="block font-mono text-xs font-bold text-[#5C3F3D] mb-2">FILE NAME</label>
              <input
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                placeholder="e.g., Study_Setup or Work_Mode"
                className="w-full rounded-lg bg-[#F3F3FA] border-2 border-[#1A1B21] px-3.5 py-2.5 text-sm font-medium focus:border-[#D91E2A] focus:ring-0"
              />
            </div>
            <div>
              <label className="block font-mono text-xs font-bold text-[#5C3F3D] mb-2">LAUNCH DELAY</label>
              <select
                value={delay}
                onChange={(e) => setDelay(Number(e.target.value))}
                className="w-full rounded-lg bg-[#F3F3FA] border-2 border-[#1A1B21] px-3.5 py-2.5 text-sm font-medium focus:border-[#D91E2A] focus:ring-0"
              >
                <option value={0}>0 Seconds (All at once)</option>
                <option value={1}>1 Second gap (Recommended)</option>
                <option value={2}>2 Seconds gap (Smooth load)</option>
              </select>
            </div>
          </div>

          {/* Add Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="font-mono text-xs font-bold text-[#5C3F3D] mr-1">ADD ITEMS:</span>
            <button
              type="button"
              onClick={() => addItem('website')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D9E2FF] text-[#002D6F] border-2 border-[#1A1B21] text-xs font-bold hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <Globe size={15} /> + Website URL
            </button>
            <button
              type="button"
              onClick={() => addItem('app')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F3F3FA] text-[#1A1B21] border-2 border-[#1A1B21] text-xs font-bold hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <AppWindow size={15} /> + PC App (.exe)
            </button>
            <button
              type="button"
              onClick={() => addItem('file')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFDAD7] text-[#B10019] border-2 border-[#1A1B21] text-xs font-bold hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <FileText size={15} /> + PDF / Folder
            </button>
          </div>

          {/* Dynamic Items List */}
          <div className="flex flex-col gap-3">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 bg-[#F3F3FA] border-2 border-[#1A1B21] rounded-xl p-3"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#5C3F3D] min-w-[24px]">0{idx + 1}</span>
                  <span
                    className={`font-mono text-[11px] font-bold uppercase px-2.5 py-1 rounded-full border border-[#1A1B21] ${
                      item.type === 'website'
                        ? 'bg-[#D9E2FF] text-[#002D6F]'
                        : item.type === 'app'
                        ? 'bg-white text-[#1A1B21]'
                        : 'bg-[#FFDAD7] text-[#B10019]'
                    }`}
                  >
                    {item.type}
                  </span>
                </div>

                <input
                  type="text"
                  placeholder="Label (Optional)"
                  value={item.label}
                  onChange={(e) => updateItem(item.id, 'label', e.target.value)}
                  className="sm:w-44 rounded-lg bg-white border-2 border-[#1A1B21] px-3 py-2 text-sm focus:border-[#D91E2A] focus:ring-0"
                />

                <input
                  type="text"
                  placeholder={
                    item.type === 'website'
                      ? 'https://github.com'
                      : item.type === 'app'
                      ? 'C:\\Program Files\\...\\app.exe'
                      : 'D:\\College\\Notes.pdf'
                  }
                  value={item.value}
                  onChange={(e) => updateItem(item.id, 'value', e.target.value)}
                  className="flex-1 rounded-lg bg-white border-2 border-[#1A1B21] px-3 py-2 text-sm font-mono focus:border-[#D91E2A] focus:ring-0"
                />

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="self-end sm:self-center p-2 rounded-lg text-[#B10019] hover:bg-[#FFDAD7] transition-colors cursor-pointer"
                  title="Remove"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Script Preview + Download CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div
            className="lg:col-span-7 bg-[#1A1B21] text-white border-2 border-[#1A1B21] rounded-2xl p-6"
            style={{ boxShadow: '4px 4px 0px #D91E2A' }}
          >
            <div className="flex justify-between font-mono text-xs font-bold text-[#9AB7FF] mb-3">
              <span>CUSTOM SCRIPT PREVIEW</span>
              <span>.BAT FORMAT</span>
            </div>
            <pre className="m-0 text-xs text-emerald-400 font-mono whitespace-pre-wrap max-h-52 overflow-y-auto leading-relaxed">
              {generateBatContent()}
            </pre>
          </div>

          <div
            className="lg:col-span-5 bg-white border-2 border-[#1A1B21] rounded-2xl p-6 flex flex-col justify-between"
            style={{ boxShadow: '4px 4px 0px #1A1B21' }}
          >
            <div>
              <h3 className="font-headline text-lg text-[#1A1B21] mb-3">How to Run</h3>
              <div className="flex flex-col gap-3 mb-6 text-sm text-[#5C3F3D]">
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={17} className="text-[#2B5BB5] shrink-0 mt-0.5" />
                  <span>
                    Download ayina <b>.bat</b> file ni Desktop meedha save cheyandi.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={17} className="text-[#2B5BB5] shrink-0 mt-0.5" />
                  <span>
                    Windows SmartScreen popup osthe <b>More info → Run anyway</b> click cheyandi.
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              disabled={isGenerating}
              className="w-full py-3.5 px-5 rounded-full bg-[#D91E2A] text-white border-2 border-[#1A1B21] font-bold text-sm flex items-center justify-center gap-2 hover:-translate-y-0.5 transition-transform cursor-pointer"
              style={{ boxShadow: '3px 3px 0px #1A1B21' }}
            >
              <Download size={18} />
              {isGenerating ? 'Generating...' : 'Create Custom Batch File (.BAT)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}