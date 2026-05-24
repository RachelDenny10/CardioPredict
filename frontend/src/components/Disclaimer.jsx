export default function Disclaimer() {
  return (
    <div style={{
      background:    '#fdf3f2',
      border:        '1px solid var(--color-primary-light)',
      borderRadius:  'var(--radius-sm)',
      padding:       '0.85rem 1rem',
      display:       'flex',
      gap:           '0.6rem',
      alignItems:    'flex-start',
      marginTop:     '1.5rem'
    }}>
      <span style={{ fontSize: '1rem', marginTop: '2px' }}>⚠️</span>
      <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', margin: 0 }}>
        <strong style={{ color: 'var(--color-primary)' }}>Medical Disclaimer: </strong>
        This tool is for educational purposes only and does not constitute
        medical advice. The predictions made by this system should not be
        used as a substitute for professional medical diagnosis or treatment.
        Always consult a qualified physician for any health concerns.
      </p>
    </div>
  )
}