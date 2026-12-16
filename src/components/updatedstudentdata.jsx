
import {
  User,
  Mail,
  GraduationCap,
  Hash
} from 'lucide-react'

export function StudentCard1({ student }) {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 max-w-sm w-full">

      <div className="flex items-center gap-4 mb-5">

        <div className="bg-blue-100 p-4 rounded-full">
          <User size={35} className="text-blue-900" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900">
            {student.name}
          </h2>

          <p className="text-gray-500">
            Student
          </p>
        </div>

      </div>

      <div className="space-y-4">

        <div className="flex items-center gap-3">
          <Mail size={20} className="text-blue-900" />
          <p className="text-gray-700">{student.email}</p>
        </div>

        <div className="flex items-center gap-3">
          <GraduationCap size={20} className="text-blue-900" />
          <p className="text-gray-700">{student.department}</p>
        </div>

        <div className="flex items-center gap-3">
          <Hash size={20} className="text-blue-900" />
          <p className="text-gray-700">{student.rollNumber}</p>
        </div>

      </div>

      <div className="mt-6 bg-blue-950 text-white text-center py-3 rounded-lg">
        {student.semester}
      </div>

    </div>
  )
}
