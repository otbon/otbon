import type { Metadata } from 'next';
import { getTemplate, TEMPLATES } from '@/templates';

export const dynamicParams = false;
export const generateStaticParams = () => TEMPLATES.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: `${getTemplate((await params).slug)?.name} 템플릿 · 옷본`, robots: { index: false } };
}

export default async function Preview({ params }: { params: Promise<{ slug: string }> }) {
  const { Component } = getTemplate((await params).slug)!;
  return <Component />;
}
