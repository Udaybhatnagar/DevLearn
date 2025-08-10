import { NextResponse } from "next/server"
import courses from "@/data/courses.json"
import resources from "@/data/resources.json"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(req: Request) {
  const { query } = await req.json().catch(() => ({}))
  if (!query || typeof query !== "string") {
    return NextResponse.json({ error: "Missing query" }, { status: 400 })
  }

  const q = query.toLowerCase()
  const localMatches = {
    courses: (courses as any[]).filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.tags.some((t: string) => t.toLowerCase().includes(q))
    ),
    resources: (resources as any[]).filter(
      (r) => r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)
    ),
  }

  // If no API key, return local matches
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ query, recommendations: localMatches })
  }

  // AI-enhanced recommendations (optional)
  const { text } = await generateText({
    model: openai("gpt-4o"),
    prompt: `You are a course recommender. Given this keyword: "${query}", pick top matches from this JSON (courses and resources). 
Return a compact JSON with "courses" and "resources" arrays containing at most 5 items each by id. 
JSON data:\n\ncourses: ${JSON.stringify(courses)}\n\nresources: ${JSON.stringify(resources)}`,
  })

  try {
    const parsed = JSON.parse(text)
    // Map ids to full objects safely
    const pickByIds = (list: any[], ids: string[]) => list.filter((x) => ids.includes(x.id))
    const recos = {
      courses: pickByIds(courses as any[], parsed.courses || []),
      resources: pickByIds(resources as any[], parsed.resources || []),
    }
    return NextResponse.json({ query, recommendations: recos })
  } catch {
    // Fallback to local if parsing failed
    return NextResponse.json({ query, recommendations: localMatches })
  }
}
