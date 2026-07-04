import React from 'react'
import { Check, Star, Zap, Activity, Globe, HeartHandshake, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PremiumPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Upgrade to Premium
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Unlock the full potential of your career with advanced features, unlimited resumes, and AI-powered tools designed to get you hired faster.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          
          {/* Free Tier */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold mb-2">Basic</h3>
            <p className="text-slate-400 mb-6">For early-career professionals.</p>
            <div className="text-4xl font-extrabold mb-8">$0<span className="text-lg text-slate-500 font-normal">/month</span></div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-slate-300"><Check className="text-emerald-500" size={20}/> 1 Resume</li>
              <li className="flex items-center gap-3 text-slate-300"><Check className="text-emerald-500" size={20}/> Standard Templates</li>
              <li className="flex items-center gap-3 text-slate-300"><Check className="text-emerald-500" size={20}/> PDF & Print Export</li>
            </ul>

            <Link to="/register" className="block w-full py-3 px-6 text-center rounded-full bg-slate-800 hover:bg-slate-700 font-semibold transition-colors">
              Get Started
            </Link>
          </div>

          {/* Premium Tier */}
          <div className="bg-gradient-to-b from-indigo-900/50 to-slate-900 border-2 border-indigo-500 rounded-3xl p-8 shadow-2xl relative transform md:-translate-y-4">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold mb-2">Premium</h3>
            <p className="text-indigo-200 mb-6">Everything you need to stand out.</p>
            <div className="text-4xl font-extrabold mb-8">$12<span className="text-lg text-indigo-300 font-normal">/month</span></div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-white"><Check className="text-indigo-400" size={20}/> <span className="font-semibold">Unlimited Resumes</span></li>
              <li className="flex items-center gap-3 text-white"><Check className="text-indigo-400" size={20}/> <span className="font-semibold">Premium Templates</span></li>
              <li className="flex items-center gap-3 text-white"><Check className="text-indigo-400" size={20}/> <span className="font-semibold">AI Unlimited Usage</span></li>
              <li className="flex items-center gap-3 text-white"><Check className="text-indigo-400" size={20}/> All Export Formats (DOCX, JSON, HTML)</li>
            </ul>

            <button className="w-full py-3 px-6 rounded-full bg-indigo-500 hover:bg-indigo-600 font-bold transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)]">
              Upgrade Now
            </button>
          </div>

          {/* Pro Tier */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold mb-2">Pro</h3>
            <p className="text-slate-400 mb-6">For personal branding & hosting.</p>
            <div className="text-4xl font-extrabold mb-8">$29<span className="text-lg text-slate-500 font-normal">/month</span></div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-slate-300"><Check className="text-emerald-500" size={20}/> All Premium Features</li>
              <li className="flex items-center gap-3 text-slate-300"><Globe className="text-emerald-500" size={20}/> Portfolio Hosting</li>
              <li className="flex items-center gap-3 text-slate-300"><Activity className="text-emerald-500" size={20}/> Resume Analytics</li>
              <li className="flex items-center gap-3 text-slate-300"><Shield className="text-emerald-500" size={20}/> Custom Domain</li>
              <li className="flex items-center gap-3 text-slate-300"><HeartHandshake className="text-emerald-500" size={20}/> Priority Support</li>
            </ul>

            <button className="w-full py-3 px-6 rounded-full bg-slate-800 hover:bg-slate-700 font-semibold transition-colors">
              Get Pro
            </button>
          </div>

        </div>

        {/* Feature Highlights */}
        <div className="mt-24 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <Star className="text-yellow-400 mb-4" size={32} />
            <h4 className="text-xl font-bold mb-2">Premium Templates</h4>
            <p className="text-slate-400 text-sm">Access exclusive, highly customizable ATS-friendly layouts designed by professionals.</p>
          </div>
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <Zap className="text-indigo-400 mb-4" size={32} />
            <h4 className="text-xl font-bold mb-2">AI Unlimited</h4>
            <p className="text-slate-400 text-sm">Generate bullet points, rewrite summaries, and optimize keywords instantly with our AI assistant.</p>
          </div>
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <Activity className="text-emerald-400 mb-4" size={32} />
            <h4 className="text-xl font-bold mb-2">Analytics</h4>
            <p className="text-slate-400 text-sm">Track who views your resume, how long they look at it, and where they are located.</p>
          </div>
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <Globe className="text-cyan-400 mb-4" size={32} />
            <h4 className="text-xl font-bold mb-2">Custom Domain</h4>
            <p className="text-slate-400 text-sm">Host your digital portfolio and resume on your own custom domain (e.g., yourname.com).</p>
          </div>
        </div>

      </div>
    </div>
  )
}
