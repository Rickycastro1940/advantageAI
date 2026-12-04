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
      <figcaption className="mt-2 text-sm text-[#17201b]">{label}</figcaption>
    </figure>
  );
}

export function ClientProfiles() {
  return (
    <section id="client-work" aria-labelledby="clients-title" className="scroll-mt-32 border-y border-[#a4b8aa] bg-[#dce6da]">
      <Container className="py-14 sm:py-20">
        <h2 id="clients-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Client work</h2>
        <p className="mt-3 max-w-[48ch] leading-relaxed text-[#17201b]">A Lauderhill auto shop’s oil-change campaign and a South Florida agent’s homebuyer flyers.</p>

        <article aria-labelledby="mobil1-profile" className="mt-8 grid items-center gap-6 border-t border-[#c6d3c9] py-8 md:grid-cols-[1.3fr_.7fr] md:gap-12">
          <figure>
            <Image
              src={`${mediaPath}/mobil1-campaign.webp`}
              alt="Mobil 1 Lube Express oil-change campaign featuring technicians and cars"
              width={1000}
              height={666}
              sizes="(min-width: 1280px) 590px, (min-width: 768px) 52vw, 100vw"
              className="h-auto w-full rounded-sm"
            />
            <figcaption className="mt-2 text-sm text-[#17201b]">Mobil 1 Lube Express campaign artwork</figcaption>
          </figure>
          <div>
            <h3 id="mobil1-profile" className="font-display text-2xl font-semibold">Mobil 1 Lube Express</h3>
            <p className="mt-1 text-sm text-[#17201b]">Auto service in Lauderhill, Florida</p>
            <p className="mt-3 max-w-[48ch] leading-relaxed">A still ad and a vertical motion spot promoting the Lauderhill shop’s oil-change service.</p>
            <details className="mt-3">
              <summary className="w-fit cursor-pointer rounded-sm py-2 text-sm font-semibold text-[#174633] focus-visible:outline-2 focus-visible:outline-offset-4">Watch the motion spot</summary>
              <figure className="mt-3 max-w-[240px]">
                <video controls playsInline preload="none" width={360} height={640} src={`${mediaPath}/mobil1-motion.mp4`} aria-label="Mobil 1 Lube Express oil-change motion ad" className="h-auto w-full rounded-sm bg-[#141816]" />
                <figcaption className="mt-2 text-sm text-[#17201b]">10-second silent motion spot based on the oil-change ad.</figcaption>
              </figure>
            </details>
          </div>
        </article>

        <article aria-labelledby="barrett-profile" className="grid items-start gap-6 border-t border-[#c6d3c9] pt-8 md:grid-cols-[1fr_.72fr] md:items-center md:gap-12">
          <figure className="w-full max-w-[300px] md:col-start-2 md:row-start-1 md:justify-self-center">
            <Image
              src={`${mediaPath}/andre-barrett-portrait.webp`}
              alt="Andre Barrett in a blue suit, from his new-construction home tours campaign"
              width={369}
              height={483}
              sizes="(min-width: 640px) 300px, 90vw"
              className="h-auto w-full rounded-sm"
            />
            <figcaption className="mt-2 text-sm text-[#17201b]">Andre Barrett from the home tour campaign</figcaption>
          </figure>
          <div className="md:col-start-1 md:row-start-1">
            <h3 id="barrett-profile" className="font-display text-2xl font-semibold">Andre Barrett, The Barrett Group</h3>
            <p className="mt-1 text-sm text-[#17201b]">South Florida real estate</p>
            <p className="mt-3 max-w-[55ch] leading-relaxed">Two campaign flyers for homebuyers, one promoting new-construction tours and one introducing the Hometown Heroes program.</p>
            <details className="mt-3">
              <summary className="w-fit cursor-pointer rounded-sm py-2 text-sm font-semibold text-[#174633] focus-visible:outline-2 focus-visible:outline-offset-4">View real estate campaign flyers</summary>
              <div className="mt-4 grid items-start gap-5 sm:grid-cols-2">
                <CampaignImage file="barrett-home-tours.webp" label="New Construction Home Tours" alt="New Construction Home Tours campaign flyer featuring realtor Andre Barrett." width={733} height={1100} />
                <CampaignImage file="barrett-hometown-heroes.webp" label="Hometown Heroes campaign artwork" alt="Hometown Heroes campaign flyer designed for first-time homebuyers." width={733} height={1100} />
              </div>
            </details>
          </div>
        </article>
      </Container>
    </section>
  );
}
