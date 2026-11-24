import type { Metadata } from "next";
import Link from "next/link";
import Prose, { supportEmail } from "@/components/Prose";

export const metadata: Metadata = {
  title: "Nightlog Support - AZE Apps",
  description: "Help with recording, Premium, restoring purchases and your data in Nightlog.",
};

const sections: { title: string; items: { q: string; a: React.ReactNode }[] }[] = [
  {
    title: "Recording",
    items: [
      {
        q: "How do I get a good recording?",
        a: "Plug in your iPhone, put it on the nightstand within about an arm's length of your head, and tap Start. You can lock the phone. Nightlog keeps recording until you tap Stop or until the morning time you set.",
      },
      {
        q: "Will it drain my battery or fill my storage?",
        a: "Keep the phone plugged in overnight. A night uses about 100 MB. Whole-night recordings are deleted after the number of days you choose in Settings › Keep whole nights. Moments and their clips are kept.",
      },
      {
        q: "A phone call or alarm interrupted my night.",
        a: "Nightlog picks up again by itself after a call or alarm, usually within about 15 seconds.",
      },
      {
        q: "It keeps showing my AC or fan.",
        a: "Answer a few of those moments in the morning. Nightlog learns your room's sounds and hides them once it recognises them reliably. You can switch this off in Settings › Hide AC and room hum.",
      },
    ],
  },
  {
    title: "Premium",
    items: [
      {
        q: "What's free and what's Premium?",
        a: "Free: recording every night, the morning summary, and the first 3 sounds of each night to play. Your first full night (3 hours or more) is completely unlocked. Premium: every moment of every night, the full-night player, Compare nights and Insights.",
      },
      {
        q: "How does the free trial work?",
        a: "The yearly plan starts with 7 days free. We remind you 2 days before it ends. If you cancel before the trial ends, you aren't charged.",
      },
      {
        q: "How do I cancel?",
        a: "In Nightlog, go to Settings › Manage subscription. Or on your iPhone, open Settings, tap your name, then Subscriptions › Nightlog. Premium stays on until the end of the period you've paid for.",
      },
      {
        q: "I bought Premium but it's locked.",
        a: "Open Settings in Nightlog and tap Restore purchases. Make sure you're signed in with the same Apple Account you used to buy it.",
      },
      {
        q: "Can I get a refund?",
        a: (
          <>
            Apple handles payments and refunds. Request one at{" "}
            <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
          </>
        ),
      },
    ],
  },
  {
    title: "Your data",
    items: [
      {
        q: "Is my audio uploaded anywhere?",
        a: (
          <>
            No. Everything is recorded and analysed on your iPhone. Read the{" "}
            <Link href="/nightlog/privacy">Privacy Policy</Link>.
          </>
        ),
      },
      {
        q: "How do I delete my recordings?",
        a: "Open a night and choose Delete night, or delete everything at once in Settings › Delete everything.",
      },
      {
        q: "Does Nightlog diagnose sleep apnea or other conditions?",
        a: "No. Nightlog helps you hear what happens during your night. It isn't a medical device. If you're worried about your sleep or breathing, talk to a doctor. Your clips can help that conversation.",
      },
    ],
  },
];

export default function NightlogSupport() {
  return (
    <Prose>
      <Link href="/nightlog" className="text-sm font-semibold no-underline">Nightlog</Link>
      <h1>Support</h1>
      <p className="text-navy/60">Need a hand? Most answers are below. If not, write to us.</p>

      <div className="bg-white rounded-2xl border border-navy/10 p-6 my-8">
        <p className="mb-1">
          <strong>Email:</strong> <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
        </p>
        <p className="mb-0 text-navy/50 text-base">We usually reply within 2 business days.</p>
      </div>

      {sections.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          {s.items.map((item) => (
            <details key={item.q} className="border-b border-navy/10 py-4 group">
              <summary className="cursor-pointer font-semibold text-navy list-none flex justify-between gap-4">
                {item.q}
                <span className="text-navy/40 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 mb-0">{item.a}</p>
            </details>
          ))}
        </section>
      ))}

      <p className="mt-12 text-base text-navy/60">
        <Link href="/nightlog/privacy">Privacy Policy</Link> ·{" "}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Terms of Use</a>
      </p>
    </Prose>
  );
}
