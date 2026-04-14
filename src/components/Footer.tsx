'use client';

export default function Footer() {
  return (
    <footer style={{ background: '#050505', color: '#fff', padding: '10vw', borderTop: '1px solid #111' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '4rem' }}>
        <div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              border: '1px solid #fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem'
            }}>
              A
            </div>
            <span style={{ fontSize: '1.2rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
              Antigravity
            </span>
          </div>
          <p className="text-subtle" style={{ maxWidth: '300px', lineHeight: 1.8 }}>
            Specializing in high-performance isometric architecture and digital storytelling.
          </p>
        </div>

        <div>
          <h4 className="text-subtle" style={{ marginBottom: '2rem' }}>Platform</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li><a href="#" className="footer-link">The Collection</a></li>
            <li><a href="#" className="footer-link">Architecture</a></li>
            <li><a href="#" className="footer-link">Technology</a></li>
            <li><a href="#" className="footer-link">Sustainability</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-subtle" style={{ marginBottom: '2rem' }}>Company</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li><a href="#" className="footer-link">Our Studio</a></li>
            <li><a href="#" className="footer-link">Process</a></li>
            <li><a href="#" className="footer-link">News</a></li>
            <li><a href="#" className="footer-link">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-subtle" style={{ marginBottom: '2rem' }}>Social</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li><a href="#" className="footer-link">Instagram</a></li>
            <li><a href="#" className="footer-link">Twitter</a></li>
            <li><a href="#" className="footer-link">LinkedIn</a></li>
            <li><a href="#" className="footer-link">Foundation</a></li>
          </ul>
        </div>
      </div>

      <div style={{ marginTop: '10rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #111', paddingTop: '3rem' }}>
        <span className="text-subtle" style={{ fontSize: '0.7rem' }}>
          © 2026 ANTIGRAVITY STUDIO. ALL RIGHTS RESERVED.
        </span>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <span className="text-subtle" style={{ fontSize: '0.7rem' }}>PRIVACY POLICY</span>
          <span className="text-subtle" style={{ fontSize: '0.7rem' }}>TERMS OF SERVICE</span>
        </div>
      </div>

      <style jsx>{`
        .footer-link {
          color: #888;
          text-decoration: none;
          font-size: 0.8rem;
          letter-spacing: 0.1em;
          transition: color 0.3s ease;
        }
        .footer-link:hover {
          color: #fff;
        }
      `}</style>
    </footer>
  );
}
