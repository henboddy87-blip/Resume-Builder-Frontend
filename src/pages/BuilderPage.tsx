import React, { useEffect, useState, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm, useFieldArray } from 'react-hook-form'
import { resumeApi } from '../api/resumeApi'
import type { ResumeData, Template } from '../types/resume'
import ResumePreview from '../components/ResumePreview'
import {
  Save, Download, Printer, Share2, Palette, Sparkles,
  Undo2, Redo2, ArrowLeft, Plus, Trash2, LayoutTemplate, FileText, ChevronDown, Check
} from 'lucide-react'

const EMPTY_FORM: ResumeData = {
  full_name: '', email: '', phone: '', location: '',
  linkedin: '', website: '', summary: '',
  experience: [], education: [], skills: [],
  projects: [], certifications: [], licenses: [], awards: [], publications: [], research: [],
  conferences: [], volunteer: [], internships: [], 
  languages: [], interests: [], hobbies: [], references: [],
  achievements: [], leadership: [], extracurricular: [], memberships: [],
  patents: [], training: [], workshops: [], courses: [], template: 'modern',
  personal_details: {
    preferred_name: '', professional_title: '', current_position: '', alt_phone: '',
    address: '', city: '', state: '', country: '', postal_code: '', nationality: '',
    date_of_birth: '', gender: '', marital_status: '', driving_license: '', visa_status: '', work_authorization: '', references_available: false
  },
  social_links: {
    github: '', portfolio: '', personal_website: '', behance: '', dribbble: '', stack_overflow: '',
    medium: '', twitter: '', facebook: '', instagram: '', youtube: '', skype: '', telegram: '', whatsapp: '', qr_code: ''
  },
  customization: {
    font: 'font-sans', font_size: 'text-sm', primary_color: '', margins: 'p-8',
    line_spacing: 'leading-normal', icon_style: 'outline', header_style: 'uppercase tracking-wider',
    background_color: 'bg-white', border_style: 'border-b-2', avatar_shape: 'rounded-full'
  }
}

const TEMPLATES: { id: Template; label: string; color: string }[] = [
  { id: 'modern', label: 'Modern', color: 'indigo' },
  { id: 'professional', label: 'Professional', color: 'slate' },
  { id: 'executive', label: 'Executive', color: 'gray' },
  { id: 'minimal', label: 'Minimal', color: 'stone' },
  { id: 'corporate', label: 'Corporate', color: 'blue' },
  { id: 'creative', label: 'Creative', color: 'fuchsia' },
  { id: 'elegant', label: 'Elegant', color: 'rose' },
  { id: 'harvard', label: 'Harvard Style', color: 'red' },
  { id: 'oxford', label: 'Oxford Style', color: 'blue' },
  { id: 'stanford', label: 'Stanford Style', color: 'red' },
  { id: 'google', label: 'Google Style', color: 'green' },
  { id: 'microsoft', label: 'Microsoft Style', color: 'sky' },
  { id: 'canva', label: 'Canva Style', color: 'purple' },
  { id: 'swe', label: 'Software Engineer', color: 'emerald' },
  { id: 'uiux', label: 'UI/UX Designer', color: 'pink' },
  { id: 'marketing', label: 'Marketing', color: 'orange' },
  { id: 'sales', label: 'Sales', color: 'yellow' },
  { id: 'finance', label: 'Finance', color: 'emerald' },
  { id: 'medical', label: 'Medical', color: 'teal' },
  { id: 'teacher', label: 'Teacher', color: 'cyan' },
  { id: 'student', label: 'Student', color: 'indigo' },
  { id: 'fresher', label: 'Fresher', color: 'blue' },
  { id: 'internship', label: 'Internship', color: 'sky' },
  { id: 'graphic', label: 'Graphic Designer', color: 'purple' },
  { id: 'pm', label: 'Product Manager', color: 'violet' },
  { id: 'project_mgr', label: 'Project Manager', color: 'slate' },
  { id: 'ba', label: 'Business Analyst', color: 'indigo' },
  { id: 'data_scientist', label: 'Data Scientist', color: 'emerald' },
  { id: 'devops', label: 'DevOps', color: 'gray' },
  { id: 'cybersecurity', label: 'Cybersecurity', color: 'red' },
  { id: 'accountant', label: 'Accountant', color: 'green' },
  { id: 'lawyer', label: 'Lawyer', color: 'stone' },
  { id: 'nurse', label: 'Nurse', color: 'rose' },
]

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-xs font-medium text-slate-400 mb-1.5 mt-4">{children}</label>
}

export default function BuilderPage() {
  const { id } = useParams<{ id?: string }>()
  const navigate = useNavigate()
  
  const [savedId, setSavedId] = useState<number | null>(id ? parseInt(id) : null)
  const [saving, setSaving] = useState(false)
  const [history, setHistory] = useState<ResumeData[]>([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [showTemplates, setShowTemplates] = useState(false)
  const [showCustomization, setShowCustomization] = useState(false)
  const [showExportMenu, setShowExportMenu] = useState(false)
  const [skillInput, setSkillInput] = useState('')
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor')

  const { register, control, handleSubmit, reset, watch, setValue, getValues } = useForm<ResumeData>({ defaultValues: EMPTY_FORM })
  const formValues = watch()

  // Field Arrays
  const { fields: expFields, append: addExp, remove: removeExp } = useFieldArray({ control, name: 'experience' })
  const { fields: eduFields, append: addEdu, remove: removeEdu } = useFieldArray({ control, name: 'education' })
  const { fields: projFields, append: addProj, remove: removeProj } = useFieldArray({ control, name: 'projects' })
  const { fields: certFields, append: addCert, remove: removeCert } = useFieldArray({ control, name: 'certifications' })
  const { fields: licFields, append: addLic, remove: removeLic } = useFieldArray({ control, name: 'licenses' })
  const { fields: skillFields, append: addSkill, remove: removeSkill } = useFieldArray({ control, name: 'skills' })
  const { fields: awardFields, append: addAward, remove: removeAward } = useFieldArray({ control, name: 'awards' })
  const { fields: pubFields, append: addPub, remove: removePub } = useFieldArray({ control, name: 'publications' })
  const { fields: resFields, append: addRes, remove: removeRes } = useFieldArray({ control, name: 'research' })
  const { fields: confFields, append: addConf, remove: removeConf } = useFieldArray({ control, name: 'conferences' })
  const { fields: volFields, append: addVol, remove: removeVol } = useFieldArray({ control, name: 'volunteer' })
  const { fields: intFields, append: addInt, remove: removeInt } = useFieldArray({ control, name: 'internships' })
  const { fields: langFields, append: addLang, remove: removeLang } = useFieldArray({ control, name: 'languages' })
  const { fields: intrsFields, append: addIntrs, remove: removeIntrs } = useFieldArray({ control, name: 'interests' })
  const { fields: hobFields, append: addHob, remove: removeHob } = useFieldArray({ control, name: 'hobbies' })
  const { fields: refFields, append: addRef, remove: removeRef } = useFieldArray({ control, name: 'references' })
  const { fields: achvFields, append: addAchv, remove: removeAchv } = useFieldArray({ control, name: 'achievements' })
  const { fields: leadFields, append: addLead, remove: removeLead } = useFieldArray({ control, name: 'leadership' })
  const { fields: extrFields, append: addExtr, remove: removeExtr } = useFieldArray({ control, name: 'extracurricular' })
  const { fields: membFields, append: addMemb, remove: removeMemb } = useFieldArray({ control, name: 'memberships' })
  const { fields: patFields, append: addPat, remove: removePat } = useFieldArray({ control, name: 'patents' })
  const { fields: trainFields, append: addTrain, remove: removeTrain } = useFieldArray({ control, name: 'training' })
  const { fields: workFields, append: addWork, remove: removeWork } = useFieldArray({ control, name: 'workshops' })
  const { fields: courseFields, append: addCourse, remove: removeCourse } = useFieldArray({ control, name: 'courses' })
  const currentTemplate = watch('template')

  // Load Initial Data
  useEffect(() => {
    if (id) {
      resumeApi.get(parseInt(id)).then(data => {
        reset(data as unknown as ResumeData)
        setHistory([data as unknown as ResumeData])
        setHistoryIdx(0)
      }).catch(() => alert('Failed to load resume.'))
    } else {
      setHistory([EMPTY_FORM])
      setHistoryIdx(0)
    }
  }, [id, reset])

  // Undo/Redo logic (debounced history tracking)
  const isUndoRedoAction = useRef(false)
  useEffect(() => {
    if (isUndoRedoAction.current) {
      isUndoRedoAction.current = false
      return
    }
    const timeout = setTimeout(() => {
      setHistory(prev => {
        const newHistory = prev.slice(0, historyIdx + 1)
        if (JSON.stringify(newHistory[newHistory.length - 1]) !== JSON.stringify(formValues)) {
          newHistory.push(formValues as ResumeData)
          setHistoryIdx(newHistory.length - 1)
        }
        return newHistory
      })
    }, 1000)
    return () => clearTimeout(timeout)
  }, [JSON.stringify(formValues)])

  const handleUndo = () => {
    if (historyIdx > 0) {
      isUndoRedoAction.current = true
      const prev = history[historyIdx - 1]
      reset(prev)
      setHistoryIdx(historyIdx - 1)
    }
  }

  const handleRedo = () => {
    if (historyIdx < history.length - 1) {
      isUndoRedoAction.current = true
      const next = history[historyIdx + 1]
      reset(next)
      setHistoryIdx(historyIdx + 1)
    }
  }

  // Keyboard shortcut Ctrl+S
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        handleSubmit(onSubmit)()
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault()
        if (e.shiftKey) handleRedo()
        else handleUndo()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleSubmit, historyIdx, history])

  const onSubmit = async (data: ResumeData) => {
    setSaving(true)
    try {
      if (savedId) {
        await resumeApi.update(savedId, data)
      } else {
        const res = await resumeApi.create(data)
        setSavedId(res.id)
        navigate(`/builder/${res.id}`, { replace: true })
      }
      alert('Resume saved successfully!')
    } catch {
      alert('Failed to save.')
    } finally {
      setSaving(false)
    }
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${formValues.full_name || 'My Resume'}`,
        url: window.location.href
      }).catch(() => {
        navigator.clipboard.writeText(window.location.href);
        alert('Share link copied to clipboard!');
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Share link copied to clipboard!');
    }
  }

  const downloadPdf = () => {
    if (savedId) resumeApi.downloadPdf(savedId)
    else alert('Please save first.')
  }

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(formValues, null, 2))
    const a = document.createElement('a')
    a.href = dataStr
    a.download = `${formValues.full_name || 'resume'}.json`
    a.click()
  }

  const handleExportTxt = () => {
    let text = `${formValues.full_name}\n${formValues.email} | ${formValues.phone}\n\n`
    if (formValues.summary) text += `SUMMARY\n${formValues.summary}\n\n`
    if (formValues.experience?.length) {
      text += `EXPERIENCE\n`
      formValues.experience.forEach(exp => {
        text += `${exp.position} at ${exp.company} (${exp.start_date} - ${exp.end_date || 'Present'})\n`
        if (exp.description) text += `${exp.description}\n`
        text += `\n`
      })
    }
    const dataStr = "data:text/plain;charset=utf-8," + encodeURIComponent(text)
    const a = document.createElement('a')
    a.href = dataStr
    a.download = `${formValues.full_name || 'resume'}.txt`
    a.click()
  }

  const handleExportHtml = () => {
    const content = document.getElementById('resume-preview-content')?.innerHTML
    if (!content) return
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Resume</title><script src="https://cdn.tailwindcss.com"></script></head><body class="p-8">${content}</body></html>`
    const dataStr = "data:text/html;charset=utf-8," + encodeURIComponent(html)
    const a = document.createElement('a')
    a.href = dataStr
    a.download = `${formValues.full_name || 'resume'}.html`
    a.click()
  }

  const handleExportDocx = () => {
    const content = document.getElementById('resume-preview-content')?.innerHTML
    if (!content) return
    const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Resume</title></head><body>"
    const footer = "</body></html>"
    const sourceHTML = header + content + footer
    const dataStr = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(sourceHTML)
    const a = document.createElement('a')
    a.href = dataStr
    a.download = `${formValues.full_name || 'resume'}.doc`
    a.click()
  }


  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-300 overflow-hidden print:h-auto print:overflow-visible print:bg-white print:text-black">
      
      {/* ── Top Toolbar ───────────────────────────────────────── */}
      <header className="shrink-0 h-16 border-b border-slate-800 bg-slate-900 px-4 flex items-center justify-between z-10 print:hidden">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors" title="Back to Dashboard">
            <ArrowLeft size={20} />
          </button>
          <div className="h-6 w-px bg-slate-800 hidden sm:block" />
          <div className="hidden sm:flex items-center gap-1">
            <button onClick={handleUndo} disabled={historyIdx <= 0} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors disabled:opacity-30">
              <Undo2 size={18} />
            </button>
            <button onClick={handleRedo} disabled={historyIdx >= history.length - 1} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors disabled:opacity-30">
              <Redo2 size={18} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => { setShowTemplates(!showTemplates); setShowCustomization(false) }} className="btn-secondary text-xs">
            <Palette size={14} /> Template
          </button>
          <button onClick={() => { setShowCustomization(!showCustomization); setShowTemplates(false) }} className="btn-secondary text-xs">
            <Sparkles size={14} /> Customize
          </button>
          <button onClick={() => alert("AI Assistant generating suggestions...")} className="btn-secondary text-xs text-indigo-400 border-indigo-500/30 hover:bg-indigo-500/10">
            <Sparkles size={14} /> AI Assist
          </button>
          <div className="h-6 w-px bg-slate-800 mx-2" />
          <button onClick={() => alert("Docx download coming soon!")} className="btn-secondary text-xs">
            <FileText size={14} /> DOCX
          </button>
          <button onClick={() => window.print()} className="btn-secondary text-xs">
            <Printer size={14} /> Print
          </button>
          <button onClick={handleShare} className="btn-secondary text-xs">
            <Share2 size={14} /> Share
          </button>
          
          {/* Export Dropdown */}
          <div className="relative">
            <button 
              onClick={() => { setShowExportMenu(!showExportMenu); setShowTemplates(false); setShowCustomization(false) }} 
              className="btn-secondary text-xs"
            >
              <Download size={14} /> Export <ChevronDown size={14} />
            </button>
            
            {showExportMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden z-50">
                <button onClick={() => { downloadPdf(); setShowExportMenu(false) }} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-2">
                  <FileText size={14} /> Download PDF
                </button>
                <button onClick={() => { handleExportDocx(); setShowExportMenu(false) }} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-2">
                  <FileText size={14} /> Download DOCX
                </button>
                <button onClick={() => { handleExportTxt(); setShowExportMenu(false) }} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-2">
                  <FileText size={14} /> Download TXT
                </button>
                <button onClick={() => { handleExportJson(); setShowExportMenu(false) }} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-2">
                  <FileText size={14} /> Download JSON
                </button>
                <button onClick={() => { handleExportHtml(); setShowExportMenu(false) }} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-2">
                  <FileText size={14} /> Download HTML
                </button>
                <div className="h-px bg-slate-700 my-1" />
                <button onClick={() => { window.print(); setShowExportMenu(false) }} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-2">
                  <Printer size={14} /> Print Resume
                </button>
              </div>
            )}
          </div>

          <button onClick={handleSubmit(onSubmit)} disabled={saving} className="btn-primary text-xs ml-2">
            <Save size={14} /> <span className="hidden sm:inline">{saving ? 'Saving...' : 'Save'}</span>
          </button>
        </div>
      </header>

      {/* Mobile Tab Toggle */}
      <div className="lg:hidden flex border-b border-slate-800 bg-slate-900 shrink-0 print:hidden">
        <button
          onClick={() => setActiveTab('editor')}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'editor' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Editor
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'preview' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Preview
        </button>
      </div>

      {/* ── Main Layout (Split Pane) ──────────────────────────── */}
      <div className="flex-1 flex overflow-hidden print:overflow-visible">
        
        {/* Left Side: Editor */}
        <div className={`w-full lg:w-1/2 flex-col border-r border-slate-800 bg-slate-950 overflow-y-auto print:hidden ${activeTab === 'editor' ? 'flex' : 'hidden lg:flex'}`}>
          
          {/* Template Selector Dropdown */}
          {showTemplates && (
            <div className="p-4 border-b border-slate-800 bg-slate-900 grid grid-cols-3 gap-3 shadow-lg">
              {TEMPLATES.map(t => (
                <button
                  key={t.id}
                  onClick={() => { setValue('template', t.id); setShowTemplates(false) }}
                  className={`p-3 rounded-lg border-2 text-left transition-colors ${currentTemplate === t.id ? `border-${t.color}-500 bg-${t.color}-500/10 text-${t.color}-400` : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'}`}
                >
                  <LayoutTemplate size={20} className="mb-2" />
                  <p className="text-sm font-semibold">{t.label}</p>
                </button>
              ))}
            </div>
          )}

          {/* Customization Panel */}
          {showCustomization && (
            <div className="p-6 border-b border-slate-800 bg-slate-900 shadow-lg space-y-6">
              <h2 className="text-lg font-semibold text-white mb-4">Resume Customization</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Font Family</Label>
                  <select {...register('customization.font')} className="input-field">
                    <option value="font-sans">Sans Serif</option>
                    <option value="font-serif">Serif</option>
                    <option value="font-mono">Monospace</option>
                  </select>
                </div>
                <div>
                  <Label>Font Size</Label>
                  <select {...register('customization.font_size')} className="input-field">
                    <option value="text-sm">Small</option>
                    <option value="text-base">Medium</option>
                    <option value="text-lg">Large</option>
                  </select>
                </div>
                <div>
                  <Label>Theme Color</Label>
                  <select {...register('customization.primary_color')} className="input-field">
                    <option value="">Default (Template Color)</option>
                    <option value="indigo">Indigo</option>
                    <option value="blue">Blue</option>
                    <option value="emerald">Emerald</option>
                    <option value="rose">Rose</option>
                    <option value="slate">Slate</option>
                  </select>
                </div>
                <div>
                  <Label>Margins</Label>
                  <select {...register('customization.margins')} className="input-field">
                    <option value="p-4">Compact (Small)</option>
                    <option value="p-8">Normal (Medium)</option>
                    <option value="p-12">Spacious (Large)</option>
                  </select>
                </div>
                <div>
                  <Label>Line Spacing</Label>
                  <select {...register('customization.line_spacing')} className="input-field">
                    <option value="leading-tight">Tight</option>
                    <option value="leading-normal">Normal</option>
                    <option value="leading-loose">Loose</option>
                  </select>
                </div>
                <div>
                  <Label>Avatar Shape</Label>
                  <select {...register('customization.avatar_shape')} className="input-field">
                    <option value="rounded-full">Circle</option>
                    <option value="rounded-xl">Rounded Square</option>
                    <option value="rounded-none">Square</option>
                  </select>
                </div>
                <div>
                  <Label>Header Style</Label>
                  <select {...register('customization.header_style')} className="input-field">
                    <option value="uppercase tracking-wider">Uppercase</option>
                    <option value="normal-case tracking-normal">Normal</option>
                    <option value="capitalize tracking-wide">Capitalized</option>
                  </select>
                </div>
                <div>
                  <Label>Section Border</Label>
                  <select {...register('customization.border_style')} className="input-field">
                    <option value="border-b-2">Thick Bottom</option>
                    <option value="border-b">Thin Bottom</option>
                    <option value="border-none">None</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Form Scroll Area */}
          <div className="flex-1 p-6 space-y-8">
            <form id="resume-form" className="max-w-2xl mx-auto space-y-10 pb-20">
              
              {/* Personal Info */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Personal Information</h2>
                
                {/* Photo & Basic Name */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="col-span-2">
                    <Label>Professional Photo (URL)</Label>
                    <input {...register('photo_url')} className="input-field" placeholder="https://example.com/photo.jpg" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Full Name</Label>
                    <input {...register('full_name')} className="input-field" placeholder="Sok Dara" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Preferred Name</Label>
                    <input {...register('personal_details.preferred_name')} className="input-field" placeholder="Dara" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Professional Title</Label>
                    <input {...register('personal_details.professional_title')} className="input-field" placeholder="Senior Software Engineer" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Current Position</Label>
                    <input {...register('personal_details.current_position')} className="input-field" placeholder="Lead Developer" />
                  </div>
                </div>

                {/* Contact & Location */}
                <h3 className="text-sm font-semibold text-slate-300 mt-6 mb-3">Contact & Location</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Email</Label>
                    <input {...register('email')} className="input-field" placeholder="dara@gamil.com" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Phone Number</Label>
                    <input {...register('phone')} className="input-field" placeholder="+855 (097) 123 4567" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Alternative Phone</Label>
                    <input {...register('personal_details.alt_phone')} className="input-field" placeholder="+855 (096) 123 4567" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Address</Label>
                    <input {...register('personal_details.address')} className="input-field" placeholder="Teuk Thla, Sensok" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>City</Label>
                    <input {...register('personal_details.city')} className="input-field" placeholder="Phnom Penh" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Province</Label>
                    <input {...register('personal_details.state')} className="input-field" placeholder="Phnom Penh" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Postal Code</Label>
                    <input {...register('personal_details.postal_code')} className="input-field" placeholder="12000" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Country</Label>
                    <input {...register('personal_details.country')} className="input-field" placeholder="Cambodia" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Location (Legacy display)</Label>
                    <input {...register('location')} className="input-field" placeholder="City, Country" />
                  </div>
                </div>

                {/* Demographics & Status */}
                <h3 className="text-sm font-semibold text-slate-300 mt-6 mb-3">Demographics & Work Status</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Nationality</Label>
                    <input {...register('personal_details.nationality')} className="input-field" placeholder="Cambodian" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Date of Birth</Label>
                    <input {...register('personal_details.date_of_birth')} className="input-field" placeholder="2001-01-01" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Gender</Label>
                    <input {...register('personal_details.gender')} className="input-field" placeholder="Optional" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Marital Status</Label>
                    <input {...register('personal_details.marital_status')} className="input-field" placeholder="Optional" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Driving License</Label>
                    <input {...register('personal_details.driving_license')} className="input-field" placeholder="Class C" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Visa Status</Label>
                    <input {...register('personal_details.visa_status')} className="input-field" placeholder="H1-B" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Work Authorization</Label>
                    <input {...register('personal_details.work_authorization')} className="input-field" placeholder="Authorized to work in Cambodia" />
                  </div>
                </div>

                {/* Social Links */}
                <h3 className="text-sm font-semibold text-slate-300 mt-6 mb-3">Social & Digital Links</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Personal Website</Label>
                    <input {...register('website')} className="input-field" placeholder="dara.com" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Portfolio Website</Label>
                    <input {...register('social_links.portfolio')} className="input-field" placeholder="portfolio.dara.com" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>LinkedIn</Label>
                    <input {...register('linkedin')} className="input-field" placeholder="linkedin.com/in/dara" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>GitHub</Label>
                    <input {...register('social_links.github')} className="input-field" placeholder="github.com/dara" />
                  </div>

                  <div className="col-span-2 sm:col-span-1">
                    <Label>Twitter / X</Label>
                    <input {...register('social_links.twitter')} className="input-field" placeholder="twitter.com/dara" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Facebook</Label>
                    <input {...register('social_links.facebook')} className="input-field" placeholder="facebook.com/dara" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>Instagram</Label>
                    <input {...register('social_links.instagram')} className="input-field" placeholder="instagram.com/dara" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>YouTube</Label>
                    <input {...register('social_links.youtube')} className="input-field" placeholder="youtube.com/c/dara" />
                  </div>

                  <div className="col-span-2 sm:col-span-1">
                    <Label>Telegram</Label>
                    <input {...register('social_links.telegram')} className="input-field" placeholder="t.me/dara" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Label>WhatsApp</Label>
                    <input {...register('social_links.whatsapp')} className="input-field" placeholder="+85512345678" />
                  </div>

                </div>
              </section>

              {/* Summary */}
              <section>
                <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-2">
                  <h2 className="text-lg font-semibold text-white">Professional Summary</h2>
                  <button type="button" onClick={() => alert("Generating AI summary based on your details...")} className="text-xs flex items-center gap-1 text-indigo-400 hover:text-indigo-300">
                    <Sparkles size={14} /> AI Suggestion
                  </button>
                </div>
                <div className="mb-4">
                  <Label>Section Title</Label>
                  <select {...register('personal_details.summary_type')} className="input-field max-w-xs">
                    <option value="Professional Summary">Professional Summary</option>
                    <option value="Short Summary">Short Summary</option>
                    <option value="Professional Profile">Professional Profile</option>
                    <option value="Career Objective">Career Objective</option>
                    <option value="About Me">About Me</option>
                  </select>
                </div>
                <textarea {...register('summary')} className="input-field min-h-[120px] resize-y" placeholder="Brief overview of your career..." />
              </section>

              {/* Experience */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Experience</h2>
                <div className="space-y-6">
                  {expFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeExp(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Job Title</Label>
                          <input {...register(`experience.${i}.position`)} className="input-field" placeholder="Software Engineer" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Company</Label>
                          <input {...register(`experience.${i}.company`)} className="input-field" placeholder="Chip Mong" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Company Logo (URL)</Label>
                          <input {...register(`experience.${i}.company_logo`)} className="input-field" placeholder="https://logo.com" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Employment Type</Label>
                          <select {...register(`experience.${i}.employment_type`)} className="input-field">
                            <option value="">Select...</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Contract">Contract</option>
                            <option value="Freelance">Freelance</option>
                            <option value="Internship">Internship</option>
                          </select>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Industry</Label>
                          <input {...register(`experience.${i}.industry`)} className="input-field" placeholder="e.g. IT, Healthcare" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Department</Label>
                          <input {...register(`experience.${i}.department`)} className="input-field" placeholder="e.g. Engineering" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Location</Label>
                          <input {...register(`experience.${i}.location`)} className="input-field" placeholder="City, Province" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Work Model</Label>
                          <select {...register(`experience.${i}.work_model`)} className="input-field">
                            <option value="">Select...</option>
                            <option value="Onsite">Onsite</option>
                            <option value="Hybrid">Hybrid</option>
                            <option value="Remote">Remote</option>
                          </select>
                        </div>
                        <div className="col-span-2 sm:col-span-1 flex gap-2">
                          <div className="flex-1">
                            <Label>Start</Label>
                            <input {...register(`experience.${i}.start_date`)} className="input-field" placeholder="2020" />
                          </div>
                          <div className="flex-1">
                            <Label>End</Label>
                            <input {...register(`experience.${i}.end_date`)} className="input-field" placeholder="Present" />
                          </div>
                        </div>
                        <div className="col-span-2 sm:col-span-1 flex items-end pb-2">
                          <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                            <input type="checkbox" {...register(`experience.${i}.currently_working`)} className="rounded border-slate-700 bg-slate-800 text-indigo-500 focus:ring-indigo-500" />
                            Currently Working
                          </label>
                        </div>
                        <div className="col-span-2">
                          <div className="flex justify-between items-center">
                            <Label>Responsibilities</Label>
                            <button type="button" onClick={() => alert("AI improving responsibilities with action verbs...")} className="text-xs text-indigo-400 flex items-center gap-1 hover:text-indigo-300"><Sparkles size={12}/> Improve with AI</button>
                          </div>
                          <textarea {...register(`experience.${i}.description`)} className="input-field min-h-[100px]" placeholder="- Developed new features..." />
                        </div>
                        <div className="col-span-2">
                          <div className="flex justify-between items-center">
                            <Label>Achievements</Label>
                            <button type="button" onClick={() => alert("AI improving achievements...")} className="text-xs text-indigo-400 flex items-center gap-1 hover:text-indigo-300"><Sparkles size={12}/> Improve with AI</button>
                          </div>
                          <textarea {...register(`experience.${i}.achievements`)} className="input-field min-h-[80px]" placeholder="- Increased performance by 20%..." />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Technologies Used</Label>
                          <input {...register(`experience.${i}.technologies`)} className="input-field" placeholder="React, Node.js..." />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Team Size</Label>
                          <input {...register(`experience.${i}.team_size`)} className="input-field" placeholder="e.g. 5 members" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Supervisor</Label>
                          <input {...register(`experience.${i}.supervisor`)} className="input-field" placeholder="Name" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Salary (Optional)</Label>
                          <input {...register(`experience.${i}.salary`)} className="input-field" placeholder="$400/month" />
                        </div>
                        <div className="col-span-2">
                          <Label>References</Label>
                          <input {...register(`experience.${i}.references`)} className="input-field" placeholder="Available upon request" />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addExp({ company: '', position: '', start_date: '', end_date: '', description: '', location: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Experience
                  </button>
                </div>
              </section>

              {/* Education */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Education</h2>
                <div className="space-y-6">
                  {eduFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeEdu(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Degree</Label>
                          <input {...register(`education.${i}.degree`)} className="input-field" placeholder="e.g. Bachelor of Science" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Major / Field of Study</Label>
                          <input {...register(`education.${i}.field`)} className="input-field" placeholder="Computer Science" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>School / Institution</Label>
                          <input {...register(`education.${i}.institution`)} className="input-field" placeholder="University Name" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Country</Label>
                          <input {...register(`education.${i}.country`)} className="input-field" placeholder="Cambodia" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>GPA</Label>
                          <input {...register(`education.${i}.gpa`)} className="input-field" placeholder="3.8/4.0" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Honors</Label>
                          <input {...register(`education.${i}.honors`)} className="input-field" placeholder="Summa Cum Laude" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Graduation Date</Label>
                          <input {...register(`education.${i}.graduation_date`)} className="input-field" placeholder="May 2024" />
                        </div>
                        <div className="col-span-2 flex gap-4 hidden">
                          {/* Legacy fields kept hidden for schema compatibility if needed */}
                          <input {...register(`education.${i}.start_date`)} />
                          <input {...register(`education.${i}.end_date`)} />
                        </div>
                        <div className="col-span-2">
                          <Label>Activities & Societies</Label>
                          <input {...register(`education.${i}.activities`)} className="input-field" placeholder="e.g. Debate Club, Football Club" />
                        </div>
                        <div className="col-span-2">
                          <Label>Relevant Coursework</Label>
                          <input {...register(`education.${i}.coursework`)} className="input-field" placeholder="e.g. Data Structures, Algorithms" />
                        </div>
                        <div className="col-span-2">
                          <Label>Description</Label>
                          <textarea {...register(`education.${i}.description`)} className="input-field min-h-[80px]" placeholder="Any other relevant details..." />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addEdu({ institution: '', university: '', degree: '', field: '', country: '', gpa: '', honors: '', graduation_date: '', activities: '', coursework: '', description: '', start_date: '', end_date: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Education
                  </button>
                </div>
              </section>

              {/* Skills */}
              <section>
                <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-2">
                  <h2 className="text-lg font-semibold text-white">Skills</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Display as:</span>
                    <select {...register('personal_details.skills_display')} className="input-field py-1 px-2 text-xs w-auto min-h-0 bg-slate-900 border-slate-700">
                      <option value="Tags">Tags</option>
                      <option value="Progress Bars">Progress Bars</option>
                      <option value="Dots">Dots</option>
                      <option value="Stars">Stars</option>
                      <option value="Percentage">Percentage</option>
                    </select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {skillFields.map((field, i) => (
                    <div key={field.id} className="flex gap-2 items-center group">
                      <div className="flex-1 grid grid-cols-3 gap-2">
                        <select {...register(`skills.${i}.category`)} className="input-field">
                          <option value="Technical Skills">Technical Skills</option>
                          <option value="Programming Languages">Programming Languages</option>
                          <option value="Frameworks">Frameworks</option>
                          <option value="Databases">Databases</option>
                          <option value="Cloud Platforms">Cloud Platforms</option>
                          <option value="DevOps">DevOps</option>
                          <option value="Networking">Networking</option>
                          <option value="Cybersecurity">Cybersecurity</option>
                          <option value="Operating Systems">Operating Systems</option>
                          <option value="Office Skills">Office Skills</option>
                          <option value="Soft Skills">Soft Skills</option>
                          <option value="Management Skills">Management Skills</option>
                          <option value="Communication">Communication</option>
                          <option value="Leadership">Leadership</option>
                          <option value="Languages">Languages</option>
                          <option value="Tools">Tools</option>
                          <option value="Design Software">Design Software</option>
                          <option value="Marketing Skills">Marketing Skills</option>
                          <option value="Finance Skills">Finance Skills</option>
                          <option value="Medical Skills">Medical Skills</option>
                          <option value="Teaching Skills">Teaching Skills</option>
                          <option value="Engineering Skills">Engineering Skills</option>
                          <option value="Research Skills">Research Skills</option>
                          <option value="Sales Skills">Sales Skills</option>
                          <option value="Customer Service">Customer Service</option>
                          <option value="Other Skills">Other Skills</option>
                        </select>
                        <input {...register(`skills.${i}.name`)} className="input-field" placeholder="e.g. React" />
                        <select {...register(`skills.${i}.level`)} className="input-field">
                          <option value="">Select Level (Optional)</option>
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                          <option value="Expert">Expert</option>
                        </select>
                      </div>
                      <button type="button" onClick={() => removeSkill(i)} className="p-2 text-slate-500 hover:text-red-400">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                  
                  <button type="button" onClick={() => addSkill({ name: '', category: 'Technical Skills', level: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Skill
                  </button>
                </div>
              </section>

              {/* Projects */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Projects</h2>
                <div className="space-y-6">
                  {projFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeProj(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Project Name</Label>
                          <input {...register(`projects.${i}.name`)} className="input-field" placeholder="KhmerBookStore" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>My Role</Label>
                          <input {...register(`projects.${i}.role`)} className="input-field" placeholder="Lead Developer" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>GitHub URL</Label>
                          <input {...register(`projects.${i}.github_url`)} className="input-field" placeholder="github.com/..." />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Live Demo URL</Label>
                          <input {...register(`projects.${i}.url`)} className="input-field" placeholder="myapp.com" />
                        </div>
                        <div className="col-span-2 sm:col-span-1 flex gap-2">
                          <div className="flex-1">
                            <Label>Start</Label>
                            <input {...register(`projects.${i}.start_date`)} className="input-field" placeholder="Jan 2023" />
                          </div>
                          <div className="flex-1">
                            <Label>End</Label>
                            <input {...register(`projects.${i}.end_date`)} className="input-field" placeholder="Present" />
                          </div>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Team Size</Label>
                          <input {...register(`projects.${i}.team_size`)} className="input-field" placeholder="e.g. 3 members" />
                        </div>
                        <div className="col-span-2">
                          <Label>Technologies</Label>
                          <input {...register(`projects.${i}.technologies`)} className="input-field" placeholder="React, Node.js..." />
                        </div>
                        <div className="col-span-2">
                          <Label>Description</Label>
                          <textarea {...register(`projects.${i}.description`)} className="input-field min-h-[80px]" placeholder="Brief overview of the project..." />
                        </div>
                        <div className="col-span-2">
                          <Label>Key Achievements</Label>
                          <textarea {...register(`projects.${i}.achievements`)} className="input-field min-h-[80px]" placeholder="- Scaled to 10k users..." />
                        </div>
                        <div className="col-span-2">
                          <Label>Screenshots (URLs, comma-separated)</Label>
                          <input {...register(`projects.${i}.screenshots`)} className="input-field" placeholder="https://img1.com, https://img2.com" />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addProj({ name: '', description: '', technologies: '', url: '', github_url: '', team_size: '', role: '', start_date: '', end_date: '', screenshots: '', achievements: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Project
                  </button>
                </div>
              </section>

              {/* Certifications */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Certifications</h2>
                <div className="space-y-6">
                  {certFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeCert(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Certificate Name</Label>
                          <input {...register(`certifications.${i}.name`)} className="input-field" placeholder="AWS Certified Solutions Architect" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Organization / Issuer</Label>
                          <input {...register(`certifications.${i}.issuer`)} className="input-field" placeholder="Amazon Web Services" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Credential ID</Label>
                          <input {...register(`certifications.${i}.credential_id`)} className="input-field" placeholder="ABC123XYZ" />
                        </div>
                        <div className="col-span-2 sm:col-span-1 flex gap-2">
                          <div className="flex-1">
                            <Label>Issue Date</Label>
                            <input {...register(`certifications.${i}.date`)} className="input-field" placeholder="Jan 2023" />
                          </div>
                          <div className="flex-1">
                            <Label>Expiration</Label>
                            <input {...register(`certifications.${i}.expiration_date`)} className="input-field" placeholder="Jan 2026" />
                          </div>
                        </div>
                        <div className="col-span-2">
                          <Label>Certificate URL</Label>
                          <input {...register(`certifications.${i}.url`)} className="input-field" placeholder="https://aws.amazon.com/verification" />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addCert({ name: '', issuer: '', credential_id: '', date: '', expiration_date: '', url: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Certification
                  </button>
                </div>
              </section>

              {/* Licenses */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Licenses</h2>
                <div className="space-y-6">
                  {licFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeLic(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>License Name</Label>
                          <input {...register(`licenses.${i}.name`)} className="input-field" placeholder="Registered Doctor (RD)" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Authority / Issuer</Label>
                          <input {...register(`licenses.${i}.authority`)} className="input-field" placeholder="Ministry of Health" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>License Number</Label>
                          <input {...register(`licenses.${i}.number`)} className="input-field" placeholder="RN1234567" />
                        </div>
                        <div className="col-span-2 sm:col-span-1 flex gap-2">
                          <div className="flex-1">
                            <Label>Issue Date</Label>
                            <input {...register(`licenses.${i}.issue_date`)} className="input-field" placeholder="Jan 2020" />
                          </div>
                          <div className="flex-1">
                            <Label>Expiration</Label>
                            <input {...register(`licenses.${i}.expiration_date`)} className="input-field" placeholder="Jan 2025" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addLic({ name: '', authority: '', number: '', issue_date: '', expiration_date: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add License
                  </button>
                </div>
              </section>

              {/* Awards */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Awards</h2>
                <div className="space-y-6">
                  {awardFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeAward(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Award Name</Label>
                          <input {...register(`awards.${i}.name`)} className="input-field" placeholder="Employee of the Year" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Organization</Label>
                          <input {...register(`awards.${i}.organization`)} className="input-field" placeholder="Chip Mong" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Year</Label>
                          <input {...register(`awards.${i}.year`)} className="input-field" placeholder="2023" />
                        </div>
                        <div className="col-span-2">
                          <Label>Description</Label>
                          <textarea {...register(`awards.${i}.description`)} className="input-field min-h-[60px]" placeholder="Briefly describe the award..." />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addAward({ name: '', organization: '', year: '', description: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Award
                  </button>
                </div>
              </section>

              {/* Publications */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Publications</h2>
                <div className="space-y-6">
                  {pubFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removePub(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                          <Label>Title</Label>
                          <input {...register(`publications.${i}.title`)} className="input-field" placeholder="A new approach to AI" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Publisher / Journal</Label>
                          <input {...register(`publications.${i}.publisher`)} className="input-field" placeholder="Nature" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Date</Label>
                          <input {...register(`publications.${i}.date`)} className="input-field" placeholder="Oct 2023" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Authors</Label>
                          <input {...register(`publications.${i}.authors`)} className="input-field" placeholder="Sok dara, Heng leap" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>DOI</Label>
                          <input {...register(`publications.${i}.doi`)} className="input-field" placeholder="10.1000/xyz123" />
                        </div>
                        <div className="col-span-2">
                          <Label>Link</Label>
                          <input {...register(`publications.${i}.url`)} className="input-field" placeholder="https://doi.org/..." />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addPub({ title: '', publisher: '', date: '', authors: '', doi: '', url: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Publication
                  </button>
                </div>
              </section>

              {/* Research */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Research</h2>
                <div className="space-y-6">
                  {resFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeRes(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Research Title</Label>
                          <input {...register(`research.${i}.title`)} className="input-field" placeholder="Quantum Computing Basics" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Institution</Label>
                          <input {...register(`research.${i}.institution`)} className="input-field" placeholder="MIT" />
                        </div>
                        <div className="col-span-2">
                          <Label>Description</Label>
                          <textarea {...register(`research.${i}.description`)} className="input-field min-h-[60px]" placeholder="Briefly describe the research..." />
                        </div>
                        <div className="col-span-2">
                          <Label>Publication / Link (Optional)</Label>
                          <input {...register(`research.${i}.publication`)} className="input-field" placeholder="Published in Nature, Link: ..." />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addRes({ title: '', institution: '', description: '', publication: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Research
                  </button>
                </div>
              </section>

              {/* Conferences */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Conferences</h2>
                <div className="space-y-6">
                  {confFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeConf(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Conference Name</Label>
                          <input {...register(`conferences.${i}.name`)} className="input-field" placeholder="Think it Build it conference" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Role</Label>
                          <select {...register(`conferences.${i}.role`)} className="input-field">
                            <option value="">Select Role</option>
                            <option value="Speaker">Speaker</option>
                            <option value="Participant">Participant</option>
                            <option value="Organizer">Organizer</option>
                            <option value="Sponsor">Sponsor</option>
                          </select>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Date</Label>
                          <input {...register(`conferences.${i}.date`)} className="input-field" placeholder="May 2023" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Location</Label>
                          <input {...register(`conferences.${i}.location`)} className="input-field" placeholder="Phnom Penh, Cambodia" />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addConf({ name: '', role: '', date: '', location: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Conference
                  </button>
                </div>
              </section>

              {/* Volunteer Experience */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Volunteer Experience</h2>
                <div className="space-y-6">
                  {volFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeVol(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Organization</Label>
                          <input {...register(`volunteer.${i}.organization`)} className="input-field" placeholder="TechNews Association" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Position</Label>
                          <input {...register(`volunteer.${i}.position`)} className="input-field" placeholder="Social Media" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Duration</Label>
                          <input {...register(`volunteer.${i}.duration`)} className="input-field" placeholder="2020 - 2022" />
                        </div>
                        <div className="col-span-2">
                          <Label>Description</Label>
                          <textarea {...register(`volunteer.${i}.description`)} className="input-field min-h-[80px]" placeholder="Helped organize local blood drives..." />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addVol({ organization: '', position: '', duration: '', description: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Volunteer Experience
                  </button>
                </div>
              </section>

              {/* Internships */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Internships</h2>
                <div className="space-y-6">
                  {intFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeInt(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Company</Label>
                          <input {...register(`internships.${i}.company`)} className="input-field" placeholder="Chip Mong inc." />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Position</Label>
                          <input {...register(`internships.${i}.position`)} className="input-field" placeholder="Software Engineering Intern" />
                        </div>
                        
                        <div className="col-span-2 sm:col-span-1 flex gap-2">
                          <div className="flex-1">
                            <Label>Start Date</Label>
                            <input {...register(`internships.${i}.start_date`)} className="input-field" placeholder="Jan 2022" />
                          </div>
                          <div className="flex-1">
                            <Label>End Date</Label>
                            <input {...register(`internships.${i}.end_date`)} className="input-field" placeholder="Present" />
                          </div>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Location</Label>
                          <input {...register(`internships.${i}.location`)} className="input-field" placeholder="Phnom Penh, Cambodia" />
                        </div>
                        
                        <div className="col-span-2 sm:col-span-1 flex items-center h-full pt-6">
                          <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                            <input type="checkbox" {...register(`internships.${i}.currently_working`)} className="rounded border-slate-700 bg-slate-800 text-indigo-500 focus:ring-indigo-500/50" />
                            Currently Working Here
                          </label>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Employment Type</Label>
                          <input {...register(`internships.${i}.employment_type`)} className="input-field" placeholder="Internship" />
                        </div>

                        <div className="col-span-2">
                          <Label>Responsibilities</Label>
                          <textarea {...register(`internships.${i}.description`)} className="input-field min-h-[100px]" placeholder="- Developed new features...&#10;- Collaborated with team..." />
                        </div>
                        
                        <div className="col-span-2">
                          <Label>Achievements</Label>
                          <textarea {...register(`internships.${i}.achievements`)} className="input-field min-h-[60px]" placeholder="Improved load time by 30%..." />
                        </div>
                        
                        <div className="col-span-2">
                          <Label>Technologies Used</Label>
                          <input {...register(`internships.${i}.technologies`)} className="input-field" placeholder="React, Node, PostgreSQL..." />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addInt({ company: '', position: '', start_date: '', end_date: '', location: '', description: '', employment_type: 'Internship' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Internship
                  </button>
                </div>
              </section>

              {/* Languages */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Languages</h2>
                <div className="space-y-6">
                  {langFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeLang(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Language Name</Label>
                          <input {...register(`languages.${i}.name`)} className="input-field" placeholder="Spanish" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Overall Fluency</Label>
                          <select {...register(`languages.${i}.fluency`)} className="input-field">
                            <option value="">Select Level</option>
                            <option value="Native">Native</option>
                            <option value="Fluent">Fluent</option>
                            <option value="Proficient">Proficient</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Basic">Basic</option>
                          </select>
                        </div>
                        <div className="col-span-2 grid grid-cols-4 gap-4 mt-2">
                          <div>
                            <Label>Reading</Label>
                            <select {...register(`languages.${i}.reading`)} className="input-field text-sm"><option value=""></option><option value="Excellent">Excellent</option><option value="Good">Good</option><option value="Basic">Basic</option></select>
                          </div>
                          <div>
                            <Label>Writing</Label>
                            <select {...register(`languages.${i}.writing`)} className="input-field text-sm"><option value=""></option><option value="Excellent">Excellent</option><option value="Good">Good</option><option value="Basic">Basic</option></select>
                          </div>
                          <div>
                            <Label>Listening</Label>
                            <select {...register(`languages.${i}.listening`)} className="input-field text-sm"><option value=""></option><option value="Excellent">Excellent</option><option value="Good">Good</option><option value="Basic">Basic</option></select>
                          </div>
                          <div>
                            <Label>Speaking</Label>
                            <select {...register(`languages.${i}.speaking`)} className="input-field text-sm"><option value=""></option><option value="Excellent">Excellent</option><option value="Good">Good</option><option value="Basic">Basic</option></select>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addLang({ name: '', fluency: '', reading: '', writing: '', listening: '', speaking: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Language
                  </button>
                </div>
              </section>

              {/* Interests & Hobbies */}
              <div className="grid grid-cols-2 gap-6">
                <section>
                  <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Interests</h2>
                  <div className="space-y-3">
                    {intrsFields.map((field, i) => (
                      <div key={field.id} className="relative group flex items-center gap-2">
                        <input {...register(`interests.${i}.name`)} className="input-field flex-1" placeholder="AI, Business..." />
                        <button type="button" onClick={() => removeIntrs(i)} className="text-slate-500 hover:text-red-400 p-2">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                    <button type="button" onClick={() => addIntrs({ name: '' })} className="btn-secondary w-full justify-center mt-2">
                      <Plus size={16} /> Add Interest
                    </button>
                  </div>
                </section>
                
                <section>
                  <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Hobbies</h2>
                  <div className="space-y-3">
                    {hobFields.map((field, i) => (
                      <div key={field.id} className="relative group flex items-center gap-2">
                        <input {...register(`hobbies.${i}.name`)} className="input-field flex-1" placeholder="Photography, Gaming..." />
                        <button type="button" onClick={() => removeHob(i)} className="text-slate-500 hover:text-red-400 p-2">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                    <button type="button" onClick={() => addHob({ name: '' })} className="btn-secondary w-full justify-center mt-2">
                      <Plus size={16} /> Add Hobby
                    </button>
                  </div>
                </section>
              </div>

              {/* References */}
              <section>
                <div className="flex justify-between items-end border-b border-slate-800 pb-2 mb-4">
                  <h2 className="text-lg font-semibold text-white">References</h2>
                  <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                    <input type="checkbox" {...register(`personal_details.references_available`)} className="rounded border-slate-700 bg-slate-800 text-indigo-500 focus:ring-indigo-500/50" />
                    Available upon request
                  </label>
                </div>
                {!watch('personal_details.references_available') && (
                  <div className="space-y-6">
                    {refFields.map((field, i) => (
                      <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                        <button type="button" onClick={() => removeRef(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                          <Trash2 size={16} />
                        </button>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="col-span-2 sm:col-span-1">
                            <Label>Name</Label>
                            <input {...register(`references.${i}.name`)} className="input-field" placeholder="Sok Dara" />
                          </div>
                          <div className="col-span-2 sm:col-span-1">
                            <Label>Relationship</Label>
                            <input {...register(`references.${i}.relationship`)} className="input-field" placeholder="Former Manager" />
                          </div>
                          <div className="col-span-2 sm:col-span-1">
                            <Label>Position</Label>
                            <input {...register(`references.${i}.position`)} className="input-field" placeholder="Senior Engineer" />
                          </div>
                          <div className="col-span-2 sm:col-span-1">
                            <Label>Company</Label>
                            <input {...register(`references.${i}.company`)} className="input-field" placeholder="Chip Mong" />
                          </div>
                          <div className="col-span-2 sm:col-span-1">
                            <Label>Email</Label>
                            <input {...register(`references.${i}.email`)} className="input-field" placeholder="dara@gmail.com" />
                          </div>
                          <div className="col-span-2 sm:col-span-1">
                            <Label>Phone</Label>
                            <input {...register(`references.${i}.phone`)} className="input-field" placeholder="+855 12 345 678" />
                          </div>
                        </div>
                      </div>
                    ))}
                    <button type="button" onClick={() => addRef({ name: '', position: '', company: '', email: '', phone: '', relationship: '' })} className="btn-secondary w-full justify-center">
                      <Plus size={16} /> Add Reference
                    </button>
                  </div>
                )}
              </section>

              {/* Achievements */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Achievements</h2>
                <div className="space-y-6">
                  {achvFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeAchv(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Achievement Name</Label>
                          <input {...register(`achievements.${i}.name`)} className="input-field" placeholder="Employee of the Year" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Date</Label>
                          <input {...register(`achievements.${i}.date`)} className="input-field" placeholder="Dec 2023" />
                        </div>
                        <div className="col-span-2">
                          <Label>Description</Label>
                          <textarea {...register(`achievements.${i}.description`)} className="input-field min-h-[80px]" placeholder="Awarded for outstanding performance..." />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addAchv({ name: '', date: '', description: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Achievement
                  </button>
                </div>
              </section>

              {/* Leadership Experience */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Leadership Experience</h2>
                <div className="space-y-6">
                  {leadFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeLead(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Organization / Group</Label>
                          <input {...register(`leadership.${i}.organization`)} className="input-field" placeholder="Computer Science Club" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Position</Label>
                          <input {...register(`leadership.${i}.position`)} className="input-field" placeholder="leader" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Start Date</Label>
                          <input {...register(`leadership.${i}.start_date`)} className="input-field" placeholder="Jan 2022" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>End Date</Label>
                          <input {...register(`leadership.${i}.end_date`)} className="input-field" placeholder="Present" />
                        </div>
                        <div className="col-span-2">
                          <Label>Description</Label>
                          <textarea {...register(`leadership.${i}.description`)} className="input-field min-h-[80px]" placeholder="Led a team of..." />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addLead({ organization: '', position: '', start_date: '', end_date: '', description: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Leadership Experience
                  </button>
                </div>
              </section>

              {/* Extracurricular Activities */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Extracurricular Activities</h2>
                <div className="space-y-6">
                  {extrFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeExtr(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Organization / Club</Label>
                          <input {...register(`extracurricular.${i}.organization`)} className="input-field" placeholder="Debate Team" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Role</Label>
                          <input {...register(`extracurricular.${i}.role`)} className="input-field" placeholder="Member" />
                        </div>
                        <div className="col-span-2">
                          <Label>Description</Label>
                          <textarea {...register(`extracurricular.${i}.description`)} className="input-field min-h-[80px]" placeholder="Participated in national tournaments..." />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addExtr({ organization: '', role: '', description: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Extracurricular Activity
                  </button>
                </div>
              </section>

              {/* Professional Memberships */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Professional Memberships</h2>
                <div className="space-y-6">
                  {membFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeMemb(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                          <Label>Organization Name</Label>
                          <input {...register(`memberships.${i}.organization`)} className="input-field" placeholder="Chip Mong" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Role (Optional)</Label>
                          <input {...register(`memberships.${i}.role`)} className="input-field" placeholder="Member" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Date</Label>
                          <input {...register(`memberships.${i}.date`)} className="input-field" placeholder="2021 - Present" />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addMemb({ organization: '', role: '', date: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Membership
                  </button>
                </div>
              </section>

              {/* Patents */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Patents</h2>
                <div className="space-y-6">
                  {patFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removePat(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Patent Title</Label>
                          <input {...register(`patents.${i}.title`)} className="input-field" placeholder="Novel Search Algorithm" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Patent Number</Label>
                          <input {...register(`patents.${i}.patent_number`)} className="input-field" placeholder="US1234567A" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Issue Date</Label>
                          <input {...register(`patents.${i}.date`)} className="input-field" placeholder="Oct 2022" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Patent URL (Optional)</Label>
                          <input {...register(`patents.${i}.url`)} className="input-field" placeholder="https://..." />
                        </div>
                        <div className="col-span-2">
                          <Label>Description</Label>
                          <textarea {...register(`patents.${i}.description`)} className="input-field min-h-[80px]" placeholder="Brief description of the patent..." />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addPat({ title: '', patent_number: '', date: '', description: '', url: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Patent
                  </button>
                </div>
              </section>

              {/* Training */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Training</h2>
                <div className="space-y-6">
                  {trainFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeTrain(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Training Name</Label>
                          <input {...register(`training.${i}.name`)} className="input-field" placeholder="Self leader" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Organization</Label>
                          <input {...register(`training.${i}.organization`)} className="input-field" placeholder="Human Resource department" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Date</Label>
                          <input {...register(`training.${i}.date`)} className="input-field" placeholder="Mar 2023" />
                        </div>
                        <div className="col-span-2">
                          <Label>Description</Label>
                          <textarea {...register(`training.${i}.description`)} className="input-field min-h-[80px]" placeholder="Learned about..." />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addTrain({ name: '', organization: '', date: '', description: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Training
                  </button>
                </div>
              </section>

              {/* Workshops */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Workshops</h2>
                <div className="space-y-6">
                  {workFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeWork(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Workshop Name</Label>
                          <input {...register(`workshops.${i}.name`)} className="input-field" placeholder="Business Intelligence" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Organization / Host</Label>
                          <input {...register(`workshops.${i}.organization`)} className="input-field" placeholder="Smart Bussiness" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Date</Label>
                          <input {...register(`workshops.${i}.date`)} className="input-field" placeholder="Jun 2023" />
                        </div>
                        <div className="col-span-2">
                          <Label>Description</Label>
                          <textarea {...register(`workshops.${i}.description`)} className="input-field min-h-[80px]" placeholder="Attended workshop on..." />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addWork({ name: '', organization: '', date: '', description: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Workshop
                  </button>
                </div>
              </section>

              {/* Courses */}
              <section>
                <h2 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">Courses</h2>
                <div className="space-y-6">
                  {courseFields.map((field, i) => (
                    <div key={field.id} className="p-4 border border-slate-800 rounded-xl bg-slate-900/50 relative group">
                      <button type="button" onClick={() => removeCourse(i)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Course Name</Label>
                          <input {...register(`courses.${i}.name`)} className="input-field" placeholder="Machine Learning" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Institution / Platform</Label>
                          <input {...register(`courses.${i}.institution`)} className="input-field" placeholder="Coursera / Stanford" />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <Label>Date</Label>
                          <input {...register(`courses.${i}.date`)} className="input-field" placeholder="2022" />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => addCourse({ name: '', institution: '', date: '' })} className="btn-secondary w-full justify-center">
                    <Plus size={16} /> Add Course
                  </button>
                </div>
              </section>
            </form>
          </div>
        </div>

        {/* Right Side: Live Preview */}
        <div className={`w-full lg:w-1/2 bg-slate-900 p-4 lg:p-8 overflow-y-auto justify-center print:w-full print:flex print:bg-white print:p-0 ${activeTab === 'preview' ? 'flex' : 'hidden lg:flex'}`}>
          <div id="resume-preview-content" className="w-full max-w-[850px] shadow-2xl print:shadow-none print:w-full print:max-w-none">
            <ResumePreview data={formValues as ResumeData} />
          </div>
        </div>

      </div>
    </div>
  )
}
