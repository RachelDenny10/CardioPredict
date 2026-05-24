import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()

  return (
    <nav style={{
      background:    'var(--color-surface)',
      borderBottom:  '1px solid var(--color-border)',
      padding:       '0 2rem',
      display:       'flex',
      alignItems:    'center',
      justifyContent:'space-between',
      height:        '64px',
      boxShadow:     'var(--shadow-sm)',
      position:      'sticky',
      top:           0,
      zIndex:        100
    }}>
      <Link to="/" style={{
        display:    'flex',
        alignItems: 'center',
        gap:        '0.6rem',
        textDecoration: 'none'
      }}>
        <span style={{ fontSize: '1.5rem' }}>🫀</span>
        <span style={{
          fontWeight: 700,
          fontSize:   '1.1rem',
          color:      'var(--color-primary)'
        }}>
          CardioPredict
        </span>
      </Link>

      <div style={{ display: 'flex', gap: '1.5rem' }}>
        {[
          { path: '/',        label: 'Home'      },
          { path: '/predict', label: 'Check Risk' },
        ].map(({ path, label }) => (
          <Link
            key={path}
            to={path}
            style={{
              textDecoration: 'none',
              fontSize:       '0.9rem',
              fontWeight:     location.pathname === path ? 600 : 400,
              color:          location.pathname === path
                                ? 'var(--color-primary)'
                                : 'var(--color-text-muted)',
              borderBottom:   location.pathname === path
                                ? '2px solid var(--color-primary)'
                                : '2px solid transparent',
              paddingBottom:  '2px',
              transition:     'color 0.2s'
            }}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  )
}