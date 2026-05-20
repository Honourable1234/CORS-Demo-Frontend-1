export type BannerState = 'checking' | 'connected' | 'blocked'
export type Operation = 'list' | 'add' | 'edit'

export interface Course {
  course_name: string
  score: number
}

export interface Student {
  _id: string
  name: string
  matric_number: string
  courses: Course[]
}

export interface CorsRule {
  origin: string
  allowed_methods: string[]
}

export interface CourseInput {
  course_name: string
  score: string
}

export interface StudentForm {
  name: string
  matric_number: string
  courses: CourseInput[]
}
