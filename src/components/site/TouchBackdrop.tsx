import skyline from "@/assets/skyline.jpg";

// Soft photo backdrop for the light "Get in touch" bands: the photo sits under a light sky-blue wash so dark text stays readable.
export function TouchBackdrop() {
  return (
    <>
      <img src={skyline} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="touch-wash absolute inset-0 -z-10" />
    </>
  );
}
