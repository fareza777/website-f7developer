import Link from "next/link";
import { supportEmail } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Abyssal Rig Privacy",
  "How Abyssal Rig: Deep Sea Miner handles local game progress, advertising, and the remove-ads purchase on Android.",
  "/privacy/abyssal-rig/",
);

export default function AbyssalRigPrivacyPage() {
  return (
    <article className="container legal-page">
      <h1>
        Abyssal Rig privacy<span>.</span>
      </h1>
      <p className="muted">Effective December 28, 2026</p>

      <p>
        Abyssal Rig: Deep Sea Miner is a deep-sea diving, mining and
        risk-reward extraction roguelite game for Android, published by F7
        Developer. This policy explains what the game stores, what leaves your
        device, and why. It applies to the Abyssal Rig Android application and
        nothing else.
      </p>

      <h2>Summary</h2>
      <ul>
        <li>No account, no sign-in, no location access, no contacts access, and no analytics SDK of our own.</li>
        <li>Hulls, modules, blueprints, relics, upgrades, records, and settings run on your device and are stored in local app storage.</li>
        <li>We do not run a server that holds your save. Your progress does not sync between devices.</li>
        <li>The free game shows Google AdMob banner ads, optional rewarded videos you choose to watch for boosts, and occasional full-screen ads only at natural breaks.</li>
        <li>You can remove banner and full-screen ads permanently with a one-time purchase. Google Play processes the payment.</li>
      </ul>

      <h2>What is stored on your device</h2>
      <ul>
        <li>Game progress such as ore, credits, unlocked hulls, submersible modules, Apex fusions, engineering relics, drydock upgrades, tech tree nodes, depth records, achievements, daily grants, and dive statistics.</li>
        <li>Reward and progression state such as offline surface salvage winch timers, active dive checkpoints, Ascension levels, daily trench seeds, and whether the remove-ads purchase was completed.</li>
        <li>Preferences such as theme, sound choices, haptics, onboarding progress, and privacy or consent choices made available by Google.</li>
      </ul>
      <p>Uninstalling Abyssal Rig removes local app data. There is nothing stored on a server of ours to delete, and game progress does not sync between devices.</p>

      <h2>Advertising</h2>
      <p>The free version uses Google AdMob for a banner ad, optional rewarded videos that you choose to watch for boosts, and infrequent interstitial ads shown only at natural breaks. Ads never interrupt an active dive. Google may process a device advertising identifier, approximate location derived from your connection, and app interaction data to deliver and measure ads, as described in Google&apos;s own privacy policy.</p>
      <p>Where required, Google&apos;s consent form is shown before ads are requested. You can reset or delete your advertising ID in Android settings.</p>
      <p>Buying the remove-ads product stops banner and interstitial requests. Reward bonuses then remain available in the game without watching a rewarded video.</p>

      <h2>Purchases</h2>
      <p>Remove Ads is a one-time in-app purchase handled entirely by Google Play Billing. Google processes the payment and keeps your payment details. The game receives only a purchase confirmation so it can hide banner and full-screen ads and restore that state after reinstalling with the same Google account. Refunds follow Google Play&apos;s refund policy.</p>

      <h2>Sharing and support</h2>
      <p>The share button creates a short progress message on your device and opens Android&apos;s share sheet only when you choose to share. The rating button opens Google Play. Abyssal Rig does not read your contacts, photos, or files.</p>

      <h2>Children</h2>
      <p>Abyssal Rig is an ocean engineering and mining game suitable for families. It has no chat, no user accounts, and no user-generated content sharing inside the game.</p>

      <h2>Changes</h2>
      <p>If this policy changes, the effective date above will change with it. Material changes will be reflected in the store listing before they apply.</p>

      <h2>Contact</h2>
      <p>Questions about privacy can go to <a href={`mailto:${supportEmail}`}>{supportEmail}</a> or through the <Link href="/contact/">contact page</Link>.</p>
    </article>
  );
}
