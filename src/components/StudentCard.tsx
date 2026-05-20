import type { Student } from '../types'

interface Props {
  student: Student
  canEdit: boolean
  canDelete: boolean
  deleting: boolean
  onEdit: (s: Student) => void
  onDelete: (id: string) => void
}

export default function StudentCard({ student, canEdit, canDelete, deleting, onEdit, onDelete }: Props) {
  return (
    <div className="rounded-lg border border-gray-200 p-4 flex flex-col gap-3">
      <div>
        <p className="font-semibold text-gray-800">{student.name}</p>
        <p className="text-sm text-gray-500">{student.matric_number}</p>
      </div>

      {student.courses.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {student.courses.map((c, i) => (
            <span
              key={i}
              className={`rounded-md px-3 py-2 text-xs font-medium border ${
                c.score < 40
                  ? 'bg-red-50 border-red-300 text-red-700'
                  : 'bg-green-50 border-green-300 text-green-700'
              }`}
            >
              {c.course_name}: <span className="font-bold">{c.score}</span>
            </span>
          ))}
        </div>
      )}

      <div className="flex gap-2 mt-auto pt-1">
        {canEdit && (
          <button
            onClick={() => onEdit(student)}
            className="cursor-pointer rounded border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-100 transition"
          >
            Edit
          </button>
        )}
        {canDelete && (
          <button
            onClick={() => onDelete(student._id)}
            disabled={deleting}
            className="cursor-pointer rounded border border-red-300 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  )
}
