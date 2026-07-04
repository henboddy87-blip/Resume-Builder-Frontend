import axios from 'axios'
import type { Resume, ResumeData } from '../types/resume'

const api = axios.create({
  baseURL: '/api',
})

export const resumeApi = {
  list: async (): Promise<Resume[]> => {
    const { data } = await api.get('/resumes/')
    return data
  },

  get: async (id: number): Promise<Resume> => {
    const { data } = await api.get(`/resumes/${id}`)
    return data
  },

  create: async (payload: ResumeData): Promise<Resume> => {
    const { data } = await api.post('/resumes/', payload)
    return data
  },

  update: async (id: number, payload: ResumeData): Promise<Resume> => {
    const { data } = await api.put(`/resumes/${id}`, payload)
    return data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/resumes/${id}`)
  },

  duplicate: async (id: number): Promise<Resume> => {
    const { data } = await api.post(`/resumes/${id}/duplicate`)
    return data
  },

  archive: async (id: number): Promise<Resume> => {
    const { data } = await api.put(`/resumes/${id}/archive`)
    return data
  },

  downloadPdf: (id: number): void => {
    window.open(`/api/resumes/${id}/download`, '_blank')
  },
}
