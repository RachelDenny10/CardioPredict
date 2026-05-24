export default function RiskMeter({ probability, level }) {
  const percentage = Math.min(Math.max(probability, 0), 100)

  const trackColor  = '#ede8e3'
  const fillColors  = ['#27ae60','#2ecc71','#e67e22','#e74c3c','#922b21']
  const fillColor   = fillColors[level - 1] || '#e74c3c'

  return (
    <div style={{ margin: '1.5rem 0' }}>
      <div style={{
        display:        'flex',
        justifyContent: 'space-between',
        marginBottom:   '0.4rem'
      }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
          Risk probability
        </span>
        <span style={{
          fontSize:   '1.1rem',
          fontWeight: 700,
          color:      fillColor
        }}>
          {percentage.toFixed(1)}%
        </span>
      </div>

      {/* Track */}
      <div style={{
        background:    trackColor,
        borderRadius:  '99px',
        height:        '12px',
        overflow:      'hidden'
      }}>
        {/* Fill */}
        <div style={{
          width:         `${percentage}%`,
          height:        '100%',
          background:    fillColor,
          borderRadius:  '99px',
          transition:    'width 1s ease'
        }} />
      </div>

      {/* Scale labels */}
      <div style={{
        display:        'flex',
        justifyContent: 'space-between',
        marginTop:      '0.3rem'
      }}>
        <span style={{ fontSize: '0.72rem', color: 'var(--color-text-light)' }}>
          0% — No risk
        </span>
        <span style={{ fontSize: '0.72rem', color: 'var(--color-text-light)' }}>
          100% — Very high risk
        </span>
      </div>
    </div>
  )
}