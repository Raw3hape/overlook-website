import { readFileSync } from "node:fs";
import { relative, resolve } from "node:path";

const root = process.cwd();

const files = [
  "app/layout.tsx",
  "app/privacy/page.tsx",
  "app/terms/page.tsx",
  "components/CTASection.tsx",
  "components/FeatureSection.tsx",
  "components/Footer.tsx",
  "components/HeroSection.tsx",
  "components/HowItWorks.tsx",
  "components/Navigation.tsx",
  "components/TestimonialsSection.tsx",
  "public/manifest.json",
];

const forbidden = [
  {
    pattern: /AI-powered/i,
    reason: "Marketing should use photo feedback / photo critique wording.",
  },
  {
    pattern: /\bAI feedback\b/i,
    reason: "Marketing should not lead with AI feedback claims.",
  },
  {
    pattern: /\bAI analysis\b/i,
    reason: "Use photo analysis unless disclosing OpenAI API in Privacy.",
  },
  {
    pattern: /AI Photography Companion/i,
    reason: "Manifest should match the App Store photo mentor positioning.",
  },
  {
    pattern: /Coming soon to the App Store/i,
    reason: "The app is already live.",
  },
  {
    pattern: /create your free account/i,
    reason: "The app does not require an account.",
  },
  {
    pattern: /may need to create an account/i,
    reason: "Terms must not contradict the no-account App Store claim.",
  },
  {
    pattern: /terminate or suspend your account/i,
    reason: "Terms must not imply a required account.",
  },
  {
    pattern: /jurisdiction in which Overlook operates/i,
    reason: "Avoid the old generic governing-law phrase.",
  },
  {
    pattern: /legal@overlook\.app/i,
    reason: "Use the current support/legal contact.",
  },
  {
    pattern: /support@overlook\.app/i,
    reason: "Use the current support/legal contact.",
  },
  {
    pattern: /January 30, 2025/i,
    reason: "Terms date must not regress to the old public date.",
  },
  {
    pattern: /End-to-end encryption/i,
    reason: "Use HTTPS/TLS wording unless true end-to-end encryption is legal-approved.",
  },
  {
    pattern: /apps\.apple\.com\/app\/overlook/i,
    reason: "Use the stable App Store id URL.",
  },
];

const required = [
  {
    file: "components/HeroSection.tsx",
    pattern: /Available on the App Store/,
    reason: "Hero should reflect the live App Store status.",
  },
  {
    file: "components/CTASection.tsx",
    pattern: /Available on the App Store/,
    reason: "CTA should reflect the live App Store status.",
  },
  {
    file: "components/Navigation.tsx",
    pattern: /https:\/\/apps\.apple\.com\/app\/id6749149584/,
    reason: "Navigation must use the stable App Store id URL.",
  },
  {
    file: "app/terms/page.tsx",
    pattern: /No Account Required/,
    reason: "Terms must match the no-account App Store claim.",
  },
  {
    file: "app/privacy/page.tsx",
    pattern: /HTTPS\/TLS encryption for photo uploads/,
    reason: "Privacy should avoid overstating photo upload encryption.",
  },
  {
    file: "app/privacy/page.tsx",
    pattern: /OpenAI API/,
    reason: "Privacy should keep the processor disclosure.",
  },
];

const failures = [];

for (const file of files) {
  const absolutePath = resolve(root, file);
  const text = readFileSync(absolutePath, "utf8");

  for (const { pattern, reason } of forbidden) {
    if (pattern.test(text)) {
      failures.push(`${relative(root, absolutePath)}: forbidden ${pattern} - ${reason}`);
    }
  }
}

for (const { file, pattern, reason } of required) {
  const absolutePath = resolve(root, file);
  const text = readFileSync(absolutePath, "utf8");
  if (!pattern.test(text)) {
    failures.push(`${relative(root, absolutePath)}: missing ${pattern} - ${reason}`);
  }
}

if (failures.length > 0) {
  console.error("Public claims check failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(`Public claims check passed for ${files.length} source files.`);
