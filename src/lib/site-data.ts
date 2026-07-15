export type Book = {
  slug: string;
  stage: number;
  stageName: string;
  title: string;
  tagline: string;
  description: string;
  price: number; // NGN
};

export const BOOKS: Book[] = [
  {
    slug: "101-uncommon-love-codes",
    stage: 1,
    stageName: "Prepare",
    title: "101 Uncommon Love Codes for Singles",
    tagline: "Wisdom to prepare your heart before you say yes.",
    description:
      "A companion for singles who want to enter relationships with clarity, character, and confidence.",
    price: 7500,
  },
  {
    slug: "30-red-flags",
    stage: 2,
    stageName: "Discern",
    title: "30 Red Flags You Should Never Ignore",
    tagline: "Spot the signs before they cost you a lifetime.",
    description:
      "A practical field guide to the warning signs that matter — and what to do when you see them.",
    price: 6500,
  },
  {
    slug: "50-questions-before-marriage",
    stage: 3,
    stageName: "Decide",
    title: "50 Questions You Should Ask Before Marriage",
    tagline: "The conversations that decide the next 50 years.",
    description:
      "Fifty carefully crafted questions every couple must talk through before saying 'I do.'",
    price: 8000,
  },
  {
    slug: "the-unlocked",
    stage: 4,
    stageName: "Communicate",
    title: "The Unlocked: What You Were Never Taught About Difficult Conversations",
    tagline: "Turn hard talks into deeper connection.",
    description:
      "A modern playbook for the honest conversations no one prepared you to have.",
    price: 9000,
  },
  {
    slug: "from-heartbreak-to-wholeness",
    stage: 5,
    stageName: "Heal",
    title: "From Heartbreak to Wholeness",
    tagline: "A gentle path back to yourself.",
    description:
      "Move through grief, rebuild identity, and reopen your heart with wisdom and grace.",
    price: 8500,
  },
  {
    slug: "7-foundations-healthy-marriage",
    stage: 6,
    stageName: "Build",
    title: "The 7 Foundations for a Healthy Marriage",
    tagline: "Build a marriage that can hold real life.",
    description:
      "The seven non-negotiable foundations every couple needs to build a marriage that lasts.",
    price: 9500,
  },
];

export const ROADMAP = BOOKS.map((b) => ({
  stage: b.stage,
  name: b.stageName,
  book: b.title,
  slug: b.slug,
}));

export const SERVICES = [
  { icon: "❤️", title: "Relationship Education", desc: "Foundational learning for singles, couples, and communities." },
  { icon: "🤝", title: "Relationship Coaching", desc: "One-on-one and couple coaching for real breakthroughs." },
  { icon: "🎤", title: "Speaking Engagements & Workshops", desc: "Keynotes and workshops for churches, schools, and organizations." },
  { icon: "📚", title: "Books & Digital Resources", desc: "Books, guides, and digital tools grounded in timeless wisdom." },
  { icon: "💻", title: "Online Learning", desc: "Self-paced courses you can start anywhere, anytime." },
  { icon: "🌱", title: "Personal Growth & Emotional Wellness", desc: "Programs to help you grow inwardly as you love outwardly." },
  { icon: "🎓", title: "Life & Relationship Matters Academy", desc: "Coming soon — a home for structured, transformational learning." },
];

export const AUDIENCES = [
  "Singles",
  "Dating Couples",
  "Engaged Couples",
  "Married Couples",
  "Healing from Heartbreak",
  "Young Professionals",
  "University Students",
  "Parents",
  "Churches, Schools & Organizations",
];

export const WHY_US = [
  { title: "Warm & Encouraging", desc: "A safe place to grow — no shame, no judgment." },
  { title: "Honest & Respectful", desc: "Truth spoken with care, always." },
  { title: "Practical & Actionable", desc: "Frameworks you can use this week." },
  { title: "Grounded in Integrity", desc: "Values-led, character-first teaching." },
  { title: "Focused on Transformation", desc: "Lasting change, not quick fixes." },
];

export const CORE_VALUES = [
  "Wisdom over Impulse",
  "Character over Charisma",
  "Truth with Compassion",
  "Healthy Communication",
  "Personal Growth",
  "Integrity",
  "Lasting Relationships",
];
