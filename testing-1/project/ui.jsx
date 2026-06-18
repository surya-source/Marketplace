// Shared UI primitives for the marketplace app.
// All components export to window for cross-file use.

const { useState, useEffect, useRef, useMemo } = React;

// ────────────────────────────────────────────────────────────
// Icons — simple line glyphs (16/20px). Keep ALL minimal SVG.
// ────────────────────────────────────────────────────────────
const Icon = {
  back:   (p={}) => <svg width={p.size||20} height={p.size||20} viewBox="0 0 20 20" fill="none"><path d="M12.5 4L6 10l6.5 6" stroke={p.color||'currentColor'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  menu:   (p={}) => <svg width={p.size||20} height={p.size||20} viewBox="0 0 20 20" fill="none"><path d="M3 6h14M3 10h14M3 14h10" stroke={p.color||'currentColor'} strokeWidth="1.6" strokeLinecap="round"/></svg>,
  bell:   (p={}) => <svg width={p.size||20} height={p.size||20} viewBox="0 0 20 20" fill="none"><path d="M10 3a4.5 4.5 0 014.5 4.5V11l1.5 2H4l1.5-2V7.5A4.5 4.5 0 0110 3zM8 16a2 2 0 004 0" stroke={p.color||'currentColor'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  search: (p={}) => <svg width={p.size||20} height={p.size||20} viewBox="0 0 20 20" fill="none"><circle cx="9" cy="9" r="5.5" stroke={p.color||'currentColor'} strokeWidth="1.6"/><path d="M13.5 13.5L17 17" stroke={p.color||'currentColor'} strokeWidth="1.6" strokeLinecap="round"/></svg>,
  heart:  (p={}) => <svg width={p.size||18} height={p.size||18} viewBox="0 0 20 20" fill={p.fill||'none'}><path d="M10 16.5S3 12.5 3 7.5A3.5 3.5 0 0110 5a3.5 3.5 0 017 2.5c0 5-7 9-7 9z" stroke={p.color||'currentColor'} strokeWidth="1.6" strokeLinejoin="round"/></svg>,
  filter: (p={}) => <svg width={p.size||18} height={p.size||18} viewBox="0 0 20 20" fill="none"><path d="M3 5h14M5 10h10M8 15h4" stroke={p.color||'currentColor'} strokeWidth="1.6" strokeLinecap="round"/></svg>,
  sort:   (p={}) => <svg width={p.size||18} height={p.size||18} viewBox="0 0 20 20" fill="none"><path d="M6 4v12M6 16l-2.5-2.5M6 16l2.5-2.5M14 16V4M14 4l-2.5 2.5M14 4l2.5 2.5" stroke={p.color||'currentColor'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  check:  (p={}) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M2.5 7.5L5.5 10.5L11.5 4" stroke={p.color||'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chevR:  (p={}) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M5 2l5 5-5 5" stroke={p.color||'currentColor'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chevD:  (p={}) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M3 5l4 4 4-4" stroke={p.color||'currentColor'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  plus:   (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 16 16" fill="none"><path d="M8 3v10M3 8h10" stroke={p.color||'currentColor'} strokeWidth="1.8" strokeLinecap="round"/></svg>,
  phone:  (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 18 18" fill="none"><path d="M6 3h2l1.5 3.5L8 7.5a8 8 0 003.5 3.5L12.5 10l3.5 1.5V14a1 1 0 01-1 1A11 11 0 014 5a1 1 0 011-1z" stroke={p.color||'currentColor'} strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  chat:   (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 18 18" fill="none"><path d="M3 5a2 2 0 012-2h8a2 2 0 012 2v6a2 2 0 01-2 2H7l-3 3v-3a2 2 0 01-1-2V5z" stroke={p.color||'currentColor'} strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  compare:(p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 18 18" fill="none"><path d="M5 3v12M5 6L2 9l3 3M13 3v12M13 6l3 3-3 3" stroke={p.color||'currentColor'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  home:   (p={}) => <svg width={p.size||20} height={p.size||20} viewBox="0 0 20 20" fill="none"><path d="M3 9.5L10 4l7 5.5V16a1 1 0 01-1 1h-3.5v-5h-5v5H4a1 1 0 01-1-1V9.5z" stroke={p.color||'currentColor'} strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  cat:    (p={}) => <svg width={p.size||20} height={p.size||20} viewBox="0 0 20 20" fill="none"><rect x="3" y="3" width="6" height="6" rx="1" stroke={p.color||'currentColor'} strokeWidth="1.5"/><rect x="11" y="3" width="6" height="6" rx="1" stroke={p.color||'currentColor'} strokeWidth="1.5"/><rect x="3" y="11" width="6" height="6" rx="1" stroke={p.color||'currentColor'} strokeWidth="1.5"/><rect x="11" y="11" width="6" height="6" rx="1" stroke={p.color||'currentColor'} strokeWidth="1.5"/></svg>,
  list:   (p={}) => <svg width={p.size||20} height={p.size||20} viewBox="0 0 20 20" fill="none"><path d="M4 5h12M4 10h12M4 15h7" stroke={p.color||'currentColor'} strokeWidth="1.6" strokeLinecap="round"/></svg>,
  user:   (p={}) => <svg width={p.size||20} height={p.size||20} viewBox="0 0 20 20" fill="none"><circle cx="10" cy="7" r="3" stroke={p.color||'currentColor'} strokeWidth="1.5"/><path d="M3.5 17a6.5 6.5 0 0113 0" stroke={p.color||'currentColor'} strokeWidth="1.5" strokeLinecap="round"/></svg>,
  swap:   (p={}) => <svg width={p.size||18} height={p.size||18} viewBox="0 0 18 18" fill="none"><path d="M3 6h11l-3-3M15 12H4l3 3" stroke={p.color||'currentColor'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  rupee:  (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 16 16" fill="none"><path d="M4 3h8M4 6h8M4 6c4 0 5 3 0 3h-1l5 4" stroke={p.color||'currentColor'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  spark:  (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 16 16" fill="none"><path d="M8 1.5L9.4 6.6L14.5 8L9.4 9.4L8 14.5L6.6 9.4L1.5 8L6.6 6.6Z" fill={p.color||'currentColor'}/></svg>,
  pin:    (p={}) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M7 1c2.5 0 4.5 2 4.5 4.5C11.5 9 7 13 7 13s-4.5-4-4.5-7.5C2.5 3 4.5 1 7 1z" stroke={p.color||'currentColor'} strokeWidth="1.4"/><circle cx="7" cy="5.5" r="1.3" stroke={p.color||'currentColor'} strokeWidth="1.2"/></svg>,
  clock:  (p={}) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke={p.color||'currentColor'} strokeWidth="1.4"/><path d="M7 4v3l2 1.5" stroke={p.color||'currentColor'} strokeWidth="1.4" strokeLinecap="round"/></svg>,
  bookmark:(p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 16 16" fill={p.fill||'none'}><path d="M4 2h8v12l-4-3-4 3V2z" stroke={p.color||'currentColor'} strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  arrowUR:(p={}) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M4 10L10 4M5 4h5v5" stroke={p.color||'currentColor'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};

// ────────────────────────────────────────────────────────────
// App-style status bar (cream-themed, replaces iOS default)
// ────────────────────────────────────────────────────────────
function StatusBar({ time = '9:41' }) {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '18px 28px 0', height: 54,
      fontFamily: '-apple-system, "SF Pro", system-ui',
      color: 'var(--ink)', pointerEvents: 'none',
    }}>
      <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: -0.2, paddingTop: 4 }}>{time}</div>
      <div style={{ width: 126 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, paddingTop: 5 }}>
        <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="0.5" fill="#15140F"/><rect x="4.5" y="5" width="3" height="6" rx="0.5" fill="#15140F"/><rect x="9" y="2.5" width="3" height="8.5" rx="0.5" fill="#15140F"/><rect x="13.5" y="0" width="3" height="11" rx="0.5" fill="#15140F"/></svg>
        <svg width="15" height="11" viewBox="0 0 17 12"><path d="M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z" fill="#15140F"/><path d="M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z" fill="#15140F"/><circle cx="8.5" cy="10.5" r="1.5" fill="#15140F"/></svg>
        <svg width="25" height="12" viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.5" stroke="#15140F" strokeOpacity="0.4" fill="none"/><rect x="2" y="2" width="20" height="9" rx="2" fill="#15140F"/><path d="M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z" fill="#15140F" fillOpacity="0.45"/></svg>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// App top bar — used on most screens. Two variants.
// ────────────────────────────────────────────────────────────
function TopBar({ onBack, title, subtitle, right, dark = false, transparent = false }) {
  return (
    <div style={{
      paddingTop: 54, padding: '54px 18px 14px',
      background: transparent ? 'transparent' : (dark ? 'var(--ink)' : 'var(--bg)'),
      color: dark ? 'var(--bg)' : 'var(--ink)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      gap: 10, position: 'relative', zIndex: 5,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
        {onBack ? (
          <IconButton onClick={onBack} dark={dark}><Icon.back size={18} /></IconButton>
        ) : (
          <IconButton dark={dark}><Icon.menu size={18} /></IconButton>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          {subtitle && <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: dark ? 'rgba(241,235,222,0.6)' : 'var(--muted)' }}>{subtitle}</div>}
          {title && <div style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.1, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {right || (
          <>
            <IconButton dark={dark}><Icon.bell size={18} /></IconButton>
            <Avatar size={36} />
          </>
        )}
      </div>
    </div>
  );
}

function IconButton({ children, onClick, dark = false, badge = null, lime = false }) {
  return (
    <button onClick={onClick} style={{
      width: 38, height: 38, borderRadius: 12,
      background: lime ? 'var(--accent)' : (dark ? 'rgba(255,255,255,0.10)' : 'rgba(21,20,15,0.06)'),
      border: '1px solid', borderColor: lime ? 'var(--accent)' : (dark ? 'rgba(255,255,255,0.08)' : 'var(--line)'),
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: lime ? '#FFFFFF' : (dark ? 'var(--bg)' : 'var(--ink)'),
      padding: 0, position: 'relative',
    }}>
      {children}
      {badge && (
        <span style={{
          position: 'absolute', top: 7, right: 7, width: 6, height: 6, borderRadius: 999,
          background: 'var(--warm)', border: '1.5px solid ' + (dark ? 'var(--ink)' : 'var(--bg)'),
        }} />
      )}
    </button>
  );
}

function Avatar({ size = 32, initials = 'RJ' }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: 'linear-gradient(135deg, #C75D3F, #15140F)',
      color: 'white', fontSize: size * 0.36, fontWeight: 600,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      border: '2px solid var(--bg)', flexShrink: 0,
    }}>{initials}</div>
  );
}

// ────────────────────────────────────────────────────────────
// Buttons
// ────────────────────────────────────────────────────────────
function Button({ children, onClick, variant = 'lime', size = 'md', wide, icon, style = {} }) {
  const sizes = {
    sm: { padding: '8px 14px', fontSize: 12, height: 34, gap: 6 },
    md: { padding: '12px 18px', fontSize: 14, height: 44, gap: 8 },
    lg: { padding: '14px 20px', fontSize: 15, height: 52, gap: 10 },
  }[size];
  const variants = {
    lime:   { background: 'var(--accent)', color: '#FFFFFF', border: '1px solid var(--accent)' },
    ink:    { background: 'var(--ink)', color: 'var(--bg)', border: '1px solid var(--ink)' },
    outline:{ background: 'transparent', color: 'var(--ink)', border: '1px solid var(--ink)' },
    ghost:  { background: 'rgba(21,20,15,0.06)', color: 'var(--ink)', border: '1px solid transparent' },
    warm:   { background: 'var(--warm)', color: '#FFFFFF', border: '1px solid var(--warm)' },
  }[variant];
  return (
    <button onClick={onClick} style={{
      ...sizes, ...variants,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      borderRadius: 999, fontWeight: 600, letterSpacing: -0.1,
      width: wide ? '100%' : undefined,
      ...style,
    }}>
      {icon && <span style={{ display: 'flex' }}>{icon}</span>}
      {children}
    </button>
  );
}

// ────────────────────────────────────────────────────────────
// Card primitive
// ────────────────────────────────────────────────────────────
function Card({ children, style = {}, padding = 16, onClick, color = 'var(--card)', radius = 20, border = false }) {
  return (
    <div onClick={onClick} style={{
      background: color, borderRadius: radius, padding,
      border: border ? '1px solid var(--line)' : 'none',
      ...style,
    }}>{children}</div>
  );
}

// ────────────────────────────────────────────────────────────
// Tag / chip
// ────────────────────────────────────────────────────────────
function Tag({ children, variant = 'default', size = 'sm', style = {}, icon }) {
  const sizes = {
    xs: { padding: '3px 7px', fontSize: 10, height: 18, gap: 4, borderRadius: 6 },
    sm: { padding: '5px 10px', fontSize: 11, height: 22, gap: 5, borderRadius: 999 },
    md: { padding: '6px 12px', fontSize: 12, height: 26, gap: 6, borderRadius: 999 },
  }[size];
  const variants = {
    default: { background: 'rgba(21,20,15,0.06)', color: 'var(--ink)' },
    ink:     { background: 'var(--ink)', color: 'var(--bg)' },
    lime:    { background: 'var(--accent)', color: '#FFFFFF' },
    warm:    { background: 'var(--warm)', color: '#fff' },
    cream:   { background: 'var(--warm-2)', color: 'var(--ink)' },
    good:    { background: 'rgba(47,107,61,0.12)', color: 'var(--good)' },
    info:    { background: 'rgba(43,79,184,0.10)', color: 'var(--info)' },
    bad:     { background: 'rgba(178,58,46,0.10)', color: 'var(--bad)' },
    outline: { background: 'transparent', color: 'var(--ink)', border: '1px solid var(--line-2)' },
  }[variant];
  return (
    <span className="mono" style={{
      display: 'inline-flex', alignItems: 'center', textTransform: 'uppercase',
      letterSpacing: '0.06em', fontWeight: 500, whiteSpace: 'nowrap',
      ...sizes, ...variants, ...style,
    }}>
      {icon && <span style={{ display: 'flex' }}>{icon}</span>}
      {children}
    </span>
  );
}

// ────────────────────────────────────────────────────────────
// Bottom tab bar
// ────────────────────────────────────────────────────────────
function TabBar({ active, onChange }) {
  const tabs = [
    { key: 'home',     label: 'Market',   icon: Icon.home },
    { key: 'category', label: 'Browse',   icon: Icon.cat },
    { key: 'compare',  label: 'Compare',  icon: Icon.compare },
    { key: 'enquiries',label: 'Enquiries',icon: Icon.list },
    { key: 'profile',  label: 'You',      icon: Icon.user },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 50,
      padding: '10px 12px 30px',
      background: 'linear-gradient(180deg, rgba(241,235,222,0) 0%, rgba(241,235,222,0.96) 30%, var(--bg) 100%)',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'var(--ink)', borderRadius: 999,
        padding: '6px',
        boxShadow: '0 14px 30px -10px rgba(21,20,15,0.32)',
      }}>
        {tabs.map(t => {
          const isActive = active === t.key;
          return (
            <button key={t.key} onClick={() => onChange(t.key)}
              style={{
                flex: isActive ? '0 0 auto' : '1 1 0',
                background: isActive ? 'var(--accent)' : 'transparent',
                color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.7)',
                border: 'none', height: 44, borderRadius: 999, padding: isActive ? '0 16px' : 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                fontSize: 12, fontWeight: 600, transition: 'all 200ms ease', minWidth: 44,
              }}>
              <t.icon size={18} />
              {isActive && <span>{t.label}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Specialized cards
// ────────────────────────────────────────────────────────────
function OEMMark({ mark, color = '#15140F', size = 44 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: 12,
      background: color, color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 700, fontSize: size * 0.34, letterSpacing: -0.5,
      fontFamily: 'Geist', flexShrink: 0,
    }}>{mark}</div>
  );
}

function PriceRange({ low, high, size = 'md', color = 'var(--ink)' }) {
  const sizes = { sm: 14, md: 18, lg: 26, xl: 34 };
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 2, color }}>
      <span style={{ fontSize: sizes[size] * 0.55, fontWeight: 500, marginRight: 2 }}>₹</span>
      <span className="serif" style={{ fontSize: sizes[size] + 4, lineHeight: 1, fontWeight: 800 }}>{low}</span>
      <span style={{ fontSize: sizes[size] * 0.65, opacity: 0.6, margin: '0 4px' }}>–</span>
      <span className="serif" style={{ fontSize: sizes[size] + 4, lineHeight: 1, fontWeight: 800 }}>{high}</span>
      <span style={{ fontSize: sizes[size] * 0.55, opacity: 0.6, marginLeft: 4 }}>Lakh</span>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// ImageCarousel — swipeable image strip with dots + optional arrows.
// Touch drag + buttons. Falls back to SVG art when no images.
// ────────────────────────────────────────────────────────────
function ImageCarousel({ images = [], v, height = 190, radius = 0, arrows = true, dots = true, counter = false, onImageClick }) {
  const [idx, setIdx] = React.useState(0);
  const [errs, setErrs] = React.useState({});
  const startX = React.useRef(null);
  const deltaX = React.useRef(0);
  const [drag, setDrag] = React.useState(0);

  const valid = images.filter((_, i) => !errs[i]);
  const count = images.length;
  const allBroken = count > 0 && valid.length === 0;

  const go = (n) => setIdx(Math.max(0, Math.min(count - 1, n)));

  const onStart = (e) => { startX.current = (e.touches ? e.touches[0].clientX : e.clientX); deltaX.current = 0; };
  const onMove = (e) => {
    if (startX.current == null) return;
    const x = (e.touches ? e.touches[0].clientX : e.clientX);
    deltaX.current = x - startX.current;
    setDrag(deltaX.current);
  };
  const onEnd = () => {
    if (startX.current == null) return;
    const threshold = 40;
    if (deltaX.current < -threshold) go(idx + 1);
    else if (deltaX.current > threshold) go(idx - 1);
    startX.current = null; deltaX.current = 0; setDrag(0);
  };

  if (count === 0 || allBroken) {
    return <VehicleArt silo={v?.silo} color={v?.color} accent={v?.accent} width="100%" height={height} />;
  }

  return (
    <div style={{ position: 'relative', height, overflow: 'hidden', borderRadius: radius, background: '#000', touchAction: 'pan-y' }}>
      {/* track */}
      <div
        onTouchStart={onStart} onTouchMove={onMove} onTouchEnd={onEnd}
        onMouseDown={onStart} onMouseMove={(e) => startX.current != null && onMove(e)} onMouseUp={onEnd} onMouseLeave={onEnd}
        style={{
          display: 'flex', height: '100%',
          transform: `translateX(calc(${-idx * 100}% + ${drag}px))`,
          transition: drag ? 'none' : 'transform 320ms cubic-bezier(0.22,1,0.36,1)',
          cursor: count > 1 ? 'grab' : 'default',
        }}>
        {images.map((src, i) => (
          <div key={i} style={{ flex: '0 0 100%', height: '100%', position: 'relative' }}
            onClick={() => onImageClick && Math.abs(deltaX.current) < 6 && onImageClick(i)}>
            {errs[i] ? (
              <VehicleArt silo={v?.silo} color={v?.color} accent={v?.accent} width="100%" height={height} />
            ) : (
              <img src={src} alt="" draggable={false}
                onError={() => setErrs(e => ({ ...e, [i]: true }))}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', userSelect: 'none', pointerEvents: 'none' }}
              />
            )}
          </div>
        ))}
      </div>

      {/* arrows */}
      {arrows && count > 1 && (
        <>
          {idx > 0 && (
            <button onClick={(e) => { e.stopPropagation(); go(idx - 1); }} style={carouselArrowStyle('left')}>
              <Icon.back size={14} />
            </button>
          )}
          {idx < count - 1 && (
            <button onClick={(e) => { e.stopPropagation(); go(idx + 1); }} style={carouselArrowStyle('right')}>
              <Icon.chevR size={14} />
            </button>
          )}
        </>
      )}

      {/* counter pill */}
      {counter && count > 1 && (
        <div className="mono" style={{
          position: 'absolute', top: 10, right: 10, background: 'rgba(0,0,0,0.6)', color: '#fff',
          borderRadius: 999, padding: '3px 9px', fontSize: 10, fontWeight: 600, letterSpacing: '0.06em',
          backdropFilter: 'blur(6px)',
        }}>{idx + 1} / {count}</div>
      )}

      {/* dots */}
      {dots && count > 1 && (
        <div style={{
          position: 'absolute', bottom: 10, left: 0, right: 0,
          display: 'flex', gap: 5, justifyContent: 'center',
        }}>
          {images.map((_, i) => (
            <span key={i} onClick={(e) => { e.stopPropagation(); go(i); }} style={{
              width: i === idx ? 18 : 6, height: 6, borderRadius: 3,
              background: i === idx ? '#fff' : 'rgba(255,255,255,0.55)',
              transition: 'all 220ms', cursor: 'pointer',
              boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
            }} />
          ))}
        </div>
      )}
    </div>
  );
}

function carouselArrowStyle(side) {
  return {
    position: 'absolute', top: '50%', [side]: 8, transform: 'translateY(-50%)',
    width: 30, height: 30, borderRadius: 999, background: 'rgba(255,255,255,0.92)',
    border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'var(--ink)', boxShadow: '0 2px 6px rgba(0,0,0,0.18)', zIndex: 2, padding: 0,
  };
}

// Vehicle card used in listings — compact Cars24-style
function VehicleCard({ v, onClick, onCompare, compared, onSave, saved, onTestDrive, dense = false }) {
  const imgs = (v.gallery && v.gallery.length ? v.gallery : [v.img]).filter(Boolean);
  const tier = v.priceLow < 28 ? 'Budget' : v.priceLow < 45 ? 'Mid-range' : 'Premium';
  const chips = [v.payload, v.power, v.engine, '2025'];
  return (
    <Card padding={0} style={{ overflow: 'hidden', border: '1px solid var(--line)' }}>
      {/* Image */}
      <div style={{ position: 'relative' }}>
        <ImageCarousel images={imgs} v={v} height={dense ? 140 : 168} counter onImageClick={onClick} />
        <button onClick={onSave} style={{
          position: 'absolute', top: 10, right: 10, zIndex: 3,
          width: 32, height: 32, borderRadius: 999,
          background: 'rgba(255,255,255,0.92)', border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: saved ? 'var(--warm)' : 'var(--ink)',
        }}>
          <Icon.heart size={16} fill={saved ? 'var(--warm)' : 'none'} color={saved ? 'var(--warm)' : 'currentColor'} />
        </button>
        {/* verified stock pill straddling image bottom */}
        <div style={{
          position: 'absolute', left: '50%', bottom: -11, transform: 'translateX(-50%)', zIndex: 4,
          background: 'var(--ink)', color: '#fff', borderRadius: 999, padding: '5px 12px',
          fontSize: 10.5, fontWeight: 700, letterSpacing: '0.02em', display: 'flex', alignItems: 'center', gap: 6,
          whiteSpace: 'nowrap',
        }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: v.inStock ? 'var(--accent)' : 'var(--warm)' }} />
          ServCrust {v.inStock ? 'verified stock' : 'on order'}
        </div>
      </div>

      <div onClick={onClick} style={{ padding: '20px 14px 0' }}>
        {/* tier + condition badge */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.02em' }}>{tier}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, fontWeight: 700, color: 'var(--accent)' }}>
            <Icon.check size={12} color="var(--accent)" /> {v.inStock ? 'Inspected' : 'Factory fresh'}
          </span>
        </div>

        {/* title + price */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginTop: 6 }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.01em' }}>{v.name}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.02em' }}>{v.oem} · {v.type}</div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontSize: 18, fontWeight: 800, lineHeight: 1 }}>₹{v.priceLow} L</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 2, textDecoration: 'underline', textDecorationColor: 'var(--line-2)' }}>+ on-road</div>
          </div>
        </div>

        {/* chips + EMI */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 12 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', minWidth: 0 }}>
            {chips.map((c, i) => (
              <span key={i} style={{ fontSize: 11, fontWeight: 500, color: 'var(--ink-2)', background: 'var(--bg-2)', borderRadius: 7, padding: '4px 8px', whiteSpace: 'nowrap' }}>{c}</span>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 10, color: 'var(--accent)', fontSize: 12.5, fontWeight: 700 }}>
          EMI ₹{emiFor(v.priceLow).toLocaleString('en-IN')}/m*
          <Icon.chevR size={12} color="var(--accent)" />
          <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4, color: 'var(--muted)', fontWeight: 500 }}>
            <Icon.pin size={12} color="var(--muted)" /> Maharashtra
          </span>
        </div>

        {/* feature pills */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginTop: 12, paddingBottom: 2 }} className="no-scroll">
          {[
            ['🛡️', '2-yr warranty'],
            ['🔄', '7-day return'],
            ['📋', '200-pt checks'],
          ].map(([ic, t], i) => (
            <span key={i} style={{
              flex: '0 0 auto', display: 'flex', alignItems: 'center', gap: 5,
              background: 'var(--accent-soft)', color: 'var(--ink)', borderRadius: 999,
              padding: '6px 11px', fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap',
            }}>
              <span style={{ fontSize: 12 }}>{ic}</span>{t}
            </span>
          ))}
        </div>
      </div>

      {/* footer split buttons */}
      <div style={{ display: 'flex', marginTop: 14, borderTop: '1px solid var(--line)' }}>
        <button onClick={(e) => { e.stopPropagation(); onTestDrive ? onTestDrive() : onClick(); }} style={{
          flex: 1, padding: '14px 0', background: 'transparent', border: 'none', borderRight: '1px solid var(--line)',
          color: 'var(--accent)', fontSize: 13.5, fontWeight: 700, cursor: 'pointer',
        }}>Free Test Drive</button>
        <button onClick={(e) => { e.stopPropagation(); onClick(); }} style={{
          flex: 1, padding: '14px 0', background: 'transparent', border: 'none',
          color: 'var(--ink)', fontSize: 13.5, fontWeight: 700, cursor: 'pointer',
        }}>View Details</button>
      </div>
    </Card>
  );
}

function emiFor(priceLakh) {
  const p = (priceLakh + 1.2) * 0.9 * 100000;
  const r = 8.9 / 12 / 100, n = 48;
  return Math.round((p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) / 10) * 10;
}

function Spec({ label, value, align = 'left' }) {
  return (
    <div style={{ textAlign: align }}>
      <div className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>{label}</div>
      <div style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>{value}</div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Form bits
// ────────────────────────────────────────────────────────────
function Field({ label, optional, children }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
        <label className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-2)' }}>{label}</label>
        {optional && <span style={{ fontSize: 10, color: 'var(--muted)' }}>Optional</span>}
      </div>
      {children}
    </div>
  );
}

function InputBase({ children, leading, trailing }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 14,
      padding: '0 14px', minHeight: 48,
    }}>
      {leading}
      <div style={{ flex: 1 }}>{children}</div>
      {trailing}
    </div>
  );
}

function TextInput({ value, onChange, placeholder, leading, trailing }) {
  return (
    <InputBase leading={leading} trailing={trailing}>
      <input value={value || ''} onChange={(e) => onChange && onChange(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent',
          fontSize: 15, color: 'var(--ink)', padding: '14px 0' }} />
    </InputBase>
  );
}

function SelectInput({ value, options, onChange, placeholder }) {
  return (
    <InputBase trailing={<Icon.chevD size={14} color="var(--muted)" />}>
      <select value={value || ''} onChange={(e) => onChange && onChange(e.target.value)} style={{
        width: '100%', border: 'none', outline: 'none', background: 'transparent',
        appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none',
        fontSize: 15, color: value ? 'var(--ink)' : 'var(--muted)', padding: '14px 0',
        fontFamily: 'inherit',
      }}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </InputBase>
  );
}

function Toggle({ on, onChange }) {
  return (
    <button onClick={() => onChange && onChange(!on)} style={{
      width: 46, height: 28, borderRadius: 999, padding: 3,
      background: on ? 'var(--accent)' : 'rgba(21,20,15,0.18)',
      border: 'none', display: 'flex', alignItems: 'center',
      justifyContent: on ? 'flex-end' : 'flex-start', transition: 'all 180ms ease',
    }}>
      <span style={{
        width: 22, height: 22, borderRadius: '50%', background: on ? 'var(--ink)' : '#fff',
        boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
      }} />
    </button>
  );
}

function Section({ title, action, children, style = {} }) {
  return (
    <div style={{ marginBottom: 24, ...style }}>
      <div style={{
        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
        padding: '0 18px 12px',
      }}>
        <h3 className="serif" style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: '-0.01em' }}>{title}</h3>
        {action && (
          <button onClick={action.onClick} className="mono" style={{
            background: 'transparent', border: 'none', padding: 0,
            fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase',
            color: 'var(--ink)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4,
          }}>{action.label} <Icon.arrowUR size={12} /></button>
        )}
      </div>
      {children}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Phone frame — minimal iPhone-style bezel without iOS status bar
// (we paint our own themed status bar inside each screen)
// ────────────────────────────────────────────────────────────
function PhoneFrame({ children, width = 392, height = 822 }) {
  return (
    <div style={{
      width, height, borderRadius: 48, overflow: 'hidden',
      position: 'relative', background: 'var(--bg)',
      boxShadow: '0 40px 80px -20px rgba(21,20,15,0.22), 0 0 0 1px rgba(21,20,15,0.18), 0 0 0 8px #1a1a18, 0 0 0 9px rgba(0,0,0,0.4)',
      fontFamily: 'Geist, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased',
    }}>
      {/* dynamic island */}
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 120, height: 34, borderRadius: 24, background: '#000', zIndex: 100,
      }} />
      {/* content */}
      <div style={{ height: '100%', width: '100%', position: 'relative' }}>
        {children}
      </div>
      {/* home indicator */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 200,
        height: 32, display: 'flex', justifyContent: 'center', alignItems: 'flex-end',
        paddingBottom: 8, pointerEvents: 'none',
      }}>
        <div style={{
          width: 135, height: 5, borderRadius: 100,
          background: 'rgba(21,20,15,0.45)',
        }} />
      </div>
    </div>
  );
}

Object.assign(window, {
  Icon, StatusBar, TopBar, IconButton, Avatar,
  Button, Card, Tag, TabBar, OEMMark, PriceRange, VehicleCard, Spec,
  Field, InputBase, TextInput, SelectInput, Toggle, Section,
  PhoneFrame, ImageCarousel, emiFor,
});
