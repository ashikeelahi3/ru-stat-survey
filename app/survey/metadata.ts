import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Take Survey',
  description: 'Participate in our research on financial anxiety and perceived stress among university students.',
  metadataBase: new URL('https://pss-pfas.pro.bd'),
  openGraph: {
    url: 'https://pss-pfas.pro.bd/survey',
  },
  robots: {
    index: true,
    follow: true,
  },
}
