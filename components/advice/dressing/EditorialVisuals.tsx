import Image from "next/image";
import Link from "next/link";
import {
  journalVisuals,
  fabricReference,
  type EditorialMedia,
  type VisualDirection,
} from "@/lib/journal/visuals";
import type { JournalStory } from "@/lib/journal/content";

function Photo({
  media,
  detail = false,
}: {
  media: EditorialMedia;
  detail?: boolean;
}) {
  return (
    <figure>
      <div className={detail ? "ed-detail-crop" : "ed-material-room"}>
        <Image
          src={media.src}
          width={media.width}
          height={media.height}
          alt={media.alt}
          sizes="(max-width: 800px) 90vw, 45vw"
          loading="lazy"
          fetchPriority="low"
          style={
            detail
              ? {
                  objectPosition: `${(media.focus?.[0] ?? 0.5) * 100}% ${(media.focus?.[1] ?? 0.5) * 100}%`,
                }
              : undefined
          }
        />
      </div>
      <figcaption>
        <span className="ed-provenance">
          {media.kind === "genuine"
            ? "Genuine Apex photograph"
            : "Illustrative concept"}
          {detail ? " / Detail crop" : ""}
        </span>
        {media.caption}
        {media.href && (
          <>
            {" "}
            <Link href={media.href}>View the project</Link>
          </>
        )}
      </figcaption>
    </figure>
  );
}
export function EditorialDetail({ story,visual }: { story: JournalStory;visual?:VisualDirection }) {
  const v = visual||journalVisuals[story.id];
  if (!v) return null;
  return (
    <section className="ed-detail-essay">
      <Photo media={v.detail} detail />
      <div>
        <p className="ed-kicker">At the scale of the cloth</p>
        <h2>{v.detailTitle}</h2>
        <p>{v.detailText}</p>
        <Link className="ed-text-link" href="/curtain-headings">
          Explore headings and fullness
        </Link>
      </div>
    </section>
  );
}
export function EditorialMaterial({ story,visual }: { story: JournalStory;visual?:VisualDirection }) {
  const v = visual||journalVisuals[story.id];
  if (!v) return null;
  const fabric = fabricReference(v.texture);
  return (
    <section className="ed-material-essay">
      <div>
        <p className="ed-kicker">Cloth / light / atmosphere</p>
        <h2>
          See the material, <em>not just the colour.</em>
        </h2>
        <p>
          The weave, lining and fold depth all change the surface you see. Hold
          physical samples in daylight and lamplight. The fabric reference below
          is not a statement of the material used in the project photograph.
        </p>
        <figure className="ed-fabric-swatch">
          <Image
            src={fabric.image}
            width={300}
            height={300}
            alt={`Prestigious Textiles Oslo ${fabric.name} supplier swatch reference`}
            sizes="150px"
            loading="lazy"
            fetchPriority="low"
          />
          <figcaption>
            <strong>Oslo / {fabric.name}</strong>
            <span>
              Supplier swatch image, ref. {fabric.reference}. Screen colour and
              texture are indicative.
            </span>
            <a href={fabric.source}>Prestigious Textiles source ↗</a>
          </figcaption>
        </figure>
        <Link className="ed-text-link" href="/curtain-fabrics">
          Compare actual fabric samples with Apex
        </Link>
      </div>
      <Photo media={v.room} />
    </section>
  );
}
export function EditorialDressing({ story,visual }: { story: JournalStory;visual?:VisualDirection }) {
  const v = visual||journalVisuals[story.id];
  if (!v) return null;
  return (
    <section className="ed-dressing-lesson">
      <div>
        <p className="ed-kicker">Everyday dressing / Floor-level adjustments</p>
        <h2>{v.dressingTitle}</h2>
        <p>
          Professional initial dressing establishes the arrangement. Everyday
          care is a light adjustment to safely reachable fabric, not a way to
          change the track route or the made shape.
        </p>
        <ol>
          {v.dressingSteps.map((step, i) => (
            <li key={step}>
              <span aria-hidden="true">0{i + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
        <Link className="ed-text-link" href="/curtain-care-and-styling">
          Read the curtain care and styling guide
        </Link>
      </div>
      <Photo media={v.detail} detail />
    </section>
  );
}
