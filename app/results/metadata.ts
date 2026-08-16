import { Metadata } from 'next'

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ pss?: string; pfas?: string }> }): Promise<Metadata> {
  const params = await searchParams
  const pss = params.pss || '0'
  const pfas = params.pfas || '0'

  return {
    title: 'Survey Results',
    description: `Stress Score: ${pss}/40 | Anxiety Score: ${pfas}/49 - View your complete assessment results.`,
    metadataBase: new URL('https://pss-pfas.pro.bd'),
    openGraph: {
      url: 'https://pss-pfas.pro.bd/results',
      title: 'My Survey Results - RU Stat Survey',
      description: `Stress: ${pss}/40 | Anxiety: ${pfas}/49`,
      images: [{
        url: 'https://pss-pfas.pro.bd/icon.png',
        width: 1200,
        height: 630,
        alt: 'Survey Results',
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'My Survey Results',
      description: `Stress: ${pss}/40 | Anxiety: ${pfas}/49`,
      images: ['https://pss-pfas.pro.bd/icon.png'],
    },
    robots: {
      index: false,
      follow: false,
    },
  }
}
