export default function StructuredData() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ResearchProject',
    name: 'Financial Anxiety & Stress Survey',
    description: 'A research questionnaire on financial anxiety and perceived stress among university students',
    author: {
      '@type': 'Organization',
      name: 'Department of Statistics, Rajshahi University',
    },
    about: ['Financial Anxiety', 'Perceived Stress', 'University Students', 'Mental Health'],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
