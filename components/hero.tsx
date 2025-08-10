"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"

const phrases = ["Learn.", "Build.", "Grow."]

export default function Hero() {
  const [text, setText] = useState("")
  const [q, setQ] = useState("")
  const router = useRouter()

  // Typewriter with a single interval and refs (no re-render loops)
  const indexRef = useRef(0)
  const deletingRef = useRef(false)
  const charIndexRef = useRef(0)
  const pauseRef = useRef(0)
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    function tick() {
      const phrase = phrases[indexRef.current]
      if (pauseRef.current > 0) {
        pauseRef.current -= 1
        return
      }
      if (!deletingRef.current) {
        charIndexRef.current += 1
        const next = phrase.slice(0, charIndexRef.current)
        setText(next)
        if (next === phrase) {
          deletingRef.current = true
          pauseRef.current = 12
        }
      } else {
        charIndexRef.current -= 1
        const next = phrase.slice(0, Math.max(0, charIndexRef.current))
        setText(next)
        if (charIndexRef.current <= 0) {
          deletingRef.current = false
          indexRef.current = (indexRef.current + 1) % phrases.length
        }
      }
    }
    const id = window.setInterval(tick, 90)
    intervalRef.current = id
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
    }
  }, [])

  const gradient = useMemo(
    () =>
      "bg-[radial-gradient(1200px_600px_at_50%_-50%,hsl(280_100%_60%/.15),transparent),radial-gradient(800px_400px_at_80%_0%,hsl(160_100%_60%/.12),transparent)]",
    []
  )

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!q.trim()) return
    router.push(`/resources?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <section className={`relative w-full overflow-hidden ${gradient}`}>
      <div className="container px-4 md:px-6">
        <div className="mx-auto flex min-h-[70dvh] max-w-3xl flex-col items-center justify-center py-16 text-center">
          <motion.h1
            className="text-4xl font-bold tracking-tight sm:text-6xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Developer Learning Hub
          </motion.h1>
          <motion.p
            className="mt-4 text-lg text-muted-foreground sm:text-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Curated resources and tools to accelerate your growth.
          </motion.p>

          <motion.div
            className="mt-6 text-3xl sm:text-5xl font-extrabold min-h-[1.2em]"
            aria-live="polite"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            {text}
            <span className="animate-pulse">|</span>
          </motion.div>

          <motion.form
            onSubmit={onSearch}
            className="mt-8 flex w-full max-w-xl items-center gap-2"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Input
              placeholder="Search resources (e.g., React, CSS, TypeScript)"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search resources"
            />
            <Button type="submit">Search</Button>
          </motion.form>

          <motion.div
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            <Button variant="outline" asChild>
              <Link href="/resources">Explore Resources</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
