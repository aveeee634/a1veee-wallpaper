import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "A1VEEE Wallpaper — Mobile Wallpapers",
  description: "High-quality mobile wallpapers, aesthetic collections and daily wallpaper packs by A1VEEE."
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body>
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07090d]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-black tracking-tight text-xl">A1VEEE<span className="text-white/40">.</span></Link>
        <nav className="hidden gap-6 text-sm text-white/70 sm:flex">
          <Link href="/wallpapers">Latest</Link><Link href="/categories">Categories</Link><Link href="/search">Search</Link>
        </nav>
        <Link href="/admin" className="rounded-xl border border-white/10 px-3 py-2 text-xs text-white/60">Admin</Link>
      </div>
    </header>
    {children}
    <footer className="mt-20 border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-white/50 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} A1VEEE Wallpaper</span>
        <div className="flex gap-5"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/copyright">Copyright</Link></div>
      </div>
    </footer>
  </body></html>
}