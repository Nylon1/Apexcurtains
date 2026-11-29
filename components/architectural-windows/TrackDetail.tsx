import Image from "next/image";
import { forestSource } from "@/lib/architectural-windows/technical";
export default function TrackDetail() {
  return (
    <figure className="aw-track-detail">
      <Image
        src="/atelier-products/forest-cs-white.webp"
        width={590}
        height={451}
        sizes="(max-width:760px) 85vw, 28vw"
        alt="Forest CS product reference showing the rail and individual curtain carriers"
      />
      <figcaption>
        Forest CS product reference from the existing Apex product library.
        Rail, carriers and a finished curtain are separate parts of the
        specification. This image does not show a project-approved fixing or
        motorised assembly.{" "}
        <a href={`${forestSource("cs").url}#page=2`}>
          Official CS component information (PDF) ↗
        </a>
      </figcaption>
    </figure>
  );
}
