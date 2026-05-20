import { useState, useEffect } from 'react'
import client from './api/client'
import type { BannerState, Operation, Student, StudentForm, CourseInput, CorsRule } from './types'
import { BLANK_FORM, buildPayload, getErrorMessage } from './utils'
import ConnectionBanner from './components/ConnectionBanner'
import AllowedMethods from './components/AllowedMethods'
import StudentsPanel from './components/StudentsPanel'

export default function App() {
  const [banner, setBanner] = useState<BannerState>('checking')
  const [allowedMethods, setAllowedMethods] = useState<string[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [operation, setOperation] = useState<Operation>('list')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [editTarget, setEditTarget] = useState<Student | null>(null)
  const [form, setForm] = useState<StudentForm>(BLANK_FORM)

  const fetchStudents = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await client.get<Student[]>('/students')
      setStudents(res.data)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const checkHealth = async () => {
    setBanner('checking')
    setAllowedMethods([])
    try {
      await client.get('/health')
      setBanner('connected')
      let methods: string[] = []
      try {
        const res = await client.get<CorsRule[]>('/cors-origins')
        const rule = res.data.find(o => o.origin === window.location.origin)
        methods = rule?.allowed_methods ?? []
        setAllowedMethods(methods)
      } catch {
        // cors-origins fetch failed — leave methods empty
      }
      if (methods.includes('GET')) fetchStudents()
    } catch {
      setBanner('blocked')
    }
  }

  useEffect(() => { checkHealth() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const submitAdd = async () => {
    setLoading(true)
    setError(null)
    try {
      await client.post('/students', buildPayload(form))
      setForm(BLANK_FORM)
      setOperation('list')
      await fetchStudents()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const submitEdit = async () => {
    if (!editTarget) return
    setLoading(true)
    setError(null)
    try {
      await client.put(`/students/${editTarget._id}`, buildPayload(form))
      setEditTarget(null)
      setForm(BLANK_FORM)
      setOperation('list')
      await fetchStudents()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const deleteStudent = async (id: string) => {
    setLoading(true)
    setError(null)
    try {
      await client.delete(`/students/${id}`)
      setStudents(prev => prev.filter(s => s._id !== id))
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const startEdit = (student: Student) => {
    setEditTarget(student)
    setForm({
      name: student.name,
      matric_number: student.matric_number,
      courses: student.courses.length
        ? student.courses.map(c => ({ course_name: c.course_name, score: String(c.score) }))
        : [{ course_name: '', score: '' }],
    })
    setOperation('edit')
  }

  const addCourseRow = () =>
    setForm(f => ({ ...f, courses: [...f.courses, { course_name: '', score: '' }] }))

  const removeCourseRow = (i: number) =>
    setForm(f => ({ ...f, courses: f.courses.filter((_, idx) => idx !== i) }))

  const updateCourse = (i: number, field: keyof CourseInput, value: string) =>
    setForm(f => ({
      ...f,
      courses: f.courses.map((c, idx) => idx === i ? { ...c, [field]: value } : c),
    }))

  const switchOp = (op: Operation) => { setError(null); setOperation(op) }

  const cancelForm = () => { switchOp('list'); setEditTarget(null); setForm(BLANK_FORM) }

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">CORS Demo: Frontend 1</h1>

        <ConnectionBanner state={banner} onRecheck={checkHealth} />

        {banner === 'connected' && <AllowedMethods methods={allowedMethods} />}

        {banner === 'connected' && (
          <StudentsPanel
            students={students}
            operation={operation}
            loading={loading}
            error={error}
            form={form}
            allowedMethods={allowedMethods}
            onSwitchOp={switchOp}
            onEdit={startEdit}
            onDelete={deleteStudent}
            onSubmitAdd={submitAdd}
            onSubmitEdit={submitEdit}
            onCancelForm={cancelForm}
            onFormChange={setForm}
            onAddCourse={addCourseRow}
            onRemoveCourse={removeCourseRow}
            onUpdateCourse={updateCourse}
          />
        )}

        <div className="rounded-lg border border-blue-200 bg-blue-50 px-6 py-4 text-sm text-blue-900 leading-relaxed">
          This page makes real HTTP requests from <strong>{window.location.origin}</strong> to the
          backend at <strong>https://cors-dashboard-backend.onrender.com</strong>. Whether those
          requests succeed is controlled entirely by the CORS rules stored in the database. To change
          access, open the Dashboard and toggle the rule for this origin.
        </div>
      </div>
    </div>
  )
}
