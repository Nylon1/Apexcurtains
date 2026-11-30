import type { JournalStory } from "./content";
import type { Channel, Format } from "./model";
export type ChannelSpec = {
  id: Channel;
  name: string;
  eligibility: string;
  permissions: string;
  formats: string;
  scheduling: string;
  cost: string;
  decision: string;
  sources: string[];
};
export const channelResearchDate = "29 November 2026";
export const channelSpecs: ChannelSpec[] = [
  {
    id: "facebook",
    name: "Facebook",
    eligibility:
      "A managed Page, authorised app and a person with the required Page tasks. Apex account eligibility is not checked.",
    permissions:
      "Page access token and reviewed Page permissions, including pages_manage_posts and relevant read permissions.",
    formats:
      "Text, links, images and supported video routes. The exact endpoint must match the chosen asset.",
    scheduling:
      "The reviewed Page-post guide permits scheduled posts 10 minutes to 30 days ahead. Read the stored schedule back after creation.",
    cost: "No per-post price was identified in the reviewed guide. Hosting and integration costs still require a budget.",
    decision:
      "Disconnected. Manual package available; future Page API connection needs authorisation.",
    sources: ["https://developers.facebook.com/documentation/pages-api/posts"],
  },
  {
    id: "instagram",
    name: "Instagram",
    eligibility:
      "An eligible professional account and approved login flow. Story availability must be checked for the actual account and selected API.",
    permissions:
      "For Instagram Login: instagram_business_basic and instagram_business_content_publish. Facebook Login has different permissions and Page requirements.",
    formats:
      "Feed images, carousels, Reels and supported Stories. Image alt text and video/Story accessibility need different handling. AI self-disclosure is supported by current publishing documentation.",
    scheduling:
      "Containers are prepared and published through separate calls. A durable scheduler must respect container validity and the rolling publishing limit; current guide states 100 API posts per 24 hours.",
    cost: "No per-post price was identified in the reviewed guide. App review, hosting and media processing are separate costs.",
    decision:
      "Disconnected. Branded JPEG packages and captions are ready for review; no container is created.",
    sources: [
      "https://developers.facebook.com/documentation/instagram-platform/content-publishing",
    ],
  },
  {
    id: "pinterest",
    name: "Pinterest",
    eligibility:
      "A business account, developer app and suitable access tier. Trial access is not production approval.",
    permissions:
      "OAuth permissions for the required boards and pins. Confirm pins:write and associated board/read scopes against the chosen operation.",
    formats:
      "Image Pins with title, description, alt text, board and destination link. Video uses a separate media upload flow. The package includes a 1000 by 1500 image.",
    scheduling:
      "The reviewed create-Pin operation does not establish native future scheduling. A future worker would publish at the approved time and obey the account's limits.",
    cost: "No reliable per-post charge was established from the reviewed documentation. Confirm current commercial terms and access before connection.",
    decision: "Disconnected. Manual Pin package with an article-specific link.",
    sources: [
      "https://developers.pinterest.com/docs/getting-started/connect-app/",
      "https://developer.pinterest.com/docs/key-concepts/access-tiers/",
      "https://raw.githubusercontent.com/pinterest/api-description/main/v5/openapi.yaml",
    ],
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    eligibility:
      "An approved app and authorised member or organisation role. Organisation publishing requires the appropriate Page role.",
    permissions:
      "w_organization_social for an organisation or w_member_social for a member. Read and analytics permissions are separately controlled.",
    formats:
      "Posts API supports text and supported article, image and video content. Media upload is coordinated separately.",
    scheduling:
      "No future-publish field was established in the reviewed Posts API. Plan a server-side queue, with a pinned supported API version, after authorisation.",
    cost: "No per-post tariff was identified in the reviewed guide. Product approval and implementation effort remain prerequisites.",
    decision:
      "Disconnected. A professional caption and link package is available.",
    sources: [
      "https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api?view=li-lms-2026-11",
      "https://learn.microsoft.com/en-us/linkedin/marketing/community-management/community-management-overview",
    ],
  },
  {
    id: "x",
    name: "X",
    eligibility:
      "An authorised developer project, user write access and an approved spending budget.",
    permissions:
      "User-context OAuth with the required post and media permissions. Confirm access and current limits in the developer console.",
    formats:
      "Short text, links and supported uploaded media. Link length is handled separately from the literal URL length.",
    scheduling:
      "The post-creation API is treated as immediate. A future scheduler must enforce its own approved slots and reconcile uncertain outcomes.",
    cost: "Official pricing checked on the review date lists USD 0.015 per post-create request and USD 0.200 for post creation with a URL. Other calls may add costs. Recheck before enabling spend.",
    decision:
      "Disconnected. Manual posting only until access and spending are authorised.",
    sources: [
      "https://docs.x.com/x-api/getting-started/pricing",
      "https://docs.x.com/x-api/posts/create-post",
    ],
  },
  {
    id: "google-business",
    name: "Google Business Profile",
    eligibility:
      "Approved API access and an eligible managed location. Access quota of zero means approval is not yet granted.",
    permissions:
      "An authorised Google account and the business.manage scope for the location.",
    formats:
      "Supported local posts, media and a call to action. A branded landscape image and LEARN_MORE destination are prepared for manual review.",
    scheduling:
      "Local-post creation is immediate; a future queue would call it at the authorised time. Location-specific restrictions still need checking.",
    cost: "No per-post tariff was established in the reviewed API reference. Confirm project terms and quota; no spend is authorised.",
    decision: "Disconnected. Manual location-post package.",
    sources: [
      "https://developers.google.com/my-business/content/prereqs",
      "https://developers.google.com/my-business/reference/rest/v4/accounts.locations.localPosts/create",
      "https://developers.google.com/my-business/content/limits",
    ],
  },
  {
    id: "tiktok",
    name: "TikTok",
    eligibility:
      "Current Direct Post guidance excludes an internal utility limited to accounts managed by the developer or team. This studio must not assume eligibility.",
    permissions:
      "Direct Post uses reviewed publishing scopes and an audit. Unaudited publishing is restricted; eligibility and creator-facing UX are separate requirements.",
    formats:
      "Current guidance supports video and photos but restricts app-added branding and promotional overlays. The Apex branded templates are not automatically approved TikTok API assets.",
    scheduling:
      "Manual publishing is the proposed route for this internal studio. No TikTok scheduling or upload request is implemented.",
    cost: "No API spending or app-audit commitment is authorised. Any future provider quote needs separate approval.",
    decision:
      "Manual first. Supply a channel-specific caption, a shooting brief and original-source references for a creator-controlled edit.",
    sources: [
      "https://developers.tiktok.com/docs/en/content-sharing-guidelines",
      "https://developers.tiktok.com/products/content-posting-api/",
    ],
  },
  {
    id: "youtube",
    name: "YouTube",
    eligibility:
      "An authorised channel and OAuth project. Current upload documentation must take precedence over older guidance about unaudited uploads.",
    permissions:
      "Authorised YouTube upload scope; channel ownership, consent and current project quota must be checked.",
    formats:
      "The API uploads real video files, not a portrait JPEG disguised as a video. Vertical illustration clips are labelled as studies, not installation footage.",
    scheduling:
      "status.publishAt is available subject to the video's privacy and publication conditions. Explicitly set privacy; the current upload reference defaults to public if omitted.",
    cost: "Current official upload reference states a 1-unit Video Uploads quota cost and 100 calls per day. This is quota, not a monetary quote; extra quota and commercial terms need confirmation.",
    decision:
      "Disconnected. Manual video outline, title, description and illustration clip where supported. No upload is attempted.",
    sources: [
      "https://developers.google.com/youtube/data/reference/rest/v3/videos/insert",
      "https://developers.google.com/youtube/data/guides/quota_and_compliance_audits",
    ],
  },
];
export type SocialPackage = {
  channel: Channel;
  headline: string;
  caption: string;
  trackedUrl: string;
  preferredFormat: Format;
  accessibility: string;
  instructions: string;
  videoOutline?: string[];
};
export function trackedArticleUrl(
  story: JournalStory,
  channel: Channel,
  campaign = "launch",
) {
  const u = new URL(`/advice/${story.slug}`, "https://www.apexcurtains.com");
  u.search = new URLSearchParams({
    utm_source: channel,
    utm_medium: "organic-social",
    utm_campaign: `apex-journal-${campaign}`,
    utm_content: story.id,
  }).toString();
  return u.href;
}
export function socialPackage(
  story: JournalStory,
  channel: Channel,
): SocialPackage {
  const trackedUrl = trackedArticleUrl(story, channel);
  const source =
    story.hero.kind === "concept"
      ? "Illustrative architectural concept, not an Apex installation."
      : story.hero.caption;
  const point = story.states[2].note;
  const base = {
    channel,
    trackedUrl,
    accessibility: `${story.hero.alt}. ${source}`,
    headline: story.title,
    preferredFormat: "portrait" as Format,
    instructions:
      "Review the destination, image rights and final platform crop before manual publication.",
  };
  switch (channel) {
    case "facebook":
      return {
        ...base,
        preferredFormat: "landscape",
        caption: `${story.socialHook}\n\n${story.dek}\n\nRead the full room-side styling story: ${trackedUrl}\n\n${source}`,
      };
    case "instagram":
      return {
        ...base,
        caption: `${story.headline}\n\n${story.socialHook}\n\nCompare the open arrangement, daytime layer and evening coverage before choosing the cloth. Save this for your curtain consultation.\n\n${source}\n\n#ArchitecturalCurtains #CurtainDesign #ApexJournal`,
        instructions:
          "Ordinary feed captions do not provide a normal clickable article link. Set an appropriate profile destination or approved Story link separately. Add image alt text and any required AI disclosure.",
      };
    case "pinterest":
      return {
        ...base,
        preferredFormat: "pin",
        headline: story.title.slice(0, 100),
        caption:
          `${story.dek} Explore curtain positioning, fabric, tiebacks and day-to-evening arrangements for ${story.windowId.replaceAll("-", " ")} glazing. ${source}`.slice(
            0,
            500,
          ),
        instructions:
          "Use the tracked URL as the Pin destination, add the supplied alt text and select a relevant board. Confirm rights and platform rules for any repromotion.",
      };
    case "linkedin":
      return {
        ...base,
        preferredFormat: "landscape",
        caption: `A curtain brief needs an open-position drawing as well as a closed view.\n\nFor ${story.windowId.replaceAll("-", " ")} windows: ${point}\n\nOur new editorial connects architectural proportion to the room's daily use: ${trackedUrl}\n\n${source}`,
      };
    case "x":
      return {
        ...base,
        preferredFormat: "landscape",
        caption: `${story.socialHook}\n\n${trackedUrl}${story.hero.kind === "concept" ? "\nIllustrative concept." : ""}`,
        instructions:
          "Check the final weighted character count and any media description. API posting with a URL has a different published price from a text-only post.",
      };
    case "google-business":
      return {
        ...base,
        preferredFormat: "landscape",
        caption: `Planning curtains for ${story.windowId.replaceAll("-", " ")} windows? ${story.dek}\n\nExplore the guide, then share your room photographs and requirements with Apex.\n\n${source}`,
        instructions: `Prepare a LEARN_MORE button using ${trackedUrl}. Select the correct managed location and review local-post eligibility before publishing.`,
      };
    case "tiktok":
      return {
        ...base,
        preferredFormat: "story",
        caption: `${story.socialHook}\n\nThree arrangements to discuss before choosing your curtains. ${source}\n\n#CurtainStyling #ArchitecturalInteriors`,
        instructions:
          "Manual, creator-controlled publishing only. Do not send the branded poster through Direct Post. No clickable-caption or account-eligibility claim is made.",
        videoOutline: [
          "Introduce the actual window geometry.",
          "Show the three labelled room-side studies.",
          story.states[2].note,
          "Credit genuine photographs or disclose illustrative concepts.",
          "End with one practical consultation question.",
        ],
      };
    case "youtube":
      return {
        ...base,
        preferredFormat: "story",
        headline: story.title.slice(0, 95),
        caption: `${story.dek}\n\nIn this short study: the open view, a daytime layer and the evening arrangement.\n\nImportant limit: ${point}\n\nRead the full article: ${trackedUrl}\n\n${source}\nStyling illustrations are not measured installation specifications.`,
        instructions:
          "Upload an actual video file after review, not the Story JPEG. Confirm privacy explicitly, caption the spoken version if one is made, and add the article link where the selected YouTube surface supports it.",
        videoOutline: [
          story.headline,
          ...story.states.map((s) => `${s.title}: ${s.note}`),
          "Illustrative study, not installation footage.",
        ],
      };
  }
}
