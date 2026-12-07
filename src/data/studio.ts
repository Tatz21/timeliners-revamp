export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  extendedNote: string;
  timecode: string;
  accent: string;
  highlights: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
  duration: string;
}

export interface PricingPackage {
  name: string;
  price: string;
  note?: string;
  popular?: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const STUDIO_METRICS = [
  { label: "Master Output", value: "4K 60FPS" },
  { label: "Reel Turnaround", value: "24 - 48 Hrs" },
  { label: "Color Pipeline", value: "10-Bit Log" },
  { label: "Revision Rounds", value: "2 Included" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "weddings",
    title: "Weddings",
    tagline: "Emotion in Every Frame",
    description:
      "Cinematic wedding films that capture every emotion, from intimate ceremonies to grand celebrations.",
    extendedNote:
      "Whether it is a traditional Bengali Biye with Ashirbaad, Gaye Holud, Shubho Drishti, and Bou Bhaat, or a multi-day Non-Bengali destination wedding with Sangeet, Mehendi, Haldi, and Reception, we weave vows, ambient rituals, and family reactions into timeless films.",
    timecode: "01 / 24FPS",
    accent: "rgba(245, 158, 11, 0.16)",
    highlights: [
      "Bengali & Non-Bengali",
      "Teasers & Highlights",
      "Priority Delivery",
      "Multi-Cam Sync",
    ],
  },
  {
    id: "events",
    title: "Events",
    tagline: "Energy Preserved",
    description:
      "Professional coverage for corporate events, birthdays, anniversaries, and special occasions.",
    extendedNote:
      "We turn multi-hour event footage into tight, engaging aftermovies and clean full-length documentation. Ideal for corporate summits, product launches, milestone birthdays, silver jubilees, and cultural nights across Kolkata.",
    timecode: "02 / 60FPS",
    accent: "rgba(99, 102, 241, 0.16)",
    highlights: [
      "Corporate Summits",
      "Birthdays & Anniversaries",
      "Same-Week Turnaround",
      "Clean Speech Audio",
    ],
  },
  {
    id: "reels",
    title: "Reels",
    tagline: "Built to Stop the Scroll",
    description:
      "Viral-worthy content for Instagram, YouTube Shorts, and all social media platforms.",
    extendedNote:
      "Engineered for hook retention in the first 1.5 seconds. We add beat-synced cuts, kinetic subtitles, speed ramps, sound risers, and crisp vertical framing so creators, influencers, and brands stand out in crowded feeds.",
    timecode: "03 / 9:16",
    accent: "rgba(6, 182, 212, 0.16)",
    highlights: [
      "Kinetic Captions",
      "Beat-Synced Cuts",
      "Retention Pacing",
      "Hook Optimization",
    ],
  },
  {
    id: "films",
    title: "Films",
    tagline: "Narrative Depth",
    description:
      "Narrative short films, documentaries, and brand storytelling with cinematic excellence.",
    extendedNote:
      "From indie festival shorts to founder documentaries and commercial brand films, we handle assembly cuts, rhythm refinement, DaVinci color grading, dialogue cleanup, and theatrical sound design.",
    timecode: "04 / RAW",
    accent: "rgba(244, 63, 94, 0.14)",
    highlights: [
      "Color Grading",
      "Sound Design & Foley",
      "Brand Storytelling",
      "Festival-Ready Masters",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Ingest & Timeline Sync",
    description:
      "Share your raw footage via Google Drive, cloud link, or drop off an SSD/HDD at our Baguiati studio. We back up your media, cull unusable clips, organize folders by ceremony or scene, and sync multi-camera angles with external audio.",
    deliverable: "Organized Project & Synced Multi-Cam",
    duration: "DAY 01",
  },
  {
    step: "02",
    title: "Narrative & Rhythm Cut",
    description:
      "We sculpt the emotional arc. Every cut is timed to natural breath, dialogue, and curated music beds so transitions feel seamless, pacing stays tight, and key moments land with real weight.",
    deliverable: "First Story Cut for Review",
    duration: "DAY 02 - 03",
  },
  {
    step: "03",
    title: "Color Grade & Sound Design",
    description:
      "We balance skin tones across different cameras, apply film-emulation LUTs and custom color grades, clean up background noise, master dialogue levels, and layer subtle foley and risers.",
    deliverable: "Graded & Mixed Master",
    duration: "DAY 04",
  },
  {
    step: "04",
    title: "Review & Priority Delivery",
    description:
      "You review the cut with timecoded feedback, we apply your requested refinements, and deliver final 4K and 1080p exports optimized for TVs, projectors, Instagram, and YouTube.",
    deliverable: "Final 4K + Social Exports",
    duration: "FINAL CUT",
  },
];

export const WHY_US_FEATURES = [
  {
    title: "Multi-Camera & Log Color Matching",
    description:
      "Mixed Sony, Canon, DJI, and iPhone footage? We match exposure, white balance, and color science across every camera so the entire film feels cohesive.",
  },
  {
    title: "Clean Dialogue & Custom Soundscapes",
    description:
      "Wedding vows, speeches, and ambient rituals are isolated, denoised, and blended with licensed music and subtle sound effects for theatrical depth.",
  },
  {
    title: "Zero Template Repetition",
    description:
      "We do not drop clips into recycled presets. Every wedding trailer, reel, and brand film is cut from scratch around your footage and energy.",
  },
  {
    title: "Dedicated Baguiati Post House",
    description:
      "Need to hand over terabytes of raw files in person or sit in for a final color pass? Book an appointment at our Baguiati studio anytime.",
  },
];

export const FAQS: FaqItem[] = [
  {
    q: "How do I send my raw footage to Timeliners Kolkata?",
    a: "For reels and smaller shoots, you can share a Google Drive, Dropbox, or Mega link over WhatsApp or email. For large wedding or multi-cam projects, you can drop off your hard drive or SSD at our Baguiati studio by appointment.",
  },
  {
    q: "How many revision rounds are included?",
    a: "Every package includes up to 2 rounds of structured revisions so we can fine-tune song choices, pacing, titles, or specific clip swaps until you are completely happy.",
  },
  {
    q: "What does Priority Delivery mean for Wedding Packages?",
    a: "Priority Delivery puts your project in our express editing queue, ensuring trailers and reels are delivered rapidly after footage ingest without waiting months in a typical studio backlog.",
  },
  {
    q: "Do you work with photographers and studios outside Kolkata?",
    a: "Yes. While our studio is in Baguiati, Kolkata, we regularly edit weddings, reels, and commercial projects remotely for photographers, agencies, and creators across India.",
  },
  {
    q: "What formats and resolutions do you deliver?",
    a: "Full videos and trailers are delivered in crisp 1080p or 4K MP4 (H.264/H.265) ready for YouTube, TVs, and drives. Reels are exported in vertical 9:16 1080x1920 at high bitrate for Instagram and Shorts.",
  },
];

export const BENGALI_WEDDING_PACKAGES: PricingPackage[] = [
  {
    name: "Full Video Only",
    price: "₹4,500",
    note: "Complete ceremony edit with clean audio, titles, and color balance",
  },
  {
    name: "Trailer Only",
    price: "₹2,500",
    note: "3 to 5 min cinematic teaser with music sync and color grading",
  },
  {
    name: "Full Video + Trailer",
    price: "₹6,500",
    note: "Our most booked Bengali wedding combo with full coverage and teaser",
    popular: true,
  },
  {
    name: "Full Video + Trailer + Highlight",
    price: "₹8,000",
    note: "Complete post-production suite covering every ritual and highlight film",
  },
  {
    name: "4 Reels (Haldi, Wedding, Sangeet, Reception)",
    price: "₹3,000",
    note: "4 vertical 9:16 reels cut for Instagram with trending audio and transitions",
  },
];

export const NON_BENGALI_WEDDING_PACKAGES: PricingPackage[] = [
  {
    name: "Full Video Only",
    price: "₹8,000",
    note: "Extended multi-day ceremony edit with synced audio and balanced color",
  },
  {
    name: "Trailer Only",
    price: "₹4,500",
    note: "High-impact cinematic trailer capturing grand celebrations and rituals",
  },
  {
    name: "Full Video + Trailer",
    price: "₹10,000",
    note: "Complete multi-event wedding film plus a theatrical teaser",
    popular: true,
  },
  {
    name: "Full Video + Trailer + Highlight",
    price: "₹12,000",
    note: "Full-length documentary, trailer, and dedicated highlight film",
  },
  {
    name: "4 Reels (Haldi, Wedding, Sangeet, Reception)",
    price: "₹4,000",
    note: "4 high-energy vertical reels tailored for Instagram and family sharing",
  },
];

export const REELS_PACKAGES: PricingPackage[] = [
  {
    name: "1 Minute Reel",
    price: "₹1,200",
    note: "Up to 60 sec vertical edit with captions, SFX, and beat-synced pacing",
  },
  {
    name: "2 Minute Reel",
    price: "₹2,000",
    note: "Extended storytelling reel or mini-vlog up to 120 sec with color grade",
    popular: true,
  },
];

export const CORPORATE_PACKAGES: PricingPackage[] = [
  {
    name: "Event Full Video + 2 Reels",
    price: "₹6,000",
    note: "Full event documentation plus 2 vertical highlight reels for LinkedIn & IG",
    popular: true,
  },
  {
    name: "Only Reels (10)",
    price: "₹5,000",
    note: "Batch of 10 crisp corporate or event reels with branding and subtitles",
  },
];

export const COMMERCIAL_PACKAGES: PricingPackage[] = [
  {
    name: "Reels Upto 1 Min",
    price: "₹1,500",
    note: "Product or brand ad reel up to 60 sec with motion text and color grade",
  },
  {
    name: "Reels Upto 2 Min",
    price: "₹2,500",
    note: "Detailed commercial or founder story reel up to 120 sec",
    popular: true,
  },
  {
    name: "Full Video",
    price: "₹4,000",
    note: "Complete horizontal brand film or promotional commercial edit",
  },
];

export const INCLUDED_IN_EVERY_EDIT = [
  "Color Correction & Cinematic Grading",
  "Licensed Music Sync & Audio Mastering",
  "2 Structured Revision Rounds",
  "4K / 1080p High-Bitrate Cloud Delivery",
  "100% Footage Privacy & Secure Backup",
];

export const STUDIO_WORKFLOW_SPECS = [
  {
    title: "Color-Calibrated Suites",
    detail:
      "Every cut is graded on color-accurate monitors using 10-bit pipelines in DaVinci Resolve and Premiere Pro for true-to-life skin tones.",
  },
  {
    title: "Multi-Cam & Audio Sync",
    detail:
      "We seamlessly align A-cam, B-cam, gimbal, drone, and lapel/recorder audio tracks so ceremonies and interviews never drift out of sync.",
  },
  {
    title: "Fast Cloud & Drive Ingest",
    detail:
      "Send links via Google Drive or WeTransfer, or drop off your SSD/HDD in person at Ganapati Garden, Baguiati.",
  },
  {
    title: "Platform-Native Exports",
    detail:
      "Receive separate masters tuned for YouTube 4K, WhatsApp sharing, TV playback, and lossless vertical 9:16 Instagram Reels.",
  },
];

export const CLIENT_TYPES = [
  {
    title: "Couples & Families",
    detail:
      "Direct wedding editing for families who want cinematic trailers, full ceremony films, and shareable reels.",
  },
  {
    title: "Photography Studios",
    detail:
      "White-label post-production overflow support for wedding photographers and cinematographers in Kolkata and beyond.",
  },
  {
    title: "Creators & Influencers",
    detail:
      "Consistent, high-retention Instagram Reels and YouTube Shorts with fast 24 to 48 hour turnarounds.",
  },
  {
    title: "Brands & Event Agencies",
    detail:
      "Corporate aftermovies, product launch ads, founder stories, and batch social video retainers.",
  },
];

export const CONTACT_INFO = {
  emails: [
    "thetimelinerskolkata@gmail.com",
    "business@thetimelinerskolkata.com",
  ],
  emailNote: "For detailed project discussions",
  phone: "+91 93303 46178",
  phoneNote: "Available Mon-Sat, 10 AM - 8 PM",
  whatsappUrl: "https://wa.me/919330346178",
  whatsappLabel: "WhatsApp (Fastest!)",
  whatsappSub: "Click to chat now",
  whatsappNote: "Usually replies within minutes",
  address:
    "Ganapati Garden, Hatiara Rd, Nabapally, Zarda Bagan, Jyangra, Baguiati, Kolkata, West Bengal - 700159",
  addressNote: "(By appointment only)",
  hours: [
    { day: "Monday - Friday", time: "10:00 AM - 8:00 PM" },
    { day: "Saturday", time: "10:00 AM - 6:00 PM" },
    { day: "Sunday", time: "By Appointment Only" },
  ],
};

export function getWhatsAppBookingLink(packageTitle: string, price: string) {
  const text = encodeURIComponent(
    `Hi Timeliners Kolkata! I'm interested in booking the "${packageTitle}" package (${price}). Let's discuss!`
  );
  return `${CONTACT_INFO.whatsappUrl}?text=${text}`;
}
