import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { resumeApi } from '../api/resumeApi'
import type { Resume } from '../types/resume'
import { useAuth } from '../contexts/AuthContext'
import {
  FileText, Download, Edit2, Trash2, Plus, Calendar,
  User, Mail, Loader2, AlertCircle, Eye, BarChart2,
  Briefcase, Star, Copy, Archive, RotateCcw, Clock
} from 'lucide-react'
import axios from 'axios'

const TEMPLATE_COLORS: Record<string, string> = {
  modern: 'indigo',
  classic: 'amber',
  minimal: 'emerald',
}

const TEMPLATE_LABELS: Record<string, string> = {
  modern: 'Modern',
  classic: 'Classic',
  minimal: 'Minimal',
}

interface JobApp {
  id: number;
  company: string;
  position: string;
  status: string;
  date_applied: string;
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const { token, user } = useAuth()
  const [resumes, setResumes] = useState<Resume[]>([])
  const [jobs, setJobs] = useState<JobApp[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionId, setActionId] = useState<number | null>(null)
  const [showArchived, setShowArchived] = useState(false)

  const load = async () => {
    try {
      setLoading(true)
      setError('')
      const [resumesData, jobsData] = await Promise.all([
        resumeApi.list(),
        axios.get('http://localhost:8000/api/jobs/', {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => ({ data: [] }))
      ])
      setResumes(resumesData)
      setJobs(jobsData.data)
    } catch {
      setError('Failed to load dashboard data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this resume? This cannot be undone.')) return
    setActionId(id)
    try {
      await resumeApi.delete(id)
      setResumes(prev => prev.filter(r => r.id !== id))
    } catch {
      alert('Failed to delete resume.')
    } finally {
      setActionId(null)
    }
  }

  const handleDuplicate = async (id: number) => {
    setActionId(id)
    try {
      const duplicated = await resumeApi.duplicate(id)
      setResumes(prev => [duplicated, ...prev])
    } catch {
      alert('Failed to duplicate resume.')
    } finally {
      setActionId(null)
    }
  }

  const handleArchive = async (id: number) => {
    setActionId(id)
    try {
      const updated = await resumeApi.archive(id)
      setResumes(prev => prev.map(r => r.id === id ? updated : r))
    } catch {
      alert('Failed to archive resume.')
    } finally {
      setActionId(null)
    }
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    })
  }

  const calculateCompletion = (resume: Resume) => {
    let score = 0;
    if (resume.full_name && resume.email) score += 1;
    if (resume.summary) score += 1;
    if (resume.experience && resume.experience.length > 0) score += 1;
    if (resume.education && resume.education.length > 0) score += 1;
    if (resume.skills && resume.skills.length > 0) score += 1;
    if ((resume.projects && resume.projects.length > 0) || (resume.certifications && resume.certifications.length > 0)) score += 1;
    return Math.round((score / 6) * 100);
  }

  const totalViews = resumes.reduce((acc, r) => acc + (r.views || 0), 0)
  const totalDownloads = resumes.reduce((acc, r) => acc + (r.downloads || 0), 0)
  const avgCompletion = resumes.length ? Math.round(resumes.reduce((acc, r) => acc + calculateCompletion(r), 0) / resumes.length) : 0

  const visibleResumes = resumes.filter(r => showArchived ? r.is_archived === 1 : r.is_archived !== 1)
  const recentlyEdited = [...resumes].sort((a, b) => new Date(b.updated_at || b.created_at).getTime() - new Date(a.updated_at || a.created_at).getTime())[0]

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-white mb-1">Dashboard</h1>
          <p className="text-slate-400 text-sm">
            Welcome back, {user?.full_name || 'User'}! Here's what's happening.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/builder')}
            className="btn-primary w-full sm:w-auto justify-center"
          >
            <Plus size={16} />
            New Resume
          </button>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-24 text-slate-400">
          <Loader2 size={24} className="animate-spin mr-3" />
          Loading dashboard…
        </div>
      )}

      {!loading && error && (
        <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-400">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          {/* Analytics Overview */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 text-center sm:text-left">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                <FileText size={20} className="sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-slate-400">Total Resumes</p>
                <p className="text-xl sm:text-2xl font-bold text-white">{resumes.length}</p>
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 text-center sm:text-left">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                <Eye size={20} className="sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-slate-400">Total Views</p>
                <p className="text-xl sm:text-2xl font-bold text-white">{totalViews}</p>
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 text-center sm:text-left">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
                <Download size={20} className="sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-slate-400">Downloads</p>
                <p className="text-xl sm:text-2xl font-bold text-white">{totalDownloads}</p>
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 text-center sm:text-left">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                <BarChart2 size={20} className="sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-slate-400">Avg Completion</p>
                <p className="text-xl sm:text-2xl font-bold text-white">{avgCompletion}%</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content (Resumes) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Recently Edited */}
              {recentlyEdited && recentlyEdited.is_archived !== 1 && (
                <div>
                  <h2 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                    <Clock size={18} className="text-indigo-400" />
                    Recently Edited
                  </h2>
                  <div className="bg-slate-900 border border-indigo-500/30 rounded-xl p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">{recentlyEdited.full_name}</h3>
                      <p className="text-sm text-slate-400 mb-3">Last updated {formatDate(recentlyEdited.updated_at || recentlyEdited.created_at)}</p>
                      <div className="flex items-center gap-4 text-xs font-medium">
                        <span className="flex items-center gap-1.5 text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">
                          <BarChart2 size={14} /> {calculateCompletion(recentlyEdited)}% Complete
                        </span>
                        <span className="flex items-center gap-1.5 text-slate-300 bg-slate-800 px-2 py-1 rounded-md">
                          <Eye size={14} /> {recentlyEdited.views || 0}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                      <button onClick={() => navigate(`/builder/${recentlyEdited.id}`)} className="btn-primary flex-1 sm:flex-none justify-center">
                        <Edit2 size={16} /> Continue Editing
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* All Resumes */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-medium text-white flex items-center gap-2">
                    <FileText size={18} className="text-indigo-400" />
                    {showArchived ? 'Archived Resumes' : 'My Resumes'}
                  </h2>
                  <button 
                    onClick={() => setShowArchived(!showArchived)}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {showArchived ? 'View Active' : 'View Archive'}
                  </button>
                </div>

                {visibleResumes.length === 0 ? (
                  <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-8 text-center border-dashed">
                    <p className="text-slate-400 mb-4">No resumes found here.</p>
                    {!showArchived && (
                      <button onClick={() => navigate('/builder')} className="btn-primary mx-auto">
                        Create your first resume
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-4">
                    {visibleResumes.map(resume => {
                      const color = TEMPLATE_COLORS[resume.template] || 'indigo'
                      const isActing = actionId === resume.id
                      return (
                        <div key={resume.id} className="section-card group hover:border-slate-700 transition-all duration-200 flex flex-col">
                          <div className="flex items-start justify-between mb-4">
                            <div className={`w-10 h-10 rounded-lg bg-${color}-600/20 border border-${color}-600/30 flex items-center justify-center`}>
                              <FileText size={18} className={`text-${color}-400`} />
                            </div>
                            <span className={`text-xs font-medium px-2 py-1 rounded-full bg-${color}-600/20 text-${color}-300 border border-${color}-600/30`}>
                              {TEMPLATE_LABELS[resume.template]}
                            </span>
                          </div>

                          <div className="flex-1">
                            <h3 className="text-white font-semibold text-base mb-1 truncate">{resume.full_name}</h3>
                            <div className="space-y-1.5 mb-3">
                              <div className="flex items-center gap-2 text-slate-500 text-xs">
                                <Calendar size={11} />
                                <span>Updated: {formatDate(resume.updated_at || resume.created_at)}</span>
                              </div>
                              <div className="flex items-center gap-4 text-xs mt-2">
                                <span className="flex items-center gap-1 text-slate-400" title="Completion %"><BarChart2 size={12}/> {calculateCompletion(resume)}%</span>
                                <span className="flex items-center gap-1 text-slate-400" title="Views"><Eye size={12}/> {resume.views || 0}</span>
                                <span className="flex items-center gap-1 text-slate-400" title="Downloads"><Download size={12}/> {resume.downloads || 0}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800">
                            <button onClick={() => navigate(`/builder/${resume.id}`)} className="btn-secondary flex-1 justify-center" title="Edit">
                              <Edit2 size={14} /> Edit
                            </button>
                            <button onClick={() => handleDuplicate(resume.id)} disabled={isActing} className="btn-secondary px-2.5" title="Duplicate">
                              <Copy size={14} />
                            </button>
                            <button onClick={() => handleArchive(resume.id)} disabled={isActing} className="btn-secondary px-2.5" title={resume.is_archived ? "Unarchive" : "Archive"}>
                              {resume.is_archived ? <RotateCcw size={14} /> : <Archive size={14} />}
                            </button>
                            <button onClick={() => handleDelete(resume.id)} disabled={isActing} className="btn-danger px-2.5" title="Delete">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar (Jobs & Favorites) */}
            <div className="space-y-6">
              {/* Job Applications Tracker */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-medium text-white flex items-center gap-2">
                    <Briefcase size={18} className="text-amber-400" />
                    Job Tracker
                  </h2>
                  <button className="text-xs text-indigo-400 hover:text-indigo-300 font-medium">+ Add</button>
                </div>
                
                {jobs.length === 0 ? (
                  <div className="text-center py-6 text-sm text-slate-500">
                    No job applications tracked yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {jobs.map(job => (
                      <div key={job.id} className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                        <p className="text-sm font-medium text-white">{job.position}</p>
                        <p className="text-xs text-slate-400">{job.company}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                            {job.status}
                          </span>
                          <span className="text-xs text-slate-500">{job.date_applied ? formatDate(job.date_applied) : ''}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Favorite Templates */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h2 className="text-base font-medium text-white mb-4 flex items-center gap-2">
                  <Star size={18} className="text-emerald-400" />
                  Favorite Templates
                </h2>
                
                {(!user?.favorite_templates || user.favorite_templates.length === 0) ? (
                  <div className="text-center py-6 text-sm text-slate-500">
                    You haven't saved any templates yet.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {user.favorite_templates.map((tpl: string) => (
                      <div key={tpl} className="flex items-center gap-3 p-2 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer">
                        <div className={`w-8 h-8 rounded bg-${TEMPLATE_COLORS[tpl] || 'indigo'}-500/20 flex items-center justify-center`}>
                          <FileText size={14} className={`text-${TEMPLATE_COLORS[tpl] || 'indigo'}-400`} />
                        </div>
                        <span className="text-sm text-slate-200">{TEMPLATE_LABELS[tpl] || tpl}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </>
      )}
    </div>
  )
}
