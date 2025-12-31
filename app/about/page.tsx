interface LeadershipMember {
  name: string
  role: string
  bio: string
}

const leadership: LeadershipMember[] = [
  {
    name: 'Alex Johnson',
    role: 'President',
    bio: 'Alex is a senior studying English and Philosophy, passionate about preserving linguistic heritage and exploring how language shapes thought.',
  },
  {
    name: 'Jordan Martinez',
    role: 'Vice President',
    bio: 'Jordan brings expertise in cultural studies and event planning, helping organize our monthly discussions and workshops.',
  },
  {
    name: 'Taylor Chen',
    role: 'Treasurer',
    bio: 'Taylor manages our finances and partnerships, ensuring the society can continue its mission of preserving and sharing adages.',
  },
  {
    name: 'Morgan Williams',
    role: 'Secretary',
    bio: 'Morgan documents our meetings, maintains our archive, and helps coordinate communication across the organization.',
  },
]

export default function About() {
  return (
    <div className="min-h-screen bg-cream py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Mission & Vision */}
        <section className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center text-charcoal">
            About Us
          </h1>
          
          <div className="bg-white p-8 md:p-12 rounded-lg shadow-sm border border-soft-gray mb-8">
            <h2 className="text-3xl font-bold font-serif mb-6 text-charcoal">
              Our Mission
            </h2>
            <p className="text-lg text-charcoal-light leading-relaxed mb-4">
              The American Adages Society is dedicated to preserving, interpreting, 
              and celebrating the wisdom embedded in our language. We believe that 
              adages—those concise expressions of truth passed down through generations—are 
              more than mere sayings; they are cultural artifacts that reflect our values, 
              history, and collective wisdom.
            </p>
            <p className="text-lg text-charcoal-light leading-relaxed">
              Through research, discussion, and creative exploration, we seek to understand 
              how these timeless phrases continue to shape our thinking and guide our actions 
              in the modern world.
            </p>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-lg shadow-sm border border-soft-gray">
            <h2 className="text-3xl font-bold font-serif mb-6 text-charcoal">
              Our Vision
            </h2>
            <p className="text-lg text-charcoal-light leading-relaxed mb-4">
              We envision a world where the wisdom of the past is not forgotten but actively 
              engaged with, where language is recognized as a living repository of cultural 
              knowledge, and where students and scholars come together to explore the depth 
              and richness of our linguistic heritage.
            </p>
            <p className="text-lg text-charcoal-light leading-relaxed">
              As a student-led organization at the University of Texas, we aim to create a 
              space for thoughtful dialogue, creative expression, and scholarly inquiry into 
              the adages that have shaped American culture and continue to influence our 
              understanding of the world.
            </p>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold font-serif mb-8 text-center text-charcoal">
            Leadership Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leadership.map((member, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-sm border border-soft-gray"
              >
                <h3 className="text-xl font-bold font-serif mb-2 text-charcoal">
                  {member.name}
                </h3>
                <p className="text-bronze font-semibold mb-3">{member.role}</p>
                <p className="text-charcoal-light">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Organization Structure */}
        <section className="bg-white p-8 md:p-12 rounded-lg shadow-sm border border-soft-gray">
          <h2 className="text-3xl font-bold font-serif mb-6 text-charcoal">
            Organization Structure
          </h2>
          <div className="prose prose-lg max-w-none text-charcoal-light">
            <p className="mb-4">
              The American Adages Society is a registered student organization at the 
              University of Texas at Austin. We operate under the guidance of our 
              Constitution and Bylaws, which outline our structure, decision-making 
              processes, and commitment to transparency.
            </p>
            <p className="mb-4">
              Our organization is led by an elected executive board, with regular 
              general meetings open to all members. We welcome students from all 
              majors and backgrounds who share an interest in language, culture, 
              and wisdom.
            </p>
            <p>
              For detailed information about our governance, please see our{' '}
              <a href="/transparency" className="text-bronze hover:underline">
                Transparency & Trust
              </a>{' '}
              page, where you can view and download our Constitution and Bylaws.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

