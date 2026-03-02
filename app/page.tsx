export default function Home() {
  return (
    <main style={{ 
      padding: '2rem',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
        Welcome to Simsek Fiber
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#666', lineHeight: '1.6' }}>
        High-speed internet services powered by fiber optic technology.
      </p>
      <div style={{ marginTop: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>
          Features
        </h2>
        <ul style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#444' }}>
          <li>Ultra-fast internet speeds</li>
          <li>Reliable fiber optic connection</li>
          <li>24/7 customer support</li>
          <li>Competitive pricing</li>
        </ul>
      </div>
      <div style={{ 
        marginTop: '2rem', 
        padding: '1rem', 
        backgroundColor: '#f0f0f0', 
        borderRadius: '8px' 
      }}>
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>
          ⚡ Speed Insights is enabled and tracking performance metrics
        </p>
      </div>
    </main>
  )
}
