export type Book = {
  slug: string;
  stage: number;
  stageName: string;
  stagePromise: string;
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
    stagePromise: "Before you build a relationship with someone else, you must understand yourself.",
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
    stagePromise: "Learn to recognise unhealthy patterns before they become painful experiences.",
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
    stagePromise: "Make one of life's biggest decisions with wisdom, clarity, and confidence.",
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
    stagePromise: "Learn the conversations that protect and strengthen relationships.",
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
    stagePromise: "Transform pain into growth and prepare your heart for a healthier future.",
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
    stagePromise: "Develop the principles that create lasting love and stronger marriages.",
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
  promise: b.stagePromise,
  book: b.title,
  slug: b.slug,
}));

export const SERVICES = [
  {
    icon: "❤️",
    title: "Relationship Education",
    desc: "Gain the knowledge and understanding needed to build healthier relationships from the foundation upward, for singles, couples, families, schools, churches, and communities.",
  },
  {
    icon: "🤝",
    title: "Relationship Coaching",
    desc: "Personalised guidance to overcome challenges, improve communication, and create healthier relationship patterns.",
  },
  {
    icon: "🎤",
    title: "Speaking & Workshops",
    desc: "Inspiring keynotes and practical workshops that transform conversations around relationships, emotional intelligence, marriage, and personal growth.",
  },
  {
    icon: "📚",
    title: "Books & Resources",
    desc: "Practical guides created to help you navigate love, relationships, communication, healing, and personal growth.",
  },
  {
    icon: "💻",
    title: "Online Learning",
    desc: "Self-paced courses and digital tools you can start anywhere, anytime.",
  },
  {
    icon: "🎓",
    title: "Life & Relationship Matters Academy",
    desc: "A growing learning home for practical relationship teaching, self-guided resources, and transformational education.",
  },
];

export const AUDIENCE_SEGMENTS = [
  { title: "Singles", desc: "Build self-awareness, emotional maturity, and relationship readiness." },
  { title: "Dating Couples", desc: "Develop clarity and identify whether your relationship is built on the right foundation." },
  { title: "Engaged Couples", desc: "Prepare intentionally for a healthy and lasting marriage." },
  { title: "Married Couples", desc: "Strengthen communication, friendship, intimacy, and partnership." },
  { title: "Healing From Heartbreak", desc: "Find understanding, healing, and a healthier path forward." },
  { title: "Organisations & Communities", desc: "Bring practical relationship education to your church, school, workplace, or event." },
];

export const AUDIENCES = AUDIENCE_SEGMENTS.map((a) => a.title);

export const WHY_US = [
  { title: "Wisdom Before Emotion", desc: "Feelings matter, but wisdom must guide decisions." },
  { title: "Practical Not Theoretical", desc: "Every lesson is designed to be applied in real life." },
  { title: "Honest Conversations", desc: "We address the topics many people avoid but every relationship needs." },
  { title: "Values Driven", desc: "We teach with integrity, compassion, and respect." },
  { title: "Transformation Focused", desc: "The goal is not information. The goal is lasting change." },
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

export const SPEAKING_TOPICS = [
  "Emotional Intelligence In Relationships",
  "Building Healthy Relationships",
  "Marriage Preparation",
  "The Power Of Difficult Conversations",
  "Healing After Heartbreak",
  "Communication That Creates Connection",
  "Building Strong Families",
];

export const SPEAKING_VENUES = [
  "Churches",
  "Conferences",
  "Universities",
  "Schools",
  "Women's Events",
  "Youth Programmes",
  "Organisations",
];

export const COLLECTION_URL = "https://selar.com/m/praiseiworima";

export const CONTACT_EMAIL = "Praise@lifeandrelationshipmatters.com";

export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/lifeandrelationshipmatters",
  facebook: "https://facebook.com/lifeandrelationshipmatters",
  youtube: "https://youtube.com/@lifeandrelationshipmatters",
  tiktok: "https://tiktok.com/@lifeandrelationshipmatters",
};
