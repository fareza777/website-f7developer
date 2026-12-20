import Link from "next/link";
import { supportEmail } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Bastion Core Privacy",
  "How Bastion Core: Idle Defense handles local game progress, advertising, and the remove-ads purchase on Android.",
  "/privacy/bastion-core/",
);

export default function BastionCorePrivacyPage() {
  return (
    <article className="container legal-page">
      <h1>
        Bastion Core privacy<span>.</span>
      </h1>
      <p className="muted">Effective December 20, 2026</p>

      <p>
        Bastion Core: Idle Defense is a portrait idle fortress-defense game for
        Android, published by F7 Developer. This policy explains what the game
        stores, what leaves your device, and why. It applies to the Bastion
        Core Android application and nothing else.
      </p>

      <h2>Summary</h2>
      <ul>
        <li>
          No account, no sign-in, no location access, no contacts access, and
          no analytics SDK of our own.
        </li>
        <li>
          Battles, upgrades, research timers, rewards, and settings run on your
          device and are stored in local app storage.
        </li>
        <li>
          We do not run a server that holds your save. Your progress does not
          sync between devices.
        </li>
        <li>
          The free game shows Google AdMob banner ads, optional rewarded videos
          you choose to watch for in-game bonuses, and occasional full-screen
          ads only at natural breaks between runs.
        </li>
        <li>
          You can remove banner and full-screen ads permanently with a one-time
          purchase. Google Play processes the payment.
        </li>
      </ul>

      <h2>What is stored on your device</h2>
      <ul>
        <li>
          Game progress such as wave and run progress, cash, coins,
          blueprints, fortress tier, permanent workshop upgrades, in-run
          upgrades, super weapons, orbiting drones, selected targeting mode,
          active perks, bounties, and battle statistics.
        </li>
        <li>
          Research and reward state such as offline Lab research timers,
          Chrono boosts, offline coin vault progress, daily reward streaks,
          achievements, supply pod rewards, and whether the remove-ads purchase
          was completed.
        </li>
        <li>
          Preferences such as appearance theme, sound and vibration choices,
          onboarding progress, and privacy or consent choices made available by
          Google.
        </li>
      </ul>
      <p>
        Uninstalling Bastion Core removes local app data. There is nothing
        stored on a server of ours to delete, and game progress does not sync
        between devices.
      </p>

      <h2>Advertising</h2>
      <p>
        The free version uses Google AdMob for a bottom banner, optional
        rewarded videos that you choose to watch for bonuses such as a second
        wind, doubled coins, or faster research, and infrequent interstitial
        ads shown only at natural breaks between runs. Ads never interrupt an
        active battle, and full-screen ads use a cooldown so they do not appear
        after every run. Google may process a device advertising identifier,
        approximate location derived from your connection, and app interaction
        data to deliver and measure ads, as described in Google&apos;s own
        privacy policy.
      </p>
      <p>
        Where required, Google&apos;s consent form is shown before ads are
        requested. You can reset or delete your advertising ID in Android
        settings.
      </p>
      <p>
        Buying the remove-ads product stops banner and interstitial requests.
        Reward bonuses such as doubled coins, Second Wind, and instant Lab
        speed-ups then become available in the game without watching a rewarded
        video.
      </p>

      <h2>Purchases</h2>
      <p>
        Remove Ads is a one-time in-app purchase handled entirely by Google Play
        Billing. Google processes the payment and keeps your payment details.
        The game receives only a purchase confirmation so it can hide banner
        and full-screen ads, grant the included reward bonuses, and restore
        that state after reinstalling with the same Google account. Refunds
        follow Google Play&apos;s refund policy.
      </p>

      <h2>Sharing and support</h2>
      <p>
        The share button opens Android&apos;s share sheet with a short message
        about your best wave and a link to the game. The rating button opens
        Google Play. Both actions are optional and controlled by you. Bastion
        Core does not read your contacts, photos, or files.
      </p>

      <h2>Children</h2>
      <p>
        Bastion Core is not directed at children under 13. It has no chat, no
        user accounts, and no user-generated content sharing inside the game.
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
