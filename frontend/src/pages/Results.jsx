import { useLocation, useNavigate, Link } from 'react-router-dom'
import RiskMeter from '../components/RiskMeter'
import Disclaimer from '../components/Disclaimer'

export default function Results() {
  const location = useLocation()
  const navigate = useNavigate()
  const result   = location.state?.result

  // If user lands here directly without data, redirect to form
  if (!result) {
    return (
      <div className="page-container text-center" style={{ paddingTop: '4rem' }}>
        <p className="text-muted">No results found.</p>
        <Link to="/predict" className="btn btn-primary mt-3">
          Go to Assessment
        </Link>
      </div>
    )
  }

  const { probability, risk, has_disease } = result
  const level = risk.level

  const levelLabels = [
    '', 'No Significant Risk', 'Low Risk',
    'Moderate Risk', 'High Risk', 'Very High Risk'
  ]

  return (
    <div className="page-container">

      {/* Header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-primary)' }}>
          Your Risk Assessment
        </h1>
        <p className="text-muted mt-1">
          Based on the clinical parameters you provided.
        </p>
      </div>

      {/* Main result card */}
      <div className={`card risk-bg-${level}`} style={{
        borderWidth:   '2px',
        marginBottom:  '1.25rem',
        textAlign:     'center',
        padding:       '2.5rem 2rem'
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>
          {level <= 2 ? '✅' : level === 3 ? '⚠️' : '🚨'}
        </div>
        <h2 className={`risk-${level}`} style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          {levelLabels[level]}
        </h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          {has_disease
            ? 'Cardiovascular risk indicators detected'
            : 'No significant cardiovascular risk indicators detected'}
        </p>
      </div>

      {/* Risk meter */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h2 className="section-title">Risk Probability</h2>
        <RiskMeter probability={probability} level={level} />
      </div>

      {/* Advice card */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h2 className="section-title">What this means</h2>
        <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--color-text-main)' }}>
          {risk.advice}
        </p>

        {/* Urgency badge */}
        <div style={{ marginTop: '1rem' }}>
          <span style={{
            display:      'inline-block',
            padding:      '0.3rem 0.9rem',
            borderRadius: '99px',
            fontSize:     '0.8rem',
            fontWeight:   600,
            background:   level <= 2 ? '#eafaf1' : level === 3 ? '#fef9e7' : '#fdedec',
            color:        level <= 2 ? '#27ae60' : level === 3 ? '#e67e22' : '#c0392b',
          }}>
            {risk.urgency === 'routine' ? '🟢 Routine follow-up'
              : risk.urgency === 'soon' ? '🟡 See a doctor soon'
              : risk.urgency === 'prompt' ? '🔴 Prompt medical attention'
              : '🚨 Urgent medical attention'}
          </span>
        </div>
      </div>

      {/* Risk scale reference */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h2 className="section-title">Risk scale reference</h2>
        {[
          { level: 1, label: 'No Significant Risk', range: '< 30%'  },
          { level: 2, label: 'Low Risk',             range: '30–50%' },
          { level: 3, label: 'Moderate Risk',        range: '50–70%' },
          { level: 4, label: 'High Risk',            range: '70–85%' },
          { level: 5, label: 'Very High Risk',       range: '> 85%'  },
        ].map(row => (
          <div key={row.level} style={{
            display:        'flex',
            justifyContent: 'space-between',
            alignItems:     'center',
            padding:        '0.55rem 0.75rem',
            borderRadius:   'var(--radius-sm)',
            marginBottom:   '0.4rem',
            background:     row.level === level ? 'var(--color-primary-light)' : 'transparent',
            fontWeight:     row.level === level ? 600 : 400,
          }}>
            <span className={`risk-${row.level}`}>{row.label}</span>
            <span className="text-muted" style={{ fontSize: '0.85rem' }}>{row.range}</span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <button
          className="btn btn-outline"
          onClick={() => navigate('/predict')}
          style={{ flex: 1, minWidth: '160px' }}
        >
          ← Try Again
        </button>
        <button
          className="btn btn-primary"
          onClick={() => window.print()}
          style={{ flex: 1, minWidth: '160px' }}
        >
          Print Results
        </button>
      </div>

      <Disclaimer />
    </div>
  )
}