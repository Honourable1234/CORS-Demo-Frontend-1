import { useState } from 'react'
import type { Student, StudentForm, CourseInput, Operation } from '../types'
import StudentFormComponent from './StudentForm'

interface Props {
  students: Student[]
  operation: Operation
  loading: boolean
  error: string | null
  form: StudentForm
  allowedMethods: string[]
  onSwitchOp: (op: Operation) => void
  onEdit: (s: Student) => void
  onDelete: (id: string) => void
  onSubmitAdd: () => void
  onSubmitEdit: () => void
  onCancelForm: () => void
  onFormChange: (f: StudentForm) => void
  onAddCourse: () => void
  onRemoveCourse: (i: number) => void
  onUpdateCourse: (i: number, field: keyof CourseInput, value: string) => void
}

const ops: { id: Operation; label: string; method: string }[] = [
  { id: 'list', label: 'View All', method: 'GET' },
  { id: 'add', label: 'Add Student', method: 'POST' },
]

export default function StudentsPanel({
  students, operation, loading, error, form, allowedMethods,
  onSwitchOp, onEdit, onDelete,
  onSubmitAdd, onSubmitEdit, onCancelForm,
  onFormChange, onAddCourse, onRemoveCourse, onUpdateCourse,
}: Props) {
  const [selected, setSelected] = useState<Student | null>(null)
  const can = (method: string) => allowedMethods.includes(method)

  const handleDelete = (id: string) => {
    if (selected?._id === id) setSelected(null)
    onDelete(id)
  }

  const handleEdit = (s: Student) => {
    setSelected(null)
    onEdit(s)
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white">
      {/* Tabs */}
      <div className="flex border-b border-gray-200 overflow-x-auto">
        {ops.map(op => {
          const enabled = can(op.method)
          const active = operation === op.id
          return (
            <button
              key={op.id}
              onClick={() => { if (enabled) { setSelected(null); onSwitchOp(op.id) } }}
              disabled={!enabled}
              title={!enabled ? `${op.method} is not in your allowed methods` : undefined}
              className={`px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition
                ${active ? 'border-blue-600 text-blue-700' : 'border-transparent text-gray-500'}
                ${enabled ? 'cursor-pointer hover:text-gray-800' : 'opacity-30 cursor-not-allowed'}
              `}
            >
              {op.label}
            </button>
          )
        })}
      </div>

      <div className="p-6">
        {error && (
          <p className="mb-4 rounded bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        {/* VIEW ALL — master/detail layout */}
        {operation === 'list' && (
          <>
            {loading && <p className="text-sm text-gray-400 italic">Loading students...</p>}
            {!loading && students.length === 0 && (
              <p className="text-sm text-gray-400">No students found.</p>
            )}
            {!loading && students.length > 0 && (
              <div className="flex gap-0 rounded-lg border border-gray-200 overflow-hidden min-h-64">
                {/* Left — name list */}
                <div className="w-48 shrink-0 border-r border-gray-200 overflow-y-auto">
                  {students.map(s => (
                    <button
                      key={s._id}
                      onClick={() => setSelected(s)}
                      className={`w-full text-left px-4 py-3 text-sm border-b border-gray-100 last:border-0 transition cursor-pointer
                        ${selected?._id === s._id
                          ? 'bg-blue-600 text-white font-semibold'
                          : 'text-gray-700 hover:bg-gray-50'}
                      `}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>

                {/* Right — detail spreadsheet */}
                <div className="flex-1 p-5">
                  {!selected ? (
                    <p className="text-sm text-gray-400 italic mt-2">Select a student to view their results.</p>
                  ) : (
                    <>
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <p className="font-semibold text-gray-900">{selected.name}</p>
                          <p className="text-xs text-gray-500">{selected.matric_number}</p>
                        </div>
                        <div className="flex gap-2">
                          {can('PUT') && (
                            <button
                              onClick={() => handleEdit(selected)}
                              className="cursor-pointer rounded border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-100 transition"
                            >
                              Edit
                            </button>
                          )}
                          {can('DELETE') && (
                            <button
                              onClick={() => handleDelete(selected._id)}
                              disabled={loading}
                              className="cursor-pointer rounded border border-red-300 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </div>

                      {selected.courses.length === 0 ? (
                        <p className="text-sm text-gray-400">No courses recorded.</p>
                      ) : (
                        <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                          <thead>
                            <tr className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
                              <th className="px-4 py-2 text-left border-b border-gray-200">#</th>
                              <th className="px-4 py-2 text-left border-b border-gray-200">Course</th>
                              <th className="px-4 py-2 text-right border-b border-gray-200">Score</th>
                              <th className="px-4 py-2 text-left border-b border-gray-200">Grade</th>
                            </tr>
                          </thead>
                          <tbody>
                            {selected.courses.map((c, i) => (
                              <tr key={i} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                                <td className="px-4 py-2 text-gray-400 text-xs">{i + 1}</td>
                                <td className="px-4 py-2 text-gray-800">{c.course_name}</td>
                                <td className={`px-4 py-2 text-right font-bold ${gradeColor(c.score).text}`}>
                                  {c.score}
                                </td>
                                <td className="px-4 py-2">
                                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold border ${gradeColor(c.score).badge}`}>
                                    {scoreGrade(c.score)}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {/* ADD */}
        {operation === 'add' && (
          <StudentFormComponent
            form={form}
            loading={loading}
            submitLabel="Add Student"
            onSubmit={onSubmitAdd}
            onCancel={onCancelForm}
            onFormChange={onFormChange}
            onAddCourse={onAddCourse}
            onRemoveCourse={onRemoveCourse}
            onUpdateCourse={onUpdateCourse}
          />
        )}

        {/* EDIT */}
        {operation === 'edit' && (
          <StudentFormComponent
            form={form}
            loading={loading}
            submitLabel="Save Changes"
            onSubmit={onSubmitEdit}
            onCancel={onCancelForm}
            onFormChange={onFormChange}
            onAddCourse={onAddCourse}
            onRemoveCourse={onRemoveCourse}
            onUpdateCourse={onUpdateCourse}
          />
        )}
      </div>
    </div>
  )
}

function scoreGrade(score: number): string {
  if (score >= 70) return 'A'
  if (score >= 60) return 'B'
  if (score >= 50) return 'C'
  if (score >= 45) return 'D'
  if (score >= 40) return 'E'
  return 'F'
}

function gradeColor(score: number): { text: string; badge: string } {
  if (score >= 70) return { text: 'text-blue-600',   badge: 'bg-blue-50 border-blue-300 text-blue-700' }
  if (score >= 60) return { text: 'text-emerald-600', badge: 'bg-emerald-50 border-emerald-300 text-emerald-700' }
  if (score >= 50) return { text: 'text-green-600',  badge: 'bg-green-50 border-green-300 text-green-700' }
  if (score >= 45) return { text: 'text-yellow-600', badge: 'bg-yellow-50 border-yellow-300 text-yellow-700' }
  if (score >= 40) return { text: 'text-amber-500',  badge: 'bg-amber-50 border-amber-300 text-amber-600' }
  return             { text: 'text-red-600',    badge: 'bg-red-50 border-red-300 text-red-700' }
}
