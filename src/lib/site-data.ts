export type Book = {
  slug: string;
  stage: number;
  stageName: string;
  title: string;
  tagline: string;
  description: string;
  price: number; // NGN
  coverKey?: string;
  selarUrl?: string;
};

export const BOOKS: Book[] = [
  {
    slug: "101-uncommon-love-codes",
    stage: 1,
    stageName: "Prepare",
    title: "101 Uncommon Love Codes for Singles",
    tagline: "Wisdom every single person should know before love begins.",
    description:
      "This isn't just a guide, it's a roadmap for your heart. Discover the uncommon codes that unlock wisdom about relationships, self-discovery, and preparing for love before it even begins.",
    price: 7500,
    coverKey: "101-love-codes",
    selarUrl: "https://selar.com/v384y82227",
  },
  {
    slug: "30-red-flags",
    stage: 2,
    stageName: "Discern",
    title: "30 Red Flags You Should Never Ignore in a Relationship",
    tagline: "Spot the signs before they cost you a lifetime.",
    description:
      "A practical field guide to the 30 warning signs no one should ignore, and what to do wisely when you see them.",
    price: 6500,
    coverKey: "30-red-flags",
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
    coverKey: "50-questions",
  },
  {
    slug: "the-unlocked",
    stage: 4,
    stageName: "Communicate",
    title: "The Unlocked: What You Were Never Taught About Difficult Conversations",
    tagline: "Learn how to speak without destroying connection.",
    description:
      "A groundbreaking playbook for the honest conversations no one prepared you for, so you can express yourself clearly, listen deeply, heal after conflict, and rebuild trust one conversation at a time.",
    price: 9000,
    coverKey: "the-unlocked",
    selarUrl: "https://selar.com/673t745143",
  },
  {
    slug: "from-heartbreak-to-wholeness",
    stage: 5,
    stageName: "Heal",
    title: "From Heartbreak to Wholeness",
    tagline: "How to heal, rebuild, and rediscover yourself after heartbreak.",
    description:
      "A gentle, wise path back to yourself, move through grief, rebuild your identity, and reopen your heart with grace.",
    price: 8500,
    coverKey: "heartbreak-wholeness",
  },
  {
    slug: "7-foundations-healthy-marriage",
    stage: 6,
    stageName: "Build",
    title: "The 7 Foundations for a Successful Marriage",
    tagline: "The wisdom most people discover too late. A simple guide to building love that lasts.",
    description:
      "Discover the seven essential pillars of a thriving relationship, from communication and intimacy to shared values and conflict resolution. Timeless principles and practical steps to cultivate a deep, enduring love.",
    price: 9500,
    coverKey: "7-foundations",
    selarUrl: "https://selar.com/5634xec335",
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
  { icon: "🎓", title: "Life & Relationship Matters Academy", desc: "Coming soon, a home for structured, transformational learning." },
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
  { title: "Warm & Encouraging", desc: "A safe place to grow, no shame, no judgment." },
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
