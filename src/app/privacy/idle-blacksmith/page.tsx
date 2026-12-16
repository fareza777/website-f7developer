import Link from "next/link";
import { supportEmail } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Idle Blacksmith Privacy",
  "How Idle Blacksmith: Town Tycoon handles local forge progress, advertising, and the remove-ads purchase on Android.",
  "/privacy/idle-blacksmith/",
);

export default function IdleBlacksmithPrivacyPage() {
  return (
    <article className="container legal-page">
      <h1>
        Idle Blacksmith privacy<span>.</span>
      </h1>
      <p className="muted">Effective December 16, 2026</p>

      <p>
        Idle Blacksmith: Town Tycoon is a portrait idle blacksmith game for
        Android, published by F7 Developer. This policy explains what the game
        stores, what leaves your device, and why. It applies to the Idle
        Blacksmith Android application and nothing else.
      </p>

      <h2>Summary</h2>
      <ul>
        <li>No account, no sign-in, no location access, and no analytics SDK of our own.</li>
        <li>
          Your forge progress, blueprints, artisan town, merchant fleet,
          mastery, rewards and settings stay on your device. We do not run a
          server that holds your save.
        </li>
        <li>
          The free game shows a menu banner and occasional full-screen ads from
          Google AdMob, plus optional rewarded videos you can choose to watch
          for heat, cargo, ore or offline-earnings bonuses.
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
          Save data: gold, ore, workshop levels, staff, blueprint sales and
          mastery, forge trial records, research, region progress, artisan town
          ranks, ship cargo and routes, commissions, achievements, rivets,
          renown seals, gifts and offline production.
        </li>
        <li>
          Preferences such as theme, sound effects, ambience, vibration,
          reduced visual effects, tutorial progress and whether the remove-ads
          purchase was completed.
        </li>
        <li>A local backup snapshot kept by the app so progress can recover after a restart.</li>
      </ul>
      <p>
        Uninstalling Idle Blacksmith removes this local data. There is nothing
        stored on a server of ours to delete, and progress does not sync between
        devices.
      </p>

      <h2>Advertising</h2>
      <p>
        The free version uses Google AdMob for a banner, an interstitial at
        natural breaks with a minimum interval, and optional rewarded videos
        that can double offline earnings, boost heat for five minutes, complete
        the current caravan or fill the ore depot only when you choose to watch
        them. Google may process a device advertising identifier, approximate
        location derived from your connection, and app interaction data to
        deliver and measure ads, as described in Google&apos;s own privacy
        policy. Ad consent choices are available in the game&apos;s privacy
        options, and you can reset or delete your advertising ID in Android
        settings.
      </p>
      <p>
        Buying the remove-ads product stops banner and interstitial requests.
        Optional rewarded videos can stay available as a choice, because you
        only see one when you ask for its bonus.
      </p>

      <h2>Purchases</h2>
      <p>
        Remove Ads is a one-time in-app purchase handled entirely by Google Play
        Billing. Google processes the payment and keeps your payment details.
        The game receives only a purchase confirmation so it can hide ads and
        restore that state after reinstalling with the same Google account.
        Refunds follow Google Play&apos;s refund policy.
      </p>

      <h2>Sharing and support</h2>
      <p>
        The share button opens Android&apos;s share sheet with a link to the
        game. Idle Blacksmith does not read your contacts. The rating button
        opens Google Play. Both actions are optional and controlled by you.
      </p>

      <h2>Children</h2>
      <p>
        Idle Blacksmith is not directed at children under 13. It has no chat,
        no user accounts, and no user-generated content sharing.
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
