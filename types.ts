export type Course = {
  id: string
  title: string
  description: string
  content: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  category: string
  tags: string[]
  image?: string
  lessons: { id: string; title: string; duration?: string }[]
}

export type Resource = {
  id: string
  title: string
  description: string
  url: string
  type: "article" | "repo" | "video"
  tags: string[]
}
