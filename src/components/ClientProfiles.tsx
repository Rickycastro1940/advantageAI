import Image from "next/image";
import { Container } from "@/components/ui";

type ClientProfile = {
  name: string;
  business: string;
  location: string;
  project: string;
  photo?: { src: string; alt: string };
};

const profiles: readonly ClientProfile[] = [];

export function ClientProfiles() {
  const preview = process.env.VERCEL_ENV === "preview";
  if (!profiles.length && !preview) return null;

  return (
    <section aria-labelledby="clients-title" className="border-y border-[#35443a] bg-[#1c2821]">
      <Container className="grid gap-6 py-12 md:grid-cols-[.65fr_1.35fr] md:gap-14">
        <h2 id="clients-title" className="font-display text-3xl font-semibold tracking-tight">Client profiles</h2>
        {profiles.length ? (
          <ul className="divide-y divide-[#485c4e] border-y border-[#485c4e]">
            {profiles.map(({ name, business, location, project, photo }) => (
              <li key={name} className="flex items-start gap-4 py-5">
                {photo && <Image src={photo.src} alt={photo.alt} width={64} height={64} className="aspect-square shrink-0 rounded-sm object-cover" />}
                <div>
                  <h3 className="font-display text-lg font-semibold">{name}</h3>
                  <p className="mt-1 text-sm text-[#b5c0b6]">{business} · {location}</p>
                  <p className="mt-2 max-w-[56ch] leading-relaxed">{project}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="border-y border-[#485c4e] py-5">
            <p className="font-display text-lg font-semibold">Preview layout</p>
            <p className="mt-2 max-w-[52ch] leading-relaxed text-[#b5c0b6]">A client’s name, business, and location go here, followed by a short description of the work. An approved photo or logo can sit beside the text.</p>
          </div>
        )}
      </Container>
    </section>
  );
}
