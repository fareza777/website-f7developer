import Link from "next/link";
import { supportEmail } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "ChromaFX Privacy",
  "How ChromaFX: 3D Green Screen VFX handles local rendering, exports, advertising, and the remove-ads purchase on Android.",
  "/privacy/chromafx/",
);

export default function ChromaFXPrivacyPage() {
  return (
    <article className="container legal-page">
      <h1>
        ChromaFX privacy<span>.</span>
      </h1>
      <p className="muted">Effective December 18, 2026</p>

      <p>
        ChromaFX: 3D Green Screen VFX is a mobile 3D visual-effects studio for
        Android, published by F7 Developer. This policy explains what the app
        stores, what leaves your device, and why. It applies to the ChromaFX
        Android application and nothing else.
      </p>

      <h2>Summary</h2>
      <ul>
        <li>
          No account, no sign-in, no location access, no contacts access, and
          no analytics SDK of our own.
        </li>
        <li>
          Rendering, chroma preview, customization, and export processing happen
          locally on your device.
        </li>
        <li>
          Your presets, favorites, export credits, achievements, and settings
          stay in local app storage. We do not run a server that holds them.
        </li>
        <li>
          The free app shows Google AdMob banner ads, optional rewarded ads,
          and occasional full-screen ads only after completed exports.
        </li>
        <li>
          You can remove banner and full-screen ads permanently with a one-time
          purchase. Google Play processes the payment.
        </li>
      </ul>

      <h2>What is stored on your device</h2>
      <ul>
        <li>
          Studio state such as selected visual effects, dual-layer combinations,
          chroma background mode, camera and quality choices, custom colors,
          favorites, achievements, export credits, reward progress, tutorial
          progress, and whether the remove-ads purchase was completed.
        </li>
        <li>
          Preferences such as appearance theme, mobile GPU quality, tactile UI
          clicks, haptic feedback, aspect ratio, export format, and privacy or
          consent choices made available by Google.
        </li>
        <li>
          Exported videos, PNG frames, and sprite sheets only when you choose
          Export. They are written to the device location shown by the app, such
          as Documents/ChromaFX, so your video editor or gallery can use them.
        </li>
      </ul>
      <p>
        Uninstalling ChromaFX removes local app data. Exported files that you
        intentionally saved outside the app remain under your control. There is
        nothing stored on a server of ours to delete, and studio progress does
        not sync between devices.
      </p>

      <h2>Advertising</h2>
      <p>
        The free version uses Google AdMob for a bottom banner, optional
        rewarded videos that you choose to watch for HD export credits or
        bonuses, and infrequent interstitial ads shown only after a completed
        export. Ads never appear while you are actively scrubbing or rendering
        an export. Google may process a device advertising identifier,
        approximate location derived from your connection, and app interaction
        data to deliver and measure ads, as described in Google&apos;s own
        privacy policy.
      </p>
      <p>
        Where required, Google&apos;s consent form is shown before ads are
        requested. You can revisit those choices from Settings → Ad privacy in
        the app. You can also reset or delete your advertising ID in Android
        settings.
      </p>
      <p>
        Buying the remove-ads product stops banner and interstitial requests.
        Optional rewarded videos can remain available as a choice, because you
        only see one when you ask for its bonus.
      </p>

      <h2>Purchases</h2>
      <p>
        Remove Ads is a one-time in-app purchase handled entirely by Google
        Play Billing. Google processes the payment and keeps your payment
        details. The app receives only a purchase confirmation so it can hide
        banner and full-screen ads, unlock unlimited HD exports, and restore
        that state after reinstalling with the same Google account. Refunds
        follow Google Play&apos;s refund policy.
      </p>

      <h2>Files, sharing, and support</h2>
      <p>
        Storage and file access are used only when you export or share a file.
        The share button opens Android&apos;s share sheet with the exported file
        or app link. ChromaFX does not read your contacts. The rating button
        opens Google Play. Both actions are optional and controlled by you.
      </p>

      <h2>Children</h2>
      <p>
        ChromaFX is not directed at children under 13. It has no chat, no user
        accounts, and no user-generated content sharing inside the app.
      </p>

      <h2>Changes</h2>
      <p>
        If this policy changes, the effective date above will change with it.
        Material changes will be reflected in the store listing before they
        apply.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy can go to{" "}
        <a href={`mailto:${supportEmail}`}>{supportEmail}</a> or through the{" "}
        <Link href="/contact/">contact page</Link>.
      </p>
    </article>
  );
}
