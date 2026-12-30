import Link from "next/link";
import { supportEmail } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Vistral Privacy",
  "How Vistral: 3D Anatomy & Diseases handles local progress, narration, advertising, and the remove-ads purchase on Android.",
  "/privacy/vistral/",
);

export default function VistralPrivacyPage() {
  return (
    <article className="container legal-page">
      <h1>
        Vistral privacy<span>.</span>
      </h1>
      <p className="muted">Effective December 31, 2026</p>

      <p>
        Vistral: 3D Anatomy &amp; Diseases is an educational 3D anatomy atlas
        for Android, published by F7 Developer. This policy explains what the
        app stores, what leaves your device, and why. It applies to the Vistral
        Android application and nothing else.
      </p>

      <h2>Summary</h2>
      <ul>
        <li>No account and no sign-in. Your settings, bookmarks, review schedule, rewards, and progress stay on your device.</li>
        <li>Vistral has no personal health questionnaire and does not collect medical records.</li>
        <li>It does not use the microphone, camera, location, or health sensors.</li>
        <li>Narration uses your Android speech service with installed offline voices. Captions remain visible if no suitable voice is available.</li>
        <li>The free Play edition shows Google AdMob banner ads, optional rewarded videos, and occasional full-screen ads at natural breaks.</li>
        <li>You can remove banner and full-screen ads permanently with a one-time purchase. Google Play processes the payment.</li>
      </ul>

      <h2>What is stored on your device</h2>
      <ul>
        <li>Learning progress such as visited stages, completed journeys, quiz answers, review schedule, achievements, bookmarks, and points.</li>
        <li>Preferences such as narration language, captions, voice rate, ambience, breath and heartbeat effects, haptics, dark mode, viewer colors, and privacy or consent choices made available by Google.</li>
        <li>Reward state such as daily and offline points, saved camera positions, and whether the remove-ads purchase was completed.</li>
      </ul>
      <p>Uninstalling Vistral or clearing app storage removes these local records. F7 Developer does not receive them, and progress does not sync between devices.</p>

      <h2>Speech, sharing, and other apps</h2>
      <p>To read captions aloud, Vistral passes the selected educational text and language to your Android speech service and selects voices marked as installed and available offline. Your speech service is governed by its own privacy policy. You can turn voice-over off in Settings. If you choose Share, Android opens a share sheet with the app name and Play link, and you choose where to send it. Rate opens Google Play. These services have their own terms.</p>

      <h2>Advertising</h2>
      <p>The free Play edition uses Google AdMob for a banner ad hidden during viewing, optional rewarded videos that you choose to watch for daily or offline points, and occasional interstitial ads only when returning from qualifying study sessions. Google may process a device advertising identifier, approximate location derived from your connection, app interactions, ad interactions, and diagnostic information to deliver and measure ads, as described in Google&apos;s own privacy policy.</p>
      <p>Where required, Google&apos;s consent form is shown before ads are requested. You can revisit privacy choices in Settings where offered by Google, and you can reset or delete your advertising ID in Android settings. Vistral does not send quiz answers, topics, or learning progress as ad targeting information. Buying the remove-ads product suppresses banner and interstitial ads; optional rewarded videos remain available only when you choose them.</p>

      <h2>Purchases</h2>
      <p>Remove Ads is a one-time in-app purchase handled entirely by Google Play Billing. Google processes the payment and keeps your payment details. Vistral receives only purchase status so it can apply ad-free access and restore that state after reinstalling with the same Google account. Refunds follow Google Play&apos;s refund policy.</p>

      <h2>Health disclaimer</h2>
      <p>Vistral provides simplified educational illustrations. Colors, size, and time are adjusted for visibility, and clinical content and imagery are for general education only. Vistral is not a medical device and does not diagnose, treat, cure, or prevent any condition. Consult a qualified healthcare professional for medical advice.</p>

      <h2>Children</h2>
      <p>Vistral is an educational anatomy reference app. It has no chat, no user accounts, and no user-generated content sharing inside the app.</p>

      <h2>Changes</h2>
      <p>If this policy changes, the effective date above will change with it. Material changes will be reflected in the store listing before they apply.</p>

      <h2>Contact</h2>
      <p>Questions about privacy can go to <a href={`mailto:${supportEmail}`}>{supportEmail}</a> or through the <Link href="/contact/">contact page</Link>.</p>
    </article>
  );
}
