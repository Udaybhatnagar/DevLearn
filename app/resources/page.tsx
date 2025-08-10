"use client"

import { useEffect, useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, Newspaper, PlayCircle } from 'lucide-react'
import FavoriteButton from "@/components/favorite-button"
import type { Resource } from "@/types"
import { motion } from "framer-motion"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

const typeIcon = {
  article: Newspaper,
  repo: Github,
  video: PlayCircle,
} as const

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState("")
  const [type, setType] = useState<"all" | "article" | "repo" | "video">("all")
  const searchParams = useSearchParams()

  useEffect(() => {
    const initialQ = searchParams?.get("q") ?? ""
    setQuery(initialQ)
  }, [searchParams])

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const res = await fetch("/api/resources")
        const data: Resource[] = await res.json()
        if (mounted) setResources(data)
      } finally {
        setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [])

  const tags = useMemo(() => Array.from(new Set(resources.flatMap((r) => r.tags))).slice(0, 12), [resources])
  const [activeTags, setActiveTags] = useState<string[]>([])

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()
    return resources.filter((r) => {
      const matchesQ = !q || r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)
      const matchesType = type === "all" || r.type === type
      const matchesTags = activeTags.length === 0 || activeTags.every((t) => r.tags.includes(t))
      return matchesQ && matchesType && matchesTags
    })
  }, [resources, query, type, activeTags])

  return (
    <div className="container px-4 md:px-6 py-10 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Resources Library</h1>
          <p className="text-muted-foreground">Searchable, filterable list of developer reading and tools.</p>
        </div>
        <div className="flex w-full max-w-xl gap-2">
          <Input
            placeholder="Search resources..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search resources"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant={type === "all" ? "default" : "outline"} onClick={() => setType("all")}>
          All
        </Button>
        <Button size="sm" variant={type === "article" ? "default" : "outline"} onClick={() => setType("article")}>
          Articles
        </Button>
        <Button size="sm" variant={type === "repo" ? "default" : "outline"} onClick={() => setType("repo")}>
          GitHub Repos
        </Button>
        <Button size="sm" variant={type === "video" ? "default" : "outline"} onClick={() => setType("video")}>
          Videos
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium">Tags:</span>
        {tags.map((t) => {
          const active = activeTags.includes(t)
          return (
            <Badge
              key={t}
              role="button"
              aria-pressed={active}
              onClick={() =>
                setActiveTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))
              }
              className={`cursor-pointer ${active ? "" : "opacity-60 hover:opacity-100"}`}
              variant={active ? "default" : "outline"}
            >
              {t}
            </Badge>
          )
        })}
        {activeTags.length > 0 && (
          <Button size="sm" variant="ghost" onClick={() => setActiveTags([])}>
            Clear
          </Button>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-6 w-1/2 bg-muted rounded" />
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="h-4 w-full bg-muted rounded" />
                <div className="h-4 w-2/3 bg-muted rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {filtered.map((r) => {
            const Icon = typeIcon[r.type]
            return (
              <motion.div key={r.id} layout whileHover={{ y: -4 }}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-start justify-between gap-2">
                      <span className="flex items-center gap-2">
                        <Icon className="h-5 w-5" />
                        {r.title}
                      </span>
                      <FavoriteButton item={{ type: "resource", id: r.id }} />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">{r.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {r.tags.map((t) => (
                        <Badge key={t} variant="outline">
                          {t}
                        </Badge>
                      ))}
                    </div>
                    <Button asChild className="mt-2">
                      <Link href={r.url} target="_blank" rel="noopener noreferrer">
                        Open
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
          {filtered.length === 0 && (
            <div className="col-span-full rounded-lg border p-8 text-center text-muted-foreground">
              No resources match your filters.
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}
