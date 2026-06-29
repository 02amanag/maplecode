import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllPageSlugs, getPage } from "@/lib/content";
import PageTemplate from "@/components/templates/PageTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPageSlugs().map((slug) => ({ slug }));
}

function cleanTitle(raw: string, fallback: string) {
  const t = raw.replace(/\s*[-|]\s*(Maplecode|Seasia(\s+Infotech)?)\s*$/i, "").trim();
  return t || fallback;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  return {
    title: cleanTitle(page.metaTitle, page.title),
    description: page.description,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title: cleanTitle(page.metaTitle, page.title),
      description: page.description,
      url: `/${slug}`,
      images: page.ogImage ? [page.ogImage] : undefined,
    },
  };
}

export default async function MarketingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();
  return <PageTemplate page={page} />;
}
