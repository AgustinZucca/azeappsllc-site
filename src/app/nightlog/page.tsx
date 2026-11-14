import type { Metadata } from "next";
import Link from "next/link";
import Prose from "@/components/Prose";

export const metadata: Metadata = {
  title: "Nightlog - AZE Apps",
  description: "Hear what happened in your night. Everything stays on your iPhone.",
};

export default function Nightlog() {
  return (
    <Prose>
      <h1>Nightlog</h1>
      <p>
        Hear what happened in your night: snoring, talking, a noisy AC. Then test what helps. Everything stays on your
        iPhone.
      </p>
      <div className="bg-white rounded-2xl border border-navy/10 p-6 my-8 flex gap-6">
        <Link href="/nightlog/support">Support</Link>
        <Link href="/nightlog/privacy">Privacy Policy</Link>
      </div>
    </Prose>
  );
}
