import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, FileText, Download, CheckCircle, ArrowRight } from 'lucide-react'

export default function LandingPage() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = "ResumeBuilder - Create Professional Resumes in Minutes"
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute("content", "Build ATS-friendly, professional resumes for free. Drag and drop, multiple templates, auto-save, and PDF export.")
    } else {
      const meta = document.createElement('meta')
      meta.name = "description"
      meta.content = "Build ATS-friendly, professional resumes for free. Drag and drop, multiple templates, auto-save, and PDF export."
      document.head.appendChild(meta)
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <header className="container mx-auto px-6 py-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <Sparkles size={20} className="text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-wide">ResumeBuilder</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/login')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Login
          </button>
          <button onClick={() => navigate('/builder')} className="btn-primary shadow-lg shadow-indigo-600/20">
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 relative">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center z-10 mt-12 mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-widest mb-8">
            <Sparkles size={14} /> The #1 Resume Maker
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-8 leading-tight">
            Land your dream job with a standout resume.
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Create an ATS-friendly, professional resume in minutes. Choose from beautiful templates, auto-save your progress, and export to PDF instantly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => navigate('/builder')} className="btn-primary px-8 py-4 text-base shadow-xl shadow-indigo-600/20 hover:-translate-y-0.5 transition-transform">
              Create My Resume <ArrowRight size={18} />
            </button>
            <button onClick={() => navigate('/dashboard')} className="btn-secondary px-8 py-4 text-base hover:-translate-y-0.5 transition-transform">
              View Dashboard
            </button>
          </div>
        </div>

        {/* Features Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mx-auto z-10 pb-24">
          {[
            { icon: <FileText className="text-indigo-400" size={24} />, title: 'ATS-Friendly Templates', desc: 'Our templates are specifically designed to pass Applicant Tracking Systems.' },
            { icon: <CheckCircle className="text-emerald-400" size={24} />, title: 'Real-Time Auto-Save', desc: 'Never lose your progress. Your resume is automatically saved to the cloud.' },
            { icon: <Download className="text-amber-400" size={24} />, title: 'Export to PDF & JSON', desc: 'Download your resume as a pixel-perfect PDF or raw JSON file instantly.' }
          ].map((feat, i) => (
            <div key={i} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm hover:border-slate-700 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-6">
                {feat.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-slate-100">{feat.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
