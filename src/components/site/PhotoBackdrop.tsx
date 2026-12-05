// Light photo backdrop for a section: the photo sits under a strong white wash so text stays crisp and the band stays bright.
export function PhotoBackdrop({ src, position = "center", wash = "photo-wash" }: { src: string; position?: string; wash?: string }) {
  return (
    <>
      <img src={src} alt="" loading="lazy" decoding="async" style={{ objectPosition: position }} className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div aria-hidden="true" className={`${wash} absolute inset-0 -z-10`} />
    </>
  );
}
