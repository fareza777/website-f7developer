import Link from "next/link";
import { supportEmail } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Fix Harbor Privacy",
  "How Fix Harbor: Gadget Repair 3D handles local repair progress, advertising, and the remove-ads purchase on Android.",
  "/privacy/fix-harbor/",
);

export default function FixHarborPrivacyPage() {
  return (
    <article className="container legal-page">
      <h1>
        Fix Harbor privacy<span>.</span>
      </h1>
      <p className="muted">Effective December 16, 2026</p>

      <p>
        Fix Harbor: Gadget Repair 3D is a portrait repair game for Android,
        published by F7 Developer. This policy explains what the game stores,
        what leaves your device, and why. It applies to the Fix Harbor Android
        application and nothing else.
      </p>

      <h2>Summary</h2>
      <ul>
        <li>No account, no sign-in, no location access, and no analytics SDK of our own.</li>
        <li>
          Your repair progress, contracts, coins, rewards, puzzle scores, settings
          and showroom choices stay on your device. We do not run a server that
          holds your save.
        </li>
        <li>
          The free game shows a menu banner and occasional full-screen ads from
          Google AdMob, plus optional rewarded videos you can choose to watch for
          a completion or offline-income bonus.
        </li>
        <li>
          You can remove banners and full-screen ads permanently with a one-time
          purchase. Google Play processes the payment.
        </li>
        <li>The game is playable offline after installation.</li>
      </ul>

      <h2>What is stored on your device</h2>
      <ul>
        <li>
          Save data: repair progress, completed orders, contracts, coins, stars,
          weekly gifts, dock upgrades, badges, tool upgrades, paint and workshop
          choices, Signal Run scores and offline-income progress.
        </li>
        <li>
          Preferences such as theme, sound effects, ocean ambience, vibration,
          reduced motion and whether the remove-ads purchase was completed.
        </li>
        <li>A local backup snapshot kept by the app so progress can recover after a restart.</li>
      </ul>
      <p>
        Uninstalling Fix Harbor removes this local data. There is nothing stored
        on a server of ours to delete, and progress does not sync between devices.
      </p>

      <h2>Advertising</h2>
      <p>
        The free version uses Google AdMob for a menu banner, an interstitial at
        natural breaks with a minimum interval, and optional rewarded videos that
        can double a completed job&apos;s pay or your offline earnings only when
        you choose to watch them. Google may process a device advertising
        identifier, approximate location derived from your connection, and app
        interaction data to deliver and measure ads, as described in Google&apos;s
        own privacy policy. Ad consent choices are available in the game&apos;s
        privacy options, and you can reset or delete your advertising ID in
        Android settings.
      </p>
      <p>
        Buying the remove-ads product stops banner and interstitial requests.
        Optional bonuses can then be claimed without watching a video.
      </p>

      <h2>Purchases</h2>
      <p>
        Remove Ads is a one-time in-app purchase handled entirely by Google Play
        Billing. Google processes the payment and keeps your payment details. The
        game receives only a purchase confirmation so it can hide ads and restore
        that state after reinstalling with the same Google account. Refunds follow
        Google Play&apos;s refund policy.
      </p>

      <h2>Sharing and support</h2>
      <p>
        The share button opens Android&apos;s share sheet with a link to the game.
        Fix Harbor does not read your contacts. The rating button opens Google
        Play. Both actions are optional and controlled by you.
      </p>

      <h2>Children</h2>
      <p>
        Fix Harbor is not directed at children under 13. It has no chat, no user
        accounts, and no user-generated content sharing.
      </p>

      <h2>Changes</h2>
      <p>
        If this policy changes, the effective date above will change with it.
        Material changes will be reflected in the store listing before they apply.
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
