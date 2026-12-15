import Link from "next/link";
import { supportEmail } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Squishy Drops Privacy",
  "How Squishy Drops: Unboxing ASMR handles your local collection, advertising, and the remove-ads purchase on Android.",
  "/privacy/squishy-drops/",
);

export default function SquishyDropsPrivacyPage() {
  return (
    <article className="container legal-page">
      <h1>
        Squishy Drops privacy<span>.</span>
      </h1>
      <p className="muted">Effective December 15, 2026</p>

      <p>
        Squishy Drops: Unboxing ASMR is a portrait collection game for Android,
        published by F7 Developer. This policy explains what the game stores,
        what leaves your device, and why. It applies to the Squishy Drops
        Android application and nothing else.
      </p>

      <h2>Summary</h2>
      <ul>
        <li>No account, no sign-in, no location access, and no analytics SDK of our own.</li>
        <li>
          Your squishy collection, stars, charms, recipes, world arrangements
          and settings stay on your device. We do not run a server that holds
          your save.
        </li>
        <li>
          The free game shows a menu banner and occasional full-screen ads from
          Google AdMob, plus optional rewarded videos you can choose to watch
          for an extra box and bonus stars.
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
          Save data: owned toys, duplicates, stars, charms, capsule progress,
          quest progress, Lab materials and recipes, festival tokens, rewards
          and custom toy names or accessories.
        </li>
        <li>
          Preferences such as sound effects, ambient sound, vibration, reduced
          motion, Zen mode, world arrangements and whether the remove-ads
          purchase was completed.
        </li>
        <li>A local backup snapshot kept by the app so progress can recover after a restart.</li>
      </ul>
      <p>
        Uninstalling Squishy Drops removes this local data. There is nothing
        stored on a server of ours to delete, and progress does not sync between
        devices.
      </p>

      <h2>Advertising</h2>
      <p>
        The free version uses Google AdMob for a menu banner, an interstitial at
        natural breaks with a minimum interval, and optional rewarded videos
        that grant an extra box and bonus stars only when you choose to watch
        them. Google may process a device advertising identifier, approximate
        location derived from your connection, and app interaction data to
        deliver and measure ads, as described in Google&apos;s own privacy
        policy. Ad consent choices are available in the game&apos;s privacy
        options, and you can reset or delete your advertising ID in Android
        settings.
      </p>
      <p>
        Buying the remove-ads product stops banner and interstitial requests.
        The optional rewarded video can stay available as a choice, because you
        only see it when you ask for the bonus.
      </p>

      <h2>Purchases</h2>
      <p>
        Remove Ads is a one-time in-app purchase handled entirely by Google Play
        Billing. Google processes the payment and keeps your payment details. The
        game receives only a purchase confirmation so it can hide ads and restore
        that state after reinstalling with the same Google account. Refunds follow
        Google Play&apos;s refund policy.
      </p>

      <h2>Children</h2>
      <p>
        Squishy Drops is not directed at children under 13. It has no chat, no
        user accounts, and no user-generated content sharing.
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
