import { mkdir, writeFile } from "node:fs/promises";
import { buildTopicRegister, launchOrder } from "../lib/journal/topics";
import { windowCatalogue } from "../lib/architectural-windows/catalogue";
import {
  referenceStories as journalStories,
  journalSources,
  storyMarkdown,
} from "../lib/journal/content";
import { channels, formats } from "../lib/journal/model";
import { channelSpecs, socialPackage } from "../lib/journal/social";
async function main() {
  const root = "docs/apex-journal-review";
  await mkdir(`${root}/packages`, { recursive: true });
  const topics = buildTopicRegister();
  await writeFile(
    `${root}/proposed-topic-register.json`,
    JSON.stringify(
      {
        status:
          "Unvalidated planning inventory. Not 2500 commissioned articles.",
        topics,
      },
      null,
      2,
    ),
  );
  const quote = (s: string) => '"' + s.replaceAll('"', '""') + '"';
  await writeFile(
    `${root}/proposed-topic-register.csv`,
    "Reference,Department,Edition,Window,Title,Intent,Status,URL status\n" +
      topics
        .map((t) =>
          [
            t.id,
            t.department,
            t.edition,
            t.windowId || "",
            t.title,
            t.intent,
            t.status,
            t.urlStatus,
          ]
            .map(quote)
            .join(","),
        )
        .join("\n"),
  );
  const briefs = launchOrder.map((id, i) => {
    const t = topics.find((t) => t.id === id)!,
      w = windowCatalogue.find((w) => w.id === t.windowId)!;
    return {
      ...t,
      launchOrder: i + 1,
      delivery:
        i < 5
          ? "Complete reference draft awaiting review"
          : "Brief only, after first-five review",
      authorityPage: w.href,
      architecture: w.description,
      outline: [
        "Begin with the specific room and its architectural outline.",
        t.intent,
        "Compare a plausible open arrangement, daytime privacy and evening coverage in the same setting.",
        "Choose heading, fullness, cloth, colour and lining together, using physical samples.",
        "Place furniture and tiebacks outside the agreed operating route.",
        "Address seasonal use, privacy, accessible operation and fabric-specific care.",
        "Link to the existing technical guide for specification and survey decisions.",
      ],
      visualBrief: `Show ${w.geometry} geometry accurately. ${t.intent} Use a level operating line unless the specific shaped solution is evidenced. Retain the same room across comparisons.`,
      sourcePlan: [
        "Existing governed Forest source register and the category authority page",
        "Fabric manufacturer guidance for the selected material and complete construction",
        "Genuine project record only where its geometry and scope are verified",
      ],
      publicationGate:
        "No URL commission until existing content, reader need, primary evidence, technical feasibility and rights are reviewed.",
    };
  });
  await writeFile(
    `${root}/first-25-briefs.json`,
    JSON.stringify(briefs, null, 2),
  );
  await writeFile(
    `${root}/channel-research.json`,
    JSON.stringify(
      { reviewed: "2026-11-29", accountsConnected: 0, specs: channelSpecs },
      null,
      2,
    ),
  );
  for (const s of journalStories) {
    const dir = `${root}/packages/${s.id}`;
    await mkdir(dir, { recursive: true });
    await writeFile(
      `${dir}/article.md`,
      `# ${s.title}\n\n${s.dek}\n\n${storyMarkdown(s)}\n\nReview draft. Not authorised for publication.\n`,
    );
    await writeFile(
      `${dir}/eight-channel-briefs.json`,
      JSON.stringify(
        channels.map((c) => socialPackage(s, c)),
        null,
        2,
      ),
    );
    await writeFile(
      `${dir}/manifest.json`,
      JSON.stringify(
        {
          article: s.id,
          revision: 1,
          status: "REVIEW PROOFS ONLY",
          source: s.hero,
          rights:
            "Reuse in social campaigns remains subject to explicit rights verification. Existing website use does not prove every social reuse is cleared.",
          formats,
          sources: s.sourceIds.map((id) => journalSources[id]),
          video:
            "Story JPEG is a title card, not a video. TikTok and YouTube packages contain channel-specific video outlines. No installation film is invented.",
          publication:
            "No connected accounts, no scheduled external posts and no authorisation to publish.",
        },
        null,
        2,
      ),
    );
    await writeFile(
      `${dir}/README.txt`,
      `APEX JOURNAL | ${s.id} | Reference revision 1 | 29 November 2026\n\nREVIEW PROOFS ONLY. Do not publish before technical, editorial, rights and publication approval.\nFive JPEGs use exact requested dimensions and full-frame source photography.\n${s.hero.caption}\n\nCaptions are channel-specific. Follow the platform notes, including TikTok restrictions and Instagram link limitations. Tracked links point to proposed article URLs that are not yet live.\n\nStory JPEG is a title card, not a video. Refer to the video outlines for creator production. No external upload has been attempted.\n`,
    );
  }
  console.log(
    `Exported ${topics.length} candidates, ${briefs.length} briefs and five text campaign packages.`,
  );
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
