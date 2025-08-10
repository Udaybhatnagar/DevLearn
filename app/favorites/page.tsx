"use client"

import { useEffect, useMemo, useState } from "react"
import { useFavorites } from "@/stores/use-favorites"
import type { Course, Resource } from "@/types"
import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function FavoritesPage() {
  const favorites = useFavorites((s) => s.favorites)
  const [courses, setCourses] = useState<Course[]>([])
  const [resources, setResources] = useState<Resource[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const [c, r] = await Promise.all([fetch("/api/courses"), fetch("/api/resources")])
        const [coursesData, resourcesData] = (await Promise.all([c.json(), r.json()])) as [Course[], Resource[]]
        if (mounted) {
          setCourses(coursesData)
          setResources(resourcesData)
        }
      } finally {
        setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [])

  const favCourses = useMemo(() => {
    const ids = new Set(favorites.courses)
    return courses.filter((c) => ids.has(c.id))
  }, [favorites.courses, courses])

  const favResources = useMemo(() => {
    const ids = new Set(favorites.resources)
    return resources.filter((r) => ids.has(r.id))
  }, [favorites.resources, resources])

  if (loading) {
    return (
      <div className="container px-4 md:px-6 py-10">
        <div className="h-8 w-48 rounded bg-muted mb-6 animate-pulse" />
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
      </div>
    )
  }

  return (
    <div className="container px-4 md:px-6 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Your Favorites</h1>
        <p className="text-muted-foreground">Quick access to saved courses and resources.</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Courses</h2>
        {favCourses.length === 0 ? (
          <p className="text-muted-foreground">No favorite courses yet.</p>
        ) : (
          <motion.div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {favCourses.map((c) => (
              <Card key={c.id}>
                <CardHeader>
                  <CardTitle>{c.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{c.description}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge variant="secondary">{c.difficulty}</Badge>
                    <Badge variant="outline">{c.category}</Badge>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild>
                    <Link href={`/courses/${c.id}`}>View</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </motion.div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Resources</h2>
        {favResources.length === 0 ? (
          <p className="text-muted-foreground">No favorite resources yet.</p>
        ) : (
          <motion.div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {favResources.map((r) => (
              <Card key={r.id}>
                <CardHeader>
                  <CardTitle>{r.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{r.description}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {r.tags.map((t) => (
                      <Badge key={t} variant="outline">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild>
                    <a href={r.url} target="_blank" rel="noopener noreferrer">
                      Open
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </motion.div>
        )}
      </section>
    </div>
  )
}
