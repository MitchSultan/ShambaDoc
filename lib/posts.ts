export type Crop = "Maize" | "Avocado" | "Tomato" | "General";
export type Topic =
  | "Seed Security"
  | "Pest Management"
  | "Export Readiness"
  | "Disease Diagnostics"
  | "Soil Health";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  crop: Crop;
  topic: Topic;
  date: string; // ISO
  readTime: string;
  fieldNote: string; // mono report-tag shown on the card, e.g. "Field Note 03"
  body: string[]; // paragraphs — swap for rich content/markdown once on Supabase
};

export const CROPS: Crop[] = ["Maize", "Avocado", "Tomato", "General"];
export const TOPICS: Topic[] = [
  "Seed Security",
  "Pest Management",
  "Export Readiness",
  "Disease Diagnostics",
  "Soil Health",
];

export const posts: Post[] = [
  {
    slug: "verify-maize-seeds-genuine-before-planting",
    title: "How to Verify Your Maize Seeds Are Genuine Before Planting",
    excerpt:
      "Counterfeit seed costs farmers a season, not just money. Here's how to check certification, packaging, and germination before you plant.",
    crop: "Maize",
    topic: "Seed Security",
    date: "2026-05-12",
    readTime: "6 min read",
    fieldNote: "Field Note 01",
    body: [
      "Fake seed is one of the most expensive problems in Kenyan agriculture, because the cost doesn't show up until weeks after planting — when germination fails or yields come in far below what the packet promised.",
      "Start with the packaging. Certified seed from a licensed distributor carries a KEPHIS certification label, a lot number, and a seal that hasn't been tampered with. If the bag is resealed, the label is smudged, or the lot number is missing, treat it as a warning sign.",
      "Ask for the distributor's license and cross-check the seed company name against the current list of registered seed merchants. Genuine distributors won't hesitate to show this.",
      "Run a simple germination test on a small sample before committing your whole field: wrap 100 seeds in a damp cloth, keep it warm, and count germinated seeds after 5–7 days. Certified maize seed should germinate above 90%.",
      "If something feels off — unusually low pricing, no paperwork, a seller who's evasive about the source — it usually is. The season you save by paying slightly more for verified seed is worth more than the money you save buying cheap.",
    ],
  },
  {
    slug: "spotting-stopping-fall-armyworm-early",
    title: "Spotting and Stopping the Fall Armyworm Early",
    excerpt:
      "Fall armyworm can strip a maize field in days. The window for cheap, effective control is narrow — here's what to look for.",
    crop: "Maize",
    topic: "Pest Management",
    date: "2026-04-28",
    readTime: "7 min read",
    fieldNote: "Field Note 02",
    body: [
      "Fall armyworm (Spodoptera frugiperda) moves fast once it establishes in a field, and by the time damage is obvious to the eye, you're usually already looking at a heavier infestation than you'd like.",
      "The earliest sign is small, irregular 'window pane' patches on young leaves — the larvae feed from inside the whorl before boring further in. Check the whorl of at least 20 plants across the field, not just the edges.",
      "Frass (a sawdust-like larval waste) sitting in the funnel of the leaf whorl is one of the most reliable early indicators, often visible before the caterpillar itself is.",
      "Scouting twice a week during the first six weeks after emergence catches infestations while a targeted treatment — biological or chemical — is still effective and inexpensive, rather than after the pest has moved into the cob.",
      "If more than 20% of scouted plants show fresh whorl damage, it's time to act rather than wait for the next scouting round.",
    ],
  },
  {
    slug: "avocado-export-guide-maximum-residue-levels",
    title: "Avocado Export Guide: Understanding Maximum Residue Levels (MRLs)",
    excerpt:
      "EU buyers reject shipments over MRL limits without exception. Here's what determines your residue levels and how to stay under them.",
    crop: "Avocado",
    topic: "Export Readiness",
    date: "2026-04-10",
    readTime: "8 min read",
    fieldNote: "Field Note 03",
    body: [
      "Maximum Residue Levels are the ceiling on pesticide residue a given market will accept on a crop, and the EU's limits are considerably stricter than what's permitted for the domestic market — which is where most rejected shipments go wrong.",
      "MRLs are set per active ingredient, per crop, so a spray program that's fine for local sale can still put you over the EU threshold on a specific compound, even if total residue looks low.",
      "Pre-harvest interval — the time between your last spray and harvest — is the single biggest lever you control. Missing it by even a few days can be the difference between passing and failing residue testing.",
      "Keep a written spray record for every application: product, active ingredient, date, and rate. Exporters and certifying bodies will ask for this, and it's the fastest way to catch a scheduling mistake before harvest.",
      "When in doubt about a specific product's compliance with EU MRLs, check the EU pesticide database directly rather than relying on the product label, which is written for the domestic market.",
    ],
  },
  {
    slug: "blight-or-wilt-visual-guide-tomato-diseases",
    title: "Is It Blight or Wilt? A Visual Guide to Tomato Diseases",
    excerpt:
      "Blight and wilt are treated completely differently — and treating one as the other wastes money and time you don't have.",
    crop: "Tomato",
    topic: "Disease Diagnostics",
    date: "2026-03-22",
    readTime: "6 min read",
    fieldNote: "Field Note 04",
    body: [
      "Blight and wilt get confused constantly because both cause leaves to brown and plants to look sick fast — but they're caused by different pathogens and respond to different treatments entirely.",
      "Early blight starts as small, dark, concentric-ringed spots on lower, older leaves first, spreading upward. Late blight moves faster, with water-soaked patches that turn brown-black and can take a field down within days in humid weather.",
      "Bacterial wilt, by contrast, doesn't usually start with visible leaf spotting at all — the first sign is often a single branch or whole plant wilting in full sun despite moist soil, recovering overnight, then wilting again for good within days.",
      "The fastest field test for bacterial wilt: cut a wilting stem near the base and suspend it in a glass of clear water. A milky bacterial ooze streaming from the cut within a few minutes is close to a confirmed diagnosis.",
      "Fungicide will do very little against bacterial wilt, and pulling and destroying infected plants immediately is usually the right call to protect the rest of the field.",
    ],
  },
  {
    slug: "reading-soil-health-before-you-plant-tomatoes",
    title: "Reading Your Soil's Health Before You Plant Tomatoes",
    excerpt:
      "Tomatoes are unusually sensitive to soil imbalance. A simple pH and drainage check before planting prevents half the problems farmers troubleshoot later.",
    crop: "Tomato",
    topic: "Soil Health",
    date: "2026-03-02",
    readTime: "5 min read",
    fieldNote: "Field Note 05",
    body: [
      "A large share of the tomato problems farmers bring in for diagnosis — blossom end rot, poor fruit set, yellowing lower leaves — trace back to soil conditions set before the seedlings ever went in the ground.",
      "Tomatoes prefer a soil pH between 6.0 and 6.8. Outside that range, the plant can struggle to take up calcium and magnesium even when both are present in the soil, which is what drives blossom end rot.",
      "A simple drainage test — dig a 30cm hole, fill it with water, and time how long it takes to drain — tells you more about your field's suitability than most farmers realize. Standing water after four hours signals a drainage problem worth fixing before planting.",
      "Organic matter worked into the bed a few weeks ahead of transplanting improves both drainage in heavy soils and water retention in sandy ones — it's rarely wasted effort regardless of your starting soil type.",
    ],
  },
  {
    slug: "false-codling-moth-lifecycle-what-to-watch-for",
    title: "The False Codling Moth Lifecycle: What to Watch For at Each Stage",
    excerpt:
      "This pest is a major reason for export rejections on citrus and avocado. Knowing its lifecycle tells you exactly when scouting matters most.",
    crop: "Avocado",
    topic: "Pest Management",
    date: "2026-02-18",
    readTime: "6 min read",
    fieldNote: "Field Note 06",
    body: [
      "False codling moth (Thaumatotibia leucotreta) is a quarantine pest for several major export markets, which means even low-level infestation can mean a rejected shipment rather than just a yield loss.",
      "Adult moths lay eggs on fruit surfaces at night, and the newly hatched larvae bore into the fruit almost immediately — external damage is often minimal at this stage, which is why it's easy to miss.",
      "Once inside, larvae feed for two to four weeks before emerging to pupate in the soil beneath the tree, so soil-level pheromone trapping around the base of trees is one of the more effective monitoring methods.",
      "Fruit drop is a late warning sign, not an early one — by the time you're seeing dropped fruit with exit holes, that generation has already completed its damage.",
      "Pheromone traps checked weekly during flowering and early fruit set give the earliest practical warning, well before visual fruit damage appears.",
    ],
  },
];

export function getAllPosts(): Post[] {
  return [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getLatestPosts(count: number): Post[] {
  return getAllPosts().slice(0, count);
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getRelatedPosts(post: Post, count = 2): Post[] {
  return posts
    .filter((p) => p.slug !== post.slug)
    .filter((p) => p.crop === post.crop || p.topic === post.topic)
    .slice(0, count);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-KE", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}