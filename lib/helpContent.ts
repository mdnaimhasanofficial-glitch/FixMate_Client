// Step-by-step guide content for the AI help widget (Bangla + English)

export type HelpLang = "bn" | "en";

// One help topic: a label, search keywords and the steps to explain it
export type HelpTopic = {
  id: string;
  label: Record<HelpLang, string>;
  keywords: string[];
  steps: Record<HelpLang, string[]>;
};

// One chat message: a user line, or a bot answer (a topic or a fixed notice)
export type HelpMessage = {
  id: number;
  from: "user" | "bot";
  text?: string; // user: what was typed, or the picked topic label
  topicId?: string; // bot: answer shows the steps of this topic
  notice?: string; // bot: "welcome" | "fallback" when there is no topic
};

// Fixed bot messages that are not tied to a topic
export const HELP_NOTICES: Record<string, Record<HelpLang, string>> = {
  welcome: {
    en: "Hi! I'm the FixMate AI assistant. Tap any topic below to learn how to use the website step by step, or type your question.",
    bn: "হ্যালো! আমি ফিক্সমেটের এআই সহকারী। ওয়েবসাইট কীভাবে ব্যবহার করবেন ধাপে ধাপে জানতে নিচের যেকোনো বিষয়ে চাপুন, অথবা আপনার প্রশ্ন লিখুন।",
  },
  fallback: {
    en: "Sorry, I didn't understand. Pick a topic below or try different words.",
    bn: "দুঃখিত, বুঝতে পারিনি। নিচের বিষয়গুলো থেকে বেছে নিন অথবা অন্যভাবে লিখে চেষ্টা করুন।",
  },
};

// Short texts used by the widget itself
export type HelpUi = {
  open: string;
  close: string;
  title: string;
  subtitle: string;
  placeholder: string;
  send: string;
  langToggle: string;
};

export const HELP_UI: Record<HelpLang, HelpUi> = {
  en: {
    open: "Open AI help",
    close: "Close help",
    title: "AI Help",
    subtitle: "Step-by-step website guide",
    placeholder: "Type your question...",
    send: "Send",
    langToggle: "বাংলা",
  },
  bn: {
    open: "এআই সাহায্য খুলুন",
    close: "সাহায্য বন্ধ করুন",
    title: "এআই সহায়তা",
    subtitle: "ধাপে ধাপে ওয়েবসাইট গাইড",
    placeholder: "আপনার প্রশ্ন লিখুন...",
    send: "পাঠান",
    langToggle: "English",
  },
};

// All topics in the order they are matched against a typed question
export const HELP_TOPICS: HelpTopic[] = [
  {
    id: "signin",
    label: { en: "Sign in", bn: "সাইন ইন" },
    keywords: ["sign in", "signin", "login", "log in", "লগইন", "সাইন ইন"],
    steps: {
      en: [
        "Open the Sign in page from the top menu.",
        "Enter your email and password, then press Sign in.",
        "Or press Continue with Google to sign in with Google.",
        "After signing in you go straight to your dashboard.",
      ],
      bn: [
        "উপরের মেনু থেকে Sign in পেজ খুলুন।",
        "ইমেইল ও পাসওয়ার্ড দিয়ে Sign in চাপুন।",
        "চাইলে Continue with Google দিয়ে Google দিয়েও ঢুকতে পারেন।",
        "সাইন ইন করলে সরাসরি আপনার ড্যাশবোর্ডে যাওয়া হবে।",
      ],
    },
  },
  {
    id: "signup",
    label: { en: "Create an account", bn: "অ্যাকাউন্ট খোলা" },
    keywords: [
      "sign up",
      "signup",
      "register",
      "create account",
      "new account",
      "সাইন আপ",
      "রেজিস্টার",
      "নতুন অ্যাকাউন্ট",
      "খুলব",
    ],
    steps: {
      en: [
        "Open the Sign up page from the top menu.",
        "Enter your full name, email and password (min 6 chars, one uppercase and one lowercase letter).",
        "Choose your role: Customer or Technician.",
        "Press Sign up — your account is created and you go to the dashboard.",
        "Or press Continue with Google to sign up with Google.",
      ],
      bn: [
        "উপরের মেনু থেকে Sign up পেজ খুলুন।",
        "পুরো নাম, ইমেইল ও পাসওয়ার্ড দিন (কমপক্ষে ৬ অক্ষর, একটি বড় হাতের ও একটি ছোট হাতের অক্ষর)।",
        "রোল বেছে নিন: Customer বা Technician।",
        "Sign up চাপুন — অ্যাকাউন্ট তৈরি হয়ে ড্যাশবোর্ডে চলে যাবেন।",
        "চাইলে Continue with Google দিয়ে Google দিয়েও সাইন আপ করতে পারেন।",
      ],
    },
  },
  {
    id: "track",
    label: { en: "Track my booking", bn: "বুকিং ট্র্যাক" },
    keywords: [
      "track",
      "status",
      "progress",
      "tracking",
      "কোথায়",
      "স্ট্যাটাস",
      "ট্র্যাক",
      "অবস্থা",
    ],
    steps: {
      en: [
        "Sign in and open Dashboard → My Bookings.",
        "Every booking shows a live status: Requested, Accepted, In Progress, Completed.",
        "Refresh the page to see the latest status.",
      ],
      bn: [
        "সাইন ইন করে Dashboard → My Bookings খুলুন।",
        "প্রতিটি বুকিংয়ে লাইভ স্ট্যাটাস দেখা যায়: Requested, Accepted, In Progress, Completed।",
        "সর্বশেষ স্ট্যাটাস দেখতে পেজটি রিফ্রেশ করুন।",
      ],
    },
  },
  {
    id: "payment",
    label: { en: "Pay for a repair", bn: "পেমেন্ট করা" },
    keywords: [
      "payment",
      "pay",
      "price",
      "cost",
      "charge",
      "পেমেন্ট",
      "টাকা",
      "দাম",
      "খরচ",
    ],
    steps: {
      en: [
        "Sign in and open Dashboard → My Bookings.",
        "When a job is Completed, press the Pay button on that booking.",
        "Pay securely with your card on the Stripe checkout page.",
        "After payment the booking shows Paid and appears in Payments.",
      ],
      bn: [
        "সাইন ইন করে Dashboard → My Bookings খুলুন।",
        "কাজ Completed হলে সেই বুকিংয়ের Pay বোতাম চাপুন।",
        "Stripe-এর নিরাপদ চেকআউট পাতা থেকে কার্ড দিয়ে পেমেন্ট করুন।",
        "পেমেন্টের পর বুকিং Paid দেখাবে এবং Payments পেজে আসবে।",
      ],
    },
  },
  {
    id: "profile",
    label: { en: "Update my profile", bn: "প্রোফাইল আপডেট" },
    keywords: ["profile", "প্রোফাইল"],
    steps: {
      en: [
        "Open Dashboard → Update Profile.",
        "Edit your name, phone, area and bio, then press Save.",
        "Email and role stay read-only.",
      ],
      bn: [
        "Dashboard → Update Profile খুলুন।",
        "নাম, ফোন, এলাকা ও বায়ো এডিট করে Save চাপুন।",
        "ইমেইল ও রোল পড়ার জন্যই থাকে, বদলানো যায় না।",
      ],
    },
  },
  {
    id: "pro",
    label: { en: "Pro plan", bn: "প্রো প্ল্যান" },
    keywords: [
      "pro",
      "plan",
      "upgrade",
      "premium",
      "unlimited",
      "subscription",
      "প্রো",
      "প্ল্যান",
      "আপগ্রেড",
      "আনলিমিটেড",
    ],
    steps: {
      en: [
        "Open the Pricing page from the top menu.",
        "Free plan allows 5 bookings; Pro plan is unlimited.",
        "Press Upgrade to Pro and pay with Stripe.",
        "Pro is only for customers — technicians and admins do not need it.",
      ],
      bn: [
        "উপরের মেনু থেকে Pricing পেজ খুলুন।",
        "Free প্ল্যানে ৫টি বুকিং, Pro প্ল্যানে আনলিমিটেড।",
        "Upgrade to Pro চেপে Stripe দিয়ে পেমেন্ট করুন।",
        "Pro শুধু কাস্টমারদের জন্য — টেকনিশিয়ান ও অ্যাডমিনের জন্য নয়।",
      ],
    },
  },
  {
    id: "technician",
    label: { en: "Work as a technician", bn: "টেকনিশিয়ান হিসেবে কাজ" },
    keywords: [
      "technician",
      "tech",
      "add service",
      "my services",
      "টেকনিশিয়ান",
      "সার্ভিস যোগ",
    ],
    steps: {
      en: [
        "Sign up and choose the Technician role, then wait for admin approval.",
        "After approval open Dashboard → Add Service and fill in the details.",
        "The admin approves your service, then customers can see it.",
        "Go to Requests to accept, start and complete customer jobs.",
        "Your dashboard shows your services and a booking chart.",
      ],
      bn: [
        "Sign up করে Technician রোল বেছে নিন, অ্যাডমিনের অনুমোদনের অপেক্ষা করুন।",
        "অনুমোদনের পর Dashboard → Add Service থেকে সার্ভিসের তথ্য দিন।",
        "অ্যাডমিন সার্ভিসটি অনুমোদন দিলে কাস্টমাররা সেটি দেখতে পাবে।",
        "Requests পেজ থেকে কাস্টমারের রিকোয়েস্ট নিয়ে কাজ শুরু ও সম্পন্ন করুন।",
        "ড্যাশবোর্ডে আপনার সার্ভিস ও বুকিংয়ের চার্ট দেখা যায়।",
      ],
    },
  },
  {
    id: "admin",
    label: { en: "Work as an admin", bn: "অ্যাডমিন হিসেবে কাজ" },
    keywords: [
      "admin",
      "administrator",
      "approve",
      "approval",
      "অ্যাডমিন",
      "অনুমোদন",
    ],
    steps: {
      en: [
        "Sign in with the admin account to open the admin dashboard.",
        "Services page: approve or reject technician services.",
        "Users page: change a user's role.",
        "Bookings page: see every booking. Transactions page: see all payments.",
      ],
      bn: [
        "অ্যাডমিন অ্যাকাউন্ট দিয়ে সাইন ইন করে অ্যাডমিন ড্যাশবোর্ড খুলুন।",
        "Services পেজ: টেকনিশিয়ানের সার্ভিস অনুমোদন বা প্রত্যাখ্যান করুন।",
        "Users পেজ: ইউজারের রোল বদলান।",
        "Bookings পেজ: সব বুকিং, Transactions পেজ: সব পেমেন্ট দেখুন।",
      ],
    },
  },
  {
    id: "booking",
    label: { en: "Book a repair", bn: "রিপেয়ার বুক করা" },
    keywords: [
      "book",
      "booking",
      "bookings",
      "request repair",
      "order",
      "বুক",
      "বুকিং",
      "রিকোয়েস্ট",
      "রিপেয়ার",
    ],
    steps: {
      en: [
        "Sign in as a customer and open the Services page.",
        "Pick a service you like and press Request Repair.",
        "Fill the form: phone, address, preferred date and the problem (at least 20 characters).",
        "Press Send — the technician accepts your request shortly.",
        "Track it in Dashboard → My Bookings, where you can also cancel or pay.",
      ],
      bn: [
        "কাস্টমার হিসেবে সাইন ইন করে Services পেজ খুলুন।",
        "পছন্দের সার্ভিসে Request Repair চাপুন।",
        "ফর্মটি পূরণ করুন: ফোন, ঠিকানা, পছন্দের তারিখ ও সমস্যা (কমপক্ষে ২০ অক্ষর)।",
        "Send চাপুন — টেকনিশিয়ান কাছ থেকে শীঘ্রই গ্রহণযোগ্যতা আসবে।",
        "Dashboard → My Bookings থেকে স্ট্যাটাস দেখুন, সেখানে ক্যানসেল বা পেমেন্টও করা যায়।",
      ],
    },
  },
  {
    id: "contact",
    label: { en: "Contact support", bn: "যোগাযোগ" },
    keywords: [
      "contact",
      "help",
      "support",
      "phone",
      "whatsapp",
      "email",
      "যোগাযোগ",
      "ফোন",
      "হেল্প",
      "সহায়তা",
    ],
    steps: {
      en: [
        "WhatsApp: +880 1616-711677 (green button, bottom right corner).",
        "Email: mdnaimhasan.official@gmail.com",
        "Or use this help box to ask anything.",
      ],
      bn: [
        "WhatsApp: +৮৮০ ১৬১৬-৭১১৬৭৭ (ডান নিচের সবুজ বোতাম)।",
        "ইমেইল: mdnaimhasan.official@gmail.com",
        "অথবা এই সাহায্য বক্সে যেকোনো প্রশ্ন করুন।",
      ],
    },
  },
];

// Find the topic that matches what the user typed (works in both languages)
export function findHelpTopic(query: string): HelpTopic | null {
  const text = query.toLowerCase().trim();
  if (!text) return null;
  return (
    HELP_TOPICS.find((topic) =>
      topic.keywords.some((keyword) => text.includes(keyword)),
    ) || null
  );
}
