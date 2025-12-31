// Placeholder for individual blog post pages
export default function BlogPost({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-cream py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <a 
          href="/blog"
          className="text-bronze hover:text-bronze/80 mb-6 inline-block"
        >
          ← Back to Blog
        </a>
        
        <article className="bg-white p-8 md:p-12 rounded-lg shadow-sm border border-soft-gray">
          <h1 className="text-4xl font-bold font-serif mb-6 text-charcoal">
            Blog Post Detail
          </h1>
          <p className="text-charcoal-light">
            This page would display the full blog post content for ID: {params.id}
          </p>
        </article>
      </div>
    </div>
  )
}

