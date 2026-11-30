import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyBCDzReyVw6kugBysr376whoVaXsOISuR4",
  authDomain: "feedkooz1.firebaseapp.com",
  projectId: "feedkooz1",
  storageBucket: "feedkooz1.firebasestorage.app",
  messagingSenderId: "827914155299",
  appId: "1:827914155299:web:0e941a50f7e25de46a8896",
  measurementId: "G-K4G6VGBSR0"
};

let app = null;
let auth = null;
let db = null;

try {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} catch (initError) {
  console.error("Firebase initialization warning:", initError);
}

/**
 * =========================================================
 * 2. BILINGUAL DICTIONARY (DEFAULT: ENGLISH | SECONDARY: BANGLA)
 * =========================================================
 */
const TRANSLATIONS = {
  english: {
    loader_status: "Preparing your world...",
    error_title: "Connection Interrupted",
    error_desc: "We could not verify your profile data right now. Please check your connection and try again.",
    btn_retry: "Retry Verification",
    nav_about: "About",
    nav_story: "Our Story",
    nav_why: "Why FeedKooz",
    nav_discover: "Discover",
    nav_global: "Global",
    btn_login: "Log In",
    btn_signup_short: "Sign Up",
    btn_create_account: "Create Your Account",
    btn_guest: "Explore as Guest",
    hero_headline: "Your World. Your People. Your Feed.",
    hero_desc: "Discover a world where your interests, creativity, and connections come together. Welcome to FeedKooz — Your Feed, Your World.",
    trust_global: "Open Global Community",
    trust_clean: "Clean & Distraction-Free",
    about_eyebrow: "Platform Overview",
    about_title: "What is FeedKooz?",
    about_lead: "FeedKooz is a modern global social media platform designed to bring people, ideas, and meaningful content together in one clean, accessible digital space.",
    about_c1_title: "A Modern Social Platform",
    about_c1_desc: "FeedKooz is built as an open social networking space where individuals from anywhere in the world can establish their personal presence, share thoughts, and explore diverse perspectives without unnecessary clutter.",
    about_c2_title: "What You Can Do",
    about_c2_desc: "Create your account or step in as a guest to browse topics you care about, connect with people who share your passions, express your creativity, and stay updated with voices across different communities.",
    about_c3_title: "Our Core Purpose",
    about_c3_desc: "Our goal is to simplify digital interaction and put control back into the hands of everyday users—making social discovery intuitive, respectful, and centered around what truly matters to you.",
    story_eyebrow: "Our Vision & Purpose",
    story_title: "How FeedKooz Started",
    story_p1: "FeedKooz began with a simple observation: social platforms were becoming louder, more complicated, and increasingly disconnected from the people who use them every day. Instead of helping users feel at home, digital spaces often felt overwhelming.",
    story_p2: "We envisioned a different kind of home on the internet—a place built around clarity, warmth, and genuine human curiosity. A platform where your feed reflects your real interests, and where anyone, regardless of where they live, can share their voice and discover meaningful perspectives.",
    story_p3: "Looking forward, our commitment is steady and clear: to continue growing FeedKooz step by step alongside its community, listening to real users, and building a global social experience that stays true to its promise—Your Feed, Your World.",
    pillar_1_label: "The Idea",
    pillar_1_val: "Clarity over noise",
    pillar_2_label: "The Mission",
    pillar_2_val: "Accessible global connection",
    pillar_3_label: "The Future",
    pillar_3_val: "Built with our community",
    why_eyebrow: "Built For You",
    why_title: "Why Choose FeedKooz?",
    why_subtitle: "Thoughtfully designed around simplicity, personal expression, and open global discovery.",
    why_1_t: "A World of Connections",
    why_1_d: "Meet and follow people who inspire you, building real digital relationships around shared curiosity.",
    why_2_t: "Express Your Creativity",
    why_2_d: "Share your ideas, stories, and creative perspectives in an environment built to highlight your voice.",
    why_3_t: "Discover Interesting Content",
    why_3_d: "Explore fresh discussions, helpful knowledge, and engaging posts across a wide range of everyday topics.",
    why_4_t: "Connect Beyond Borders",
    why_4_d: "Step outside local boundaries and interact with an international community spanning diverse cultures and regions.",
    why_5_t: "A Simple and Friendly Experience",
    why_5_d: "Navigate effortlessly with a clean, responsive interface that feels fast and welcoming on any device.",
    why_6_t: "Your Feed, Your Interests",
    why_6_d: "Shape your experience around the subjects you genuinely enjoy, keeping your daily browsing relevant and rewarding.",
    why_7_t: "A Global Community",
    why_7_d: "Built with multilingual support and inclusive design so people everywhere can participate comfortably from day one.",
    disc_eyebrow: "Explore Topics",
    disc_title: "What Can You Discover?",
    disc_subtitle: "From emerging technology to everyday lifestyle and travel, explore categories tailored to curious minds.",
    cat_tech: "Technology",
    cat_tech_d: "Digital tools, innovation, software, and the future of tech.",
    cat_edu: "Education",
    cat_edu_d: "Study insights, skill building, tutorials, and lifelong learning.",
    cat_ent: "Entertainment",
    cat_ent_d: "Stories, humor, culture, and moments that brighten your day.",
    cat_crea: "Creativity",
    cat_crea_d: "Design, writing, art, and original projects from creators worldwide.",
    cat_life: "Lifestyle",
    cat_life_d: "Daily routines, wellness, personal growth, and everyday inspiration.",
    cat_trav: "Travel",
    cat_trav_d: "Places, journeys, local wonders, and experiences around the globe.",
    cat_know: "Knowledge",
    cat_know_d: "Thoughtful perspectives, practical facts, and meaningful discussions.",
    cat_comm: "Community",
    cat_comm_d: "Shared spaces where people support, converse, and grow together.",
    global_eyebrow: "Borderless Social Network",
    global_title: "A Truly Global Community",
    global_p1: "FeedKooz is built for the world—not limited to any single country or region. Whether you are connecting from South Asia, Europe, the Americas, the Middle East, or anywhere else across the globe, FeedKooz welcomes your voice.",
    global_p2: "Our vision is to bridge distances and help people everywhere share ideas, learn from different cultures, and feel part of one interconnected global neighborhood.",
    lang_eyebrow: "Language & Accessibility",
    lang_title: "Your Language, Your Comfort",
    lang_desc: "FeedKooz supports seamless switching between English and Bangla across the platform. Your chosen language preference is remembered automatically so every visit feels familiar and effortless.",
    lang_select_prompt: "Choose Display Language:",
    cta_headline: "Your World Is Waiting.",
    cta_desc: "Be part of a growing global community. Create your account and start exploring FeedKooz.",
    btn_join: "Join FeedKooz",
    btn_already_member: "Already a Member? Login",
    btn_continue_guest: "Continue as Guest",
    footer_tagline: "A global social media platform connecting people, creativity, and everyday discovery.",
    footer_col_platform: "Platform",
    footer_about: "About FeedKooz",
    footer_login: "Login",
    footer_signup: "Signup",
    footer_col_info: "Information & Support",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms of Service",
    footer_contact: "Contact Us",
    footer_rights: "All rights reserved."
  },
  bangla: {
    loader_status: "আপনার জগৎ প্রস্তুত হচ্ছে...",
    error_title: "সংযোগ বিচ্ছিন্ন হয়েছে",
    error_desc: "এই মুহূর্তে আপনার প্রোফাইল তথ্য যাচাই করা সম্ভব হয়নি। অনুগ্রহ করে ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।",
    btn_retry: "আবার চেষ্টা করুন",
    nav_about: "পরিচিতি",
    nav_story: "আমাদের গল্প",
    nav_why: "কেন FeedKooz",
    nav_discover: "আবিষ্কার করুন",
    nav_global: "গ্লোবাল কমিউনিটি",
    btn_login: "লগইন",
    btn_signup_short: "সাইন আপ",
    btn_create_account: "অ্যাকাউন্ট তৈরি করুন",
    btn_guest: "অতিথি হিসেবে ঘুরে দেখুন",
    hero_headline: "আপনার জগৎ। আপনার মানুষ। আপনার ফিড।",
    hero_desc: "এমন একটি জগৎ আবিষ্কার করুন যেখানে আপনার আগ্রহ, সৃজনশীলতা এবং সংযোগ একসাথে মিলিত হয়। FeedKooz-এ স্বাগতম — Your Feed, Your World।",
    trust_global: "উন্মুক্ত গ্লোবাল কমিউনিটি",
    trust_clean: "পরিচ্ছন্ন ও ঝামেলাহীন অভিজ্ঞতা",
    about_eyebrow: "প্ল্যাটফর্ম পরিচিতি",
    about_title: "FeedKooz কী?",
    about_lead: "FeedKooz একটি আধুনিক গ্লোবাল সোশ্যাল মিডিয়া প্ল্যাটফর্ম, যা মানুষ, নতুন ভাবনা এবং অর্থবহ কনটেন্টকে একটি সহজ ও সুন্দর ডিজিটাল পরিসরে একত্রিত করার জন্য তৈরি।",
    about_c1_title: "একটি আধুনিক সোশ্যাল প্ল্যাটফর্ম",
    about_c1_desc: "FeedKooz এমন একটি উন্মুক্ত সোশ্যাল নেটওয়ার্কিং স্পেস যেখানে বিশ্বের যেকোনো প্রান্ত থেকে মানুষ নিজেদের পরিচিতি তৈরি করতে, ভাবনা শেয়ার করতে এবং বৈচিত্র্যময় দৃষ্টিভঙ্গি জানতে পারেন।",
    about_c2_title: "এখানে আপনি কী করতে পারবেন",
    about_c2_desc: "নিজের অ্যাকাউন্ট তৈরি করে অথবা অতিথি হিসেবে প্রবেশ করে পছন্দের বিষয়গুলো ব্রাউজ করতে, সমমনা মানুষদের সাথে যুক্ত হতে, সৃজনশীলতা প্রকাশ করতে এবং বিভিন্ন কমিউনিটির আপডেট জানতে পারবেন।",
    about_c3_title: "আমাদের মূল উদ্দেশ্য",
    about_c3_desc: "আমাদের মূল লক্ষ্য হলো ডিজিটাল যোগাযোগকে সহজ করা এবং নিয়ন্ত্রণ ব্যবহারকারীর হাতে ফিরিয়ে দেওয়া—যাতে সোশ্যাল অভিজ্ঞতা হয় স্বচ্ছ, সম্মানজনক এবং আপনার আগ্রহের কেন্দ্রবিন্দুতে।",
    story_eyebrow: "আমাদের লক্ষ্য ও উদ্দেশ্য",
    story_title: "How FeedKooz Started",
    story_p1: "FeedKooz-এর যাত্রা শুরু হয়েছিল একটি সহজ উপলব্ধি থেকে: প্রচলিত সোশ্যাল প্ল্যাটফর্মগুলো দিন দিন আরও জটিল হয়ে উঠছিল এবং সাধারণ ব্যবহারকারীদের প্রকৃত আগ্রহ থেকে দূরে সরে যাচ্ছিল।",
    story_p2: "আমরা ইন্টারনেটে এমন একটি ভিন্ন পরিবেশ কল্পনা করেছিলাম—যা গড়ে উঠবে স্বচ্ছতা, আন্তরিকতা এবং মানুষের স্বাভাবিক কৌতূহলকে ঘিরে। এমন একটি জায়গা যেখানে আপনার ফিড আপনার প্রকৃত পছন্দকেই প্রতিফলিত করবে এবং বিশ্বের যেকোনো প্রান্তের মানুষ নিজের কথা শেয়ার করতে পারবেন।",
    story_p3: "ভবিষ্যতের পথে আমাদের অঙ্গীকার স্পষ্ট: ব্যবহারকারীদের মতামতকে গুরুত্ব দিয়ে কমিউনিটির সাথে ধাপে ধাপে FeedKooz-কে এগিয়ে নেওয়া এবং 'Your Feed, Your World' প্রতিশ্রুতিকে বাস্তবে রূপ দেওয়া।",
    pillar_1_label: "মূল ভাবনা",
    pillar_1_val: "অপ্রয়োজনীয় ভিড়ের বদলে স্বচ্ছতা",
    pillar_2_label: "আমাদের মিশন",
    pillar_2_val: "সবার জন্য সহজ গ্লোবাল সংযোগ",
    pillar_3_label: "ভবিষ্যৎ লক্ষ্য",
    pillar_3_val: "কমিউনিটির সাথে একসাথে পথচলা",
    why_eyebrow: "আপনার জন্য তৈরি",
    why_title: "কেন FeedKooz বেছে নেবেন?",
    why_subtitle: "সহজ ব্যবহার, ব্যক্তিগত সৃজনশীলতা এবং উন্মুক্ত গ্লোবাল আবিষ্কারের কথা মাথায় রেখে ডিজাইন করা।",
    why_1_t: "সংযোগের এক বিশাল জগৎ",
    why_1_d: "যাঁরা আপনাকে অনুপ্রাণিত করেন তাঁদের সাথে যুক্ত হোন এবং অভিন্ন আগ্রহের ভিত্তিতে সুন্দর ডিজিটাল সম্পর্ক গড়ে তুলুন।",
    why_2_t: "সৃজনশীলতা প্রকাশ করুন",
    why_2_d: "আপনার ভাবনা, গল্প এবং সৃজনশীল দৃষ্টিভঙ্গি এমন একটি পরিবেশে শেয়ার করুন যা আপনার কণ্ঠস্বরকে গুরুত্ব দেয়।",
    why_3_t: "আকর্ষণীয় কনটেন্ট আবিষ্কার করুন",
    why_3_d: "নতুন আলোচনা, প্রয়োজনীয় জ্ঞান এবং দৈনন্দিন জীবনের নানা বিষয়ের ওপর সমৃদ্ধ পোস্ট ঘুরে দেখুন।",
    why_4_t: "সীমানা ছাড়িয়ে সংযোগ",
    why_4_d: "ভৌগোলিক সীমানা পেরিয়ে বিভিন্ন দেশ ও সংস্কৃতির মানুষের সাথে মতবিনিময় করুন।",
    why_5_t: "সহজ ও বন্ধুত্বপূর্ণ অভিজ্ঞতা",
    why_5_d: "যেকোনো ডিভাইসে দ্রুত ও পরিচ্ছন্ন ইন্টারফেসের মাধ্যমে কোনো জটিলতা ছাড়াই প্ল্যাটফর্মটি ব্যবহার করুন।",
    why_6_t: "আপনার ফিড, আপনার আগ্রহ",
    why_6_d: "আপনার পছন্দের বিষয়গুলোকে কেন্দ্র করে নিজের ব্রাউজিং অভিজ্ঞতা সাজিয়ে নিন।",
    why_7_t: "একটি গ্লোবাল কমিউনিটি",
    why_7_d: "একাধিক ভাষা ও সহজবোধ্য ডিজাইনের মাধ্যমে বিশ্বের যেকোনো প্রান্তের মানুষের অংশগ্রহণ নিশ্চিত করা হয়েছে।",
    disc_eyebrow: "বিষয়ভিত্তিক অন্বেষণ",
    disc_title: "কী কী আবিষ্কার করতে পারবেন?",
    disc_subtitle: "আধুনিক প্রযুক্তি থেকে শুরু করে লাইফস্টাইল ও ভ্রমণ—কৌতূহলী মনের জন্য সাজানো বিভিন্ন ক্যাটাগরি।",
    cat_tech: "প্রযুক্তি (Technology)",
    cat_tech_d: "ডিজিটাল টুলস, উদ্ভাবন, সফটওয়্যার এবং আগামীর প্রযুক্তি।",
    cat_edu: "শিক্ষা (Education)",
    cat_edu_d: "পড়াশোনার দিকনির্দেশনা, দক্ষতা উন্নয়ন এবং নতুন কিছু শেখার সুযোগ।",
    cat_ent: "বিনোদন (Entertainment)",
    cat_ent_d: "গল্প, আনন্দ, সংস্কৃতি এবং মন ভালো করা নানা মুহূর্ত।",
    cat_crea: "সৃজনশীলতা (Creativity)",
    cat_crea_d: "ডিজাইন, লেখালেখি, শিল্পকলা এবং মৌলিক সৃজনশীল কাজ।",
    cat_life: "লাইফস্টাইল (Lifestyle)",
    cat_life_d: "দৈনন্দিন জীবনধারা, সুস্থতা এবং ব্যক্তিগত উন্নয়নের অনুপ্রেরণা।",
    cat_trav: "ভ্রমণ (Travel)",
    cat_trav_d: "নতুন জায়গা, ভ্রমণ অভিজ্ঞতা এবং পৃথিবীর নানা প্রান্তের গল্প।",
    cat_know: "জ্ঞান (Knowledge)",
    cat_know_d: "চিন্তাশীল বিশ্লেষণ, প্রয়োজনীয় তথ্য এবং অর্থবহ আলোচনা।",
    cat_comm: "কমিউনিটি (Community)",
    cat_comm_d: "পারস্পরিক সহযোগিতা, মতবিনিময় এবং একসাথে এগিয়ে যাওয়ার পরিসর।",
    global_eyebrow: "সীমানাহীন সোশ্যাল নেটওয়ার্ক",
    global_title: "একটি প্রকৃত গ্লোবাল কমিউনিটি",
    global_p1: "FeedKooz কেবল কোনো একটি দেশের জন্য নয়—এটি সমগ্র বিশ্বের মানুষের জন্য তৈরি। দক্ষিণ এশিয়া, ইউরোপ, আমেরিকা, মধ্যপ্রাচ্য বা পৃথিবীর যেকোনো প্রান্ত থেকেই আপনি FeedKooz-এ যুক্ত হতে পারেন।",
    global_p2: "আমাদের লক্ষ্য হলো দূরত্ব কমিয়ে আনা এবং বিশ্বের বিভিন্ন প্রান্তের মানুষকে একে অপরের ভাবনা ও সংস্কৃতির সাথে পরিচিত হতে সাহায্য করা।",
    lang_eyebrow: "ভাষা ও সহজলভ্যতা",
    lang_title: "আপনার ভাষা, আপনার স্বাচ্ছন্দ্য",
    lang_desc: "FeedKooz-এ খুব সহজেই ইংরেজি ও বাংলা ভাষার মধ্যে পরিবর্তন করা যায়। আপনার নির্বাচিত ভাষাটি স্বয়ংক্রিয়ভাবে সংরক্ষিত থাকে, যাতে পরের বার প্রবেশ করলেই আপনার পছন্দের ভাষায় পেজটি দেখতে পান।",
    lang_select_prompt: "পছন্দের ভাষা নির্বাচন করুন:",
    cta_headline: "আপনার জগৎ অপেক্ষা করছে।",
    cta_desc: "ক্রমবর্ধমান গ্লোবাল কমিউনিটির অংশ হোন। আপনার অ্যাকাউন্ট তৈরি করুন এবং FeedKooz ঘুরে দেখা শুরু করুন।",
    btn_join: "FeedKooz-এ যোগ দিন",
    btn_already_member: "ইতিমধ্যে অ্যাকাউন্ট আছে? লগইন করুন",
    btn_continue_guest: "অতিথি হিসেবে চালিয়ে যান",
    footer_tagline: "মানুষ, সৃজনশীলতা এবং দৈনন্দিন আবিষ্কারকে যুক্ত করার একটি গ্লোবাল সোশ্যাল মিডিয়া প্ল্যাটফর্ম।",
    footer_col_platform: "প্ল্যাটফর্ম",
    footer_about: "FeedKooz সম্পর্কে",
    footer_login: "লগইন",
    footer_signup: "সাইন আপ",
    footer_col_info: "তথ্য ও সহায়তা",
    footer_privacy: "প্রাইভেসি পলিসি",
    footer_terms: "ব্যবহারের শর্তাবলি",
    footer_contact: "যোগাযোগ করুন",
    footer_rights: "সর্বস্বত্ব সংরক্ষিত।"
  }
};

/**
 * =========================================================
 * 3. CUSTOM POPUP / MODAL CONTROLLER (No native alert/confirm)
 * =========================================================
 */
const ModalController = (() => {
  const backdrop = document.getElementById("custom-modal-backdrop");
  const titleEl = document.getElementById("custom-modal-title");
  const bodyEl = document.getElementById("custom-modal-body");
  const closeBtn = document.getElementById("custom-modal-close");
  const okBtn = document.getElementById("custom-modal-ok");

  function open({ title, paragraphs }) {
    if (!backdrop) return;
    titleEl.textContent = title;
    bodyEl.innerHTML = "";
    paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      bodyEl.appendChild(p);
    });
    backdrop.classList.remove("hidden");
    okBtn.focus();
  }

  function close() {
    if (!backdrop) return;
    backdrop.classList.add("hidden");
  }

  if (closeBtn) closeBtn.addEventListener("click", close);
  if (okBtn) okBtn.addEventListener("click", close);
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop && !backdrop.classList.contains("hidden")) {
      close();
    }
  });

  return { open, close };
})();

/**
 * =========================================================
 * 4. LANGUAGE & LOCALSTORAGE MANAGER
 * =========================================================
 */
const LanguageManager = (() => {
  const STORAGE_KEY = "language";
  const VALID_LANGS = ["english", "bangla"];

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && VALID_LANGS.includes(saved.toLowerCase())) {
        return saved.toLowerCase();
      }
    } catch (e) {
      // Fallback if storage is restricted
    }
    return "english";
  }

  function applyLanguage(lang) {
    const normalized = VALID_LANGS.includes(lang) ? lang : "english";
    try {
      localStorage.setItem(STORAGE_KEY, normalized);
    } catch (e) {
      // Ignore storage write errors in private mode
    }

    document.documentElement.setAttribute("data-lang", normalized);
    document.documentElement.setAttribute("lang", normalized === "bangla" ? "bn" : "en");

    const dictionary = TRANSLATIONS[normalized];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dictionary[key]) {
        el.textContent = dictionary[key];
      }
    });

    // Sync active state across all language switch buttons
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const btnLang = btn.getAttribute("data-set-lang");
      btn.classList.toggle("active", btnLang === normalized);
    });
  }

  function init() {
    const initialLang = getSavedLanguage();
    applyLanguage(initialLang);

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-set-lang");
        applyLanguage(selected);
      });
    });
  }

  return { init, getSavedLanguage };
})();

/**
 * =========================================================
 * 5. AUTHENTICATION STATE OBSERVER & FIRESTORE CHECK
 * =========================================================
 */
const AuthGateController = (() => {
  const loaderEl = document.getElementById("auth-loader");
  const indicatorBox = document.getElementById("loader-indicator-box");
  const errorBox = document.getElementById("loader-error-box");
  const errorMsgEl = document.getElementById("loader-error-message");
  const retryBtn = document.getElementById("btn-retry-auth");
  const guestFallbackBtn = document.getElementById("btn-continue-guest-fallback");
  const appShell = document.getElementById("app-shell");

  let isRedirecting = false;
  let currentObservedUser = null;
  let observerInitialized = false;

  function safeRedirect(targetPath) {
    if (isRedirecting) return;
    isRedirecting = true;
    window.location.replace(targetPath);
  }

  function revealLandingPage() {
    if (isRedirecting) return;
    appShell.classList.remove("hidden");
    document.body.classList.remove("is-loading");

    requestAnimationFrame(() => {
      loaderEl.classList.add("fade-out");
      setTimeout(() => {
        loaderEl.classList.add("hidden");
      }, 480);
    });
  }

  function showVerificationError(error) {
    indicatorBox.classList.add("hidden");
    errorBox.classList.remove("hidden");

    const lang = LanguageManager.getSavedLanguage();
    if (error && error.code === "permission-denied") {
      errorMsgEl.textContent =
        lang === "bangla"
          ? "প্রোফাইল অ্যাক্সেস করার অনুমতি পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন বা সাপোর্টে যোগাযোগ করুন।"
          : "Access to verify your profile was denied by security rules. Please retry or contact support.";
    } else {
      errorMsgEl.textContent = TRANSLATIONS[lang].error_desc;
    }
  }

  function resetLoaderToChecking() {
    errorBox.classList.add("hidden");
    indicatorBox.classList.remove("hidden");
  }

  async function verifyUserProfileDocument(user) {
    if (!user || !db) {
      revealLandingPage();
      return;
    }

    resetLoaderToChecking();

    try {
      const userDocRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userDocRef);

      if (userSnap.exists()) {
        // User is logged in AND profile document exists -> /home
        safeRedirect("/home");
      } else {
        // User is logged in BUT users/{uid} document does NOT exist -> /signup1
        safeRedirect("/signup1");
      }
    } catch (firestoreError) {
      // Do NOT treat Firestore error as missing document
      console.error("Firestore user document check failed:", firestoreError);
      showVerificationError(firestoreError);
    }
  }

  function start() {
    // Bind retry & fallback buttons once
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        if (currentObservedUser) {
          verifyUserProfileDocument(currentObservedUser);
        } else {
          window.location.reload();
        }
      });
    }

    if (guestFallbackBtn) {
      guestFallbackBtn.addEventListener("click", () => {
        safeRedirect("/check");
      });
    }

    // If Firebase config placeholders were not replaced yet, reveal landing gracefully
    if (!auth || !db || firebaseConfig.apiKey === "YOUR_FEEDKOOZ_API_KEY") {
      setTimeout(revealLandingPage, 850);
      return;
    }

    if (observerInitialized) return;
    observerInitialized = true;

    const minAnimationTime = new Promise((resolve) => setTimeout(resolve, 750));

    onAuthStateChanged(auth, async (user) => {
      currentObservedUser = user;
      await minAnimationTime;

      if (!user) {
        // No user logged in -> finish loading animation & display Landing Page
        revealLandingPage();
        return;
      }

      // User is logged in -> check Firestore users/{uid}
      await verifyUserProfileDocument(user);
    });
  }

  return { start };
})();

/**
 * =========================================================
 * 6. UI INTERACTIONS, MOBILE NAV, FOOTER MODALS & REVEAL
 * =========================================================
 */
function initUIInteractions() {
  // Set Dynamic Year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile Menu Drawer Toggle
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuBtn && mobileDrawer) {
    const iconMenu = menuBtn.querySelector(".icon-menu");
    const iconClose = menuBtn.querySelector(".icon-close");

    function toggleDrawer(forceClose = false) {
      const isCurrentlyOpen = !mobileDrawer.classList.contains("hidden");
      const shouldOpen = forceClose ? false : !isCurrentlyOpen;

      mobileDrawer.classList.toggle("hidden", !shouldOpen);
      iconMenu.classList.toggle("hidden", shouldOpen);
      iconClose.classList.toggle("hidden", !shouldOpen);
      menuBtn.setAttribute("aria-expanded", String(shouldOpen));
    }

    menuBtn.addEventListener("click", () => toggleDrawer());

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(true));
    });
  }

  // Footer Policy & Contact Modal Triggers (No fake URLs)
  const MODAL_CONTENT = {
    english: {
      privacy: {
        title: "Privacy Policy",
        paragraphs: [
          "FeedKooz respects your privacy and is committed to protecting your personal information.",
          "Account details and profile records are used solely to operate your FeedKooz experience securely. We never sell your personal data to third parties."
        ]
      },
      terms: {
        title: "Terms of Service",
        paragraphs: [
          "By accessing or using FeedKooz, you agree to participate respectfully and follow applicable laws and community standards.",
          "You retain ownership of the original content you share on FeedKooz while granting the platform permission to display it within the service."
        ]
      },
      contact: {
        title: "Contact Us",
        paragraphs: [
          "Have a question, feedback, or support inquiry about FeedKooz?",
          "Reach out to our team through the official FeedKooz support channels inside your account or visit our help desk once signed in."
        ]
      }
    },
    bangla: {
      privacy: {
        title: "প্রাইভেসি পলিসি",
        paragraphs: [
          "FeedKooz আপনার ব্যক্তিগত তথ্যের গোপনীয়তাকে সর্বোচ্চ সম্মান করে এবং তা সুরক্ষিত রাখতে প্রতিশ্রুতিবদ্ধ।",
          "আপনার অ্যাকাউন্ট এবং প্রোফাইল তথ্য শুধুমাত্র নিরাপদভাবে FeedKooz সেবা পরিচালনার জন্য ব্যবহৃত হয়। আমরা কখনোই তৃতীয় পক্ষের কাছে আপনার ব্যক্তিগত তথ্য বিক্রি করি না।"
        ]
      },
      terms: {
        title: "ব্যবহারের শর্তাবলি",
        paragraphs: [
          "FeedKooz ব্যবহারের মাধ্যমে আপনি সম্মানজনক আচরণ বজায় রাখতে এবং প্রচলিত আইন ও কমিউনিটি নীতিমালা মেনে চলতে সম্মত হচ্ছেন।",
          "আপনি FeedKooz-এ যে মৌলিক কনটেন্ট শেয়ার করেন তার মালিকানা আপনারই থাকে।"
        ]
      },
      contact: {
        title: "যোগাযোগ করুন",
        paragraphs: [
          "FeedKooz সম্পর্কে আপনার কোনো প্রশ্ন, মতামত বা সহায়তার প্রয়োজন আছে?",
          "আপনার অ্যাকাউন্টে লগইন করে অফিশিয়াল সাপোর্ট চ্যানেলের মাধ্যমে আমাদের টিমের সাথে যোগাযোগ করতে পারবেন।"
        ]
      }
    }
  };

  document.querySelectorAll("[data-modal-topic]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const topic = trigger.getAttribute("data-modal-topic");
      const lang = LanguageManager.getSavedLanguage();
      const content = MODAL_CONTENT[lang]?.[topic];
      if (content) {
        ModalController.open(content);
      }
    });
  });

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }
}

/**
 * =========================================================
 * 7. BOOTSTRAP APPLICATION
 * =========================================================
 */
document.addEventListener("DOMContentLoaded", () => {
  LanguageManager.init();
  initUIInteractions();
  AuthGateController.start();
});
