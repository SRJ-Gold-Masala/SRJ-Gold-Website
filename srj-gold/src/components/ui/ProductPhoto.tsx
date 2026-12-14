import Image from "next/image";

// The current product photos live under /images/v2/. New file paths make
// every cache (browser, Next.js image optimiser, CDN) fetch the new pictures;
// old paths (e.g. stored in the database) are mapped to them here.
const CURRENT = new Set(["chilli", "turmeric", "coriander", "garam-masala"].map((n) => `/images/products/${n}.jpeg`));
export const versioned = (src: string) =>
  CURRENT.has(src) ? src.replace("/images/", "/images/v2/") : src;

// Fills its (position:relative) parent with the product photo.
// A blurred, enlarged copy of the photo covers the whole panel, so the
// photo's own background (chillies, turmeric roots…) extends edge to edge.
// The sharp photo sits on top as the largest square that fits, with
// feathered edges so no seam shows between the two layers.
const feather =
  "linear-gradient(to right, transparent 0%, #000 9%, #000 91%, transparent 100%), " +
  "linear-gradient(to bottom, transparent 0%, #000 3%, #000 97%, transparent 100%)";

export function ProductPhoto({
  src,
  alt,
  sizes,
  priority,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  src = versioned(src);
  return (
    <div style={{ position:"absolute", inset:0, overflow:"hidden", background:"#1A0F0A", containerType:"size" } as React.CSSProperties}>
      <Image
        src={src}
        alt=""
        aria-hidden
        fill
        sizes={sizes}
        style={{ objectFit:"cover", filter:"blur(10px) brightness(0.8)", transform:"scale(1.2)" }}
      />
      <div
        style={{
          position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)",
          width:"min(100cqw, 100cqh)", height:"min(100cqw, 100cqh)",
          WebkitMaskImage:feather, WebkitMaskComposite:"source-in",
          maskImage:feather, maskComposite:"intersect",
        } as React.CSSProperties}
      >
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit:"cover" }} />
      </div>
    </div>
  );
}
