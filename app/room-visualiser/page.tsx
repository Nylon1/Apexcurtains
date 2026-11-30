import type { Metadata } from "next";
import Link from "next/link";
import RoomVisualiser from "@/components/visualiser/RoomVisualiser";
import {
  resolveRoomDesign,
  type RoomDesignInput,
} from "@/lib/visualiser/room-design";
import { resolveLook } from "@/lib/visualiser/catalogue";
import "./visualiser.css";
import { DressingGateway } from "@/components/advice/dressing/DressingConnections";

export const metadata: Metadata = {
  title: "Apex Curtain Room Visualiser | Explore Oslo Colours",
  description:
    "Explore Oslo curtain colours in furnished rooms inspired by shaped Apex installations. See the folds, roofline and room together, then enquire about your look.",
  alternates: { canonical: "https://www.apexcurtains.com/room-visualiser" },
  openGraph: {
    title: "Apex Curtains Room Visualiser",
    description:
      "Your architecture. Your colour. Explore Oslo in illustrative shaped-curtain interiors.",
    url: "https://www.apexcurtains.com/room-visualiser",
    images: ["/visualiser/double-pinch-gable-desktop.webp"],
  },
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ room?: string; colour?: string } & RoomDesignInput>;
}) {
  const params = await searchParams;
  const { scene, colour } = resolveLook(params.room, params.colour);
  return (
    <main className="rv-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://www.apexcurtains.com/room-visualiser#webpage",
            url: "https://www.apexcurtains.com/room-visualiser",
            name: "Apex Curtains Room Visualiser",
            description:
              "Explore Oslo colours in illustrative shaped-curtain interiors.",
            isPartOf: { "@id": "https://www.apexcurtains.com/#website" },
            publisher: { "@id": "https://www.apexcurtains.com/#organization" },
          }),
        }}
      />
      <header className="rv-intro">
        <div>
          <p className="rv-eyebrow">Apex Curtains / The room visualiser</p>
          <h1>
            Your architecture.
            <br />
            <em>Your colour.</em>
          </h1>
        </div>
        <p>
          Choose shaped glazing or a double-height living room. Try Oslo curtains
          with a Tranquil voile, then explore the walls, floor, upholstery and lighting.
        </p>
      </header>
      <RoomVisualiser
        initialRoom={scene.id}
        initialColour={colour.id}
        initialDesign={resolveRoomDesign(params)}
      />
      <section className="rv-editorial">
        <div>
          <p className="rv-eyebrow">Made for the shape of your home</p>
          <h2>
            Imagine the colour.
            <br />
            <em>Then plan the detail.</em>
          </h2>
        </div>
        <div>
          <p>
            Apex, gable-end, triangular and angled windows need curtains
            designed around their particular geometry. These illustrative rooms
            help you explore colour; a specialist survey establishes the track
            route, curtain dimensions, fixing points and access for your own
            room.
          </p>
          <p>
            Oslo is a plain collection by Prestigious Textiles. The display
            colours come from the manufacturer swatches in our Oslo records. A
            small sample and a full-height curtain can look different in
            daylight and evening light. The optional voile comes from the same maker.
            {" "}<a href="https://www.prestigious.co.uk/fabrics/tranquil/">View the Tranquil collection ↗</a>
          </p>
          <nav aria-label="Explore specialist curtain guidance">
            {[
              ["Apex curtains", "/apex-curtains"],
              ["Gable-end curtains", "/gable-end-curtains"],
              ["Triangular curtains", "/triangular-window-curtains"],
              ["Angled windows", "/angled-window-curtains"],
              ["Colour & interiors", "/curtain-colours-and-tones"],
              ["Oslo & fabric selection", "/curtain-fabrics#oslo-fabrics"],
              ["Linings & light", "/curtain-linings"],
              ["Specialist tracks", "/curtain-tracks"],
              ["Tall window curtain movement", "/motorised-curtain-systems#technical-tool"],
              ["Tiebacks & coverage", "/curtain-tiebacks"],
              ["Real projects", "/gallery"],
              ["Book a consultation", "/start-designing"],
            ].map(([label, href]) => (
              <Link href={href} key={href}>
                {label} ↗
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <DressingGateway />
    </main>
  );
}
