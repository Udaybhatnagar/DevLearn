import { NextResponse } from "next/server"
import courses from "@/data/courses.json"

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const course = (courses as any[]).find((c) => c.id === params.id)
  if (!course) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }
  return NextResponse.json(course)
}
