import { Link } from 'react-router-dom'
import Disclaimer from '../components/Disclaimer'

const features = [
  {
    icon:  '🏥',
    title: 'Multi-institutional data',
    desc:  'Trained on 920 patient records from four hospitals across the USA, Hungary and Switzerland.'
  },
  {
    icon:  '🎯',
    title: '98% recall rate',
    desc:  'Catches 98 out of every 100 true heart disease cases, optimised for medical safety.'
  },
  {
    icon:  '⚡',
    title: 'Instant results',
    desc:  'Enter your health parameters and receive a risk assessment in seconds.'
  },
  {
    icon:  '📊',
    title: 'Five risk levels',
    desc:  'Results are presented across five clearly defined risk bands with plain-English advice.'
  }
]

export default function Home() {
  return (
    <div className="page-container">

      {/* Hero */}
      <div className="card text-center" style={{ marginBottom: '2rem', padding: '3rem 2rem' }}>
        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🫀</div>
        <h1 style={{
          fontSize:     'clamp(1.6rem, 4vw, 2.2rem)',
          fontWeight:   700,
          color:        'var(--color-primary)',
          marginBottom: '1rem',
          lineHeight:   1.3
        }}>
          Heart Disease Risk Predictor
        </h1>
        <p style={{
          fontSize:     '1.05rem',
          color:        'var(--color-text-muted)',
          maxWidth:     '520px',
          margin:       '0 auto 2rem',
          lineHeight:   1.7
        }}>
          Enter your health parameters and receive an instant cardiovascular
          risk assessment powered by a machine learning model trained on
          real clinical data.
        </p>
        <Link to="/predict" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '0.85rem 2.5rem' }}>
          Check My Risk →
        </Link>
      </div>

      {/* Feature cards — clean 2x2 grid */}
<div style={{
  display:             'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap:                 '1rem',
  marginBottom:        '2rem'
}}>
  {features.map((f, i) => (
    <div key={i} className="card" style={{
      padding:    '1.5rem',
      display:    'flex',
      gap:        '1rem',
      alignItems: 'flex-start'
    }}>
      <div style={{
        fontSize:      '1.6rem',
        background:    'var(--color-primary-light)',
        borderRadius:  'var(--radius-sm)',
        width:         '44px',
        height:        '44px',
        display:       'flex',
        alignItems:    'center',
        justifyContent:'center',
        flexShrink:    0
      }}>
        {f.icon}
      </div>
      <div>
        <h3 style={{
          fontSize:     '0.95rem',
          fontWeight:   600,
          marginBottom: '0.35rem',
          color:        'var(--color-text-main)'
        }}>
          {f.title}
        </h3>
        <p style={{
          fontSize:   '0.83rem',
          color:      'var(--color-text-muted)',
          lineHeight: 1.6,
          margin:     0
        }}>
          {f.desc}
        </p>
      </div>
    </div>
  ))}
</div>

      {/* How it works */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 className="section-title">How it works</h2>
        {[
          ['1', 'Enter your details',  'Fill in 13 clinical parameters including age, blood pressure, cholesterol, and ECG results.'],
          ['2', 'Model analyses data', 'A Random Forest model trained on UCI clinical data processes your inputs instantly.'],
          ['3', 'Receive your result', 'Get a risk probability, a five-level risk band, and plain-English advice.'],
        ].map(([num, title, desc]) => (
          <div key={num} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'flex-start' }}>
            <div style={{
              minWidth:      '32px',
              height:        '32px',
              borderRadius:  '50%',
              background:    'var(--color-primary)',
              color:         '#fff',
              display:       'flex',
              alignItems:    'center',
              justifyContent:'center',
              fontWeight:    700,
              fontSize:      '0.9rem',
              flexShrink:    0
            }}>
              {num}
            </div>
            <div>
              <p style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{title}</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <Disclaimer />
    </div>
  )
}