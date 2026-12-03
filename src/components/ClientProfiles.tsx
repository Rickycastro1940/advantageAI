import Image from "next/image";
import { Container } from "@/components/ui";

const mediaPath = "/images/clients";

function CampaignImage({ file, alt, label, width, height }: {
  file: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}) {
  const src = `${mediaPath}/${file}`;
  return (
    <figure>
      <a href={src} className="block w-fit rounded-sm" aria-label={`View full image: ${label}`}>
        <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 300px, 90vw" className="h-auto max-h-96 w-auto max-w-full rounded-sm object-contain" />
      </a>
      <figcaption className="mt-2 text-sm text-[#b5c0b6]">{label}</figcaption>
    </figure>
  );
}

export function ClientProfiles() {
  return (
    <section id="client-work" aria-labelledby="clients-title" className="scroll-mt-32 border-y border-[#35443a] bg-[#1c2821]">
      <Container className="grid gap-7 py-12 sm:py-16 md:grid-cols-[.65fr_1.35fr] md:gap-14">
        <div>
          <h2 id="clients-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Client work</h2>
          <p className="mt-4 max-w-[30ch] leading-relaxed text-[#b5c0b6]">Campaign creative for South Florida businesses and real estate.</p>
        </div>
        <div className="divide-y divide-[#485c4e] border-y border-[#485c4e]">
          <article className="py-6" aria-labelledby="mobil1-profile">
            <h3 id="mobil1-profile" className="font-display text-lg font-semibold sm:text-xl">Mobil 1 Lube Express</h3>
            <p className="mt-1 text-sm text-[#b5c0b6]">Auto service in Lauderhill, Florida</p>
            <p className="mt-3 max-w-[53ch] leading-relaxed">A still ad and a vertical motion spot promoting the Lauderhill shop’s oil-change service.</p>
            <details className="mt-3">
              <summary className="w-fit cursor-pointer rounded-sm py-2 text-sm font-semibold text-[#a3e5ad] focus-visible:outline-2 focus-visible:outline-offset-4">View ad and motion spot</summary>
              <div className="mt-4 grid items-start gap-5 sm:grid-cols-[1.3fr_.7fr]">
                <CampaignImage file="mobil1-campaign.webp" label="Oil-change campaign artwork" alt="Mobil 1 Lube Express ad featuring technicians, cars, and an oil-change promotion." width={1000} height={666} />
                <figure>
                  <video controls playsInline preload="none" width={360} height={640} src={`${mediaPath}/mobil1-motion.mp4`} aria-label="Mobil 1 Lube Express oil-change motion ad" className="aspect-[9/16] h-auto max-h-96 w-full rounded-sm bg-[#141816]" />
                  <figcaption className="mt-2 text-sm text-[#b5c0b6]">10-second silent motion spot based on the oil-change ad.</figcaption>
                </figure>
              </div>
            </details>
          </article>
          <article className="py-6" aria-labelledby="barrett-profile">
            <h3 id="barrett-profile" className="font-display text-lg font-semibold sm:text-xl">Andre Barrett, The Barrett Group</h3>
            <p className="mt-1 text-sm text-[#b5c0b6]">South Florida real estate</p>
            <p className="mt-3 max-w-[53ch] leading-relaxed">Two campaign flyers for homebuyers, one promoting new-construction tours and one introducing the Hometown Heroes program.</p>
            <details className="mt-3">
              <summary className="w-fit cursor-pointer rounded-sm py-2 text-sm font-semibold text-[#a3e5ad] focus-visible:outline-2 focus-visible:outline-offset-4">View real estate campaign flyers</summary>
              <div className="mt-4 grid items-start gap-5 sm:grid-cols-2">
                <CampaignImage file="barrett-home-tours.webp" label="New Construction Home Tours" alt="New Construction Home Tours campaign flyer featuring realtor Andre Barrett." width={733} height={1100} />
                <CampaignImage file="barrett-hometown-heroes.webp" label="Hometown Heroes campaign artwork" alt="Hometown Heroes campaign flyer designed for first-time homebuyers." width={733} height={1100} />
              </div>
            </details>
          </article>
        </div>
      </Container>
    </section>
  );
}
