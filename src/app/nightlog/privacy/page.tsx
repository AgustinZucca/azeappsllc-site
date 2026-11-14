import type { Metadata } from "next";
import Link from "next/link";
import Prose, { supportEmail } from "@/components/Prose";

export const metadata: Metadata = {
  title: "Nightlog Privacy Policy - AZE Apps",
  description: "Nightlog keeps your recordings on your iPhone. We don't collect your data.",
};

export default function NightlogPrivacy() {
  return (
    <Prose>
      <Link href="/nightlog" className="text-sm font-semibold no-underline">Nightlog</Link>
      <h1>Privacy Policy</h1>
      <p className="text-navy/50 text-base">Effective November 13, 2026</p>

      <div className="bg-white rounded-2xl border border-navy/10 p-6 my-8">
        <p className="mb-0">
          <strong>The short version:</strong> Nightlog records and analyses sound on your iPhone, and that&apos;s
          where it stays. We don&apos;t collect your recordings or any other data, we don&apos;t use analytics or ads,
          and we don&apos;t track you.
        </p>
      </div>

      <p>
        This policy explains how the Nightlog app (&quot;Nightlog&quot;, &quot;the app&quot;), made by Aze Apps LLC
        (&quot;we&quot;, &quot;us&quot;), handles your information.
      </p>

      <h2>What we collect</h2>
      <p>
        Nothing. Nightlog has no accounts and no servers that receive your data. There is no analytics, advertising or
        tracking code in the app, and we don&apos;t sell or share any information about you.
      </p>

      <h2>What stays on your iPhone</h2>
      <ul>
        <li>
          <strong>Sound recordings.</strong> Nightlog uses the microphone only after you tap Start, and stops when you
          tap Stop or at the morning time you set. The sound is analysed on your iPhone to find moments such as
          snoring, talking or a noisy AC.
        </li>
        <li>
          <strong>Your nights.</strong> Moments, short sound clips of them, your answers about them, notes about the
          room (for example &quot;AC on&quot;) and your settings.
        </li>
      </ul>
      <p>
        Whole-night recordings are deleted automatically after the number of days you choose in Settings (3, 7 or 30
        days, or kept until you delete them). Moments and their short clips are kept until you delete them. Recordings
        are excluded from iCloud and computer backups.
      </p>

      <h2>People nearby</h2>
      <p>
        Nightlog can pick up any sound in the room, including a partner or other people. Please let them know
        you&apos;re using it.
      </p>

      <h2>Sharing</h2>
      <p>
        Audio or data leaves your iPhone only when you choose to share it, for example by sending a clip to someone or
        exporting your nights. It goes only where you send it.
      </p>

      <h2>Purchases</h2>
      <p>
        Subscriptions are handled by Apple. We never see your name, Apple Account or payment details. The app asks
        Apple, on your iPhone, whether you have an active subscription.
      </p>
      <p>
        To make sure the free night is given only once, the app saves a small note in your iCloud Keychain that the
        free night has been used and when. It contains no recordings or personal details. Apple syncs it to your other
        devices if iCloud Keychain is on.
      </p>

      <h2>Notifications</h2>
      <p>Bedtime and trial reminders are scheduled on your iPhone. They are not sent through our servers.</p>

      <h2>Crash reports</h2>
      <p>
        If you&apos;ve chosen to share analytics with app developers in your iPhone&apos;s settings, Apple may send us
        anonymous crash reports. They never include your recordings.
      </p>

      <h2>Deleting your data</h2>
      <p>
        Delete a single night from its screen in the app, or everything at once in Settings › Delete everything.
        Deleting the app also deletes all of its data. The free-night note in iCloud Keychain stays, so the free night
        can&apos;t be used twice.
      </p>

      <h2>Children</h2>
      <p>Nightlog is not directed to children under 13, and we don&apos;t knowingly collect information from anyone.</p>

      <h2>Not medical advice</h2>
      <p>
        Nightlog helps you hear what happens in your night. It doesn&apos;t diagnose or treat any condition. If
        you&apos;re worried about your sleep or breathing, talk to a doctor. You can play them your clips.
      </p>

      <h2>Changes</h2>
      <p>If this policy changes, we&apos;ll update this page and the date at the top.</p>

      <h2>Contact</h2>
      <p>
        Questions: <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
      </p>
    </Prose>
  );
}
