import Link from "next/link";
import { supportEmail } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "FitForm 3D Privacy",
  "How FitForm 3D: Gym & Workout handles training data, camera analysis, Health Connect, advertising, and the remove-ads purchase on Android.",
  "/privacy/fitform-3d/",
);

export default function FitFormPrivacyPage() {
  return (
    <article className="container legal-page">
      <h1>
        FitForm 3D privacy<span>.</span>
      </h1>
      <p className="muted">Effective December 29, 2026</p>

      <p>
        FitForm 3D: Gym &amp; Workout is an exercise studio and training log for
        Android, published by F7 Developer. This policy explains what the app
        stores, what leaves your device, and why. It applies to the FitForm 3D
        Android application, including its optional Wear OS companion, and
        nothing else.
      </p>

      <h2>Summary</h2>
      <ul>
        <li>No account and no sign-in. Your training data stays on your device.</li>
        <li>Camera analysis is optional and processes joint positions on the device. It does not save or share camera images.</li>
        <li>Health Connect export is optional, write-only for exercise records, and only runs when you confirm it.</li>
        <li>The free app shows Google AdMob banner ads, optional rewarded videos, and occasional full-screen ads at natural breaks.</li>
        <li>You can remove banner, full-screen, and rewarded ads permanently with a one-time purchase. Google Play processes the payment.</li>
      </ul>

      <h2>What is stored on your device</h2>
      <ul>
        <li>Training data such as your goal, experience level, preferences, favorites, routines, recorded sets, weights, reps, workout dates, rest timer, and rewards.</li>
        <li>Progress data such as training history, personal records, weekly streaks, monthly goals, milestones, and workout summaries.</li>
        <li>App preferences such as theme, language, sound and haptics, widget and notification settings, and whether the remove-ads purchase was completed.</li>
      </ul>
      <p>The app does not upload your training history to F7 Developer or pass your logged sets to the advertising service. Uninstalling FitForm 3D removes local app data, and you can clear local data in Android settings.</p>

      <h2>Camera analysis</h2>
      <p>Camera analysis is optional and starts only when you choose it under Training tools. It uses the camera while the analysis screen is active to estimate body segments and joint angles on the device with a bundled ML Kit pose detector. FitForm 3D does not save, upload, or share camera images or pose history, and it does not display facial landmarks. Stopping analysis or leaving the screen releases the camera. You can revoke camera access in Android permissions. Google&apos;s ML Kit may process diagnostic and usage information as described in Google&apos;s ML Kit disclosures.</p>

      <h2>Health Connect</h2>
      <p>On Android 14 or newer, you can choose to save an individual workout title and time interval to Health Connect from its workout summary. FitForm 3D requests exercise write access only. It does not read your Health Connect history and does not use Health Connect data for advertising. You control access and removal of exported records through Health Connect. Deleting the app does not delete records you already saved to Health Connect.</p>

      <h2>Wear OS, notifications, and widget</h2>
      <p>The optional Wear OS companion receives current set counts, session start, and the rest deadline through the Wear data layer and can send commands to skip or extend a rest interval. You can disable watch sync in Settings. The optional workout notification and home screen widget display training progress; other people with access to your device may see these surfaces.</p>

      <h2>Advertising</h2>
      <p>The free version uses Google AdMob for a banner ad on the Workouts screen, optional rewarded videos that you choose to watch for a bonus routine, and infrequent interstitial ads shown only at natural breaks after completed workouts. Google may process a device advertising identifier, approximate location derived from your connection, app interactions, advertising activity, and diagnostic information to deliver and measure ads and prevent fraud, as described in Google&apos;s own privacy policy.</p>
      <p>Where required, Google&apos;s consent form is shown before ads are requested. You can revisit privacy choices in Settings where available, and you can reset or delete your advertising ID in Android settings. Buying the remove-ads product stops banner, interstitial, and rewarded ad placements.</p>

      <h2>Purchases</h2>
      <p>Remove Ads is a one-time in-app purchase handled entirely by Google Play Billing. Google processes the payment and keeps your payment details. The app receives only purchase status so it can apply ad-free access and restore that state after reinstalling with the same Google account. Purchase state is excluded from backups. Refunds follow Google Play&apos;s refund policy.</p>

      <h2>Exports, backups, and sharing</h2>
      <p>CSV files may contain exercise notes. Exported routines include their titles, exercises, and targets, and a shared summary contains selected workout statistics. A JSON backup contains your training history and settings in readable form. You choose where these files are saved or shared; a cloud storage provider you select may transfer and retain them under its own terms. Importing a backup replaces local training data. Delete any exported copies separately. Sharing the app sends only the Play listing link and does not attach training records.</p>

      <h2>Children</h2>
      <p>FitForm 3D is a general fitness and exercise demonstration app. It has no chat, no user accounts, and no user-generated content sharing inside the app.</p>

      <h2>Health disclaimer</h2>
      <p>FitForm 3D provides general fitness demonstrations. The animations and muscle highlights are estimates. It is not a medical device and does not diagnose, treat, cure, or prevent medical conditions. Consult a qualified professional for medical advice.</p>

      <h2>Changes</h2>
      <p>If this policy changes, the effective date above will change with it. Material changes will be reflected in the store listing before they apply.</p>

      <h2>Contact</h2>
      <p>Questions about privacy can go to <a href={`mailto:${supportEmail}`}>{supportEmail}</a> or through the <Link href="/contact/">contact page</Link>.</p>
    </article>
  );
}
