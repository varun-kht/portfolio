// src/ui/SocialTabs.jsx
export default function SocialTabs({ socials, active, onChange }) {
  return (
    <div style={{
      position:'fixed', top:'32px', left:'50%',
      transform:'translateX(-50%)',
      display:'flex', gap:'8px',
      zIndex:20, fontFamily:'Courier New, monospace',
    }}>
      {socials.map(s => {
        const isActive = s.id === active
        return (
          <button
            key={s.id}
            onClick={() => onChange(s.id)}
            style={{
              background: isActive ? `${s.color}18` : 'transparent',
              border: isActive ? `1px solid ${s.color}66` : '1px solid rgba(255,255,255,0.08)',
              color: isActive ? s.color : 'rgba(255,255,255,0.3)',
              fontFamily:'Courier New, monospace',
              fontSize:'9px', letterSpacing:'3px',
              textTransform:'uppercase',
              padding:'8px 18px', cursor:'pointer',
              borderRadius:'2px',
              transition:'all 0.25s ease',
            }}
            onMouseEnter={e => {
              if (!isActive) e.currentTarget.style.color = '#fff'
            }}
            onMouseLeave={e => {
              if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.3)'
            }}
          >
            {s.label}
          </button>
        )
      })}
    </div>
  )
}
