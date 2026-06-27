import Link from 'next/link';

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(180deg, #0d0500 0%, #1a0a00 100%)',
        padding: '80px 20px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ fontSize: '64px', marginBottom: '24px' }}>🇪🇹</div>
          <h1 style={{ color: '#FCDD09', fontSize: '48px', fontWeight: 900, marginBottom: '20px' }}>
            Our Story
          </h1>
          <p style={{ color: '#c8a870', fontSize: '20px', lineHeight: 1.8 }}>
            We are Ethiopian diaspora. We built this for us.
          </p>
        </div>
      </section>

      <div className="flag-stripe" />

      {/* Mission */}
      <section style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 20px' }}>
        <div style={{
          backgroundColor: '#241208',
          border: '1px solid #3a1a06',
          borderRadius: '16px',
          padding: '40px',
          marginBottom: '40px',
        }}>
          <h2 style={{ color: '#FCDD09', fontSize: '28px', fontWeight: 800, marginBottom: '20px' }}>
            From Our Culture To Yours
          </h2>
          <p style={{ color: '#c8a870', fontSize: '17px', lineHeight: 1.9, marginBottom: '20px' }}>
            Modern Habesha was born from a simple truth: Ethiopian diaspora communities across the world — from DC to London, from Toronto to Stockholm — carry their culture in their hearts but can rarely find it on their backs.
          </p>
          <p style={{ color: '#c8a870', fontSize: '17px', lineHeight: 1.9, marginBottom: '20px' }}>
            We built this store for every Habesha who grew up explaining what Ethiopia is, who code-switches between two worlds, and who feels most themselves when surrounded by their community.
          </p>
          <p style={{ color: '#c8a870', fontSize: '17px', lineHeight: 1.9 }}>
            Every design celebrates where we came from and who we are becoming. Modern. Proud. Habesha.
          </p>
        </div>

        {/* Values */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '48px' }}>
          {[
            { icon: '🇪🇹', title: 'Ethiopian Owned', desc: 'Built by diaspora, for diaspora. Every decision made with our community in mind.' },
            { icon: '✊', title: 'Diaspora Made', desc: 'Designs created by Ethiopian artists who know the culture from the inside.' },
            { icon: '🌍', title: 'Ships Worldwide', desc: 'Wherever you are in the diaspora, we ship to you. DC, London, Toronto, Addis.' },
            { icon: '📚', title: 'Mission Driven', desc: '10% of every purchase goes to Ethiopian education initiatives. Culture gives back.' },
          ].map(v => (
            <div key={v.title} style={{
              backgroundColor: '#241208',
              border: '1px solid #3a1a06',
              borderRadius: '12px',
              padding: '24px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>{v.icon}</div>
              <div style={{ color: '#FCDD09', fontWeight: 700, fontSize: '16px', marginBottom: '8px' }}>{v.title}</div>
              <p style={{ color: '#8a6040', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Education initiative */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(7,137,48,0.15) 0%, rgba(252,221,9,0.05) 100%)',
          border: '1px solid rgba(7,137,48,0.3)',
          borderRadius: '16px',
          padding: '36px',
          textAlign: 'center',
          marginBottom: '48px',
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📚</div>
          <h3 style={{ color: '#FCDD09', fontSize: '24px', fontWeight: 800, marginBottom: '16px' }}>
            10% For Education
          </h3>
          <p style={{ color: '#c8a870', fontSize: '16px', lineHeight: 1.8, maxWidth: '500px', margin: '0 auto' }}>
            We believe the best way to honor Ethiopian culture is to invest in its future. 10% of every profit goes directly to Ethiopian education initiatives — supporting schools, scholarships, and learning programs in Ethiopia.
          </p>
        </div>

        {/* Amharic section */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{ color: '#FCDD09', fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>
            ባህላችን • ወርዳችን • ታሪካችን
          </p>
          <p style={{ color: '#7a5530', fontSize: '14px' }}>
            Our Culture • Our Pride • Our History
          </p>
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link href="/shop" style={{
            display: 'inline-block',
            backgroundColor: '#078930',
            color: 'white',
            padding: '16px 36px',
            borderRadius: '12px',
            textDecoration: 'none',
            fontSize: '18px',
            fontWeight: 700,
          }}>
            Shop the Collection →
          </Link>
        </div>
      </section>
    </div>
  );
}
