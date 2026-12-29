import Link from "next/link";
import { supportEmail } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "ClearRoll Privacy",
  "How ClearRoll: Photo Gallery handles media access, on-device search, the encrypted vault, advertising, and the remove-ads purchase on Android.",
  "/privacy/clearroll/",
);

export default function ClearRollPrivacyPage() {
  return (
    <article className="container legal-page">
      <h1>
        ClearRoll privacy<span>.</span>
      </h1>
      <p className="muted">Effective December 29, 2026</p>

      <p>
        ClearRoll: Photo Gallery is a private photo and video gallery for
        Android, published by F7 Developer. This policy explains what the app
        can access, what it stores, what leaves your device, and why. It applies
        to the ClearRoll Android application and nothing else.
      </p>

      <h2>Summary</h2>
      <ul>
        <li>No account and no sign-in. Your photos, videos, and gallery index stay on your device.</li>
        <li>The app reads only the photos and videos you allow through Android media permissions. It does not upload your media to F7 Developer.</li>
        <li>Search, labels, quality scores, duplicate groups, and privacy suggestions are processed on the device.</li>
        <li>Vault files are encrypted locally with keys protected by the Android Keystore and unlocked by biometrics or a PIN.</li>
        <li>The free Play edition shows Google AdMob banner ads, optional rewarded videos, and occasional full-screen ads at natural breaks.</li>
        <li>You can remove ads permanently with a one-time purchase. Google Play processes the payment.</li>
      </ul>

      <h2>Photo and video access</h2>
      <p>ClearRoll asks for access to your photos and videos so it can show a gallery, search, compare, edit, clean up, and protect them. On Android 14 and newer you can grant full access or selected photos and videos only. The app rechecks access when it resumes, and you can change or revoke access in Android settings at any time. ClearRoll does not read your contacts, call logs, SMS messages, or unrelated documents.</p>

      <h2>What is stored on your device</h2>
      <ul>
        <li>Gallery index data such as media identifiers, revisions, recognized text, subject labels, quality scores, duplicate groups, and staging or review decisions.</li>
        <li>Preferences such as grid size, theme, sort order, onboarding progress, and privacy or consent choices made available by Google.</li>
        <li>Vault data, including encrypted original files, encrypted names and previews, and local keys protected by the Android Keystore.</li>
        <li>Export files you create, such as edited copies, compressed copies, shared copies, CSV files, and encrypted vault backups.</li>
      </ul>
      <p>Uninstalling ClearRoll removes local app data, including the vault. Exported files, shared copies, and any originals left in shared storage are not removed by uninstalling. You can clear local app data in Android settings.</p>

      <h2>On-device recognition</h2>
      <p>Text recognition, face detection, image labeling, quality checks, blur detection, and duplicate candidates run on your device. The Play edition uses Google Play services to provide some recognition models, which may be downloaded on first use and require a network connection for that first download. The offline edition bundles its models and has no internet permission. Google&apos;s ML Kit and Play services may process diagnostic and usage information as described in Google&apos;s own disclosures. ClearRoll does not send your photos or recognized text to F7 Developer.</p>

      <h2>Photo editor, sharing, and clean-up</h2>
      <p>The editor works locally. Save copy writes a new JPEG under Pictures/ClearRoll. Safe Share creates a re-encoded or remuxed copy and opens Android&apos;s share sheet only when you choose to share. Compression writes smaller copies and reports the measured difference. Deleting or emptying Trash follows Android&apos;s system trash and permission rules.</p>

      <h2>Vault and encrypted backups</h2>
      <p>Vault uses Tink AES-256-GCM-HKDF streaming encryption with a keyset protected by the Android Keystore. Names and previews are encrypted too. BiometricPrompt or a rate-limited PIN gates app access. This protects local files at rest and does not defend against a compromised operating system or app process. Public originals remain visible until a separate deletion request succeeds, and exporting or restoring a vault file makes a public copy. Portable backups are encrypted with a password of at least 12 characters that you choose and keep separately. F7 Developer cannot recover your vault or backup password.</p>

      <h2>Advertising</h2>
      <p>The free Play edition uses Google AdMob for a banner ad inside safe drawing insets above app navigation, optional rewarded videos that you choose to watch, and infrequent interstitial ads after successful bin cleanup or batch compression. There are no ads in the viewer or Vault. Google may process a device advertising identifier, approximate location derived from your connection, app interactions, and diagnostic information to deliver and measure ads, as described in Google&apos;s own privacy policy.</p>
      <p>Where required, Google&apos;s consent form is shown before ads are requested. You can revisit privacy choices in Settings where available, and you can reset or delete your advertising ID in Android settings. Buying the remove-ads product stops banner, interstitial, and rewarded ad placements.</p>

      <h2>Purchases</h2>
      <p>Remove Ads is a one-time in-app purchase handled entirely by Google Play Billing. Google processes the payment and keeps your payment details. ClearRoll receives only purchase status so it can apply ad-free access and restore that state after reinstalling with the same Google account. Refunds follow Google Play&apos;s refund policy.</p>

      <h2>Children</h2>
      <p>ClearRoll is a general-purpose photo and video utility. It has no chat, no user accounts, and no user-generated content sharing inside the app.</p>

      <h2>Changes</h2>
      <p>If this policy changes, the effective date above will change with it. Material changes will be reflected in the store listing before they apply.</p>

      <h2>Contact</h2>
      <p>Questions about privacy can go to <a href={`mailto:${supportEmail}`}>{supportEmail}</a> or through the <Link href="/contact/">contact page</Link>.</p>
    </article>
  );
}
