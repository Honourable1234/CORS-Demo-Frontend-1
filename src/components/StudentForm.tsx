import type { StudentForm, CourseInput } from '../types'

interface Props {
  form: StudentForm
  loading: boolean
  submitLabel: string
  onSubmit: () => void
  onCancel: () => void
  onFormChange: (f: StudentForm) => void
  onAddCourse: () => void
  onRemoveCourse: (i: number) => void
  onUpdateCourse: (i: number, field: keyof CourseInput, value: string) => void
}

export default function StudentForm({
  form, loading, submitLabel,
  onSubmit, onCancel, onFormChange,
  onAddCourse, onRemoveCourse, onUpdateCourse,
}: Props) {
  return (
    <div className="space-y-5 max-w-lg">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Name *</label>
          <input
            value={form.name}
            onChange={e => onFormChange({ ...form, name: e.target.value })}
            placeholder="John Doe"
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Matric Number *</label>
          <input
            value={form.matric_number}
            onChange={e => onFormChange({ ...form, matric_number: e.target.value })}
            placeholder="CSC/2021/001"
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-gray-600">Courses</label>
          <button onClick={onAddCourse} className="cursor-pointer text-xs text-blue-600 hover:underline">
            + Add course
          </button>
        </div>
        <div className="space-y-2">
          {form.courses.map((c, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input
                value={c.course_name}
                onChange={e => onUpdateCourse(i, 'course_name', e.target.value)}
                placeholder="Course name"
                className="flex-1 rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                value={c.score}
                onChange={e => onUpdateCourse(i, 'score', e.target.value)}
                placeholder="Score"
                type="number"
                min="0"
                max="100"
                className="w-24 rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {form.courses.length > 1 && (
                <button
                  onClick={() => onRemoveCourse(i)}
                  className="cursor-pointer text-gray-400 hover:text-red-500 text-xl leading-none px-1"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-1">
        <button
          onClick={onSubmit}
          disabled={loading || !form.name.trim() || !form.matric_number.trim()}
          className="cursor-pointer rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {loading ? 'Saving...' : submitLabel}
        </button>
        <button
          onClick={onCancel}
          className="cursor-pointer rounded border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
