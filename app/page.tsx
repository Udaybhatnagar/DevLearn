import Hero from "@/components/hero"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FolderOpenDot } from 'lucide-react'

export default function Page() {
  return (
    <>
      <Hero />
      <section id="features" className="w-full py-12 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <Image
              src="/developer-dashboard-illustration.png"
              width={700}
              height={500}
              alt="Developer dashboard illustration"
              className="mx-auto aspect-[7/5] w/full overflow-hidden rounded-xl border bg-muted object-cover shadow"
            />
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Level up with curated resources</h2>
              <p className="text-muted-foreground">
                Actionable links, articles, videos, and repos. Save favorites and discover content faster with smart
                filters.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" asChild>
                  <Link href="/resources">
                    <FolderOpenDot className="mr-2 h-4 w-4" />
                    Explore Resources
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
