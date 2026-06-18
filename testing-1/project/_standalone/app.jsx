// Main app — router + state + page layout.

const { useState: useStateA } = React;

function App() {
  const [t, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "palette": ["#FFFFFF","#0E1316","#0E7C5A","#C8932E"],
    "showThumbnails": true
  }/*EDITMODE-END*/);

  // Apply palette CSS vars
  React.useEffect(() => {
    const [bg, ink, accent, warm] = t.palette;
    document.documentElement.style.setProperty('--bg', bg);
    document.documentElement.style.setProperty('--ink', ink);
    document.documentElement.style.setProperty('--accent', accent);
    document.documentElement.style.setProperty('--warm', warm);
  }, [t.palette]);

  // Navigation state
  const [history, setHistory] = useStateA([{ id: 'home', params: {} }]);
  const current = history[history.length - 1];

  // App-level data state
  const [state, setStateRaw] = useStateA({
    saved: ['eicher-3015','volvo-l60h'],
    compared: ['al-2820','eicher-3015','tata-2823k'],
    needFinance: true,
    needExchange: true,
  });
  const set = (partial) => setStateRaw(s => ({ ...s, ...partial }));

  const nav = (id, params = {}) => {
    setHistory(h => [...h, { id, params }]);
  };

  // Tab bar handler — switches to top-level screens
  const tabFor = {
    home: 'home', category: 'category', compare: 'compare',
    enquiries: 'enquiries', profile: 'profile',
  };
  const onTab = (key) => {
    setHistory([{ id: key, params: {} }]);
  };

  const Screen = (SCREENS_EXTRA && SCREENS_EXTRA[current.id]) || SCREENS[current.id] || SCREENS.home;
  const showTabBar = ['home','category','enquiries','profile','compare'].includes(current.id);

  // Variation thumbnails - all screen IDs to show in the right rail
  const thumbScreens = [
    { id: 'home',     label: '01 Market' },
    { id: 'category', label: '02 Browse' },
    { id: 'listing',  label: '03 Listing' },
    { id: 'product',  label: '04 Product', params: { id: 'al-2820' } },
    { id: 'gallery',  label: '04a Gallery', params: { id: 'al-2820' } },
    { id: 'inspection-report', label: '04b Report', params: { id: 'al-2820' } },
    { id: 'test-drive', label: '04c Test Drive', params: { id: 'al-2820' } },
    { id: 'quote',    label: '05 Quote',    params: { id: 'al-2820' } },
    { id: 'exchange', label: '05a Exchange', params: { returnTo: 'quote', returnParams: { id: 'al-2820' } } },
    { id: 'enquiries',label: '06 Enquiries' },
    { id: 'enquiry',  label: '07 Status', params: { id: 'SC1256' } },
    { id: 'chat',     label: '07a Chat',   params: { id: 'SC1256' } },
    { id: 'accept',   label: '07b Accept', params: { id: 'al-2820' } },
    { id: 'negotiate',label: '07c Negotiate', params: { id: 'al-2820' } },
    { id: 'support',  label: '08 Support' },
    { id: 'finance',  label: '09 Finance' },
    { id: 'compare',  label: '10 Compare' },
    { id: 'sell',     label: '11 Sell' },
    { id: 'profile',  label: '12 Profile' },
  ];

  const currentLabel = thumbScreens.find(s => s.id === current.id)?.label || current.id;

  return (
    <>
      <div className="page">
        {/* Left: intro / context */}
        <div className="stage-left">
          <div className="kicker">ServCrust · Equipment Marketplace</div>
          <h1>Build. <em>Move.</em> Grow.</h1>
          <p>A reimagined high-fidelity prototype for buying, selling, financing and tracking heavy equipment. Aesthetic-led, MSME-first.</p>

          <div className="meta-row">
            <span className="pill">12 screens</span>
            <span className="pill solid">Interactive</span>
            <span className="pill lime">Hi-fi</span>
          </div>

          <div style={{ marginTop: 28, padding: '14px 0', borderTop: '1px solid var(--line-2)' }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 10 }}>Design system</div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
              {t.palette.map((c, i) => (
                <div key={i} style={{ flex: 1 }}>
                  <div style={{ height: 36, borderRadius: 8, background: c, border: '1px solid rgba(0,0,0,0.06)' }} />
                  <div className="mono" style={{ fontSize: 9, marginTop: 4, letterSpacing: '0.08em', color: 'var(--muted)' }}>{c}</div>
                </div>
              ))}
            </div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 14 }}>Typography</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
              <span className="serif" style={{ fontSize: 28, color: 'var(--ink)' }}>Instrument Serif</span>
              <span style={{ fontSize: 11, color: 'var(--muted)' }}>display</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)' }}>Geist Sans</span>
              <span style={{ fontSize: 11, color: 'var(--muted)' }}>ui</span>
            </div>
          </div>

          <div style={{ marginTop: 24, padding: '14px 0', borderTop: '1px solid var(--line-2)' }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8 }}>How to use</div>
            <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.55 }}>
              Tap anything in the phone to navigate. Use the screen list (right) to jump. Open <b>Tweaks</b> to change palette, typography & flow.
            </div>
          </div>
        </div>

        {/* Center: the device */}
        <div className="device-stage" data-screen-label={currentLabel}>
          <PhoneFrame width={392} height={822}>
            <Screen state={state} nav={nav} set={set} params={current.params} />
            {showTabBar && (
              <TabBar
                active={tabFor[current.id] || 'home'}
                onChange={onTab}
              />
            )}
          </PhoneFrame>
          <div className="screen-label"><b>{currentLabel}</b> &nbsp;·&nbsp; tap through the phone to navigate</div>
        </div>

        {/* Right: thumbnail nav */}
        {t.showThumbnails && (
          <div style={{ position: 'sticky', top: 48, maxWidth: 200, paddingTop: 16 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 14 }}>All Screens</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {thumbScreens.map(s => {
                const isActive = current.id === s.id;
                return (
                  <button key={s.id} onClick={() => setHistory([{ id: s.id, params: s.params || {} }])}
                    style={{
                      background: isActive ? 'var(--ink)' : 'transparent',
                      color: isActive ? 'var(--bg)' : 'var(--ink)',
                      border: 'none',
                      padding: '8px 12px', borderRadius: 8,
                      textAlign: 'left', fontSize: 12, fontWeight: 500,
                      fontFamily: 'Geist Mono, monospace', letterSpacing: '0.04em',
                      display: 'flex', alignItems: 'center', gap: 8,
                    }}>
                    <span style={{
                      width: 6, height: 6, borderRadius: 999,
                      background: isActive ? 'var(--accent)' : 'rgba(21,20,15,0.18)',
                    }} />
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Palette">
          <TweakColor label="Color system" value={t.palette}
            options={[
              ['#FFFFFF','#0E1316','#0E7C5A','#C8932E'], // emerald + amber (default)
              ['#FFFFFF','#0F0F0F','#FF5C2A','#3B2B1F'], // coral + charcoal
              ['#0E1316','#FFFFFF','#0E7C5A','#C8932E'], // dark mode
              ['#FFFFFF','#0B1F3A','#E73C5C','#0B1F3A'], // navy + crimson
              ['#FFFFFF','#1A1A1A','#5B21B6','#F59E0B'], // violet + amber
              ['#FFFFFF','#0A0A0A','#1F4FA8','#FF6B35'], // classic blue + orange
            ]}
            onChange={(v) => setTweak('palette', v)}
          />
        </TweakSection>
        <TweakSection label="Layout">
          <TweakToggle label="Show screen list" value={t.showThumbnails} onChange={(v) => setTweak('showThumbnails', v)} />
        </TweakSection>
        <TweakSection label="Quick jump">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {thumbScreens.map(s => (
              <button key={s.id} onClick={() => setHistory([{ id: s.id, params: s.params || {} }])}
                style={{
                  background: current.id === s.id ? '#fff' : 'rgba(255,255,255,0.06)',
                  color: current.id === s.id ? '#000' : '#fff',
                  border: '1px solid rgba(255,255,255,0.15)',
                  padding: '8px 10px', borderRadius: 8,
                  fontFamily: 'Geist Mono, monospace', fontSize: 10, letterSpacing: '0.06em',
                  textAlign: 'left', cursor: 'pointer',
                }}>
                {s.label}
              </button>
            ))}
          </div>
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
