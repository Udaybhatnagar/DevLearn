"use client"

import { Heart } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { useFavorites } from "@/stores/use-favorites"
import { useEffect, useState } from "react"

export default function FavoriteButton(props: { item: { type: "course" | "resource"; id: string } }) {
  const { item } = props
  const isFav = useFavorites((s) => s.isFavorite(item))
  const toggle = useFavorites((s) => s.toggle)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return (
    <Button variant="outline" size="icon" aria-label="Favorite" disabled>
      <Heart className="h-4 w-4" />
    </Button>
  )
  return (
    <Button
      variant={isFav ? "default" : "outline"}
      size="icon"
      aria-label={isFav ? "Remove favorite" : "Add favorite"}
      onClick={() => toggle(item)}
    >
      <Heart className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
    </Button>
  )
}
