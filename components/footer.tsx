import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container px-4 md:px-6 py-6 flex flex-col items-center gap-2">
        <p className="text-center text-sm text-muted-foreground">made by uday bhatnagar</p>
        <nav className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <Link href="/resources" className="hover:underline">
            Resources
          </Link>
          <Link href="/favorites" className="hover:underline">
            Favorites
          </Link>
          <Link href="/contact" className="hover:underline">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  )
}
