export type Wallpaper = {
  id:string; title:string; category:string; part:number; image:string; description:string; resolution:string; format:string; device:string;
};
export const wallpapers:Wallpaper[] = [
  {id:"cute-iphone-125-01",title:"Cute iPhone Wallpaper 01",category:"Cute",part:125,image:"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85",description:"A soft, cute aesthetic wallpaper for a clean and playful phone setup.",resolution:"1290 × 2796",format:"JPG",device:"iPhone"},
  {id:"dark-aesthetic-124-01",title:"Dark Aesthetic Wallpaper 01",category:"Dark",part:124,image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85",description:"A dark atmospheric wallpaper designed for minimalist home and lock screens.",resolution:"1440 × 3200",format:"JPG",device:"iPhone & Android"},
  {id:"minimal-123-01",title:"Minimal Wallpaper 01",category:"Minimal",part:123,image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",description:"A simple nature-inspired wallpaper with a clean visual composition.",resolution:"1440 × 3200",format:"JPG",device:"iPhone & Android"}
];
export const categories=["Cute","Aesthetic","Anime","Dark","Minimal","Nature","iPhone","Android"];
export const parts=[125,124,123];