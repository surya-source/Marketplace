// All marketplace screens.
// Each screen receives { state, nav, set } where:
//   state — global app state (saved, compared, enquiries, form values, etc)
//   nav   — function(screenId, params?) to navigate
//   set   — function(partialState) to merge state
//
// Screens export to window.SCREENS map.

const { useState: useStateS, useEffect: useEffectS, useMemo: useMemoS } = React;

// ═══════════════════════════════════════════════════════════
// 01 · HOME — Marketplace landing
// ═══════════════════════════════════════════════════════════
function HomeScreen({ state, nav, set }) {
  const actions = [
    { id: 'buy',     title: 'Buy',     sub: 'New & used',            icon: Icon.rupee,   to: () => nav('category') },
    { id: 'sell',    title: 'Sell',    sub: 'Best value, fast',      icon: Icon.swap,    to: () => nav('sell') },
    { id: 'finance', title: 'Finance', sub: 'From 8.9% p.a.',        icon: Icon.spark,   to: () => nav('finance', { from: 'home' }) },
    { id: 'track',   title: 'Track',   sub: 'All your enquiries',    icon: Icon.list,    to: () => nav('enquiries') },
  ];

  return (
    <div className="app">
      <div className="scroll no-scroll">
        <StatusBar />
        <TopBar title="ServCrust" subtitle="Maharashtra, IN" />

        {/* Hero — full-bleed photo banner */}
        <div style={{ padding: '4px 18px 18px' }}>
          <div style={{
            position: 'relative', overflow: 'hidden', borderRadius: 22,
            background: 'var(--ink)', minHeight: 230,
          }}>
            <img src={BANNERS.hero} alt=""
              onError={(e) => { e.target.style.display = 'none'; }}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.62 }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(180deg, rgba(14,19,22,0.2) 0%, rgba(14,19,22,0.78) 100%)',
            }} />
            <div style={{ position: 'relative', padding: '20px 20px 22px', color: '#fff' }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85, fontWeight: 600 }}>
                One platform · Multiple solutions
              </div>
              <h1 className="serif" style={{ margin: '8px 0 0', fontSize: 32, lineHeight: 1.05, fontWeight: 800, letterSpacing: '-0.025em', color: '#fff' }}>
                Everything you need<br />for your business,<br /><span style={{ color: 'var(--accent)' }}>all in one place.</span>
              </h1>
              <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600 }}>
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--accent)' }} />
                  12,000+ live listings
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600, marginLeft: 14 }}>
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: '#fff' }} />
                  Verified OEMs
                </span>
              </div>
            </div>
          </div>

          {/* Search */}
          <div style={{ marginTop: 14 }}>
            <TextInput placeholder="Search 'Ashok Leyland 2820', 'JCB 3DX'..."
              leading={<Icon.search size={18} color="var(--muted)" />}
              trailing={<button onClick={() => nav('listing')} style={{ background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 999, padding: '8px 14px', fontSize: 11, fontWeight: 700, letterSpacing: 0.2, cursor: 'pointer' }}>SEARCH</button>}
            />
          </div>
        </div>

        {/* 4 action cards — clean professional, icon + text only */}
        <div style={{ padding: '0 18px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8 }}>
          {actions.map(a => {
            const I = a.icon;
            return (
              <button key={a.id} onClick={a.to} style={{
                background: 'var(--card)', border: '1px solid var(--line)',
                borderRadius: 16, padding: '14px 10px', textAlign: 'center',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                transition: 'all 150ms ease', minHeight: 96,
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 12, background: 'var(--accent-soft)', color: 'var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <I size={18} />
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)' }}>{a.title}</div>
                <div style={{ fontSize: 9.5, color: 'var(--muted)', fontWeight: 500, lineHeight: 1.2 }}>{a.sub}</div>
              </button>
            );
          })}
        </div>

        {/* Featured OEMs strip */}
        <Section title="Featured OEMs" action={{ label: 'View all', onClick: () => nav('listing') }} style={{ marginTop: 28 }}>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 18px 4px' }} className="no-scroll">
            {OEMS.map(o => (
              <button key={o.id} onClick={() => nav('listing', { oem: o.id })} style={{
                flex: '0 0 104px', textAlign: 'center', background: 'transparent', border: 'none', padding: 0,
              }}>
                <div style={{
                  width: 104, height: 96, borderRadius: 22, background: 'var(--card)',
                  border: '1px solid var(--line)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4,
                  position: 'relative',
                }}>
                  <OEMMark mark={o.mark} color={o.color} size={40} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginTop: 2 }}>
                    <svg width="10" height="10" viewBox="0 0 14 14"><path d="M7 1l1.8 3.7L13 5.3l-3 2.9.7 4.1L7 10.4l-3.7 1.9.7-4.1-3-2.9 4.2-.6z" fill="var(--warm)"/></svg>
                    <span style={{ fontSize: 11, fontWeight: 700 }}>{o.rating}</span>
                  </div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, marginTop: 8 }}>{o.name}</div>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.10em', color: 'var(--muted)', marginTop: 2 }}>{o.reviews} REVIEWS</div>
              </button>
            ))}
          </div>
        </Section>

        {/* Recommended */}
        <Section title="Recommended for you" action={{ label: 'View all', onClick: () => nav('listing') }}>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 18px 4px' }} className="no-scroll">
            <RecCard
              eyebrow="For Crusher Owners"
              title="Tippers built for heavy duty"
              footer="From ₹26 L"
              v={VEHICLES[0]}
              color="var(--warm)"
              onClick={() => nav('listing')}
            />
            <RecCard
              eyebrow="Used · Great Deals"
              title="Verified used equipment"
              footer="Inspected · 200+ pts"
              v={VEHICLES[3]}
              color="var(--ink)"
              onClick={() => nav('listing')}
            />
            <RecCard
              eyebrow="Premium · Imports"
              title="Volvo, JCB, Komatsu"
              footer="Premium finance"
              v={VEHICLES[4]}
              color="#1F4D34"
              onClick={() => nav('listing')}
            />
          </div>
        </Section>

        {/* Ongoing offers */}
        <Section title="Ongoing offers" action={{ label: 'See all', onClick: () => nav('listing') }}>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 18px 4px' }} className="no-scroll">
            <OfferTile onClick={() => nav('listing')} eyebrow="Free service" sub="1 year free maintenance on select models" bg="var(--accent)" fg="#fff" />
            <OfferTile onClick={() => nav('finance')} eyebrow="Low EMI" sub="Starting at ₹54,000/mo" bg="var(--ink)" fg="#fff" />
            <OfferTile onClick={() => nav('sell')} eyebrow="Exchange Bonus" sub="Upto ₹1,00,000 on old vehicles" bg="var(--warm)" fg="#fff" />
          </div>
        </Section>

        {/* Recent enquiries */}
        <Section title="Recent enquiries" action={{ label: 'Track all', onClick: () => nav('enquiries') }}>
          <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {ENQUIRIES.slice(0, 3).map(e => (
              <EnquiryRow key={e.id} e={e} onClick={() => nav('enquiry', { id: e.id })} />
            ))}
          </div>
        </Section>

        {/* Help CTA */}
        <div style={{ padding: '4px 18px 24px' }}>
          <Card padding={16} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'var(--ink)', color: 'var(--bg)', borderRadius: 22 }}>
            <div>
              <div className="serif" style={{ fontSize: 22, lineHeight: 1.1 }}>Need help deciding?</div>
              <div style={{ fontSize: 12, opacity: 0.7, marginTop: 4 }}>Talk to a ServCrust expert</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <IconButton dark><Icon.phone size={16} /></IconButton>
              <IconButton lime><Icon.chat size={16} /></IconButton>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function RecCard({ eyebrow, title, footer, v, color, onClick }) {
  const [err, setErr] = useStateS(false);
  return (
    <button onClick={onClick} style={{
      flex: '0 0 260px', height: 220, background: color, color: '#fff', border: 'none',
      borderRadius: 22, padding: 0, textAlign: 'left', position: 'relative', overflow: 'hidden',
    }}>
      {/* Bg image */}
      {!err && v.img && (
        <img src={v.img} alt="" onError={() => setErr(true)}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }}
        />
      )}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.7) 100%)' }} />
      <div style={{ position: 'relative', padding: 16, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.85, fontWeight: 600 }}>{eyebrow}</div>
          <div className="serif" style={{ fontSize: 22, lineHeight: 1.1, marginTop: 6, maxWidth: '90%', fontWeight: 700 }}>{title}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 11, opacity: 0.85, fontWeight: 600 }}>{footer}</span>
          <span style={{ width: 30, height: 30, borderRadius: 999, background: 'rgba(255,255,255,0.95)', color: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon.arrowUR size={14} />
          </span>
        </div>
      </div>
    </button>
  );
}

function OfferTile({ eyebrow, sub, bg, fg, onClick }) {
  return (
    <button onClick={onClick} style={{ flex: '0 0 220px', background: bg, color: fg, borderRadius: 18, padding: 14, border: 'none', textAlign: 'left', cursor: 'pointer' }}>
      <div className="serif" style={{ fontSize: 24, lineHeight: 1, fontWeight: 800 }}>{eyebrow}</div>
      <div style={{ fontSize: 11, marginTop: 6, opacity: 0.8 }}>{sub}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 18 }}>
        <span className="mono" style={{ fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.75, fontWeight: 700 }}>Valid till 31 May</span>
        <Icon.arrowUR size={14} />
      </div>
    </button>
  );
}

function EnquiryRow({ e, onClick }) {
  const statusVariant = e.statusKey === 'dealer' ? 'good' : e.statusKey === 'review' ? 'info' : 'cream';
  return (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12,
      background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 16,
      padding: '10px 12px', textAlign: 'left', width: '100%',
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 10, background: 'var(--bg-2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        {e.type === 'Buy' ? <Icon.rupee size={20} color="var(--ink)" /> : <Icon.swap size={20} color="var(--ink)" />}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="mono" style={{ fontSize: 11, color: 'var(--ink)', fontWeight: 600 }}>#{e.id}</span>
          <span style={{ fontSize: 12, color: 'var(--muted)' }}>· {e.type}</span>
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.sub}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
        <Tag variant={statusVariant} size="xs">{e.status}</Tag>
        <span className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>{e.when}</span>
      </div>
    </button>
  );
}

// ═══════════════════════════════════════════════════════════
// 02 · CATEGORY SELECTION
// ═══════════════════════════════════════════════════════════
function CategoryScreen({ state, nav, set }) {
  return (
    <div className="app">
      <div className="scroll no-scroll">
        <StatusBar />
        <TopBar onBack={() => nav('home')} subtitle="Step 1 of 4" title="Choose equipment" />

        <div style={{ padding: '8px 18px 20px' }}>
          <h1 className="serif" style={{ margin: 0, fontSize: 36, lineHeight: 0.98, fontWeight: 800, letterSpacing: '-0.02em' }}>
            What are you<br />looking for, <span style={{ color: 'var(--accent)' }}>Rohan?</span>
          </h1>
          <p style={{ marginTop: 10, fontSize: 13, color: 'var(--ink-2)' }}>
            Pick a category. We'll show only verified OEM listings and trusted dealers in your region.
          </p>
        </div>

        <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => nav('listing', { category: c.id })} style={{
              background: 'var(--card)', border: '1px solid var(--line)',
              borderRadius: 20, padding: 14, textAlign: 'left',
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <div style={{
                width: 88, height: 64, borderRadius: 12, background: 'var(--bg-2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
                flexShrink: 0,
              }}>
                <VehicleArt silo={c.silo} color="#15140F" accent="#5A554A" width={100} height={60} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                  <div className="serif" style={{ fontSize: 22, fontWeight: 800 }}>{c.name}</div>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.1em' }}>{c.count} LISTED</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 2 }}>{c.desc}</div>
              </div>
              <Icon.chevR size={14} color="var(--muted)" />
            </button>
          ))}
        </div>

        <div style={{ padding: '20px 18px' }}>
          <Card padding={16} style={{
            background: 'var(--accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            borderRadius: 20,
          }}>
            <div>
              <div className="serif" style={{ fontSize: 22, lineHeight: 1, fontWeight: 700 }}>Not sure what<br />you need?</div>
              <div style={{ fontSize: 11, opacity: 0.85, marginTop: 6 }}>Talk to our expert</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <IconButton dark><Icon.phone size={16} /></IconButton>
              <IconButton dark><Icon.chat size={16} /></IconButton>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// 03 · LISTING
// ═══════════════════════════════════════════════════════════
function ListingScreen({ state, nav, set, params }) {
  const [sortOpen, setSortOpen] = useStateS(false);
  const [sortBy, setSortBy] = useStateS('Recommended');
  const [filter, setFilter] = useStateS('All Brands');

  const compared = state.compared || [];
  const saved = state.saved || [];

  const list = VEHICLES;

  return (
    <div className="app">
      <div className="scroll">
        <StatusBar />
        <TopBar onBack={() => nav('category')} subtitle="Tippers · All Brands" title="86 listings" />

        {/* Filter row */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '4px 18px 12px' }} className="no-scroll">
          <FilterChip label="Brand: All" active />
          <FilterChip label="Budget: ₹25–35 L" />
          <FilterChip label="Payload: 15–18T" />
          <FilterChip label="In stock" />
          <FilterChip label="Used" />
        </div>

        {/* Sort/filter bar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 18px 14px',
        }}>
          <button style={{ background: 'transparent', border: '1px solid var(--line-2)', borderRadius: 999, padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, fontWeight: 600 }}>
            <Icon.filter size={14} /> Filter <span className="mono" style={{ color: 'var(--warm)' }}>·3</span>
          </button>
          <button onClick={() => setSortOpen(!sortOpen)} style={{ background: 'transparent', border: '1px solid var(--line-2)', borderRadius: 999, padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, fontWeight: 600 }}>
            <Icon.sort size={14} /> Sort: {sortBy} <Icon.chevD size={12} />
          </button>
        </div>

        {/* Listings */}
        <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {list.map(v => (
            <VehicleCard
              key={v.id}
              v={v}
              compared={compared.includes(v.id)}
              saved={saved.includes(v.id)}
              onClick={() => nav('product', { id: v.id })}
              onCompare={(e) => { e.stopPropagation(); toggleArr(state, set, 'compared', v.id); }}
              onSave={(e) => { e.stopPropagation(); toggleArr(state, set, 'saved', v.id); }}
            />
          ))}
        </div>

        <div style={{ padding: '24px 18px 12px', textAlign: 'center' }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            ▾ More options coming soon
          </div>
        </div>
      </div>

      {/* Compare bar */}
      {compared.length > 0 && (
        <div style={{
          position: 'absolute', bottom: 16, left: 16, right: 16, zIndex: 60,
          background: 'var(--ink)', color: 'var(--bg)', borderRadius: 999,
          padding: '6px 6px 6px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: '0 14px 30px -10px rgba(21,20,15,0.4)',
        }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{compared.length} selected to compare</div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>Up to 3 vehicles</div>
          </div>
          <Button variant="lime" size="md" onClick={() => nav('compare')}>Compare →</Button>
        </div>
      )}
    </div>
  );
}

function FilterChip({ label, active }) {
  return (
    <button style={{
      flex: '0 0 auto',
      background: active ? 'var(--ink)' : 'var(--card)',
      color: active ? 'var(--bg)' : 'var(--ink)',
      border: '1px solid', borderColor: active ? 'var(--ink)' : 'var(--line)',
      borderRadius: 999, padding: '8px 12px', fontSize: 12, fontWeight: 500,
      display: 'flex', alignItems: 'center', gap: 6,
    }}>
      {label}
      {active && <Icon.chevD size={11} />}
    </button>
  );
}

function toggleArr(state, set, key, id) {
  const cur = state[key] || [];
  const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
  set({ [key]: next });
}

// ═══════════════════════════════════════════════════════════
// 04 · PRODUCT DETAIL
// ═══════════════════════════════════════════════════════════
function ProductScreen({ state, nav, set, params }) {
  const id = (params && params.id) || 'al-2820';
  const v = VEHICLES.find(x => x.id === id) || VEHICLES[0];
  const saved = (state.saved || []).includes(v.id);
  const compared = (state.compared || []).includes(v.id);
  const [imgIdx, setImgIdx] = useStateS(0);
  const [emiOpen, setEmiOpen] = useStateS(false);
  const gallery = v.gallery && v.gallery.length ? v.gallery : (v.img ? [v.img] : []);
  const [imgErr, setImgErr] = useStateS({});

  const emi = useMemoS(() => {
    const p = v.priceLow * 100000;
    const r = 8.9 / 12 / 100, n = 48;
    return Math.round((p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  }, [v.priceLow]);

  return (
    <div className="app">
      <div className="scroll">
        <StatusBar />
        <TopBar onBack={() => nav('listing')} transparent
          right={
            <>
              <IconButton onClick={() => toggleArr(state, set, 'saved', v.id)}>
                <Icon.heart size={18} color={saved ? 'var(--warm)' : 'currentColor'} fill={saved ? 'var(--warm)' : 'none'} />
              </IconButton>
              <IconButton><Icon.arrowUR size={18} /></IconButton>
            </>
          }
        />

        {/* Hero image with carousel */}
        <div style={{ padding: '0 18px' }}>
          <div style={{
            background: 'var(--card)', borderRadius: 22, padding: 16,
            border: '1px solid var(--line)', position: 'relative',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <Tag variant="good" size="xs" icon={<span style={{width:6,height:6,background:'var(--good)',borderRadius:999}}/>}>{v.inStock ? 'In Stock · 2 units' : '3 week lead'}</Tag>
              <span className="mono" style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.14em' }}>{imgIdx + 1} / {Math.max(gallery.length, 1)}</span>
            </div>

            <div style={{ borderRadius: 14, overflow: 'hidden', position: 'relative', background: '#000', height: 240 }}>
              {gallery[imgIdx] && !imgErr[imgIdx] ? (
                <img src={gallery[imgIdx]} alt={v.name}
                  onError={() => setImgErr(e => ({ ...e, [imgIdx]: true }))}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              ) : (
                <VehicleArt silo={v.silo} color={v.color} accent={v.accent} width="100%" height={240} />
              )}
              {/* Prev/next */}
              {gallery.length > 1 && (
                <>
                  <button onClick={(e) => { e.stopPropagation(); setImgIdx(i => Math.max(0, i - 1)); }}
                    style={{ position: 'absolute', top: '50%', left: 10, transform: 'translateY(-50%)', width: 32, height: 32, borderRadius: 999, background: 'rgba(255,255,255,0.85)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon.back size={14} /></button>
                  <button onClick={(e) => { e.stopPropagation(); setImgIdx(i => Math.min(gallery.length - 1, i + 1)); }}
                    style={{ position: 'absolute', top: '50%', right: 10, transform: 'translateY(-50%)', width: 32, height: 32, borderRadius: 999, background: 'rgba(255,255,255,0.85)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon.chevR size={14} /></button>
                </>
              )}
              <button style={{
                position: 'absolute', bottom: 10, right: 10,
                background: 'rgba(0,0,0,0.7)', color: '#fff', border: 'none',
                borderRadius: 8, padding: '6px 10px', fontSize: 10, fontWeight: 600,
                display: 'flex', alignItems: 'center', gap: 6, letterSpacing: 0.5,
              }}>
                <svg width="10" height="10" viewBox="0 0 10 10"><polygon points="1,0 9,5 1,10" fill="#fff"/></svg>
                360° VIEW
              </button>
            </div>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginTop: 10 }}>
              {(gallery.length ? gallery : [null]).map((_, i) => (
                <button key={i} onClick={() => setImgIdx(i)} style={{
                  width: i === imgIdx ? 22 : 6, height: 6, borderRadius: 3, border: 'none',
                  background: i === imgIdx ? 'var(--ink)' : 'rgba(14,19,22,0.20)',
                  transition: 'all 200ms', padding: 0, cursor: 'pointer',
                }} />
              ))}
            </div>
          </div>
        </div>

        {/* Live activity strip */}
        <div style={{ padding: '14px 18px 0' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
            background: 'var(--accent-soft)', borderRadius: 14, fontSize: 12, color: 'var(--ink)',
          }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: 'var(--accent)', boxShadow: '0 0 0 4px rgba(14,124,90,0.18)', flexShrink: 0 }} />
            <span style={{ fontWeight: 600 }}>14 buyers</span>
            <span style={{ color: 'var(--ink-2)' }}>viewing this · 3 booked today · price stable for 7 days</span>
          </div>
        </div>

        {/* Title + price */}
        <div style={{ padding: '18px 18px 0' }}>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)' }}>{v.oem} · {v.type}</div>
          <h1 className="serif" style={{ margin: '6px 0 0', fontSize: 32, lineHeight: 1.02, fontWeight: 800, letterSpacing: '-0.015em' }}>
            {v.name}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: 11, color: 'var(--muted)' }}>
            <span>1,200+ units delivered</span>
            <span>·</span>
            <span>BS6 Phase II</span>
            <span>·</span>
            <span>2025 model year</span>
          </div>
          <div style={{ marginTop: 14, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <div className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>Price range</div>
              <PriceRange low={v.priceLow} high={v.priceHigh} size="lg" />
            </div>
            <button onClick={() => nav('gallery', { id: v.id })} className="mono" style={{ background: 'var(--accent-soft)', color: 'var(--accent)', border: 'none', borderRadius: 999, padding: '8px 14px', fontSize: 10, letterSpacing: '0.14em', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>VIEW ALL PHOTOS <Icon.arrowUR size={12} color="currentColor"/></button>
          </div>
        </div>

        {/* Specs grid */}
        <div style={{ padding: '18px 18px 0' }}>
          <Card padding={0} style={{ overflow: 'hidden', border: '1px solid var(--line)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
              <SpecCell label="Payload" value={v.payload} />
              <SpecCell label="Power"   value={v.power} borderLeft />
              <SpecCell label="Mileage" value={v.mileage} borderTop />
              <SpecCell label="Engine"  value={v.engine} borderTop borderLeft />
            </div>
          </Card>
        </div>

        {/* Detailed specs accordion */}
        <div style={{ padding: '14px 18px 0' }}>
          <DetailAccordion title="Full technical specs">
            <SpecsList rows={[
              ['GVW', '28,200 kg'],
              ['Wheelbase', '3,800 mm'],
              ['Fuel tank', '300 L'],
              ['Tyre size', '10.00 R20'],
              ['Suspension', 'Parabolic leaf spring'],
              ['Brakes', 'Dual circuit air, ABS'],
              ['Transmission', '9-speed manual'],
              ['Cabin', 'Day cab with AC'],
              ['Emission', 'BS6 Phase II'],
            ]} />
          </DetailAccordion>
          <DetailAccordion title="What's included">
            <ul style={{ margin: 0, padding: '0 0 0 18px', fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.7 }}>
              <li>Free 1st service + 5,000 km warranty</li>
              <li>RC, Insurance, Pollution certificate</li>
              <li>2 year unlimited km drivetrain warranty</li>
              <li>Roadside assistance · 12 months</li>
            </ul>
          </DetailAccordion>
          <DetailAccordion title="Documents available">
            <DocList docs={[
              { name: 'RC Book', status: 'verified' },
              { name: 'Insurance certificate', status: 'verified' },
              { name: 'Inspection report (200-pt)', status: 'verified' },
              { name: 'Service history', status: 'pending' },
            ]} />
          </DetailAccordion>
        </div>

        {/* Key highlights */}
        <div style={{ padding: '20px 18px 0' }}>
          <h3 className="serif" style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>Key highlights</h3>
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {v.highlights.map((h, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{
                  width: 20, height: 20, borderRadius: 999, background: 'var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1,
                }}><Icon.check size={12} color="#fff" /></span>
                <span style={{ fontSize: 14, color: 'var(--ink)', lineHeight: 1.45 }}>{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* EMI breakdown card */}
        <div style={{ padding: '20px 18px 0' }}>
          <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
            <button onClick={() => setEmiOpen(o => !o)} style={{
              width: '100%', padding: 16, background: 'transparent', border: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'left',
            }}>
              <div>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: 'var(--muted)' }}>EMI STARTS AT</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
                  <span className="serif" style={{ fontSize: 26, fontWeight: 800, lineHeight: 1 }}>₹{emi.toLocaleString('en-IN')}</span>
                  <span style={{ fontSize: 13, color: 'var(--muted)' }}>/ month</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>48 months · 8.9% p.a. · 90% finance</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>{emiOpen ? 'Hide' : 'See breakup'}</span>
                <Icon.chevD size={14} color="var(--accent)" />
              </div>
            </button>
            {emiOpen && (
              <div style={{ borderTop: '1px solid var(--line)', padding: 16 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
                  <Row k="On-road price"        v={`₹${v.priceLow + 1.2} L`} />
                  <Row k="Down payment (10%)"   v={`₹${((v.priceLow + 1.2) * 0.1).toFixed(2)} L`} />
                  <Row k="Loan principal"       v={`₹${((v.priceLow + 1.2) * 0.9).toFixed(2)} L`} />
                  <Row k="Tenure"               v="48 months" />
                  <Row k="Interest rate"        v="8.9% p.a." />
                  <div style={{ height: 1, background: 'var(--line)', margin: '6px 0' }} />
                  <Row k="Monthly EMI"          v={`₹${emi.toLocaleString('en-IN')}`} bold />
                  <Row k="Total payable"        v={`₹${(emi * 48).toLocaleString('en-IN')}`} />
                  <Row k="Interest paid"        v={`₹${(emi * 48 - ((v.priceLow + 1.2) * 0.9) * 100000).toLocaleString('en-IN')}`} muted />
                </div>
                <Button variant="lime" size="md" wide style={{ marginTop: 12 }}
                  onClick={() => nav('finance', { from: 'product' })}>Customize EMI</Button>
              </div>
            )}
          </Card>
        </div>

        {/* Dealer / Seller card */}
        <div style={{ padding: '20px 18px 0' }}>
          <h3 className="serif" style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>Verified seller</h3>
          <Card padding={16} style={{ marginTop: 10, border: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--ink))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 18 }}>BM</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 700 }}>Bharat Motors, Pune</span>
                  <span style={{ width: 16, height: 16, borderRadius: 999, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon.check size={10} color="#fff" /></span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Authorized dealer · 12 yrs · 4.8 ⭐ (3.2k)</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 14, padding: '12px 0 0', borderTop: '1px dashed var(--line)' }}>
              <DealerStat label="Listings" value="48" />
              <DealerStat label="Avg response" value="14 min" />
              <DealerStat label="Hubs" value="3 cities" />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <Button variant="outline" size="sm" style={{ flex: 1 }} icon={<Icon.phone size={12} />} onClick={() => nav('support')}>Call</Button>
              <Button variant="outline" size="sm" style={{ flex: 1 }} icon={<Icon.chat size={12} />} onClick={() => nav('support')}>Chat</Button>
              <Button variant="outline" size="sm" style={{ flex: 1 }} icon={<Icon.pin size={12} />}>Visit</Button>
            </div>
          </Card>
        </div>

        {/* Inspection report */}
        <div style={{ padding: '20px 18px 0' }}>
          <Card padding={16} style={{ border: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--accent)', fontWeight: 700 }}>200-POINT INSPECTION</div>
                <div className="serif" style={{ fontSize: 20, fontWeight: 800, marginTop: 2 }}>Passed · 192 / 200</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Last inspected · 9 days ago</div>
              </div>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'conic-gradient(var(--accent) 96%, var(--bg-3) 96%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14 }}>96%</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 14 }}>
              {[
                ['Engine & drive', 'A'], ['Body & chassis', 'A'],
                ['Cabin & comfort', 'A-'], ['Electricals', 'B+'],
              ].map(([k, g]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'var(--bg-2)', borderRadius: 10 }}>
                  <span style={{ fontSize: 12, color: 'var(--ink-2)' }}>{k}</span>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{g}</span>
                </div>
              ))}
            </div>
            <Button variant="ghost" size="sm" wide style={{ marginTop: 12 }} onClick={() => nav('inspection-report', { id: v.id })}>View full report →</Button>
          </Card>
        </div>

        {/* Reviews */}
        <Section title="Owner reviews" action={{ label: 'See all 248' }} style={{ marginTop: 24 }}>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 18px 4px' }} className="no-scroll">
            {[
              { name: 'Rajeev S.', loc: 'Nashik', rating: 5, body: 'Excellent for crusher work. Mileage is honest. Service support nearby helps.' },
              { name: 'Priya K.',  loc: 'Pune',    rating: 4, body: 'Pickup is great even fully loaded. Cabin AC could be better in summer.' },
              { name: 'Mohan T.',  loc: 'Aurangabad', rating: 5, body: 'My 2nd unit. Resale value held up at 70% after 3 years.' },
            ].map((r, i) => (
              <div key={i} style={{ flex: '0 0 240px', background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 16, padding: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--ink)', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{r.name.split(' ').map(x => x[0]).join('')}</div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600 }}>{r.name}</div>
                      <div style={{ fontSize: 10, color: 'var(--muted)' }}>{r.loc}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    {[1,2,3,4,5].map(s => (
                      <svg key={s} width="11" height="11" viewBox="0 0 14 14"><path d="M7 1l1.8 3.7L13 5.3l-3 2.9.7 4.1L7 10.4l-3.7 1.9.7-4.1-3-2.9 4.2-.6z" fill={s <= r.rating ? 'var(--warm)' : 'var(--bg-3)'}/></svg>
                    ))}
                  </div>
                </div>
                <p style={{ margin: '10px 0 0', fontSize: 12, lineHeight: 1.5, color: 'var(--ink-2)' }}>"{r.body}"</p>
              </div>
            ))}
          </div>
        </Section>

        {/* FAQ */}
        <div style={{ padding: '0 18px 0' }}>
          <h3 className="serif" style={{ margin: '0 0 10px', fontSize: 22, fontWeight: 800 }}>Questions buyers ask</h3>
          {[
            { q: 'What is the difference between BS6 Phase I & II?', a: 'Phase II adds OBD-II monitoring and tighter NOx control via SCR + AdBlue.' },
            { q: 'Can I get this with sleeper cabin?', a: 'Yes — sleeper variant is available with +₹1.4 L. Lead time 3 weeks.' },
            { q: 'Service network in Maharashtra?', a: '46 authorized service centers, 200+ touchpoints across the state.' },
          ].map((qa, i) => (
            <DetailAccordion key={i} title={qa.q} compact>
              <p style={{ margin: 0, fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.6 }}>{qa.a}</p>
            </DetailAccordion>
          ))}
        </div>

        {/* Finance + Exchange toggles */}
        <div style={{ padding: '20px 18px 0' }}>
          <Card padding={16} style={{ border: '1px solid var(--line)' }}>
            <ToggleRow
              label="Need finance?"
              sub={`EMI from ₹${emi.toLocaleString('en-IN')}/mo · 8.9% p.a.`}
              on={state.needFinance ?? true}
              onChange={(val) => set({ needFinance: val })}
            />
            <div style={{ height: 1, background: 'var(--line)', margin: '14px 0' }} />
            <ToggleRow
              label="Exchange old vehicle?"
              sub="Get assured ₹1.2L+ bonus"
              on={state.needExchange ?? true}
              onChange={(val) => set({ needExchange: val })}
            />
          </Card>
        </div>

        {/* Trust strip */}
        <div style={{ padding: '20px 18px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
            {[
              { t: 'Money-back', s: '7 days' },
              { t: 'RTO support', s: 'End-to-end' },
              { t: 'Free delivery', s: 'In-state' },
            ].map((b, i) => (
              <div key={i} style={{ background: 'var(--bg-2)', borderRadius: 12, padding: '10px 12px', textAlign: 'center' }}>
                <div style={{ fontSize: 12, fontWeight: 700 }}>{b.t}</div>
                <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 2 }}>{b.s}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div style={{ padding: '20px 18px 18px' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <Button variant="ink" size="lg" style={{ flex: 2 }} onClick={() => nav('quote', { id: v.id })}>
              Request quote →
            </Button>
            <Button variant="lime" size="lg" style={{ flex: 1 }} onClick={() => nav('test-drive', { id: v.id })}>
              Test drive
            </Button>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
            <Button variant="outline" size="md" style={{ flex: 1 }} icon={<Icon.compare size={14}/>}
              onClick={() => { toggleArr(state, set, 'compared', v.id); }}>
              {compared ? 'Comparing' : 'Compare'}
            </Button>
            <Button variant="ghost" size="md" style={{ flex: 1 }} icon={<Icon.bookmark size={14}/>}
              onClick={() => toggleArr(state, set, 'saved', v.id)}>
              {saved ? 'Saved' : 'Save'}
            </Button>
          </div>
        </div>

        {/* Similar */}
        <Section title="Similar models" action={{ label: 'See more', onClick: () => nav('listing') }} style={{ marginTop: 8 }}>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 18px 4px' }} className="no-scroll">
            {VEHICLES.filter(x => x.id !== v.id && x.silo === v.silo).map(x => (
              <div key={x.id} style={{ flex: '0 0 220px' }}>
                <VehicleCard v={x} dense onClick={() => nav('product', { id: x.id })}
                  onSave={(e) => { e.stopPropagation(); toggleArr(state, set, 'saved', x.id); }}
                  onCompare={(e) => { e.stopPropagation(); toggleArr(state, set, 'compared', x.id); }}
                  saved={(state.saved||[]).includes(x.id)}
                  compared={(state.compared||[]).includes(x.id)}
                />
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

function SpecCell({ label, value, borderTop, borderLeft }) {
  return (
    <div style={{
      padding: '14px 16px',
      borderTop: borderTop ? '1px solid var(--line)' : 'none',
      borderLeft: borderLeft ? '1px solid var(--line)' : 'none',
    }}>
      <div className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>{label}</div>
      <div className="serif" style={{ fontSize: 24, marginTop: 4, lineHeight: 1 }}>{value}</div>
    </div>
  );
}

// Accordion for expandable detail sections
function DetailAccordion({ title, children, compact = false }) {
  const [open, setOpen] = useStateS(false);
  return (
    <div style={{ borderBottom: '1px solid var(--line)' }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: '100%', padding: compact ? '14px 0' : '16px 0',
        background: 'transparent', border: 'none', textAlign: 'left',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12,
      }}>
        <span style={{ fontSize: compact ? 13 : 14, fontWeight: 600, color: 'var(--ink)' }}>{title}</span>
        <span style={{
          width: 24, height: 24, borderRadius: 999, background: 'var(--bg-2)', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 200ms',
        }}><Icon.chevD size={12} color="var(--ink)" /></span>
      </button>
      {open && <div style={{ paddingBottom: 16 }}>{children}</div>}
    </div>
  );
}

function SpecsList({ rows }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px' }}>
      {rows.map(([k, val]) => (
        <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px dashed var(--line)' }}>
          <span style={{ fontSize: 12, color: 'var(--muted)' }}>{k}</span>
          <span style={{ fontSize: 12, fontWeight: 600 }}>{val}</span>
        </div>
      ))}
    </div>
  );
}

function DocList({ docs }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {docs.map(d => (
        <div key={d.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'var(--bg-2)', borderRadius: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 1h6l3 3v9H3V1z" stroke="var(--ink)" strokeWidth="1.2" fill="none"/><path d="M9 1v3h3" stroke="var(--ink)" strokeWidth="1.2" fill="none"/></svg>
            </div>
            <span style={{ fontSize: 12, fontWeight: 500 }}>{d.name}</span>
          </div>
          {d.status === 'verified'
            ? <Tag variant="good" size="xs" icon={<Icon.check size={11} color="var(--good)" />}>Verified</Tag>
            : <Tag variant="default" size="xs">Pending</Tag>}
        </div>
      ))}
    </div>
  );
}

function Row({ k, v, bold, muted }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span style={{ color: muted ? 'var(--muted)' : 'var(--ink-2)' }}>{k}</span>
      <span style={{ fontWeight: bold ? 700 : 500, color: muted ? 'var(--muted)' : 'var(--ink)' }}>{v}</span>
    </div>
  );
}

function RowDark({ k, v, bold, accent }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span style={{ opacity: 0.7 }}>{k}</span>
      <span style={{ fontWeight: bold ? 800 : 600, color: accent ? 'var(--accent)' : '#fff' }}>{v}</span>
    </div>
  );
}

function DealerStat({ label, value }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div className="mono" style={{ fontSize: 9, letterSpacing: '0.14em', color: 'var(--muted)' }}>{label.toUpperCase()}</div>
      <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{value}</div>
    </div>
  );
}

function ToggleRow({ label, sub, on, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>
        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{sub}</div>
      </div>
      <Toggle on={on} onChange={onChange} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// 05 · LEAD / REQUEST FORM
// ═══════════════════════════════════════════════════════════
function LeadScreen({ state, nav, set, params }) {
  const form = state.lead || {};
  const setForm = (k, v) => set({ lead: { ...form, [k]: v } });

  const [submitted, setSubmitted] = useStateS(false);

  if (submitted) {
    return (
      <div className="app">
        <div className="scroll no-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
          <StatusBar />
          <TopBar transparent onBack={() => nav('home')} />
          <div style={{ flex: 1, padding: '40px 18px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ width: 90, height: 90, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon.check size={42} color="#fff" />
            </div>
            <h1 className="serif" style={{ fontSize: 38, lineHeight: 1, margin: '24px 0 6px', fontWeight: 800 }}>Request<br /><span style={{ color: 'var(--accent)' }}>submitted.</span></h1>
            <p style={{ fontSize: 14, color: 'var(--ink-2)', maxWidth: 280 }}>
              Your enquiry <b className="mono">#SC1259</b> is in. An expert will contact you within 2 hours.
            </p>
            <div style={{ marginTop: 24, width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Button variant="ink" size="lg" wide onClick={() => nav('enquiry', { id: 'SC1256' })}>Track this enquiry</Button>
              <Button variant="ghost" size="md" wide onClick={() => nav('home')}>Back to marketplace</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="scroll no-scroll">
        <StatusBar />
        <TopBar onBack={() => nav('product', { id: params?.vehicleId })} subtitle="Step 4 of 4" title="Tell us your requirement" />

        <div style={{ padding: '8px 18px 16px' }}>
          <h1 className="serif" style={{ margin: 0, fontSize: 32, lineHeight: 1, fontWeight: 800 }}>
            We'll connect you with<br /><span style={{ color: 'var(--accent)' }}>the best options</span>
          </h1>
        </div>

        <div style={{ padding: '0 18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Field label="Requirement type">
            <SelectInput placeholder="Buy New Equipment" value={form.req} onChange={v => setForm('req', v)}
              options={['Buy New Equipment','Buy Used Equipment','Sell My Equipment','Exchange']} />
          </Field>
          <Field label="Equipment type">
            <SelectInput placeholder="Tipper" value={form.eqType} onChange={v => setForm('eqType', v)}
              options={['Tipper','Truck','Excavator','Loader','Crane']} />
          </Field>
          <Field label="Preferred model" optional>
            <TextInput placeholder="Ashok Leyland 2820" value={form.model} onChange={v => setForm('model', v)} />
          </Field>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <Field label="Budget">
              <SelectInput placeholder="₹25 – 30 L" value={form.budget} onChange={v => setForm('budget', v)}
                options={['Below ₹15 L','₹15 – 25 L','₹25 – 30 L','₹30 – 40 L','Above ₹40 L']} />
            </Field>
            <Field label="Timeline">
              <SelectInput placeholder="Immediately" value={form.timeline} onChange={v => setForm('timeline', v)}
                options={['Immediately','1–2 weeks','1 month','2–3 months','Just looking']} />
            </Field>
          </div>

          <Field label="Location">
            <TextInput placeholder="Maharashtra, India" value={form.loc} onChange={v => setForm('loc', v)}
              trailing={<Icon.pin size={14} color="var(--muted)" />} />
          </Field>

          <div style={{ marginTop: 6, padding: '16px 16px', background: 'var(--bg-2)', borderRadius: 18 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12 }}>
              Old vehicle details · for exchange
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Field label="Make & model" optional>
                <TextInput placeholder="BharatBenz 1617" value={form.oldModel} onChange={v => setForm('oldModel', v)} />
              </Field>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <Field label="Year">
                  <SelectInput placeholder="2018" value={form.oldYear} onChange={v => setForm('oldYear', v)}
                    options={['2024','2023','2022','2021','2020','2019','2018','2017','2016']} />
                </Field>
                <Field label="Condition">
                  <SelectInput placeholder="Good" value={form.oldCond} onChange={v => setForm('oldCond', v)}
                    options={['Excellent','Good','Fair','Needs work']} />
                </Field>
              </div>
            </div>
          </div>

          <Card padding={14} style={{ border: '1px solid var(--line)' }}>
            <ToggleRow label="Finance required?" sub="EMI options will be shared"
              on={state.needFinance ?? true} onChange={(v) => set({ needFinance: v })} />
          </Card>

          <Field label="Additional notes" optional>
            <div style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 14, padding: 14 }}>
              <textarea placeholder="Write your notes here..." value={form.notes || ''} onChange={(e) => setForm('notes', e.target.value)}
                style={{ width: '100%', minHeight: 70, border: 'none', outline: 'none', background: 'transparent',
                  resize: 'none', fontSize: 14, fontFamily: 'inherit', color: 'var(--ink)' }} />
            </div>
          </Field>

          <Button variant="ink" size="lg" wide style={{ marginTop: 4 }} onClick={() => setSubmitted(true)}>
            Submit request →
          </Button>
          <p style={{ textAlign: 'center', margin: 0, fontSize: 11, color: 'var(--muted)' }}>
            Our expert will contact you within 2 hours
          </p>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// 06 · ENQUIRIES LIST
// ═══════════════════════════════════════════════════════════
function EnquiriesScreen({ state, nav, set }) {
  const [tab, setTab] = useStateS('all');

  return (
    <div className="app">
      <div className="scroll">
        <StatusBar />
        <TopBar title="My enquiries" subtitle="Track status" />

        {/* Stat row */}
        <div style={{ padding: '4px 18px 16px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          <StatCard label="Active" value="3" color="var(--ink)" fg="var(--bg)" />
          <StatCard label="Closed" value="12" color="var(--card)" fg="var(--ink)" border />
          <StatCard label="Saved"  value={(state.saved||[]).length || 4} color="var(--accent)" fg="#FFFFFF" />
        </div>

        {/* Tabs */}
        <div style={{ padding: '0 18px 16px', display: 'flex', gap: 6 }}>
          {['all','buy','sell','finance'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              flex: 1, height: 36, borderRadius: 999,
              background: tab === t ? 'var(--ink)' : 'transparent',
              color: tab === t ? 'var(--bg)' : 'var(--ink)',
              border: '1px solid', borderColor: tab === t ? 'var(--ink)' : 'var(--line)',
              fontSize: 12, fontWeight: 600, textTransform: 'capitalize',
            }}>{t}</button>
          ))}
        </div>

        {/* Recent header */}
        <div style={{ padding: '0 18px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h3 className="serif" style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>Recent</h3>
          <span className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)' }}>3 ACTIVE</span>
        </div>

        <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {ENQUIRIES.map(e => (
            <EnquiryFull key={e.id} e={e} onClick={() => nav('enquiry', { id: e.id })} />
          ))}
        </div>

        {/* Help */}
        <div style={{ padding: '20px 18px 12px' }}>
          <Card padding={16} style={{ background: 'var(--warm-2)', borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Need help with an enquiry?</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Talk to ServCrust Expert</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <IconButton><Icon.phone size={16} /></IconButton>
              <IconButton lime><Icon.chat size={16} /></IconButton>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color, fg, border }) {
  return (
    <div style={{
      background: color, color: fg, borderRadius: 16, padding: 14,
      border: border ? '1px solid var(--line)' : 'none', minHeight: 80,
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.7 }}>{label}</div>
      <div className="serif" style={{ fontSize: 32, lineHeight: 1, fontWeight: 800 }}>{value}</div>
    </div>
  );
}

function EnquiryFull({ e, onClick }) {
  const v = e.vehicleId ? VEHICLES.find(x => x.id === e.vehicleId) : null;
  const statusVariant = e.statusKey === 'dealer' ? 'good' : e.statusKey === 'review' ? 'info' : 'cream';
  return (
    <button onClick={onClick} style={{
      background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 20,
      padding: 14, textAlign: 'left', width: '100%',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="mono" style={{ fontSize: 11, fontWeight: 700 }}>#{e.id}</span>
            <Tag variant={statusVariant} size="xs">{e.status}</Tag>
          </div>
          <div className="serif" style={{ fontSize: 20, marginTop: 4, lineHeight: 1.1 }}>{e.sub}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 8, fontSize: 11, color: 'var(--muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icon.pin size={12} /> {e.location}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icon.clock size={12} /> {e.when}</span>
          </div>
        </div>
        {v ? (
          <div style={{ width: 80, height: 60, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
            <VehicleImage v={v} height={60} />
          </div>
        ) : (
          <div style={{ width: 72, height: 56, borderRadius: 10, background: 'var(--bg-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon.swap size={24} color="var(--muted)" />
          </div>
        )}
      </div>

      {/* mini tracker */}
      <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
        {e.track.map((t, i) => {
          const isLast = i === e.track.length - 1;
          return (
            <React.Fragment key={i}>
              <span style={{
                width: 10, height: 10, borderRadius: '50%',
                background: t.done ? 'var(--good)' : t.active ? 'var(--accent)' : 'rgba(21,20,15,0.12)',
                border: t.active ? '2px solid var(--ink)' : 'none', flexShrink: 0,
              }} />
              {!isLast && (
                <span style={{ flex: 1, height: 2, background: t.done ? 'var(--good)' : 'rgba(21,20,15,0.10)' }} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </button>
  );
}

// ═══════════════════════════════════════════════════════════
// 07 · ENQUIRY DETAIL (with status tracker)
// ═══════════════════════════════════════════════════════════
function EnquiryDetailScreen({ state, nav, set, params }) {
  const e = ENQUIRIES.find(x => x.id === (params?.id)) || ENQUIRIES[0];
  const v = e.vehicleId ? VEHICLES.find(x => x.id === e.vehicleId) : null;

  return (
    <div className="app">
      <div className="scroll no-scroll">
        <StatusBar />
        <TopBar onBack={() => nav('enquiries')} subtitle={'Enquiry · ' + e.type} title={'#' + e.id} />

        <div style={{ padding: '4px 18px 18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <Tag variant={e.statusKey === 'dealer' ? 'good' : e.statusKey === 'review' ? 'info' : 'cream'} size="md">
              {e.status}
            </Tag>
            <span className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)' }}>Updated {e.when}</span>
          </div>
          <h1 className="serif" style={{ margin: '12px 0 0', fontSize: 30, lineHeight: 1, fontWeight: 800 }}>{e.sub}</h1>
        </div>

        {v && (
          <div style={{ padding: '0 18px 16px' }}>
            <div style={{
              background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 20,
              padding: 14, display: 'flex', gap: 14, alignItems: 'center',
            }}>
              <div style={{ flex: '0 0 120px', height: 80, borderRadius: 12, overflow: 'hidden' }}>
                <VehicleImage v={v} height={80} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)' }}>{v.oem}</div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{v.name}</div>
                <PriceRange low={v.priceLow} high={v.priceHigh} size="sm" />
              </div>
            </div>
          </div>
        )}

        {/* Progress tracker — VERTICAL timeline */}
        <div style={{ padding: '0 18px 18px' }}>
          <Card padding={18} style={{ border: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
              <h3 className="serif" style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>Progress tracker</h3>
              <span className="mono" style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.14em' }}>{e.track.filter(t => t.done).length}/{e.track.length}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {e.track.map((t, i) => {
                const isLast = i === e.track.length - 1;
                return (
                  <div key={i} style={{ display: 'flex', gap: 14, minHeight: 50 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                      <span style={{
                        width: 26, height: 26, borderRadius: '50%',
                        background: t.done ? 'var(--good)' : t.active ? 'var(--accent)' : 'transparent',
                        border: t.done ? 'none' : t.active ? '2px solid var(--ink)' : '2px solid var(--line-2)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {t.done && <Icon.check size={14} color="#fff" />}
                        {t.active && <span style={{ width: 8, height: 8, background: 'var(--ink)', borderRadius: '50%' }} />}
                      </span>
                      {!isLast && (
                        <span style={{ flex: 1, width: 2, background: t.done ? 'var(--good)' : 'rgba(21,20,15,0.10)', marginTop: 2, marginBottom: 2 }} />
                      )}
                    </div>
                    <div style={{ flex: 1, paddingBottom: isLast ? 0 : 14 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                        <div style={{ fontSize: 14, fontWeight: t.active ? 700 : 500, color: t.done || t.active ? 'var(--ink)' : 'var(--muted)' }}>{t.label}</div>
                        <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>{t.date}</span>
                      </div>
                      {t.active && (
                        <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4 }}>
                          You'll receive a call from your assigned dealer shortly.
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Quote / offer summary card — show when status is past 'quote' or 'dealer' */}
        {(e.statusKey === 'dealer' || e.statusKey === 'quote') && v && (
          <div style={{ padding: '0 18px 18px' }}>
            <Card padding={18} style={{ background: 'var(--ink)', color: '#fff', borderRadius: 20 }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', opacity: 0.65, fontWeight: 700 }}>BEST OFFER · BHARAT MOTORS</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6 }}>
                <span className="serif" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1 }}>₹{v.priceLow}</span>
                <span style={{ fontSize: 13, opacity: 0.7 }}>Lakh · ex-showroom</span>
              </div>
              <div style={{ marginTop: 10, padding: '10px 0 0', borderTop: '1px dashed rgba(255,255,255,0.18)', display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
                <RowDark k="On-road price" v={`₹${(v.priceLow + 1.2).toFixed(1)} L`} />
                <RowDark k="Cashback / offer" v={v.offer} accent />
                <RowDark k="Exchange bonus" v="₹1,20,000" />
                <RowDark k="Effective price" v={`₹${(v.priceLow + 1.2 - 1.7).toFixed(1)} L`} bold />
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <Button variant="lime" size="md" style={{ flex: 1 }} onClick={() => nav('accept', { id: v.id, enquiryId: e.id })}>Accept offer</Button>
                <Button variant="outline" size="md" style={{ flex: 1, borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }} onClick={() => nav('negotiate', { id: v.id, enquiryId: e.id })}>Negotiate</Button>
              </div>
            </Card>
          </div>
        )}

        {/* Dealer contact card */}
        {(e.statusKey === 'dealer') && (
          <div style={{ padding: '0 18px 18px' }}>
            <h3 className="serif" style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800 }}>Your dealer</h3>
            <Card padding={16} style={{ border: '1px solid var(--line)' }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ width: 50, height: 50, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--ink))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 17 }}>SK</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>Sanjay Kulkarni</span>
                    <span style={{ width: 14, height: 14, borderRadius: 999, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon.check size={9} color="#fff" />
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Sales Manager · Bharat Motors, Pune</div>
                  <div style={{ display: 'flex', gap: 12, marginTop: 4, fontSize: 11 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--accent)' }}>
                      <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--accent)' }} />
                      Online now
                    </span>
                    <span style={{ color: 'var(--muted)' }}>· Avg reply 14 min</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <Button variant="ink" size="sm" style={{ flex: 1 }} icon={<Icon.phone size={12} />} onClick={() => nav('support')}>Call</Button>
                <Button variant="outline" size="sm" style={{ flex: 1 }} icon={<Icon.chat size={12} />} onClick={() => nav('chat', { id: e.id })}>Message</Button>
                <Button variant="outline" size="sm" style={{ flex: 1 }} icon={<Icon.pin size={12} />}>Directions</Button>
              </div>
            </Card>
          </div>
        )}

        {/* Recent messages preview */}
        {(e.statusKey === 'dealer' || e.statusKey === 'quote') && (
          <div style={{ padding: '0 18px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
              <h3 className="serif" style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>Messages</h3>
              <button onClick={() => nav('chat', { id: e.id })} className="mono" style={{ background: 'transparent', border: 'none', fontSize: 10, letterSpacing: '0.14em', fontWeight: 700, color: 'var(--accent)', cursor: 'pointer' }}>OPEN CHAT →</button>
            </div>
            <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
              {[
                { who: 'Sanjay K.', when: '14:32', text: 'Hi Rohan, the Ashok Leyland 2820 is available in our Pune yard. When can you visit?', them: true },
                { who: 'You',       when: '14:35', text: 'This Saturday morning. Can you arrange a test drive?', them: false },
                { who: 'Sanjay K.', when: '14:36', text: 'Confirmed for Saturday 10 AM. I\'ll send pickup details.', them: true },
              ].map((m, i) => (
                <div key={i} style={{
                  padding: '12px 14px', display: 'flex',
                  justifyContent: m.them ? 'flex-start' : 'flex-end',
                  borderTop: i === 0 ? 'none' : '1px solid var(--line)',
                  background: 'var(--card)',
                }}>
                  <div style={{
                    maxWidth: '78%',
                    background: m.them ? 'var(--bg-2)' : 'var(--accent)',
                    color: m.them ? 'var(--ink)' : '#fff',
                    padding: '8px 12px', borderRadius: 14,
                    borderBottomLeftRadius: m.them ? 4 : 14,
                    borderBottomRightRadius: m.them ? 14 : 4,
                  }}>
                    <div style={{ fontSize: 12, lineHeight: 1.4 }}>{m.text}</div>
                    <div style={{ fontSize: 9, opacity: 0.6, marginTop: 3, textAlign: 'right' }}>{m.when}</div>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        )}

        {/* Activity feed */}
        <div style={{ padding: '0 18px 18px' }}>
          <h3 className="serif" style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800 }}>Activity log</h3>
          <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
            {[
              { t: 'Dealer assigned · Bharat Motors, Pune',          when: '13 May · 11:02', icon: <Icon.check size={12} color="var(--good)"/> },
              { t: 'OEM verified inventory · 2 units available',     when: '13 May · 09:48', icon: <Icon.check size={12} color="var(--good)"/> },
              { t: 'Enquiry forwarded to OEM',                       when: '12 May · 18:15', icon: <Icon.check size={12} color="var(--good)"/> },
              { t: 'Request submitted',                              when: '12 May · 14:23', icon: <Icon.check size={12} color="var(--good)"/> },
            ].map((a, i) => (
              <div key={i} style={{
                padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12,
                borderTop: i === 0 ? 'none' : '1px solid var(--line)',
              }}>
                <span style={{ width: 24, height: 24, borderRadius: 999, background: 'rgba(14,124,90,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{a.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: 'var(--ink)' }}>{a.t}</div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', marginTop: 2, letterSpacing: '0.06em' }}>{a.when}</div>
                </div>
              </div>
            ))}
          </Card>
        </div>

        {/* Documents shared */}
        <div style={{ padding: '0 18px 18px' }}>
          <h3 className="serif" style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800 }}>Documents</h3>
          <DocList docs={[
            { name: 'Quotation PDF · ' + e.id, status: 'verified' },
            { name: 'Spec sheet & brochure',    status: 'verified' },
            { name: 'KYC · Aadhaar + PAN',      status: 'pending' },
          ]} />
        </div>

        {/* Details */}
        <div style={{ padding: '0 18px 18px' }}>
          <h3 className="serif" style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800 }}>Request details</h3>
          <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
            <DetailRow label="Location" value={e.location} />
            <DetailRow label="Budget" value={e.budget} borderTop />
            <DetailRow label="Timeline" value="Immediately" borderTop />
            <DetailRow label="Finance" value="Required · 8.9%" borderTop />
            <DetailRow label="Exchange" value="BharatBenz 1617 · 2018" borderTop />
          </Card>
        </div>

        {/* Help footer */}
        <div style={{ padding: '0 18px 18px' }}>
          <Card padding={18} style={{ background: 'var(--ink)', color: 'var(--bg)', borderRadius: 22 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.6 }}>Your business · Our priority</div>
            <div className="serif" style={{ fontSize: 26, lineHeight: 1.05, marginTop: 6 }}>
              Together, <span style={{ color: 'var(--accent)' }}>let's grow.</span>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <Button variant="lime" size="md" icon={<Icon.phone size={14} />} style={{ flex: 1 }} onClick={() => nav('support')}>Call us</Button>
              <Button variant="outline" size="md" style={{ flex: 1, borderColor: 'rgba(241,235,222,0.3)', color: 'var(--bg)' }} icon={<Icon.chat size={14} />} onClick={() => nav('support')}>Chat</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value, borderTop }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '14px 16px', borderTop: borderTop ? '1px solid var(--line)' : 'none',
    }}>
      <span className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)' }}>{label}</span>
      <span style={{ fontSize: 14, fontWeight: 500 }}>{value}</span>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// 08 · SUPPORT (We are here to help)
// ═══════════════════════════════════════════════════════════
function SupportScreen({ state, nav, set, params }) {
  const options = [
    { id: 'call', title: 'Call us', sub: 'Mon – Sat · 9 AM – 7 PM', value: '1800-XXX-XXXX', icon: <Icon.phone size={20} color="var(--accent)" />, bg: 'var(--accent-soft)' },
    { id: 'chat', title: 'Chat with expert', sub: 'Quick answers, anytime', value: 'Start chat',     icon: <Icon.chat size={20} />,  bg: 'var(--warm-2)' },
    { id: 'cb',   title: 'Request callback', sub: 'We will call you back',  value: 'Set time',       icon: <Icon.clock size={20} />, bg: 'var(--bg-2)' },
  ];

  return (
    <div className="app">
      <div className="scroll no-scroll">
        <StatusBar />
        <TopBar onBack={() => nav('enquiry', { id: 'SC1256' })} title="Support" subtitle="We're here for you" />

        <div style={{ padding: '4px 18px 18px' }}>
          <h1 className="serif" style={{ margin: 0, fontSize: 38, lineHeight: 0.98, fontWeight: 800 }}>
            We are here to<br /><span style={{ color: 'var(--accent)' }}>help you.</span>
          </h1>
          <p style={{ marginTop: 10, fontSize: 13, color: 'var(--ink-2)', maxWidth: '32ch' }}>
            Connect with a ServCrust expert. Real humans, not bots.
          </p>
        </div>

        <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {options.map(o => (
            <button key={o.id} style={{
              background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 20,
              padding: 16, textAlign: 'left', display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 16, background: o.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{o.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{o.title}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{o.sub}</div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--ink)', fontWeight: 600, marginTop: 6 }}>{o.value}</div>
              </div>
              <Icon.chevR size={14} color="var(--muted)" />
            </button>
          ))}
        </div>

        <div style={{ padding: '18px' }}>
          <Card padding={18} style={{ background: 'var(--accent)', color: '#fff', borderRadius: 22 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85 }}>Together · We grow</div>
            <div className="serif" style={{ fontSize: 24, marginTop: 6, lineHeight: 1.05, fontWeight: 700, color: '#fff' }}>Your business is<br /><span style={{ fontWeight: 800 }}>our priority.</span></div>
            <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: -10 }}>
              {['RJ','SK','AM','PT'].map((i, idx) => (
                <div key={idx} style={{ marginLeft: idx === 0 ? 0 : -8, width: 28, height: 28, borderRadius: '50%', background: 'var(--ink)', color: '#fff', border: '2px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 600 }}>{i}</div>
              ))}
              <span style={{ marginLeft: 10, fontSize: 11, opacity: 0.85 }}>+120 experts online</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// 09 · FINANCE
// ═══════════════════════════════════════════════════════════
function FinanceScreen({ state, nav, set, params }) {
  const [loan, setLoan] = useStateS(2850000);  // ₹28.5L
  const [tenure, setTenure] = useStateS(48);   // months
  const [rate] = useStateS(8.9);
  const [docCamera, setDocCamera] = useStateS(false);

  const emi = useMemoS(() => {
    const r = rate / 12 / 100;
    const n = tenure;
    const p = loan;
    return Math.round((p * r * Math.pow(1+r, n)) / (Math.pow(1+r, n) - 1));
  }, [loan, tenure, rate]);

  const fmt = (n) => '₹' + n.toLocaleString('en-IN');

  // Amortization for first 6 months
  const schedule = useMemoS(() => {
    const monthlyRate = rate / 12 / 100;
    let balance = loan;
    const rows = [];
    for (let m = 1; m <= 6; m++) {
      const interest = balance * monthlyRate;
      const principal = emi - interest;
      balance -= principal;
      rows.push({ m, principal: Math.round(principal), interest: Math.round(interest), balance: Math.round(balance) });
    }
    return rows;
  }, [loan, tenure, rate, emi]);

  const opts = [
    { id: '1', title: 'Low interest rate', sub: 'Starting at 8.9% p.a.',      icon: <Icon.spark size={20} color="var(--accent)" />, bg: 'var(--accent-soft)' },
    { id: '2', title: 'Flexible tenure',   sub: '12 – 60 months',             icon: <Icon.clock size={20} />, bg: 'var(--warm-2)' },
    { id: '3', title: 'High loan amount',  sub: 'Up to 90% financing',        icon: <Icon.rupee size={20} />, bg: 'var(--bg-2)' },
    { id: '4', title: 'Quick approval',    sub: 'Minimal documentation',      icon: <Icon.check size={20} />, bg: 'var(--card)' },
  ];

  // ── Doc capture (camera-only) ──
  if (docCamera) {
    return (
      <div className="app" style={{ background: '#000' }}>
        <LiveCameraCapture
          title="Capture documents"
          angles={['PAN card · front','Aadhaar · front','Aadhaar · back','GST certificate']}
          onComplete={(photos) => { set({ financeDocs: photos }); setDocCamera(false); }}
          onClose={() => setDocCamera(false)}
        />
      </div>
    );
  }

  const docs = state.financeDocs || [];

  return (
    <div className="app">
      <div className="scroll">
        <StatusBar />
        <TopBar onBack={() => nav(params?.from || 'home')} title="Finance" subtitle="Easy loans · Quick approvals" />

        <div style={{ padding: '4px 18px 18px' }}>
          <h1 className="serif" style={{ margin: 0, fontSize: 34, lineHeight: 0.98, fontWeight: 800 }}>
            Finance options<br /><span style={{ color: 'var(--accent)' }}>built for you.</span>
          </h1>
        </div>

        {/* Pre-approval status card */}
        <div style={{ padding: '0 18px 18px' }}>
          <Card padding={16} style={{ background: 'var(--accent-soft)', border: '1px solid rgba(14,124,90,0.18)', borderRadius: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', fontWeight: 700, color: 'var(--accent)' }}>PRE-APPROVED</div>
                <div className="serif" style={{ fontSize: 26, fontWeight: 800, marginTop: 4, lineHeight: 1 }}>Up to ₹42 L</div>
                <div style={{ fontSize: 11, color: 'var(--ink-2)', marginTop: 4 }}>Based on credit score 782 · MSME registration</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.14em', color: 'var(--muted)' }}>CIBIL</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent)' }}>782</div>
                <div className="mono" style={{ fontSize: 9, color: 'var(--accent)', fontWeight: 700 }}>EXCELLENT</div>
              </div>
            </div>
            <div style={{ marginTop: 12, padding: '10px 12px', background: '#fff', borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: 'var(--ink-2)' }}>Valid till 28 May</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)' }}>3 days left</span>
            </div>
          </Card>
        </div>

        {/* EMI calculator */}
        <div style={{ padding: '0 18px 18px' }}>
          <Card padding={18} style={{ background: 'var(--ink)', color: '#fff', borderRadius: 22 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.6 }}>EMI calculator</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6 }}>
              <span style={{ fontSize: 22, opacity: 0.6 }}>₹</span>
              <span className="serif" style={{ fontSize: 52, lineHeight: 1, fontWeight: 800 }}>{emi.toLocaleString('en-IN')}</span>
              <span style={{ fontSize: 14, opacity: 0.6, marginLeft: 4 }}>/ month</span>
            </div>
            <div style={{ marginTop: 18 }}>
              <SliderRow label="Loan amount" value={fmt(loan)}
                min={500000} max={5000000} step={50000} val={loan} onChange={setLoan}
                from="₹5 L" to="₹50 L" />
            </div>
            <div style={{ marginTop: 14 }}>
              <SliderRow label="Tenure" value={tenure + ' months'}
                min={12} max={60} step={6} val={tenure} onChange={setTenure}
                from="12 mo" to="60 mo" />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, padding: '12px 0 0', borderTop: '1px dashed rgba(255,255,255,0.18)' }}>
              <span style={{ fontSize: 12, opacity: 0.7 }}>Rate of interest</span>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{rate}% p.a.</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              <span style={{ fontSize: 12, opacity: 0.7 }}>Total interest</span>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{fmt(emi * tenure - loan)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              <span style={{ fontSize: 12, opacity: 0.7 }}>Total payable</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent)' }}>{fmt(emi * tenure)}</span>
            </div>
          </Card>
        </div>

        {/* Amortization preview */}
        <div style={{ padding: '0 18px 18px' }}>
          <h3 className="serif" style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800 }}>EMI breakup · first 6 months</h3>
          <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
            <div style={{
              display: 'grid', gridTemplateColumns: '0.5fr 1fr 1fr 1.2fr', gap: 0,
              background: 'var(--bg-2)', padding: '10px 14px',
            }}>
              <span className="mono" style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: '0.12em', fontWeight: 700 }}>MO</span>
              <span className="mono" style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: '0.12em', fontWeight: 700 }}>PRINCIPAL</span>
              <span className="mono" style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: '0.12em', fontWeight: 700 }}>INTEREST</span>
              <span className="mono" style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: '0.12em', fontWeight: 700, textAlign: 'right' }}>BALANCE</span>
            </div>
            {schedule.map(r => (
              <div key={r.m} style={{
                display: 'grid', gridTemplateColumns: '0.5fr 1fr 1fr 1.2fr', gap: 0,
                padding: '10px 14px', borderTop: '1px solid var(--line)', fontSize: 12,
              }}>
                <span style={{ fontWeight: 700 }}>{r.m}</span>
                <span>{fmt(r.principal)}</span>
                <span style={{ color: 'var(--muted)' }}>{fmt(r.interest)}</span>
                <span style={{ textAlign: 'right', fontWeight: 600 }}>{fmt(r.balance)}</span>
              </div>
            ))}
            <button style={{
              width: '100%', padding: '12px', background: 'var(--bg-2)', border: 'none',
              borderTop: '1px solid var(--line)', fontSize: 12, fontWeight: 700,
              color: 'var(--accent)',
            }}>View full {tenure}-month schedule →</button>
          </Card>
        </div>

        {/* Options grid */}
        <div style={{ padding: '0 18px 18px' }}>
          <h3 className="serif" style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800 }}>Why ServCrust finance</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {opts.map(o => (
              <div key={o.id} style={{
                background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18,
                padding: 14,
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, background: o.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{o.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 700, marginTop: 12 }}>{o.title}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{o.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Lender comparison */}
        <div style={{ padding: '0 18px 18px' }}>
          <h3 className="serif" style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800 }}>Compare lenders</h3>
          <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
            <div style={{
              display: 'grid', gridTemplateColumns: '1.2fr 0.8fr 0.8fr 0.7fr',
              padding: '10px 14px', background: 'var(--bg-2)',
            }}>
              <span className="mono" style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: '0.12em', fontWeight: 700 }}>LENDER</span>
              <span className="mono" style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: '0.12em', fontWeight: 700 }}>RATE</span>
              <span className="mono" style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: '0.12em', fontWeight: 700 }}>EMI</span>
              <span className="mono" style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: '0.12em', fontWeight: 700, textAlign: 'right' }}></span>
            </div>
            {[
              { b: 'HDFC Bank',  r: 8.9,  badge: 'BEST' },
              { b: 'ICICI Bank', r: 9.1,  badge: null },
              { b: 'SBI',        r: 9.25, badge: null },
              { b: 'Axis Bank',  r: 9.4,  badge: null },
              { b: 'Kotak',      r: 9.5,  badge: null },
              { b: 'Bajaj Fin.', r: 9.75, badge: null },
            ].map((b, i) => {
              const ri = b.r / 12 / 100, ni = tenure;
              const emiB = Math.round((loan * ri * Math.pow(1 + ri, ni)) / (Math.pow(1 + ri, ni) - 1));
              return (
                <div key={b.b} style={{
                  display: 'grid', gridTemplateColumns: '1.2fr 0.8fr 0.8fr 0.7fr',
                  padding: '12px 14px', borderTop: '1px solid var(--line)', alignItems: 'center', fontSize: 12,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 700 }}>{b.b}</span>
                    {b.badge && <Tag variant="lime" size="xs">{b.badge}</Tag>}
                  </div>
                  <span style={{ fontWeight: 600 }}>{b.r}%</span>
                  <span>₹{emiB.toLocaleString('en-IN')}</span>
                  <button style={{ background: 'transparent', border: '1px solid var(--line-2)', borderRadius: 999, padding: '4px 10px', fontSize: 10, fontWeight: 700, textAlign: 'right', justifySelf: 'end' }}>Apply</button>
                </div>
              );
            })}
          </Card>
        </div>

        {/* Document upload (camera-only) */}
        <div style={{ padding: '0 18px 18px' }}>
          <h3 className="serif" style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800 }}>Documents required</h3>
          <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
            {[
              { n: 'PAN card · front',     ok: docs[0] },
              { n: 'Aadhaar · front',      ok: docs[1] },
              { n: 'Aadhaar · back',       ok: docs[2] },
              { n: 'GST certificate',      ok: docs[3] },
            ].map((d, i) => (
              <div key={d.n} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderTop: i === 0 ? 'none' : '1px solid var(--line)' }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: d.ok ? 'transparent' : 'var(--bg-2)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  {d.ok ? <img src={d.ok.data} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> :
                    <span className="mono" style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 700 }}>{i + 1}</span>}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{d.n}</div>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>{d.ok ? 'Captured · live' : 'Not yet captured'}</div>
                </div>
                {d.ok
                  ? <Tag variant="good" size="xs" icon={<Icon.check size={11} color="var(--good)" />}>Done</Tag>
                  : <Tag variant="outline" size="xs">Required</Tag>}
              </div>
            ))}
          </Card>
          <Button variant="ink" size="md" wide style={{ marginTop: 10 }} onClick={() => setDocCamera(true)}
            icon={
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none"><path d="M3 6h2l1.5-2h5L13 6h2a1 1 0 011 1v7a1 1 0 01-1 1H3a1 1 0 01-1-1V7a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5"/><circle cx="9" cy="11" r="3" stroke="currentColor" strokeWidth="1.5"/></svg>
            }>
            {docs.length === 0 ? 'Open camera · capture documents' : `Continue · ${docs.length}/4 captured`}
          </Button>
          <p style={{ textAlign: 'center', fontSize: 10, color: 'var(--muted)', marginTop: 8 }}>
            Live camera only · no gallery uploads accepted for KYC.
          </p>
        </div>

        <div style={{ padding: '0 18px 18px' }}>
          <Button variant="lime" size="lg" wide onClick={() => nav('quote')}>Apply for finance →</Button>
          <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--muted)', marginTop: 8 }}>Disbursement within 48 hours of approval</p>
        </div>
      </div>
    </div>
  );
}

function SliderRow({ label, value, min, max, step, val, onChange, from, to }) {
  const pct = ((val - min) / (max - min)) * 100;
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontSize: 12, opacity: 0.7 }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 600 }}>{value}</span>
      </div>
      <div style={{ position: 'relative', marginTop: 10 }}>
        <input type="range" min={min} max={max} step={step} value={val}
          onChange={(e) => onChange(parseInt(e.target.value))}
          style={{
            width: '100%', height: 4, appearance: 'none', WebkitAppearance: 'none',
            background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${pct}%, rgba(241,235,222,0.15) ${pct}%, rgba(241,235,222,0.15) 100%)`,
            borderRadius: 4, outline: 'none', cursor: 'pointer',
          }}
        />
        <style>{`
          input[type=range]::-webkit-slider-thumb {
            -webkit-appearance: none; appearance: none;
            width: 18px; height: 18px; border-radius: 50%;
            background: var(--accent); border: 3px solid var(--ink);
            cursor: pointer;
          }
          input[type=range]::-moz-range-thumb {
            width: 18px; height: 18px; border-radius: 50%;
            background: var(--accent); border: 3px solid var(--ink);
            cursor: pointer; border: none;
          }
        `}</style>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
        <span style={{ fontSize: 10, opacity: 0.5 }}>{from}</span>
        <span style={{ fontSize: 10, opacity: 0.5 }}>{to}</span>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// 10 · COMPARE
// ═══════════════════════════════════════════════════════════
function CompareScreen({ state, nav, set }) {
  const ids = state.compared || [];
  const vs = ids.map(id => VEHICLES.find(v => v.id === id)).filter(Boolean);

  if (vs.length === 0) {
    return (
      <div className="app">
        <div className="scroll no-scroll">
          <StatusBar />
          <TopBar title="Compare" subtitle="Side by side" />
          <div style={{ padding: 24, textAlign: 'center', marginTop: 40 }}>
            <div style={{ width: 80, height: 80, borderRadius: 20, background: 'var(--bg-2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon.compare size={32} color="var(--muted)" />
            </div>
            <h2 className="serif" style={{ fontSize: 30, lineHeight: 1, margin: '20px 0 8px', fontWeight: 800 }}>Nothing to<br /><span style={{ color: 'var(--accent)' }}>compare yet.</span></h2>
            <p style={{ fontSize: 13, color: 'var(--muted)', maxWidth: 280, margin: '0 auto' }}>Tap the compare icon on any listing to add it here.</p>
            <Button variant="ink" size="md" style={{ marginTop: 20 }} onClick={() => nav('listing')}>Browse listings →</Button>
          </div>
        </div>
      </div>
    );
  }

  const rows = [
    { label: 'Type',     get: v => v.type },
    { label: 'Payload',  get: v => v.payload },
    { label: 'Power',    get: v => v.power },
    { label: 'Mileage',  get: v => v.mileage },
    { label: 'Engine',   get: v => v.engine },
    { label: 'Status',   get: v => v.inStock ? 'In Stock' : 'On Order' },
    { label: 'Offer',    get: v => v.offer },
  ];

  const winners = {
    Payload: vs.reduce((best, v) => parseFloat(v.payload) > parseFloat(best.payload) ? v : best, vs[0]).id,
    Power:   vs.reduce((best, v) => parseFloat(v.power) > parseFloat(best.power) ? v : best, vs[0]).id,
    Price:   vs.reduce((best, v) => v.priceLow < best.priceLow ? v : best, vs[0]).id,
  };

  return (
    <div className="app">
      <div className="scroll">
        <StatusBar />
        <TopBar title="Compare" subtitle={vs.length + ' vehicles'} onBack={() => nav('listing')} />

        <div style={{ padding: '4px 18px 18px' }}>
          <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1, fontWeight: 800 }}>
            Find your <span style={{ color: 'var(--accent)' }}>match.</span>
          </h1>
        </div>

        {/* Vehicle cards (horizontal scroll) */}
        <div style={{ overflowX: 'auto', padding: '0 18px 14px' }} className="no-scroll">
          <div style={{ display: 'flex', gap: 10, minWidth: vs.length * 200 + 'px' }}>
            {vs.map(v => (
              <div key={v.id} style={{
                flex: 1, minWidth: 180,
                background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18, padding: 12,
                position: 'relative',
              }}>
                <button onClick={() => toggleArr(state, set, 'compared', v.id)} style={{
                  position: 'absolute', top: 8, right: 8,
                  width: 22, height: 22, borderRadius: 999, background: 'rgba(21,20,15,0.06)',
                  border: 'none', color: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12,
                }}>×</button>
                <div style={{ height: 96, borderRadius: 12, overflow: 'hidden' }}>
                  <VehicleImage v={v} height={96} />
                </div>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 8 }}>{v.oem}</div>
                <div className="serif" style={{ fontSize: 18, lineHeight: 1.05, marginTop: 2 }}>{v.name}</div>
                <div style={{ marginTop: 8 }}>
                  <PriceRange low={v.priceLow} high={v.priceHigh} size="sm" />
                </div>
                {winners.Price === v.id && <Tag variant="lime" size="xs" style={{ marginTop: 8 }}>Best Price</Tag>}
              </div>
            ))}
          </div>
        </div>

        {/* Comparison rows */}
        <div style={{ padding: '0 18px' }}>
          <Card padding={0} style={{ overflow: 'hidden', border: '1px solid var(--line)' }}>
            {rows.map((r, i) => (
              <div key={r.label} style={{
                padding: '12px 16px', borderTop: i === 0 ? 'none' : '1px solid var(--line)',
              }}>
                <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)' }}>{r.label}</div>
                <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                  {vs.map(v => {
                    const isWinner = winners[r.label] === v.id;
                    return (
                      <div key={v.id} style={{
                        flex: 1, fontSize: 13, fontWeight: 600,
                        color: isWinner ? 'var(--good)' : 'var(--ink)',
                        display: 'flex', alignItems: 'center', gap: 4,
                      }}>
                        {r.get(v)}
                        {isWinner && <Icon.spark size={12} color="var(--good)" />}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </Card>
        </div>

        <div style={{ padding: '18px' }}>
          <Button variant="ink" size="lg" wide onClick={() => nav('quote')}>Request quote for selected →</Button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// 11 · SELL / EXCHANGE — multi-step wizard
//   Step 1: Vehicle details        (form)
//   Step 2: Condition + odometer   (form)
//   Step 3: Photos                 (LIVE camera — 6 angles)
//   Step 4: Video walkaround       (LIVE camera + mic)
//   Step 5: Review & submit        (summary)
//   →     : Success                (thank-you)
// ═══════════════════════════════════════════════════════════

const SELL_ANGLES = [
  'Front view',
  'Rear view',
  'Left side',
  'Right side',
  'Interior / cabin',
  'Engine bay',
];

function SellScreen({ state, nav, set }) {
  const sell = state.sell || {};
  const setSell = (patch) => set({ sell: { ...sell, ...patch } });

  const [step, setStep] = useStateS(1);
  const [mode, setMode] = useStateS(null);   // 'camera' | 'video' | null
  const [submitted, setSubmitted] = useStateS(false);

  const totalSteps = 5;

  const goNext = () => setStep(s => Math.min(s + 1, totalSteps));
  const goBack = () => {
    if (step === 1) nav('home');
    else setStep(s => s - 1);
  };

  // ─── Full-screen camera overlays ──────────────────────────
  if (mode === 'camera') {
    return (
      <div className="app" style={{ background: '#000' }}>
        <LiveCameraCapture
          angles={SELL_ANGLES}
          onComplete={(photos) => { setSell({ photos }); setMode(null); goNext(); }}
          onClose={() => setMode(null)}
        />
      </div>
    );
  }
  if (mode === 'video') {
    return (
      <div className="app" style={{ background: '#000' }}>
        <LiveVideoCapture
          maxSec={15}
          onComplete={(clip) => { setSell({ video: clip }); setMode(null); goNext(); }}
          onClose={() => setMode(null)}
        />
      </div>
    );
  }

  if (submitted) return <SellSuccessScreen nav={nav} sell={sell} />;

  return (
    <div className="app">
      <div className="scroll no-scroll">
        <StatusBar />
        <TopBar onBack={goBack} title="Sell / Exchange" subtitle={`Step ${step} of ${totalSteps}`} />

        {/* Step indicator */}
        <div style={{ padding: '0 18px 14px', display: 'flex', gap: 4 }}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 4, borderRadius: 2,
              background: i < step ? 'var(--accent)' : 'var(--bg-3)',
            }} />
          ))}
        </div>

        {step === 1 && <SellStepDetails sell={sell} setSell={setSell} onNext={goNext} />}
        {step === 2 && <SellStepCondition sell={sell} setSell={setSell} onNext={goNext} />}
        {step === 3 && <SellStepPhotos sell={sell} setSell={setSell} onCapture={() => setMode('camera')} onNext={goNext} />}
        {step === 4 && <SellStepVideo sell={sell} setSell={setSell} onRecord={() => setMode('video')} onNext={goNext} />}
        {step === 5 && <SellStepReview sell={sell} onSubmit={() => setSubmitted(true)} />}
      </div>
    </div>
  );
}

// ── Step 1 — vehicle details ─────────────────────────────────
function SellStepDetails({ sell, setSell, onNext }) {
  const valid = sell.type && sell.model && sell.year;
  return (
    <>
      <div style={{ padding: '4px 18px 18px' }}>
        <div className="mono" style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: '0.16em', fontWeight: 700 }}>01 · VEHICLE</div>
        <h1 className="serif" style={{ margin: '6px 0 0', fontSize: 30, lineHeight: 1, fontWeight: 800 }}>
          Tell us about<br />your <span style={{ color: 'var(--accent)' }}>vehicle.</span>
        </h1>
        <p style={{ marginTop: 8, fontSize: 13, color: 'var(--ink-2)' }}>We'll generate an indicative price right after this step.</p>
      </div>
      <div style={{ padding: '0 18px 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Field label="Vehicle type">
          <SelectInput placeholder="Choose category" value={sell.type} onChange={v => setSell({ type: v })}
            options={['Tipper','Truck','Excavator','Loader','Crane','Other']} />
        </Field>
        <Field label="Make & model">
          <TextInput placeholder="e.g. BharatBenz 1617" value={sell.model} onChange={v => setSell({ model: v })} />
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Field label="Year">
            <SelectInput placeholder="2020" value={sell.year} onChange={v => setSell({ year: v })}
              options={['2024','2023','2022','2021','2020','2019','2018','2017','2016','2015 or older']} />
          </Field>
          <Field label="Registration state">
            <SelectInput placeholder="Maharashtra" value={sell.state} onChange={v => setSell({ state: v })}
              options={['Maharashtra','Karnataka','Gujarat','Tamil Nadu','Rajasthan','Other']} />
          </Field>
        </div>
        <Field label="Pin code">
          <TextInput placeholder="411014" value={sell.pin} onChange={v => setSell({ pin: v })}
            leading={<Icon.pin size={14} color="var(--muted)" />} />
        </Field>
        <Button variant="ink" size="lg" wide onClick={onNext} style={{ marginTop: 4, opacity: valid ? 1 : 0.5 }}>Continue →</Button>
        <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textAlign: 'center', letterSpacing: '0.14em' }}>
          NEXT · CONDITION & ODOMETER
        </div>
      </div>
    </>
  );
}

// ── Step 2 — condition + odometer ───────────────────────────
function SellStepCondition({ sell, setSell, onNext }) {
  return (
    <>
      <div style={{ padding: '4px 18px 18px' }}>
        <div className="mono" style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: '0.16em', fontWeight: 700 }}>02 · CONDITION</div>
        <h1 className="serif" style={{ margin: '6px 0 0', fontSize: 30, lineHeight: 1, fontWeight: 800 }}>
          How's it<br /><span style={{ color: 'var(--accent)' }}>running?</span>
        </h1>
        <p style={{ marginTop: 8, fontSize: 13, color: 'var(--ink-2)' }}>Be honest — we re-verify everything during the free inspection.</p>
      </div>

      <div style={{ padding: '0 18px 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Field label="Overall condition">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {['Excellent', 'Good', 'Fair', 'Needs work'].map(c => (
              <button key={c} onClick={() => setSell({ cond: c })} style={{
                padding: '14px 12px', borderRadius: 14, textAlign: 'left',
                background: sell.cond === c ? 'var(--ink)' : 'var(--card)',
                color: sell.cond === c ? 'var(--bg)' : 'var(--ink)',
                border: '1px solid', borderColor: sell.cond === c ? 'var(--ink)' : 'var(--line)',
              }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{c}</div>
                <div style={{ fontSize: 10, opacity: 0.7, marginTop: 2 }}>
                  {c === 'Excellent' ? 'Showroom finish, no issues' :
                   c === 'Good' ? 'Minor wear, serviced regularly' :
                   c === 'Fair' ? 'Visible wear, runs well' : 'Major repairs needed'}
                </div>
              </button>
            ))}
          </div>
        </Field>

        <Field label="Odometer (km)">
          <TextInput placeholder="e.g. 1,20,000" value={sell.run} onChange={v => setSell({ run: v })}
            trailing={<span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>KM</span>} />
        </Field>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Field label="Owners">
            <SelectInput placeholder="1st owner" value={sell.owners} onChange={v => setSell({ owners: v })}
              options={['1st owner','2nd owner','3rd owner','4+ owners']} />
          </Field>
          <Field label="Insurance">
            <SelectInput placeholder="Comprehensive" value={sell.insurance} onChange={v => setSell({ insurance: v })}
              options={['Comprehensive','Third party','Expired','Not sure']} />
          </Field>
        </div>

        <Field label="Service history" optional>
          <SelectInput placeholder="Authorized service center" value={sell.serv} onChange={v => setSell({ serv: v })}
            options={['Authorized service center','Local mechanic','Self-maintained','Mixed']} />
        </Field>

        {/* Indicative valuation */}
        <Card padding={16} style={{ background: 'var(--accent)', color: '#fff', borderRadius: 18 }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.85 }}>Indicative value</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
            <span className="serif" style={{ fontSize: 36, lineHeight: 1, fontWeight: 800 }}>₹13.4 – 15.2</span>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Lakh</span>
          </div>
          <div style={{ fontSize: 11, marginTop: 6, opacity: 0.9 }}>
            Based on similar listings. Final price set after camera inspection.
          </div>
        </Card>

        <Button variant="ink" size="lg" wide onClick={onNext}>Continue → Capture photos</Button>
      </div>
    </>
  );
}

// ── Step 3 — photos (live camera) ───────────────────────────
function SellStepPhotos({ sell, setSell, onCapture, onNext }) {
  const photos = sell.photos || [];
  const captured = photos.length;
  const total = SELL_ANGLES.length;
  return (
    <>
      <div style={{ padding: '4px 18px 18px' }}>
        <div className="mono" style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: '0.16em', fontWeight: 700 }}>03 · PHOTOS</div>
        <h1 className="serif" style={{ margin: '6px 0 0', fontSize: 30, lineHeight: 1, fontWeight: 800 }}>
          Live photo<br /><span style={{ color: 'var(--accent)' }}>capture only.</span>
        </h1>
        <p style={{ marginTop: 8, fontSize: 13, color: 'var(--ink-2)', maxWidth: '34ch' }}>
          For your protection we accept only live, in-app photographs — never gallery uploads. Capture 6 angles using your phone camera.
        </p>
      </div>

      {/* Angle checklist */}
      <div style={{ padding: '0 18px 18px' }}>
        <Card padding={0} style={{ overflow: 'hidden', border: '1px solid var(--line)' }}>
          {SELL_ANGLES.map((angle, i) => {
            const p = photos[i];
            const done = !!p;
            return (
              <div key={angle} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                borderTop: i === 0 ? 'none' : '1px solid var(--line)',
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 10, overflow: 'hidden',
                  background: done ? 'transparent' : 'var(--bg-2)', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '1px solid var(--line)',
                }}>
                  {done ? (
                    <img src={p.data} alt={angle} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span className="mono" style={{ fontSize: 13, fontWeight: 700, color: 'var(--muted)' }}>{i + 1}</span>
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{angle}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                    {done ? (p.simulated ? 'Simulated · prototype mode' : 'Captured · live') : 'Not yet captured'}
                  </div>
                </div>
                {done
                  ? <Tag variant="good" size="xs" icon={<Icon.check size={11} color="var(--good)" />}>Done</Tag>
                  : <Tag variant="outline" size="xs">Required</Tag>
                }
              </div>
            );
          })}
        </Card>
      </div>

      <div style={{ padding: '0 18px 18px' }}>
        <Card padding={14} style={{ background: 'var(--bg-2)', borderRadius: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 6h2l1.5-2h5L13 6h2a1 1 0 011 1v7a1 1 0 01-1 1H3a1 1 0 01-1-1V7a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5"/><circle cx="9" cy="11" r="3" stroke="currentColor" strokeWidth="1.5"/></svg>
          </div>
          <div style={{ flex: 1, fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
            Camera-only flow: tap below to open your camera. You can't upload images from your gallery.
          </div>
        </Card>
      </div>

      <div style={{ padding: '0 18px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Button variant="ink" size="lg" wide onClick={onCapture}
          icon={
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 6h2l1.5-2h5L13 6h2a1 1 0 011 1v7a1 1 0 01-1 1H3a1 1 0 01-1-1V7a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5"/><circle cx="9" cy="11" r="3" stroke="currentColor" strokeWidth="1.5"/></svg>
          }>
          {captured === 0 ? 'Open camera · capture photos' : `Continue capturing · ${captured}/${total} done`}
        </Button>
        {captured === total && (
          <Button variant="lime" size="lg" wide onClick={onNext}>
            All set → record walkaround
          </Button>
        )}
        {captured > 0 && captured < total && (
          <Button variant="ghost" size="md" wide onClick={onNext}>
            Skip for now → record walkaround
          </Button>
        )}
      </div>
    </>
  );
}

// ── Step 4 — video walkaround ───────────────────────────────
function SellStepVideo({ sell, setSell, onRecord, onNext }) {
  const clip = sell.video;
  return (
    <>
      <div style={{ padding: '4px 18px 18px' }}>
        <div className="mono" style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: '0.16em', fontWeight: 700 }}>04 · VIDEO</div>
        <h1 className="serif" style={{ margin: '6px 0 0', fontSize: 30, lineHeight: 1, fontWeight: 800 }}>
          15-second<br /><span style={{ color: 'var(--accent)' }}>walkaround.</span>
        </h1>
        <p style={{ marginTop: 8, fontSize: 13, color: 'var(--ink-2)', maxWidth: '34ch' }}>
          Record a short live clip walking around the vehicle. Helps buyers see condition in motion — and protects you against disputes.
        </p>
      </div>

      <div style={{ padding: '0 18px 18px' }}>
        <Card padding={0} style={{ overflow: 'hidden', border: '1px solid var(--line)', borderRadius: 18 }}>
          <div style={{ position: 'relative', background: '#0a0a0a', minHeight: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {clip && clip.url ? (
              <video src={clip.url} controls playsInline style={{ width: '100%', display: 'block' }} />
            ) : clip && clip.simulated ? (
              <div style={{ color: '#fff', textAlign: 'center', padding: 24 }}>
                <div style={{ width: 56, height: 56, borderRadius: 999, background: 'var(--accent)', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon.check size={28} color="#fff" />
                </div>
                <div style={{ marginTop: 10, fontWeight: 600 }}>Simulated walkaround</div>
                <div style={{ fontSize: 11, opacity: 0.7 }}>{clip.duration}s · prototype mode</div>
              </div>
            ) : (
              <div style={{ color: 'rgba(255,255,255,0.55)', textAlign: 'center', padding: 24 }}>
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none"><path d="M3 7v10a2 2 0 002 2h10a2 2 0 002-2v-3l5 3V7l-5 3v-3a2 2 0 00-2-2H5a2 2 0 00-2 2z" stroke="currentColor" strokeWidth="1.5"/></svg>
                <div style={{ marginTop: 10, fontSize: 13, fontWeight: 500 }}>No clip yet</div>
                <div style={{ fontSize: 11, opacity: 0.7, marginTop: 4 }}>Tap below to start recording</div>
              </div>
            )}
          </div>
          <div style={{ padding: 14, borderTop: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.14em' }}>RECOMMENDED PATH</div>
              <Tag variant="default" size="xs">LIVE · 15 sec</Tag>
            </div>
            <div style={{ fontSize: 12, marginTop: 8, lineHeight: 1.5, color: 'var(--ink-2)' }}>
              Walk slowly clockwise around the vehicle: <b>front → right → rear → left → cabin → engine.</b>
            </div>
          </div>
        </Card>
      </div>

      <div style={{ padding: '0 18px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Button variant="ink" size="lg" wide onClick={onRecord}
          icon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5" fill="#FF3D3D"/></svg>}>
          {clip ? 'Re-record' : 'Open camera · start recording'}
        </Button>
        {clip && (
          <Button variant="lime" size="lg" wide onClick={onNext}>Continue → review</Button>
        )}
        {!clip && (
          <Button variant="ghost" size="md" wide onClick={onNext}>Skip video</Button>
        )}
      </div>
    </>
  );
}

// ── Step 5 — review & submit ─────────────────────────────────
function SellStepReview({ sell, onSubmit }) {
  const photos = sell.photos || [];
  return (
    <>
      <div style={{ padding: '4px 18px 18px' }}>
        <div className="mono" style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: '0.16em', fontWeight: 700 }}>05 · REVIEW</div>
        <h1 className="serif" style={{ margin: '6px 0 0', fontSize: 30, lineHeight: 1, fontWeight: 800 }}>
          Looks good?<br /><span style={{ color: 'var(--accent)' }}>Let's list it.</span>
        </h1>
      </div>

      {/* Vehicle summary */}
      <div style={{ padding: '0 18px 14px' }}>
        <Card padding={0} style={{ overflow: 'hidden', border: '1px solid var(--line)' }}>
          {photos[0] && (
            <img src={photos[0].data} alt="" style={{ width: '100%', height: 180, objectFit: 'cover', display: 'block' }} />
          )}
          <div style={{ padding: 16 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)' }}>{sell.type || 'Vehicle'} · {sell.year || '—'}</div>
            <div className="serif" style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>{sell.model || 'Untitled vehicle'}</div>
            <div style={{ display: 'flex', gap: 14, marginTop: 10, flexWrap: 'wrap' }}>
              <Spec label="Condition" value={sell.cond || '—'} />
              <Spec label="Odometer" value={sell.run ? sell.run + ' km' : '—'} />
              <Spec label="Owners" value={sell.owners || '—'} />
            </div>
          </div>
        </Card>
      </div>

      {/* Photo grid */}
      <div style={{ padding: '0 18px 14px' }}>
        <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)', marginBottom: 8 }}>PHOTOS · {photos.length}/{SELL_ANGLES.length}</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
          {SELL_ANGLES.map((a, i) => (
            <div key={a} style={{
              aspectRatio: '1', borderRadius: 10, overflow: 'hidden',
              background: 'var(--bg-2)', position: 'relative',
              border: '1px solid var(--line)',
            }}>
              {photos[i] ? (
                <img src={photos[i].data} alt={a} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: 'var(--muted)', textAlign: 'center', padding: 8 }}>{a}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Final price card */}
      <div style={{ padding: '0 18px 14px' }}>
        <Card padding={18} style={{ background: 'var(--ink)', color: '#fff', borderRadius: 20 }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', opacity: 0.65 }}>ASSURED OFFER · POST-INSPECTION</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6 }}>
            <span className="serif" style={{ fontSize: 38, fontWeight: 800, lineHeight: 1 }}>₹14.2 – 15.6 L</span>
          </div>
          <div style={{ marginTop: 10, padding: '10px 0 0', borderTop: '1px dashed rgba(255,255,255,0.18)', display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ opacity: 0.7 }}>Inspection</span>
            <span style={{ fontWeight: 600 }}>FREE · doorstep</span>
          </div>
          <div style={{ marginTop: 4, display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ opacity: 0.7 }}>Payment after inspection</span>
            <span style={{ fontWeight: 600 }}>Same day</span>
          </div>
          <div style={{ marginTop: 4, display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ opacity: 0.7 }}>Commission</span>
            <span style={{ fontWeight: 600, color: 'var(--accent)' }}>0%</span>
          </div>
        </Card>
      </div>

      <div style={{ padding: '0 18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Button variant="lime" size="lg" wide onClick={onSubmit}>Submit & schedule inspection →</Button>
        <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--muted)' }}>
          By submitting you agree to ServCrust's valuation T&Cs and authorize a free physical inspection.
        </p>
      </div>
    </>
  );
}

// ── Success screen ──────────────────────────────────────────
function SellSuccessScreen({ nav, sell }) {
  return (
    <div className="app">
      <div className="scroll no-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
        <StatusBar />
        <TopBar onBack={() => nav('home')} title="Listing submitted" subtitle="Sell / Exchange" />
        <div style={{ padding: '24px 18px 40px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 90, height: 90, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon.check size={42} color="#fff" />
          </div>
          <h1 className="serif" style={{ fontSize: 32, lineHeight: 1, margin: '24px 0 8px', fontWeight: 800 }}>
            Listing<br /><span style={{ color: 'var(--accent)' }}>submitted.</span>
          </h1>
          <p style={{ fontSize: 13, color: 'var(--ink-2)', maxWidth: 280, lineHeight: 1.5 }}>
            Your listing <b className="mono">#SC-SELL-{Math.floor(Math.random() * 9000 + 1000)}</b> has been received. We'll call to schedule a free doorstep inspection.
          </p>

          <Card padding={14} style={{ marginTop: 24, width: '100%', textAlign: 'left', border: '1px solid var(--line)' }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--muted)' }}>WHAT HAPPENS NEXT</div>
            <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { t: 'Inspector call', s: 'Within 2 hours, business hours' },
                { t: 'Doorstep inspection', s: 'Free, takes 45 min' },
                { t: 'Final offer + payment', s: 'Same day if you accept' },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--accent-soft)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{s.t}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>{s.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div style={{ marginTop: 24, width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Button variant="ink" size="lg" wide onClick={() => nav('enquiries')}>Track this listing</Button>
            <Button variant="ghost" size="md" wide onClick={() => nav('home')}>Back to home</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// 12 · PROFILE (light placeholder)
// ═══════════════════════════════════════════════════════════
function ProfileScreen({ state, nav, set }) {
  const rows = [
    { label: 'Saved vehicles', value: (state.saved||[]).length || 4, icon: Icon.heart },
    { label: 'My enquiries',   value: 3, icon: Icon.list, onClick: () => nav('enquiries') },
    { label: 'Documents',      value: '2 pending', icon: Icon.bookmark },
    { label: 'Finance applications', value: 1, icon: Icon.rupee, onClick: () => nav('finance') },
    { label: 'Support & help', value: '24×7', icon: Icon.chat, onClick: () => nav('support') },
  ];
  return (
    <div className="app">
      <div className="scroll">
        <StatusBar />
        <TopBar title="Profile" subtitle="MSME · Verified" />

        <div style={{ padding: '4px 18px 18px' }}>
          <Card padding={18} style={{
            background: 'var(--ink)', color: 'var(--bg)', borderRadius: 22,
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <Avatar size={56} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="serif" style={{ fontSize: 24, lineHeight: 1, fontWeight: 800 }}>Rohan Jadhav</div>
              <div style={{ fontSize: 12, opacity: 0.7, marginTop: 4 }}>Jadhav Crushers · Pune</div>
            </div>
            <Tag variant="lime" size="xs">MSME</Tag>
          </Card>
        </div>

        <div style={{ padding: '0 18px' }}>
          <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
            {rows.map((r, i) => {
              const Ico = r.icon;
              return (
                <button key={r.label} onClick={r.onClick} style={{
                  width: '100%', background: 'transparent', border: 'none',
                  display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', textAlign: 'left',
                  borderTop: i === 0 ? 'none' : '1px solid var(--line)',
                }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--bg-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Ico size={16} />
                  </div>
                  <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{r.label}</div>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>{r.value}</span>
                  <Icon.chevR size={12} color="var(--muted)" />
                </button>
              );
            })}
          </Card>
        </div>

        <div style={{ padding: '18px' }}>
          <Card padding={18} style={{ background: 'var(--warm-2)', borderRadius: 20 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-2)' }}>Trust & transparency</div>
            <div className="serif" style={{ fontSize: 22, lineHeight: 1.1, marginTop: 6 }}>Built for MSMEs.<br />Powered by ServCrust.</div>
            <div style={{ fontSize: 11, color: 'var(--ink-2)', marginTop: 8 }}>Fast. Simple. Transparent.</div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// Export screens map
// ═══════════════════════════════════════════════════════════
const SCREENS = {
  home:      HomeScreen,
  category:  CategoryScreen,
  listing:   ListingScreen,
  product:   ProductScreen,
  lead:      LeadScreen,
  enquiries: EnquiriesScreen,
  enquiry:   EnquiryDetailScreen,
  support:   SupportScreen,
  finance:   FinanceScreen,
  compare:   CompareScreen,
  sell:      SellScreen,
  profile:   ProfileScreen,
};

Object.assign(window, { SCREENS });
