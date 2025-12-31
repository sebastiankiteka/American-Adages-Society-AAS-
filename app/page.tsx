import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-cream to-soft-gray py-20 px-4 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 text-charcoal">
              American Adages Society
            </h1>
            <p className="text-2xl md:text-3xl text-bronze font-serif italic">
              Big Wisdom, small sentences.
            </p>
          </div>
          <p className="text-lg md:text-xl text-charcoal-light max-w-2xl mx-auto leading-relaxed">
            The American Adages Society explores the timeless wisdom within language, 
            preserving and interpreting adages as cultural artifacts.
          </p>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-charcoal">
            Explore Our Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link 
              href="/archive" 
              className="bg-soft-gray p-8 rounded-lg hover:shadow-lg transition-shadow border border-transparent hover:border-bronze group"
            >
              <h3 className="text-2xl font-bold mb-3 text-charcoal group-hover:text-bronze">
                The Archive
              </h3>
              <p className="text-charcoal-light">
                Browse our searchable dictionary of adages, each with definitions, 
                origins, and cultural context.
              </p>
            </Link>

            <Link 
              href="/blog" 
              className="bg-soft-gray p-8 rounded-lg hover:shadow-lg transition-shadow border border-transparent hover:border-bronze group"
            >
              <h3 className="text-2xl font-bold mb-3 text-charcoal group-hover:text-bronze">
                Blog & Announcements
              </h3>
              <p className="text-charcoal-light">
                Read updates on our programs, initiatives, and reflections on 
                language and culture.
              </p>
            </Link>

            <Link 
              href="/events" 
              className="bg-soft-gray p-8 rounded-lg hover:shadow-lg transition-shadow border border-transparent hover:border-bronze group"
            >
              <h3 className="text-2xl font-bold mb-3 text-charcoal group-hover:text-bronze">
                Events & Calendar
              </h3>
              <p className="text-charcoal-light">
                Join our discussions, workshops, and guest speaker events. 
                Sync with your calendar.
              </p>
            </Link>

            <Link 
              href="/about" 
              className="bg-soft-gray p-8 rounded-lg hover:shadow-lg transition-shadow border border-transparent hover:border-bronze group"
            >
              <h3 className="text-2xl font-bold mb-3 text-charcoal group-hover:text-bronze">
                About Us
              </h3>
              <p className="text-charcoal-light">
                Learn about our mission, vision, and the team leading the 
                American Adages Society.
              </p>
            </Link>

            <Link 
              href="/agenda" 
              className="bg-soft-gray p-8 rounded-lg hover:shadow-lg transition-shadow border border-transparent hover:border-bronze group"
            >
              <h3 className="text-2xl font-bold mb-3 text-charcoal group-hover:text-bronze">
                Agenda & Growth
              </h3>
              <p className="text-charcoal-light">
                Discover our goals, long-term vision, and how you can help 
                us make an impact.
              </p>
            </Link>

            <Link 
              href="/get-involved" 
              className="bg-soft-gray p-8 rounded-lg hover:shadow-lg transition-shadow border border-transparent hover:border-bronze group"
            >
              <h3 className="text-2xl font-bold mb-3 text-charcoal group-hover:text-bronze">
                Get Involved
              </h3>
              <p className="text-charcoal-light">
                Volunteer, join our mailing list, or partner with us. 
                Find answers to common questions.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 px-4 bg-cream">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-charcoal">
            Our Mission
          </h2>
          <div className="prose prose-lg max-w-none text-charcoal-light">
            <p className="text-lg leading-relaxed mb-4">
              The American Adages Society is dedicated to preserving, interpreting, 
              and celebrating the wisdom embedded in our language. We believe that 
              adages—those concise expressions of truth passed down through generations—are 
              more than mere sayings; they are cultural artifacts that reflect our values, 
              history, and collective wisdom.
            </p>
            <p className="text-lg leading-relaxed">
              Through research, discussion, and creative exploration, we seek to understand 
              how these timeless phrases continue to shape our thinking and guide our actions 
              in the modern world.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

