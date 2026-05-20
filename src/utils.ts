import type { StudentForm } from './types'

export const METHOD_COLORS: Record<string, string> = {
  GET: 'bg-blue-100 text-blue-800 border-blue-200',
  POST: 'bg-green-100 text-green-800 border-green-200',
  PUT: 'bg-amber-100 text-amber-800 border-amber-200',
  DELETE: 'bg-red-100 text-red-800 border-red-200',
  PATCH: 'bg-purple-100 text-purple-800 border-purple-200',
}

export const BLANK_FORM: StudentForm = {
  name: '',
  matric_number: '',
  courses: [{ course_name: '', score: '' }],
}

export function getErrorMessage(err: unknown): string {
  if (err && typeof err === 'object') {
    const e = err as { response?: { data?: { error?: string } }; message?: string; code?: string }
    if (e.response?.data?.error) return e.response.data.error
    const label = e.code === 'ERR_NETWORK' ? 'Network/CORS error' : 'Error'
    return `${label}: ${e.message ?? 'Unknown'}`
  }
  return 'Unknown error'
}

export function buildPayload(form: StudentForm) {
  return {
    name: form.name,
    matric_number: form.matric_number,
    courses: form.courses
      .filter(c => c.course_name.trim())
      .map(c => ({ course_name: c.course_name, score: Number(c.score) })),
  }
}
