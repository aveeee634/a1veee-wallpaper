import Link from "next/link";
import type {Wallpaper} from "../lib/data";
export default function WallpaperCard({item}:{item:Wallpaper}){
  return <Link href={"/wallpaper/"+item.id} className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[.04]">
    <div className="aspect-[3/4] overflow-hidden bg-black"><img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/></div>
    <div className="p-4"><p className="text-xs text-white/40">{item.category} · Part {item.part}</p><h3 className="mt-1 font-semibold">{item.title}</h3></div>
  </Link>
}