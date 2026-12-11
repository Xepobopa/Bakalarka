import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import DataLabApp from '@/components/DataLabApp';
import { ALGORITHMS, parseRoute, TABS } from '@/lib/routes';

// Validate the full route before streaming so invalid URLs retain a 404 status.
export const instant = false;

export function generateStaticParams() {
  
  const paths: string[][] = [[], ['teachers'], ['teachers', 'caesar'], ['teachers', 'vigenere']];
  for (const [module, levels] of Object.entries(ALGORITHMS)) {
    paths.push(['modules', module]);
    for (const algorithm of Object.values(levels)) {
      paths.push(['modules', module, algorithm]);
      for (const tab of TABS) paths.push(['modules', module, algorithm, tab]);
    }
  }
  return paths.map((path) => ({ path }));
}

export default async function Page({ params }: PageProps<'/[[...path]]'>) {
  const { path = [] } = await params;
  if (!parseRoute(`/${path.join('/')}`)) notFound();
  return <Suspense fallback={null}><DataLabApp /></Suspense>;
}
