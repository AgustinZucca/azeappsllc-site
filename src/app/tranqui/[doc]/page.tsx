import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TranquiLegalPage from "@/components/TranquiLegalPage";
import { getTranquiLegalDoc, tranquiLegalSlugs } from "@/lib/tranquiLegal";

export const dynamicParams = false;

export function generateStaticParams() {
  return tranquiLegalSlugs("en").map((doc) => ({ doc }));
}

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const doc = getTranquiLegalDoc("en", (await params).doc);
  if (!doc) return {};
  return { title: doc.seoTitle, description: doc.seoDescription };
}

export default async function Page({ params }: { params: Promise<{ doc: string }> }) {
  const doc = getTranquiLegalDoc("en", (await params).doc);
  if (!doc) notFound();
  return <TranquiLegalPage doc={doc} locale="en" />;
}
