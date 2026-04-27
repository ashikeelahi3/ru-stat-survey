import { Metadata } from 'next'

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ pss?: string; pfas?: string }> }): Promise<Metadata> {
  const params = await searchParams
  const pss = params.pss || '0'
  const pfas = params.pfas || '0'

  return {
    title: 'Survey Results',
    description: `Stress Score: ${pss}/40 | Anxiety Score: ${pfas}/49 - View your complete assessment results.`,
    openGraph: {
      title: 'My Survey Results - RU Stat Survey',
      description: `Stress: ${pss}/40 | Anxiety: ${pfas}/49`,
      images: ['/icon.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'My Survey Results',
      description: `Stress: ${pss}/40 | Anxiety: ${pfas}/49`,
      images: ['/icon.png'],
    },
    robots: {
      index: false,
      follow: false,
    },
  }
}
