import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { name, email, message } = await req.json().catch(() => ({}))
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  }
  // Very basic validation server-side
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (!okEmail) return NextResponse.json({ error: "Invalid email" }, { status: 400 })

  // Mock sending email (could integrate EmailJS or provider here)
  await new Promise((r) => setTimeout(r, 500))

  return NextResponse.json({ success: true })
}
