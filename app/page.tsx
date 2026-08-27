import Link from "next/link";
import WallpaperCard from "../components/WallpaperCard";
import {wallpapers,categories} from "../lib/data";
export default function Home(){
 return <main>
  <section className="mx-auto max-w-6xl px-5 pb-12 pt-20 sm:pt-28">
   <div className="max-w-3xl">
    <p className="mb-4 text-sm font-semibold uppercase tracking-[.25em] text-white/40">A1VEEE Wallpaper</p>
    <h1 className="text-5xl font-black tracking-tight sm:text-7xl">Make your phone<br/><span className="text-white/40">feel like yours.</span></h1>
    <p className="mt-6 max-w-xl text-lg leading-8 text-white/55">Discover high-quality mobile wallpapers, aesthetic collections and daily wallpaper packs created for your phone.</p>
    <div className="mt-8 flex flex-wrap gap-3"><Link href="/wallpapers" className="rounded-2xl bg-white px-6 py-3 font-semibold text-black">Browse wallpapers</Link><Link href="/categories" className="rounded-2xl border border-white/10 px-6 py-3">Explore categories</Link></div>
   </div>
  </section>
  <section className="mx-auto max-w-6xl px-5">
   <div className="mb-6 flex items-end justify-between"><div><p className="text-sm text-white/40">Updated daily</p><h2 className="text-2xl font-bold">Latest wallpapers</h2></div><Link href="/wallpapers" className="text-sm text-white/50">View all →</Link></div>
   <div className="grid grid-cols-2 gap-4 md:grid-cols-3">{wallpapers.map(x=><WallpaperCard key={x.id} item={x}/>)}</div>
  </section>
  <section className="mx-auto max-w-6xl px-5 pt-20"><h2 className="text-2xl font-bold">Browse by category</h2><div className="mt-5 flex flex-wrap gap-3">{categories.map(c=><Link key={c} href={"/categories/"+c.toLowerCase()} className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/70 hover:bg-white hover:text-black">{c}</Link>)}</div></section>
 </main>
}