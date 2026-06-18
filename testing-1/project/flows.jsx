// Additional screens: Chat, Accept Offer, Negotiate, Gallery, Inspection Report, Test Drive
// All export to window.SCREENS_EXTRA — merged with SCREENS in app.jsx.

const { useState: useStateF, useEffect: useEffectF, useMemo: useMemoF, useRef: useRefF } = React;

// ═══════════════════════════════════════════════════════════
// CHAT — full message thread with dealer
// ═══════════════════════════════════════════════════════════
function ChatScreen({ state, nav, set, params }) {
  const enquiryId = params?.id || 'SC1256';
  const seedMessages = [
    { who: 'them', text: "Hi Rohan! Thanks for your interest in the Ashok Leyland 2820. I'm Sanjay from Bharat Motors, Pune.", t: '12 May, 14:32' },
    { who: 'them', text: 'We have 2 units in stock, both 2025 model with full warranty. Want me to send the spec sheet?', t: '12 May, 14:32' },
    { who: 'me',   text: 'Yes please. Also need details on the cashless exchange for my BharatBenz 1617.', t: '12 May, 14:48' },
    { who: 'them', text: '📎 Sent: Spec sheet · AL2820_2025_BSVI.pdf · 2.4 MB', attachment: true, t: '12 May, 14:51' },
    { who: 'them', text: 'For your BharatBenz 1617 we can offer up to ₹14.2 L based on condition. Final price after physical inspection — free, at your yard.', t: '12 May, 14:52' },
    { who: 'me',   text: 'Sounds fair. Can you arrange a test drive this Saturday?', t: '13 May, 09:14' },
    { who: 'them', text: 'Confirmed for Saturday 10 AM at our Hadapsar yard. I\'ll send pickup details + Google Maps link.', t: '13 May, 09:18' },
    { who: 'them', text: '📍 Bharat Motors · Hadapsar Yard · Pune 411028', attachment: true, t: '13 May, 09:19' },
    { who: 'me',   text: 'Got it. See you Saturday.', t: '13 May, 09:21' },
  ];

  const [messages, setMessages] = useStateF(state.chatMessages || seedMessages);
  const [draft, setDraft] = useStateF('');
  const scrollRef = useRefF(null);

  useEffectF(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages.length]);

  const send = () => {
    if (!draft.trim()) return;
    const now = new Date();
    const t = `${now.getDate()} May, ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    const next = [...messages, { who: 'me', text: draft.trim(), t }];
    setMessages(next);
    set({ chatMessages: next });
    setDraft('');
    // simulate reply
    setTimeout(() => {
      const reply = { who: 'them', text: 'Got it — let me check and revert in a few minutes.', t };
      const final = [...next, reply];
      setMessages(final);
      set({ chatMessages: final });
    }, 1200);
  };

  return (
    <div className="app">
      <StatusBar />
      {/* Custom header with dealer info */}
      <div style={{ padding: '50px 14px 12px', background: 'var(--card)', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 10, position: 'relative', zIndex: 5 }}>
        <IconButton onClick={() => nav('enquiry', { id: enquiryId })}><Icon.back size={18} /></IconButton>
        <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--ink))', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, position: 'relative' }}>
          SK
          <span style={{ position: 'absolute', bottom: -1, right: -1, width: 12, height: 12, borderRadius: 999, background: 'var(--accent)', border: '2px solid #fff' }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ fontSize: 14, fontWeight: 700 }}>Sanjay Kulkarni</span>
            <span style={{ width: 13, height: 13, borderRadius: 999, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon.check size={8} color="#fff" />
            </span>
          </div>
          <div style={{ fontSize: 10, color: 'var(--accent)', fontWeight: 600 }}>● Online · Bharat Motors, Pune</div>
        </div>
        <IconButton><Icon.phone size={16} /></IconButton>
        <IconButton><svg width="16" height="16" viewBox="0 0 18 18" fill="none"><path d="M3 7v10a2 2 0 002 2h10a2 2 0 002-2v-3l5 3V7l-5 3v-3a2 2 0 00-2-2H5a2 2 0 00-2 2z" stroke="currentColor" strokeWidth="1.5"/></svg></IconButton>
      </div>

      {/* Vehicle pinned card */}
      <div style={{ padding: '8px 14px', background: 'var(--bg-2)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ background: 'var(--card)', borderRadius: 12, padding: 8, display: 'flex', gap: 10, alignItems: 'center', border: '1px solid var(--line)' }}>
          <img src={VEHICLES[0].img} alt="" style={{ width: 44, height: 36, borderRadius: 6, objectFit: 'cover' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700 }}>Ashok Leyland 2820 · Tipper</div>
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>Enquiry #{enquiryId} · ₹28.5 – 32.5 L</div>
          </div>
          <Tag variant="good" size="xs">In Stock</Tag>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="no-scroll" style={{ flex: 1, overflowY: 'auto', padding: '12px 14px', background: 'var(--bg-2)', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {messages.map((m, i) => {
          const showTime = i === 0 || messages[i - 1].t !== m.t || messages[i - 1].who !== m.who;
          return (
            <React.Fragment key={i}>
              {showTime && i > 0 && messages[i - 1].t !== m.t && (
                <div style={{ textAlign: 'center', fontSize: 10, color: 'var(--muted)', margin: '8px 0' }}>{m.t.split(',')[0]}</div>
              )}
              <div style={{ display: 'flex', justifyContent: m.who === 'me' ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  maxWidth: '78%',
                  background: m.who === 'me' ? 'var(--accent)' : '#fff',
                  color: m.who === 'me' ? '#fff' : 'var(--ink)',
                  padding: m.attachment ? '8px 10px' : '8px 12px',
                  borderRadius: 16,
                  borderBottomRightRadius: m.who === 'me' ? 4 : 16,
                  borderBottomLeftRadius: m.who === 'me' ? 16 : 4,
                  fontSize: 13, lineHeight: 1.4,
                  boxShadow: m.who === 'me' ? 'none' : '0 1px 2px rgba(0,0,0,0.04)',
                  border: m.who === 'me' ? 'none' : '1px solid var(--line)',
                }}>
                  {m.text}
                  <div style={{ fontSize: 9, opacity: 0.6, marginTop: 4, textAlign: 'right' }}>
                    {m.t.split(', ')[1]}
                    {m.who === 'me' && <span style={{ marginLeft: 6 }}>✓✓</span>}
                  </div>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      {/* Quick replies */}
      <div style={{ padding: '6px 14px', background: 'var(--bg-2)', display: 'flex', gap: 6, overflowX: 'auto', borderTop: '1px solid var(--line)' }} className="no-scroll">
        {['Send EMI options', 'Test drive details?', 'Final price please', '👍 Sounds good'].map(q => (
          <button key={q} onClick={() => setDraft(q)} style={{
            flex: '0 0 auto', background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 999,
            padding: '6px 12px', fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap',
          }}>{q}</button>
        ))}
      </div>

      {/* Composer */}
      <div style={{ padding: '10px 12px 30px', background: 'var(--card)', borderTop: '1px solid var(--line)', display: 'flex', gap: 8, alignItems: 'center' }}>
        <button style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--bg-2)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon.plus size={16} />
        </button>
        <div style={{ flex: 1, background: 'var(--bg-2)', borderRadius: 22, padding: '0 12px', display: 'flex', alignItems: 'center', minHeight: 40 }}>
          <input value={draft} onChange={e => setDraft(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') send(); }}
            placeholder="Type a message…"
            style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', fontSize: 14, padding: '10px 0' }}
          />
        </div>
        <button onClick={send} style={{
          width: 40, height: 40, borderRadius: '50%',
          background: draft.trim() ? 'var(--accent)' : 'var(--bg-3)',
          color: '#fff', border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8L14 2L10 14L8 9L2 8z" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round"/></svg>
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// ACCEPT OFFER — confirm acceptance + booking amount + next steps
// ═══════════════════════════════════════════════════════════
function AcceptOfferScreen({ state, nav, set, params }) {
  const v = VEHICLES.find(x => x.id === (params?.id || 'al-2820')) || VEHICLES[0];
  const [confirmed, setConfirmed] = useStateF(false);
  const [agree, setAgree] = useStateF(true);

  const onRoad   = (v.priceLow + 1.2);
  const exchange = 1.2;
  const offer    = 0.5;
  const net      = (onRoad - exchange - offer).toFixed(1);

  if (confirmed) {
    return (
      <div className="app">
        <div className="scroll no-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
          <StatusBar />
          <TopBar onBack={() => nav('enquiries')} title="Offer accepted" subtitle={'Enquiry · ' + (params?.id || 'SC1256')} />
          <div style={{ padding: '24px 18px 18px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: 86, height: 86, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon.check size={42} color="#fff" />
            </div>
            <h1 className="serif" style={{ fontSize: 30, margin: '20px 0 6px', fontWeight: 800, lineHeight: 1 }}>
              Offer accepted.<br /><span style={{ color: 'var(--accent)' }}>Vehicle reserved.</span>
            </h1>
            <p style={{ fontSize: 13, color: 'var(--ink-2)', maxWidth: 300, lineHeight: 1.5 }}>
              Your {v.name} is reserved at <b>₹{net} L</b>. Token amount of ₹25,000 will be requested next.
            </p>
          </div>

          <div style={{ padding: '0 18px 18px' }}>
            <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
              <div className="mono" style={{ fontSize: 10, padding: '12px 16px 0', letterSpacing: '0.16em', color: 'var(--muted)', fontWeight: 700 }}>WHAT HAPPENS NEXT</div>
              <div style={{ padding: '8px 16px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { t: 'Pay token amount', s: '₹25,000 · UPI / Net banking',  active: true },
                  { t: 'Document handover', s: 'RC, Insurance, Service records' },
                  { t: 'Loan disbursement', s: 'Within 48 hours of token' },
                  { t: 'Vehicle delivery', s: 'Within 5 working days' },
                ].map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: 999,
                      background: s.active ? 'var(--accent)' : 'var(--bg-2)',
                      color: s.active ? '#fff' : 'var(--muted)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 700,
                    }}>{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{s.t}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>{s.s}</div>
                    </div>
                    {s.active && <Tag variant="lime" size="xs">NOW</Tag>}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div style={{ padding: '0 18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Button variant="ink" size="lg" wide>Pay ₹25,000 token →</Button>
            <Button variant="ghost" size="md" wide onClick={() => nav('chat', { id: params?.id || 'SC1256' })}>Chat with dealer</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="scroll no-scroll">
        <StatusBar />
        <TopBar onBack={() => nav('enquiry', { id: params?.id || 'SC1256' })} title="Accept offer" subtitle={'Enquiry · ' + (params?.id || 'SC1256')} />

        <div style={{ padding: '4px 18px 16px' }}>
          <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1, fontWeight: 800 }}>
            Confirm your<br /><span style={{ color: 'var(--accent)' }}>purchase.</span>
          </h1>
        </div>

        {/* Vehicle summary */}
        <div style={{ padding: '0 18px 14px' }}>
          <Card padding={14} style={{ border: '1px solid var(--line)', display: 'flex', gap: 12, alignItems: 'center' }}>
            <img src={v.img} alt="" style={{ width: 84, height: 64, borderRadius: 10, objectFit: 'cover' }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.14em' }}>{v.oem} · {v.type}</div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{v.name}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Bharat Motors, Pune · 2025 BS6 Phase II</div>
            </div>
          </Card>
        </div>

        {/* Final price card */}
        <div style={{ padding: '0 18px 14px' }}>
          <Card padding={18} style={{ background: 'var(--ink)', color: '#fff', borderRadius: 20 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', opacity: 0.65, fontWeight: 700 }}>FINAL OFFER · ACCEPTED PRICE</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6, whiteSpace: 'nowrap' }}>
              <span className="serif" style={{ fontSize: 40, fontWeight: 800, lineHeight: 1 }}>₹{net}</span>
              <span style={{ fontSize: 16, opacity: 0.7, fontWeight: 600 }}>Lakh</span>
            </div>
            <div style={{ marginTop: 12, padding: '12px 0 0', borderTop: '1px dashed rgba(255,255,255,0.18)', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12 }}>
              <RowDark k="On-road price" v={`₹${onRoad.toFixed(1)} L`} />
              <RowDark k="Exchange bonus (BharatBenz 1617)" v={`– ₹${exchange.toFixed(1)} L`} accent />
              <RowDark k="Loyalty offer" v={`– ₹${offer.toFixed(1)} L`} accent />
              <div style={{ height: 1, background: 'rgba(255,255,255,0.18)', margin: '4px 0' }} />
              <RowDark k="Net price" v={`₹${net} L`} bold />
              <RowDark k="Token to reserve" v="₹25,000" bold />
            </div>
          </Card>
        </div>

        {/* Payment options */}
        <div style={{ padding: '0 18px 14px' }}>
          <h3 className="serif" style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 800 }}>Payment method</h3>
          <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
            {[
              { id: 'finance', t: 'ServCrust Finance',       s: 'EMI ₹54,200/mo · 8.9% · 48 mo', icon: <Icon.spark size={18} color="var(--accent)"/>, picked: true },
              { id: 'full',    t: 'Full payment',            s: 'Pay in one go via NEFT / RTGS', icon: <Icon.rupee size={18} /> },
              { id: 'partial', t: 'Down + own finance',      s: '20% down, arrange your own loan', icon: <Icon.list size={18} /> },
            ].map((p, i) => (
              <div key={p.id} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                borderTop: i === 0 ? 'none' : '1px solid var(--line)',
                background: p.picked ? 'var(--accent-soft)' : 'transparent',
              }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: '#fff', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{p.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{p.t}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{p.s}</div>
                </div>
                <span style={{ width: 18, height: 18, borderRadius: 999, border: '2px solid', borderColor: p.picked ? 'var(--accent)' : 'var(--line-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {p.picked && <span style={{ width: 8, height: 8, borderRadius: 999, background: 'var(--accent)' }} />}
                </span>
              </div>
            ))}
          </Card>
        </div>

        {/* T&C */}
        <div style={{ padding: '0 18px 14px' }}>
          <button onClick={() => setAgree(a => !a)} style={{
            display: 'flex', gap: 10, alignItems: 'flex-start', background: 'transparent',
            border: 'none', padding: 0, textAlign: 'left', width: '100%',
          }}>
            <span style={{
              width: 20, height: 20, borderRadius: 6, flexShrink: 0,
              background: agree ? 'var(--accent)' : 'transparent',
              border: '2px solid', borderColor: agree ? 'var(--accent)' : 'var(--line-2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 2,
            }}>{agree && <Icon.check size={11} color="#fff" />}</span>
            <span style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
              I accept the <b>Sale T&Cs</b>, <b>Refund policy</b>, and confirm the price + exchange details above. Token is fully refundable for 48 hours.
            </span>
          </button>
        </div>

        <div style={{ padding: '0 18px 24px' }}>
          <Button variant="lime" size="lg" wide onClick={() => agree && setConfirmed(true)}
            style={{ opacity: agree ? 1 : 0.5 }}>
            Accept offer & reserve →
          </Button>
          <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--muted)', marginTop: 8 }}>
            Vehicle will be reserved for 48 hours.
          </p>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// NEGOTIATE — counter-offer
// ═══════════════════════════════════════════════════════════
function NegotiateScreen({ state, nav, set, params }) {
  const v = VEHICLES.find(x => x.id === (params?.id || 'al-2820')) || VEHICLES[0];
  const currentOffer = v.priceLow;
  const minAccept    = +(v.priceLow - 1.2).toFixed(1);
  const [counter, setCounter]   = useStateF(state.counter || (v.priceLow - 0.8));
  const [reason,  setReason]    = useStateF(state.negReason || '');
  const [sent, setSent]         = useStateF(false);

  const history = state.negHistory || [
    { who: 'them', amt: v.priceHigh, t: '12 May · 14:30', note: 'Initial quote from dealer' },
    { who: 'them', amt: v.priceLow,  t: '13 May · 10:18', note: 'Best offer after exchange bonus' },
  ];

  if (sent) {
    return (
      <div className="app">
        <div className="scroll no-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
          <StatusBar />
          <TopBar onBack={() => nav('enquiry', { id: params?.id || 'SC1256' })} title="Counter sent" subtitle="Negotiation" />
          <div style={{ padding: '24px 18px 14px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M2 12l4-4M2 12l4 4M22 12l-4-4M22 12l-4 4M8 12h8" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h1 className="serif" style={{ fontSize: 28, margin: '20px 0 6px', fontWeight: 800, lineHeight: 1 }}>
              Counter offer<br /><span style={{ color: 'var(--accent)' }}>sent to dealer.</span>
            </h1>
            <p style={{ fontSize: 13, color: 'var(--ink-2)', maxWidth: 300, lineHeight: 1.5 }}>
              We sent <b>₹{counter.toFixed(1)} L</b> to Bharat Motors. Most dealers respond within <b>2 hours</b> during business hours.
            </p>
          </div>

          <div style={{ padding: '14px 18px 0' }}>
            <Card padding={14} style={{ border: '1px solid var(--line)' }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--muted)', fontWeight: 700 }}>NEGOTIATION HISTORY</div>
              <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[...history, { who: 'me', amt: counter, t: 'Just now', note: reason || 'Counter offer' }].map((h, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 999, background: h.who === 'me' ? 'var(--accent)' : 'var(--ink)', color: '#fff', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{h.who === 'me' ? 'YOU' : 'SK'}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 14, fontWeight: 700 }}>₹{(+h.amt).toFixed(1)} L</span>
                        <span className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>{h.t}</span>
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>{h.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div style={{ padding: '18px 18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Button variant="ink" size="lg" wide onClick={() => nav('chat', { id: params?.id || 'SC1256' })}>Continue in chat</Button>
            <Button variant="ghost" size="md" wide onClick={() => nav('enquiry', { id: params?.id || 'SC1256' })}>Back to enquiry</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="scroll no-scroll">
        <StatusBar />
        <TopBar onBack={() => nav('enquiry', { id: params?.id || 'SC1256' })} title="Negotiate" subtitle={'Counter offer · ' + v.name} />

        <div style={{ padding: '4px 18px 14px' }}>
          <h1 className="serif" style={{ margin: 0, fontSize: 28, lineHeight: 1.02, fontWeight: 800 }}>
            Make a<br /><span style={{ color: 'var(--accent)' }}>counter offer.</span>
          </h1>
          <p style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 8 }}>
            Current dealer offer is <b>₹{currentOffer.toFixed(1)} L</b>. Most dealers accept counters within 5% of their offer.
          </p>
        </div>

        {/* Counter amount slider */}
        <div style={{ padding: '0 18px 14px' }}>
          <Card padding={18} style={{ background: 'var(--ink)', color: '#fff', borderRadius: 20 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', opacity: 0.65, fontWeight: 700 }}>YOUR COUNTER OFFER</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 6 }}>
              <span style={{ fontSize: 22, opacity: 0.6 }}>₹</span>
              <span className="serif" style={{ fontSize: 48, fontWeight: 800, lineHeight: 1 }}>{(+counter).toFixed(1)}</span>
              <span style={{ fontSize: 16, opacity: 0.6, marginLeft: 4 }}>Lakh</span>
            </div>
            <div style={{ marginTop: 18 }}>
              <SliderRow label="Counter amount" value={`₹${(+counter).toFixed(1)} L`}
                min={minAccept * 10} max={currentOffer * 10} step={1} val={Math.round(counter * 10)}
                onChange={(v) => setCounter(v / 10)}
                from={`₹${minAccept} L`} to={`₹${currentOffer} L`} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, padding: '12px 0 0', borderTop: '1px dashed rgba(255,255,255,0.18)' }}>
              <span style={{ fontSize: 12, opacity: 0.7 }}>You save</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent)' }}>₹{((currentOffer - counter) * 100000).toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              <span style={{ fontSize: 12, opacity: 0.7 }}>Likelihood of acceptance</span>
              <span style={{ fontSize: 13, fontWeight: 700 }}>
                {counter / currentOffer > 0.97 ? 'High' : counter / currentOffer > 0.93 ? 'Medium' : 'Low'}
              </span>
            </div>
          </Card>
        </div>

        {/* Reason */}
        <div style={{ padding: '0 18px 14px' }}>
          <h3 className="serif" style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 800 }}>Why this price?</h3>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
            {[
              'Competing offer elsewhere',
              'Budget constraint',
              'Bulk order',
              'Repeat customer',
              'Long-term partnership',
            ].map(r => (
              <button key={r} onClick={() => setReason(r)} style={{
                background: reason === r ? 'var(--ink)' : 'var(--card)',
                color: reason === r ? '#fff' : 'var(--ink)',
                border: '1px solid', borderColor: reason === r ? 'var(--ink)' : 'var(--line)',
                borderRadius: 999, padding: '6px 12px', fontSize: 11, fontWeight: 500, cursor: 'pointer',
              }}>{r}</button>
            ))}
          </div>
          <Field label="Or describe in your own words" optional>
            <div style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 14, padding: 14 }}>
              <textarea placeholder="e.g. We just need a small adjustment to fit our fleet expansion budget…"
                value={reason} onChange={(e) => setReason(e.target.value)}
                style={{ width: '100%', minHeight: 60, border: 'none', outline: 'none', background: 'transparent', resize: 'none', fontSize: 13, fontFamily: 'inherit' }} />
            </div>
          </Field>
        </div>

        {/* History */}
        <div style={{ padding: '0 18px 14px' }}>
          <h3 className="serif" style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 800 }}>Negotiation so far</h3>
          <Card padding={14} style={{ border: '1px solid var(--line)' }}>
            {history.map((h, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, marginTop: i ? 12 : 0 }}>
                <div style={{ width: 28, height: 28, borderRadius: 999, background: 'var(--ink)', color: '#fff', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>SK</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>₹{h.amt.toFixed(1)} L</span>
                    <span className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>{h.t}</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{h.note}</div>
                </div>
              </div>
            ))}
          </Card>
        </div>

        <div style={{ padding: '0 18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Button variant="ink" size="lg" wide onClick={() => setSent(true)}>Send counter offer →</Button>
          <Button variant="ghost" size="md" wide onClick={() => nav('chat', { id: params?.id || 'SC1256' })}>Chat instead</Button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// GALLERY — Exterior / Interior / Features / Documents
// ═══════════════════════════════════════════════════════════
function GalleryScreen({ state, nav, set, params }) {
  const v = VEHICLES.find(x => x.id === (params?.id || 'al-2820')) || VEHICLES[0];
  const [tab, setTab] = useStateF('exterior');
  const [zoom, setZoom] = useStateF(null);   // active image url

  // Curate categories using available + reusable photos
  const categories = {
    exterior: {
      label: 'Exterior',
      items: [
        { src: v.img,                                                              caption: 'Front 3/4 view' },
        { src: VEHICLES[1].img,                                                    caption: 'Side profile' },
        { src: VEHICLES[2].img,                                                    caption: 'Rear · dump bed' },
        { src: VEHICLES[5]?.img || v.img,                                          caption: 'Front grille close-up' },
      ],
    },
    interior: {
      label: 'Interior',
      items: [
        { src: 'https://images.unsplash.com/photo-1605152276897-4f618f831968?w=900&q=80&auto=format&fit=crop', caption: 'Driver cabin' },
        { src: 'https://images.unsplash.com/photo-1592805144716-feeccccef5ac?w=900&q=80&auto=format&fit=crop', caption: 'Instrument cluster' },
        { src: 'https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?w=900&q=80&auto=format&fit=crop', caption: 'Seat & dashboard' },
      ],
    },
    features: {
      label: 'Features',
      items: [
        { icon: '🛡️', t: 'ABS with EBD',           s: 'Anti-lock braking + Electronic brake distribution' },
        { icon: '🌐', t: 'Telematics ready',         s: 'Real-time fleet tracking out of the box' },
        { icon: '❄️', t: 'AC cabin · climate',       s: 'Driver-controlled HVAC with 4 vents' },
        { icon: '🛏️', t: 'Sleeper option',          s: 'Optional rear bunk for long hauls' },
        { icon: '🔋', t: '24V electrical system',    s: 'Dual battery, high-output alternator' },
        { icon: '🔧', t: 'Auto greasing',            s: 'Programmable chassis lubrication' },
      ],
    },
    documents: {
      label: 'Documents',
      docs: [
        { name: 'Registration Certificate', size: '1.2 MB', status: 'verified' },
        { name: 'Insurance · Bharti AXA',   size: '480 KB', status: 'verified' },
        { name: 'Pollution under control',  size: '120 KB', status: 'verified' },
        { name: 'Service history (24 mo)',  size: '3.4 MB', status: 'verified' },
        { name: 'Inspection report · 200 pt', size: '2.1 MB', status: 'verified', onClick: () => nav('inspection-report', { id: v.id }) },
        { name: 'Sale agreement (draft)',   size: '320 KB', status: 'pending' },
      ],
    },
  };

  const tabs = Object.entries(categories).map(([k, c]) => ({ k, label: c.label }));

  return (
    <div className="app">
      <div className="scroll">
        <StatusBar />
        <TopBar onBack={() => nav('product', { id: v.id })} title="Photos & details" subtitle={v.name} />

        {/* Tabs */}
        <div style={{ padding: '0 18px 14px', display: 'flex', gap: 6, overflowX: 'auto' }} className="no-scroll">
          {tabs.map(t => (
            <button key={t.k} onClick={() => setTab(t.k)} style={{
              flex: '0 0 auto', padding: '8px 16px', borderRadius: 999, border: '1px solid',
              background: tab === t.k ? 'var(--ink)' : 'transparent',
              color: tab === t.k ? '#fff' : 'var(--ink)',
              borderColor: tab === t.k ? 'var(--ink)' : 'var(--line)',
              fontSize: 12, fontWeight: 600,
            }}>{t.label} {categories[t.k].items?.length || categories[t.k].docs?.length || ''}</button>
          ))}
        </div>

        {/* Photo grids */}
        {(tab === 'exterior' || tab === 'interior') && (
          <div style={{ padding: '0 18px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {categories[tab].items.map((it, i) => (
              <button key={i} onClick={() => setZoom(it.src)} style={{
                background: 'var(--bg-2)', border: '1px solid var(--line)', borderRadius: 14, overflow: 'hidden',
                padding: 0, textAlign: 'left', aspectRatio: '4/3', position: 'relative',
              }}>
                <img src={it.src} alt={it.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 8, background: 'linear-gradient(0deg, rgba(0,0,0,0.7), transparent)', color: '#fff', fontSize: 10, fontWeight: 600 }}>{it.caption}</div>
              </button>
            ))}
          </div>
        )}

        {/* Features list */}
        {tab === 'features' && (
          <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {categories.features.items.map((f, i) => (
              <Card key={i} padding={14} style={{ border: '1px solid var(--line)', display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{f.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{f.t}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{f.s}</div>
                </div>
                <Tag variant="good" size="xs" icon={<Icon.check size={11} color="var(--good)"/>}>Standard</Tag>
              </Card>
            ))}
          </div>
        )}

        {/* Documents */}
        {tab === 'documents' && (
          <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {categories.documents.docs.map((d, i) => (
              <button key={i} onClick={d.onClick}
                style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 14, padding: 12, display: 'flex', gap: 12, alignItems: 'center', textAlign: 'left', cursor: d.onClick ? 'pointer' : 'default' }}>
                <div style={{ width: 40, height: 48, borderRadius: 8, background: 'var(--bg-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="20" height="20" viewBox="0 0 14 14"><path d="M3 1h6l3 3v9H3V1z" stroke="var(--ink)" strokeWidth="1.2" fill="none"/><path d="M9 1v3h3" stroke="var(--ink)" strokeWidth="1.2" fill="none"/></svg>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{d.name}</div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', marginTop: 2, letterSpacing: '0.04em' }}>PDF · {d.size}</div>
                </div>
                {d.status === 'verified' ? <Tag variant="good" size="xs" icon={<Icon.check size={10} color="var(--good)"/>}>Verified</Tag> : <Tag variant="default" size="xs">Pending</Tag>}
              </button>
            ))}
          </div>
        )}

        <div style={{ height: 30 }} />
      </div>

      {/* Lightbox */}
      {zoom && (
        <div onClick={() => setZoom(null)} style={{
          position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.95)', zIndex: 200,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, cursor: 'pointer',
        }}>
          <img src={zoom} style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: 14 }} />
          <button onClick={(e) => { e.stopPropagation(); setZoom(null); }} style={{
            position: 'absolute', top: 50, right: 20, width: 38, height: 38, borderRadius: 999,
            background: 'rgba(255,255,255,0.15)', color: '#fff', border: 'none', fontSize: 18, fontWeight: 700,
          }}>×</button>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// INSPECTION REPORT — full 200-point grading
// ═══════════════════════════════════════════════════════════
function InspectionReportScreen({ state, nav, set, params }) {
  const v = VEHICLES.find(x => x.id === (params?.id || 'al-2820')) || VEHICLES[0];

  const sections = [
    {
      name: 'Engine & drivetrain', score: 48, total: 50, grade: 'A',
      items: [
        { k: 'Engine performance',  s: 'pass', n: 'No knocking, smooth idle' },
        { k: 'Cold start',           s: 'pass' },
        { k: 'Oil leak inspection',  s: 'pass' },
        { k: 'Coolant level + color',s: 'pass' },
        { k: 'Belts & hoses',        s: 'minor', n: 'Aux belt due in 5,000 km' },
        { k: 'Exhaust smoke',        s: 'pass' },
        { k: 'Clutch engagement',    s: 'pass' },
        { k: 'Gear shift quality',   s: 'pass' },
      ],
    },
    {
      name: 'Body & chassis', score: 47, total: 50, grade: 'A',
      items: [
        { k: 'Frame inspection',    s: 'pass' },
        { k: 'Cabin alignment',     s: 'pass' },
        { k: 'Dump bed condition',  s: 'pass', n: 'No major dents' },
        { k: 'Hydraulic ram',       s: 'pass' },
        { k: 'Tipping speed',       s: 'pass' },
        { k: 'Paint condition',     s: 'minor', n: 'Light scratches on rear panel' },
        { k: 'Mudguards & flaps',   s: 'pass' },
      ],
    },
    {
      name: 'Cabin & comfort', score: 44, total: 50, grade: 'A-',
      items: [
        { k: 'Seats — condition',   s: 'pass' },
        { k: 'AC performance',      s: 'minor', n: 'Cooling weak; gas top-up recommended' },
        { k: 'Steering feel',       s: 'pass' },
        { k: 'Mirrors + indicators',s: 'pass' },
        { k: 'Horn',                s: 'pass' },
        { k: 'Dashboard cluster',   s: 'pass' },
        { k: 'Cabin noise (idle)',  s: 'pass' },
      ],
    },
    {
      name: 'Electricals & lighting', score: 41, total: 50, grade: 'B+',
      items: [
        { k: 'Headlamps · high/low', s: 'pass' },
        { k: 'Tail + brake lamps',   s: 'pass' },
        { k: 'Indicators',           s: 'pass' },
        { k: 'Battery health',       s: 'minor', n: 'Voltage 12.4V — replace within 6 mo' },
        { k: 'Wiring harness',       s: 'pass' },
        { k: 'Reverse camera',       s: 'fail', n: 'Not present — optional accessory' },
      ],
    },
  ];

  const total = sections.reduce((a, s) => a + s.score, 0);
  const max   = sections.reduce((a, s) => a + s.total, 0);
  const pct   = Math.round((total / max) * 100);

  return (
    <div className="app">
      <div className="scroll">
        <StatusBar />
        <TopBar onBack={() => nav('product', { id: v.id })} title="Inspection report" subtitle="200-point assessment" />

        {/* Hero summary */}
        <div style={{ padding: '0 18px 18px' }}>
          <Card padding={20} style={{ background: 'var(--ink)', color: '#fff', borderRadius: 22, overflow: 'hidden', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
              <div>
                <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', opacity: 0.65, fontWeight: 700 }}>OVERALL SCORE</div>
                <div className="serif" style={{ fontSize: 44, fontWeight: 800, marginTop: 6, lineHeight: 1 }}>{total} / {max}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
                  <Tag variant="lime" size="md">Grade A</Tag>
                  <span style={{ fontSize: 11, opacity: 0.75 }}>Excellent · ready to drive</span>
                </div>
              </div>
              <div style={{ width: 90, height: 90, borderRadius: '50%', background: `conic-gradient(var(--accent) ${pct}%, rgba(255,255,255,0.12) ${pct}%)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 22 }}>{pct}%</div>
              </div>
            </div>
            <div style={{ marginTop: 14, padding: '12px 0 0', borderTop: '1px dashed rgba(255,255,255,0.18)', display: 'flex', justifyContent: 'space-between', fontSize: 11, opacity: 0.85 }}>
              <span>Inspected 9 days ago</span>
              <span>· Pune, MH</span>
              <span>· by ServCrust certified</span>
            </div>
          </Card>
        </div>

        {/* Section accordions */}
        <div style={{ padding: '0 18px' }}>
          {sections.map((sec, i) => (
            <ReportSection key={sec.name} sec={sec} expandedDefault={i === 0} />
          ))}
        </div>

        {/* Issue summary */}
        <div style={{ padding: '20px 18px 0' }}>
          <h3 className="serif" style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 800 }}>Things to know before buying</h3>
          <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
            {[
              { sev: 'minor', t: 'Aux belt replacement due',     n: 'Within 5,000 km of next service' },
              { sev: 'minor', t: 'AC gas top-up recommended',    n: 'Cooling efficiency at 78%' },
              { sev: 'minor', t: 'Light paint scratches',        n: 'Cosmetic only — rear panel' },
              { sev: 'minor', t: 'Battery near end-of-life',     n: 'Replace within 6 months' },
              { sev: 'fail',  t: 'Reverse camera not installed', n: 'Optional retrofit available · ₹6,500' },
            ].map((iss, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                borderTop: i === 0 ? 'none' : '1px solid var(--line)',
              }}>
                <span style={{
                  width: 8, height: 8, borderRadius: 999, flexShrink: 0,
                  background: iss.sev === 'fail' ? 'var(--bad)' : 'var(--warm)',
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{iss.t}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{iss.n}</div>
                </div>
              </div>
            ))}
          </Card>
        </div>

        <div style={{ padding: '20px 18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Button variant="ink" size="lg" wide
            icon={<svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 1h6l3 3v9H3V1z" stroke="currentColor" strokeWidth="1.2" fill="none"/><path d="M9 1v3h3" stroke="currentColor" strokeWidth="1.2" fill="none"/></svg>}>
            Download full report · PDF
          </Button>
          <Button variant="ghost" size="md" wide onClick={() => nav('product', { id: v.id })}>Back to vehicle</Button>
        </div>
      </div>
    </div>
  );
}

function ReportSection({ sec, expandedDefault }) {
  const [open, setOpen] = useStateF(!!expandedDefault);
  return (
    <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden', marginBottom: 10 }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: '100%', padding: 14, background: 'transparent', border: 'none',
        display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left',
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>{sec.name}</div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>{sec.score} / {sec.total} points</div>
        </div>
        <span style={{ background: 'var(--accent-soft)', color: 'var(--accent)', fontSize: 12, fontWeight: 800, padding: '4px 10px', borderRadius: 999 }}>{sec.grade}</span>
        <span style={{ width: 24, height: 24, borderRadius: 999, background: 'var(--bg-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 180ms' }}>
          <Icon.chevD size={12} />
        </span>
      </button>
      {open && (
        <div style={{ borderTop: '1px solid var(--line)', padding: '4px 0' }}>
          {sec.items.map((it, i) => (
            <div key={i} style={{
              padding: '10px 14px', borderTop: i === 0 ? 'none' : '1px dashed var(--line)',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <span style={{
                width: 18, height: 18, borderRadius: 999, flexShrink: 0,
                background: it.s === 'pass' ? 'var(--accent)' : it.s === 'minor' ? 'var(--warm)' : 'var(--bad)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {it.s === 'pass'
                  ? <Icon.check size={11} color="#fff" />
                  : <span style={{ fontSize: 11, color: '#fff', fontWeight: 700, lineHeight: 1 }}>{it.s === 'minor' ? '!' : '×'}</span>}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12.5, fontWeight: 500 }}>{it.k}</div>
                {it.n && <div style={{ fontSize: 10.5, color: 'var(--muted)', marginTop: 1 }}>{it.n}</div>}
              </div>
              <span className="mono" style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em',
                color: it.s === 'pass' ? 'var(--accent)' : it.s === 'minor' ? 'var(--warm)' : 'var(--bad)' }}>
                {it.s.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

// ═══════════════════════════════════════════════════════════
// TEST DRIVE — calendar + time slots + booking + cancel
// ═══════════════════════════════════════════════════════════
function TestDriveScreen({ state, nav, set, params }) {
  const v = VEHICLES.find(x => x.id === (params?.id || 'al-2820')) || VEHICLES[0];

  // existing booking?
  const existing = state.testDrive;
  const [cancelled, setCancelled] = useStateF(false);

  const [date, setDate] = useStateF(existing?.date || null);
  const [time, setTime] = useStateF(existing?.time || null);
  const [loc, setLoc]   = useStateF(existing?.loc  || 'dealer');
  const [confirmed, setConfirmed] = useStateF(false);

  const today = new Date();
  const month = today.toLocaleString('default', { month: 'long', year: 'numeric' });

  // Build a 28-day grid starting today
  const days = useMemoF(() => {
    const out = [];
    for (let i = 0; i < 28; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      out.push({
        ymd: d.toISOString().slice(0, 10),
        date: d.getDate(),
        day: d.toLocaleDateString('en', { weekday: 'short' }),
        full: d.toLocaleDateString('en', { weekday: 'long', day: 'numeric', month: 'short' }),
        isWeekend: d.getDay() === 0,
        isToday: i === 0,
      });
    }
    return out;
  }, []);

  const slots = ['09:00', '10:30', '12:00', '14:30', '16:00', '17:30'];

  const book = () => {
    set({ testDrive: { date, time, loc, vehicleId: v.id, ref: 'TD-' + Math.floor(Math.random() * 9000 + 1000) } });
    setConfirmed(true);
  };
  const cancel = () => {
    set({ testDrive: null });
    setCancelled(true);
  };

  // ── If already booked & not in editing mode, show booking detail ──
  if (existing && !confirmed && !cancelled) {
    const dObj = days.find(d => d.ymd === existing.date);
    return (
      <div className="app">
        <div className="scroll no-scroll">
          <StatusBar />
          <TopBar onBack={() => nav('product', { id: v.id })} title="Test drive booked" subtitle={'Ref ' + existing.ref} />

          <div style={{ padding: '4px 18px 14px' }}>
            <Card padding={18} style={{ background: 'var(--accent)', color: '#fff', borderRadius: 22 }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', opacity: 0.85, fontWeight: 700 }}>SCHEDULED · {existing.ref}</div>
              <div className="serif" style={{ fontSize: 30, fontWeight: 800, marginTop: 6, lineHeight: 1 }}>{dObj?.full || existing.date}</div>
              <div className="serif" style={{ fontSize: 30, fontWeight: 800, lineHeight: 1, marginTop: 2 }}>{existing.time}</div>
              <div style={{ marginTop: 12, fontSize: 12, opacity: 0.95 }}>
                {existing.loc === 'dealer' ? '📍 Bharat Motors · Hadapsar Yard, Pune' : '🚛 Vehicle will be brought to your location'}
              </div>
            </Card>
          </div>

          <div style={{ padding: '0 18px 14px' }}>
            <Card padding={14} style={{ border: '1px solid var(--line)', display: 'flex', gap: 12, alignItems: 'center' }}>
              <img src={v.img} alt="" style={{ width: 72, height: 56, borderRadius: 10, objectFit: 'cover' }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)' }}>{v.oem}</div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{v.name}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)' }}>Test drive · approx 30 min</div>
              </div>
            </Card>
          </div>

          <div style={{ padding: '0 18px 14px' }}>
            <h3 className="serif" style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 800 }}>What to bring</h3>
            <Card padding={14} style={{ border: '1px solid var(--line)' }}>
              {['Valid driving licence (heavy vehicle)','Aadhaar card (original)','Optional · current vehicle for exchange evaluation'].map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', paddingTop: i ? 8 : 0 }}>
                  <span style={{ width: 16, height: 16, borderRadius: 999, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                    <Icon.check size={10} color="var(--accent)" />
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--ink-2)' }}>{t}</span>
                </div>
              ))}
            </Card>
          </div>

          <div style={{ padding: '0 18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Button variant="ink" size="lg" wide
              icon={<svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.4" fill="none"/><path d="M7 4v3l2 1.5" stroke="currentColor" strokeWidth="1.4"/></svg>}>
              Add to calendar
            </Button>
            <Button variant="outline" size="md" wide onClick={() => { set({ testDrive: null }); setConfirmed(false); }}>Reschedule</Button>
            <button onClick={cancel} style={{
              background: 'transparent', border: 'none', color: 'var(--bad)',
              padding: 12, fontSize: 13, fontWeight: 600, cursor: 'pointer',
            }}>Cancel test drive</button>
          </div>
        </div>
      </div>
    );
  }

  if (confirmed) {
    const dObj = days.find(d => d.ymd === date);
    return (
      <div className="app">
        <div className="scroll no-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
          <StatusBar />
          <TopBar onBack={() => nav('product', { id: v.id })} title="Test drive booked" subtitle="Confirmed" />
          <div style={{ padding: '24px 18px 14px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: 86, height: 86, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon.check size={42} color="#fff" />
            </div>
            <h1 className="serif" style={{ fontSize: 30, margin: '20px 0 6px', fontWeight: 800, lineHeight: 1 }}>
              You're booked.<br /><span style={{ color: 'var(--accent)' }}>{dObj?.full}, {time}</span>
            </h1>
            <p style={{ fontSize: 13, color: 'var(--ink-2)', maxWidth: 280 }}>
              Confirmation sent via SMS + email. You can reschedule or cancel anytime.
            </p>
          </div>

          <div style={{ padding: '0 18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Button variant="ink" size="lg" wide onClick={() => { setConfirmed(false); /* will fall through to existing booking view */ }}>View booking details</Button>
            <Button variant="ghost" size="md" wide onClick={() => nav('product', { id: v.id })}>Back to vehicle</Button>
          </div>
        </div>
      </div>
    );
  }

  if (cancelled) {
    return (
      <div className="app">
        <div className="scroll no-scroll">
          <StatusBar />
          <TopBar onBack={() => nav('product', { id: v.id })} title="Test drive cancelled" />
          <div style={{ padding: '40px 18px', textAlign: 'center' }}>
            <div style={{ width: 76, height: 76, borderRadius: '50%', background: 'var(--bg-2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round"/></svg>
            </div>
            <h1 className="serif" style={{ fontSize: 26, margin: '18px 0 6px', fontWeight: 800 }}>Test drive<br /><span style={{ color: 'var(--accent)' }}>cancelled.</span></h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>You can book another time whenever you're ready.</p>
            <div style={{ marginTop: 20 }}>
              <Button variant="ink" size="md" onClick={() => setCancelled(false)}>Book again</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Booking form ──
  return (
    <div className="app">
      <div className="scroll">
        <StatusBar />
        <TopBar onBack={() => nav('product', { id: v.id })} title="Book test drive" subtitle="Free · 30 min · no commitment" />

        <div style={{ padding: '4px 18px 14px' }}>
          <h1 className="serif" style={{ margin: 0, fontSize: 28, lineHeight: 1.05, fontWeight: 800 }}>
            Pick a date<br /><span style={{ color: 'var(--accent)' }}>that works for you.</span>
          </h1>
        </div>

        {/* Vehicle */}
        <div style={{ padding: '0 18px 14px' }}>
          <Card padding={12} style={{ border: '1px solid var(--line)', display: 'flex', gap: 10, alignItems: 'center' }}>
            <img src={v.img} alt="" style={{ width: 60, height: 46, borderRadius: 8, objectFit: 'cover' }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>{v.name}</div>
              <div style={{ fontSize: 10, color: 'var(--muted)' }}>{v.oem} · {v.type}</div>
            </div>
            <Tag variant="good" size="xs">In Stock</Tag>
          </Card>
        </div>

        {/* Calendar grid */}
        <div style={{ padding: '0 18px 14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div className="serif" style={{ fontSize: 16, fontWeight: 800 }}>{month}</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.14em' }}>NEXT 28 DAYS</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
            {['S','M','T','W','T','F','S'].map((d, i) => (
              <div key={i} style={{ textAlign: 'center', fontSize: 10, color: 'var(--muted)', fontWeight: 600 }}>{d}</div>
            ))}
            {/* pad before first day */}
            {Array.from({ length: today.getDay() }).map((_, i) => <div key={'pad' + i} />)}
            {days.map(d => {
              const active = date === d.ymd;
              const disabled = d.isWeekend && d.day === 'Sun';
              return (
                <button key={d.ymd} disabled={disabled} onClick={() => setDate(d.ymd)} style={{
                  aspectRatio: '1', borderRadius: 12, padding: 4,
                  background: active ? 'var(--ink)' : disabled ? 'transparent' : 'var(--card)',
                  color: active ? '#fff' : disabled ? 'var(--muted)' : 'var(--ink)',
                  border: '1px solid', borderColor: active ? 'var(--ink)' : 'var(--line)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1,
                  cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.4 : 1,
                  position: 'relative',
                }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{d.date}</span>
                  {d.isToday && <span style={{ fontSize: 8, opacity: active ? 0.7 : 0.5 }}>TODAY</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time slots */}
        {date && (
          <div style={{ padding: '0 18px 14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
              <div className="serif" style={{ fontSize: 16, fontWeight: 800 }}>Pick a time slot</div>
              <span className="mono" style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.14em' }}>30 MIN SESSIONS</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
              {slots.map(sl => {
                const active = time === sl;
                const booked = sl === '12:00';
                return (
                  <button key={sl} disabled={booked} onClick={() => setTime(sl)} style={{
                    padding: '12px 0', borderRadius: 12,
                    background: active ? 'var(--ink)' : booked ? 'var(--bg-2)' : 'var(--card)',
                    color: active ? '#fff' : booked ? 'var(--muted)' : 'var(--ink)',
                    border: '1px solid', borderColor: active ? 'var(--ink)' : 'var(--line)',
                    fontSize: 13, fontWeight: 700, opacity: booked ? 0.5 : 1, cursor: booked ? 'not-allowed' : 'pointer',
                    position: 'relative',
                  }}>
                    {sl}
                    {booked && <div style={{ fontSize: 8, opacity: 0.8, marginTop: 2, textTransform: 'uppercase', letterSpacing: 0.5 }}>Booked</div>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Location */}
        <div style={{ padding: '0 18px 14px' }}>
          <div className="serif" style={{ fontSize: 16, fontWeight: 800, marginBottom: 10 }}>Where?</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { id: 'dealer', t: 'Dealer yard',           s: 'Bharat Motors, Hadapsar · Pune'      },
              { id: 'self',   t: 'Bring it to me (+₹500)', s: 'We deliver the vehicle for your test' },
            ].map(o => (
              <button key={o.id} onClick={() => setLoc(o.id)} style={{
                background: loc === o.id ? 'var(--accent-soft)' : 'var(--card)',
                border: '1px solid', borderColor: loc === o.id ? 'var(--accent)' : 'var(--line)',
                borderRadius: 14, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left',
              }}>
                <span style={{
                  width: 20, height: 20, borderRadius: 999, border: '2px solid',
                  borderColor: loc === o.id ? 'var(--accent)' : 'var(--line-2)',
                  flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{loc === o.id && <span style={{ width: 9, height: 9, borderRadius: 999, background: 'var(--accent)' }} />}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{o.t}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{o.s}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Summary + book */}
        <div style={{ padding: '0 18px 24px' }}>
          {date && time && (
            <Card padding={14} style={{ background: 'var(--bg-2)', borderRadius: 14, marginBottom: 12 }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--muted)', fontWeight: 700 }}>YOUR SLOT</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>
                {days.find(d => d.ymd === date)?.full}, {time}
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
                {loc === 'dealer' ? 'Bharat Motors, Hadapsar · Pune' : 'Bring it to me · +₹500'}
              </div>
            </Card>
          )}
          <Button variant="lime" size="lg" wide onClick={book}
            style={{ opacity: (date && time) ? 1 : 0.5 }}
          >
            {date && time ? 'Book test drive →' : 'Pick date & time'}
          </Button>
          <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--muted)', marginTop: 8 }}>
            Free cancellation up to 2 hours before the slot.
          </p>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// QUOTE — entry from "Request quote" on a vehicle.
// Shows vehicle summary, OPTIONAL exchange section that adjusts
// the net price when an exchange vehicle is added, plus buyer
// details + submit.
// ═══════════════════════════════════════════════════════════
function QuoteScreen({ state, nav, set, params }) {
  const id = params?.id || params?.vehicleId || 'al-2820';
  const v = VEHICLES.find(x => x.id === id) || VEHICLES[0];

  const exchange = state.exchange; // null or {type,model,year,cond,run,val:{low,high}}
  const [buyer, setBuyer] = useStateF(state.buyer || {
    timeline: 'Immediately',
    location: 'Maharashtra, India',
    finance: true,
    notes: '',
  });
  const setBuyerK = (k, val) => {
    const next = { ...buyer, [k]: val };
    setBuyer(next);
    set({ buyer: next });
  };

  const [submitted, setSubmitted] = useStateF(false);
  const [savedRef, setSavedRef] = useStateF(null);

  // Pricing
  const onRoad = +(v.priceLow + 1.2).toFixed(1);          // ₹ lakh, on-road
  const exchangeLow  = exchange ? exchange.val.low  : 0;
  const exchangeHigh = exchange ? exchange.val.high : 0;
  const netLow  = (onRoad - exchangeHigh).toFixed(1);     // best case for buyer
  const netHigh = (onRoad - exchangeLow ).toFixed(1);     // worst case

  const submit = () => {
    const ref = 'SC' + Math.floor(1000 + Math.random() * 9000);
    const enq = makeEnquiry('Buy', {
      id: ref,
      vehicleId: v.id,
      sub: `${v.type} · ${v.name}`,
      location: buyer.location,
      budget: `₹${netLow}${exchange ? ` – ${netHigh}` : ''} L`,
      detail: exchange ? `Exchange: ${exchange.model}` : '',
    });
    set({ userEnquiries: [enq, ...(state.userEnquiries || [])] });
    setSavedRef(ref);
    setSubmitted(true);
  };

  if (submitted) return <QuoteSuccess vehicle={v} exchange={exchange} netLow={netLow} netHigh={netHigh} refId={savedRef} nav={nav} />;

  return (
    <div className="app">
      <div className="scroll no-scroll">
        <StatusBar />
        <TopBar onBack={() => nav('product', { id: v.id })} title="Request quote" subtitle={v.name} />

        <div style={{ padding: '4px 18px 14px' }}>
          <h1 className="serif" style={{ margin: 0, fontSize: 28, lineHeight: 1.05, fontWeight: 800 }}>
            Review &<br /><span style={{ color: 'var(--accent)' }}>submit your request.</span>
          </h1>
        </div>

        {/* Vehicle being purchased */}
        <div style={{ padding: '0 18px 14px' }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--muted)', fontWeight: 700, marginBottom: 8 }}>
            01 · YOU'RE BUYING
          </div>
          <Card padding={0} style={{ overflow: 'hidden', border: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', gap: 12, padding: 14, alignItems: 'center' }}>
              <img src={v.img} alt="" style={{ width: 92, height: 70, borderRadius: 10, objectFit: 'cover' }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.14em' }}>{v.oem} · {v.type}</div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{v.name}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>2025 · BS6 Phase II · {v.payload}</div>
              </div>
              <Tag variant="good" size="xs">In Stock</Tag>
            </div>
            <div style={{ borderTop: '1px solid var(--line)', background: 'var(--bg-2)', padding: '10px 14px', display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.14em', color: 'var(--muted)' }}>EX-SHOWROOM</div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>₹{v.priceLow} – {v.priceHigh} L</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.14em', color: 'var(--muted)' }}>ON-ROAD (EST)</div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>₹{onRoad} L</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Exchange — optional */}
        <div style={{ padding: '0 18px 14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--muted)', fontWeight: 700 }}>
              02 · EXCHANGE VEHICLE
            </div>
            <span className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)' }}>OPTIONAL</span>
          </div>

          {!exchange ? (
            <button onClick={() => nav('exchange', { returnTo: 'quote', returnParams: { id: v.id } })}
              style={{
                width: '100%', padding: 16, background: 'var(--card)',
                border: '1.5px dashed var(--line-2)', borderRadius: 16, textAlign: 'left',
                display: 'flex', gap: 12, alignItems: 'center', cursor: 'pointer',
              }}>
              <div style={{
                width: 46, height: 46, borderRadius: 12, background: 'var(--accent-soft)',
                color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon.swap size={22} color="var(--accent)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Add an exchange vehicle</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
                  Get instant valuation · lowers your net price · totally optional
                </div>
              </div>
              <Icon.chevR size={14} color="var(--muted)" />
            </button>
          ) : (
            <Card padding={0} style={{ overflow: 'hidden', border: '1px solid var(--accent)', background: 'var(--accent-soft)' }}>
              <div style={{ padding: 14, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{
                  width: 46, height: 46, borderRadius: 12, background: '#fff', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '1px solid var(--line)',
                }}>
                  <Icon.swap size={22} color="var(--accent)" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                    <div>
                      <div className="mono" style={{ fontSize: 10, color: 'var(--accent)', letterSpacing: '0.14em', fontWeight: 700 }}>EXCHANGE ADDED</div>
                      <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>{exchange.model || 'Unnamed vehicle'}</div>
                      <div style={{ fontSize: 11, color: 'var(--ink-2)', marginTop: 2 }}>
                        {exchange.year} · {exchange.cond} · {exchange.run || '—'} km
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: 10, padding: '8px 0 0', borderTop: '1px dashed rgba(14,124,90,0.25)' }}>
                    <div className="mono" style={{ fontSize: 9, letterSpacing: '0.14em', color: 'var(--accent)', fontWeight: 700 }}>VALUATION</div>
                    <div className="serif" style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent)', marginTop: 2, lineHeight: 1 }}>
                      ₹{exchange.val.low.toFixed(1)} – {exchange.val.high.toFixed(1)} L
                    </div>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', borderTop: '1px solid rgba(14,124,90,0.25)' }}>
                <button onClick={() => nav('exchange', { returnTo: 'quote', returnParams: { id: v.id }, edit: true })}
                  style={{ flex: 1, padding: 12, background: 'transparent', border: 'none', borderRight: '1px solid rgba(14,124,90,0.25)', fontSize: 12, fontWeight: 700, color: 'var(--ink)', cursor: 'pointer' }}>
                  Edit details
                </button>
                <button onClick={() => set({ exchange: null })}
                  style={{ flex: 1, padding: 12, background: 'transparent', border: 'none', fontSize: 12, fontWeight: 700, color: 'var(--bad)', cursor: 'pointer' }}>
                  Remove
                </button>
              </div>
            </Card>
          )}
        </div>

        {/* Net price */}
        <div style={{ padding: '0 18px 14px' }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--muted)', fontWeight: 700, marginBottom: 8 }}>
            03 · YOUR NET PRICE
          </div>
          <Card padding={18} style={{ background: 'var(--ink)', color: '#fff', borderRadius: 20 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, whiteSpace: 'nowrap' }}>
              <span className="serif" style={{ fontSize: 38, fontWeight: 800, lineHeight: 1 }}>₹{netLow}{exchange ? ` – ${netHigh}` : ''}</span>
              <span style={{ fontSize: 14, opacity: 0.7, fontWeight: 600 }}>Lakh</span>
            </div>
            <div style={{ fontSize: 11, opacity: 0.75, marginTop: 4 }}>
              {exchange ? 'After exchange valuation applied' : 'No exchange selected · estimated on-road'}
            </div>
            <div style={{ marginTop: 14, padding: '12px 0 0', borderTop: '1px dashed rgba(255,255,255,0.18)', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12 }}>
              <RowDark k="On-road price" v={`₹${onRoad.toFixed(1)} L`} />
              {exchange
                ? <RowDark k={`Exchange (${exchange.model})`} v={`– ₹${exchange.val.low.toFixed(1)} to ${exchange.val.high.toFixed(1)} L`} accent />
                : <RowDark k="Exchange" v="Not selected" />
              }
              <div style={{ height: 1, background: 'rgba(255,255,255,0.18)', margin: '4px 0' }} />
              <RowDark k="Net price (you pay)" v={`₹${netLow}${exchange ? ` – ${netHigh}` : ''} L`} bold />
            </div>
          </Card>
        </div>

        {/* Buyer details */}
        <div style={{ padding: '0 18px 14px' }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--muted)', fontWeight: 700, marginBottom: 8 }}>
            04 · YOUR DETAILS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Field label="Timeline">
                <SelectInput placeholder="Immediately" value={buyer.timeline} onChange={v => setBuyerK('timeline', v)}
                  options={['Immediately','1–2 weeks','1 month','2–3 months','Just looking']} />
              </Field>
              <Field label="Location">
                <TextInput placeholder="Maharashtra" value={buyer.location} onChange={v => setBuyerK('location', v)}
                  leading={<Icon.pin size={14} color="var(--muted)" />} />
              </Field>
            </div>
            <Card padding={14} style={{ border: '1px solid var(--line)' }}>
              <ToggleRow
                label="Need finance?"
                sub={`EMI from ₹${Math.round(((onRoad - (exchange?.val.high || 0)) * 100000 * 0.0089 * Math.pow(1.0089, 48)) / (Math.pow(1.0089, 48) - 1) / 1000) * 1000} / mo · 8.9% p.a.`}
                on={buyer.finance}
                onChange={(v) => setBuyerK('finance', v)}
              />
            </Card>
            <Field label="Additional notes" optional>
              <div style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 14, padding: 14 }}>
                <textarea placeholder="Write your notes here..." value={buyer.notes || ''} onChange={(e) => setBuyerK('notes', e.target.value)}
                  style={{ width: '100%', minHeight: 60, border: 'none', outline: 'none', background: 'transparent', resize: 'none', fontSize: 14, fontFamily: 'inherit', color: 'var(--ink)' }} />
              </div>
            </Field>
          </div>
        </div>

        <div style={{ padding: '4px 18px 24px' }}>
          <Button variant="lime" size="lg" wide onClick={submit}>Submit request →</Button>
          <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--muted)', marginTop: 8 }}>
            Our expert will contact you within 2 hours
          </p>
        </div>
      </div>
    </div>
  );
}

function QuoteSuccess({ vehicle, exchange, netLow, netHigh, refId, nav }) {
  const ref = refId || ('SC' + Math.floor(1000 + Math.random() * 9000));
  return (
    <div className="app">
      <div className="scroll no-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
        <StatusBar />
        <TopBar onBack={() => nav('home')} title="Request submitted" subtitle={'#' + ref} />

        <div style={{ padding: '24px 18px 14px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 86, height: 86, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon.check size={42} color="#fff" />
          </div>
          <h1 className="serif" style={{ fontSize: 30, margin: '20px 0 6px', fontWeight: 800, lineHeight: 1 }}>
            Request sent.<br /><span style={{ color: 'var(--accent)' }}>We'll be in touch.</span>
          </h1>
          <p style={{ fontSize: 13, color: 'var(--ink-2)', maxWidth: 300 }}>
            Your quote request <b className="mono">#{ref}</b> for <b>{vehicle.name}</b> is in. Expect a call within 2 hours.
          </p>
        </div>

        <div style={{ padding: '0 18px 14px' }}>
          <Card padding={14} style={{ border: '1px solid var(--line)' }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--muted)', fontWeight: 700 }}>SUMMARY</div>
            <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
              <Row k="Vehicle"     v={vehicle.name} />
              <Row k="Net price"   v={`₹${netLow}${exchange ? ` – ${netHigh}` : ''} L`} bold />
              <Row k="Exchange"    v={exchange ? exchange.model : 'Not added'} />
              <Row k="Inspection"  v={exchange ? 'Free · doorstep' : '—'} muted />
            </div>
          </Card>
        </div>

        <div style={{ padding: '14px 18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Button variant="ink" size="lg" wide onClick={() => nav('enquiries')}>Track this request</Button>
          <Button variant="ghost" size="md" wide onClick={() => nav('home')}>Back to marketplace</Button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// EXCHANGE — old vehicle intake with live valuation
//   On submit, sets state.exchange = { ...form, val: { low, high } }
//   and returns to the screen specified by params.returnTo.
// ═══════════════════════════════════════════════════════════
function ExchangeScreen({ state, nav, set, params }) {
  const returnTo = params?.returnTo || 'quote';
  const returnParams = params?.returnParams || {};

  // Seed from existing exchange if editing
  const seed = params?.edit && state.exchange ? state.exchange : null;
  const [form, setForm] = useStateF(seed || {
    type: 'Tipper',
    model: '',
    year: '2020',
    cond: 'Good',
    run: '',
    owners: '1st owner',
    insurance: 'Comprehensive',
    pin: '',
  });
  const setK = (k, v) => setForm(f => ({ ...f, [k]: v }));

  // ── Live valuation calculation ──
  // base by type, depreciate by age, multiply by condition, penalty by km
  const valuation = useMemoF(() => {
    const baseByType = { Tipper: 25, Truck: 18, Excavator: 32, Loader: 38, Crane: 42, Other: 15 };
    const base = baseByType[form.type] || 20;
    const year = parseInt(form.year) || new Date().getFullYear();
    const age = Math.max(0, new Date().getFullYear() - year);
    const depreciated = base * Math.max(0.25, Math.pow(0.86, age));   // ~14% / yr, floor 25%
    const condMult = { 'Excellent': 1.0, 'Good': 0.85, 'Fair': 0.70, 'Needs work': 0.50 }[form.cond] || 0.8;
    let val = depreciated * condMult;
    // owners penalty
    const ownersPenalty = { '1st owner': 1.0, '2nd owner': 0.92, '3rd owner': 0.85, '4+ owners': 0.75 }[form.owners] || 1.0;
    val *= ownersPenalty;
    // km penalty (rough): every 50k km above 100k → -5%
    const km = parseInt((form.run || '').toString().replace(/[^0-9]/g, '')) || 0;
    if (km > 100000) {
      val *= Math.max(0.6, 1 - 0.05 * Math.ceil((km - 100000) / 50000));
    }
    const low = Math.max(0.5, val * 0.9);
    const high = Math.max(low + 0.5, val * 1.05);
    return { low: +low.toFixed(1), high: +high.toFixed(1) };
  }, [form]);

  const valid = form.type && form.model && form.year && form.cond;

  const submit = () => {
    set({ exchange: { ...form, val: valuation } });
    nav(returnTo, returnParams);
  };

  return (
    <div className="app">
      <div className="scroll no-scroll">
        <StatusBar />
        <TopBar onBack={() => nav(returnTo, returnParams)} title="Exchange vehicle" subtitle="Instant valuation · optional" />

        <div style={{ padding: '4px 18px 12px' }}>
          <h1 className="serif" style={{ margin: 0, fontSize: 28, lineHeight: 1.05, fontWeight: 800 }}>
            Tell us about<br /><span style={{ color: 'var(--accent)' }}>your old vehicle.</span>
          </h1>
          <p style={{ marginTop: 8, fontSize: 12, color: 'var(--ink-2)', maxWidth: '34ch' }}>
            We'll generate an indicative valuation as you fill this in. Final price is set after a free doorstep inspection.
          </p>
        </div>

        {/* Live valuation card — sticks under hero */}
        <div style={{ padding: '0 18px 14px' }}>
          <Card padding={16} style={{
            background: valid ? 'var(--accent)' : 'var(--bg-2)',
            color: valid ? '#fff' : 'var(--ink)', borderRadius: 18,
            transition: 'background 200ms ease',
          }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', fontWeight: 700, opacity: valid ? 0.85 : 0.6 }}>
              {valid ? 'LIVE VALUATION · INDICATIVE' : 'COMPLETE FORM TO SEE VALUATION'}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 6, whiteSpace: 'nowrap' }}>
              <span className="serif" style={{ fontSize: 36, lineHeight: 1, fontWeight: 800 }}>
                {valid ? `₹${valuation.low} – ${valuation.high}` : '— · —'}
              </span>
              <span style={{ fontSize: 14, fontWeight: 600, opacity: 0.85 }}>Lakh</span>
            </div>
            <div style={{ fontSize: 11, marginTop: 6, opacity: valid ? 0.9 : 0.7 }}>
              {valid
                ? 'Final price after physical inspection · 0% commission'
                : 'Pick type, model, year & condition to estimate'}
            </div>

            {valid && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginTop: 12, fontSize: 10 }}>
                <ValBit label="Age" value={`${new Date().getFullYear() - parseInt(form.year)} yr`} />
                <ValBit label="Condition" value={form.cond} />
                <ValBit label="Owners" value={form.owners.split(' ')[0]} />
              </div>
            )}
          </Card>
        </div>

        {/* Form */}
        <div style={{ padding: '0 18px 14px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Field label="Vehicle type">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
              {['Tipper','Truck','Excavator','Loader','Crane','Other'].map(t => (
                <button key={t} onClick={() => setK('type', t)} style={{
                  padding: '10px 8px', borderRadius: 12,
                  background: form.type === t ? 'var(--ink)' : 'var(--card)',
                  color: form.type === t ? '#fff' : 'var(--ink)',
                  border: '1px solid', borderColor: form.type === t ? 'var(--ink)' : 'var(--line)',
                  fontSize: 12, fontWeight: 600, cursor: 'pointer',
                }}>{t}</button>
              ))}
            </div>
          </Field>

          <Field label="Make & model">
            <TextInput placeholder="e.g. BharatBenz 1617" value={form.model} onChange={v => setK('model', v)} />
          </Field>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <Field label="Year">
              <SelectInput value={form.year} onChange={v => setK('year', v)}
                options={['2024','2023','2022','2021','2020','2019','2018','2017','2016','2015','2014','2013 or older']} />
            </Field>
            <Field label="Owners">
              <SelectInput value={form.owners} onChange={v => setK('owners', v)}
                options={['1st owner','2nd owner','3rd owner','4+ owners']} />
            </Field>
          </div>

          <Field label="Overall condition">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { c: 'Excellent', d: 'Showroom finish, no issues' },
                { c: 'Good',      d: 'Minor wear, serviced regularly' },
                { c: 'Fair',      d: 'Visible wear, runs well' },
                { c: 'Needs work',d: 'Major repairs needed' },
              ].map(o => (
                <button key={o.c} onClick={() => setK('cond', o.c)} style={{
                  padding: '12px', borderRadius: 12, textAlign: 'left',
                  background: form.cond === o.c ? 'var(--ink)' : 'var(--card)',
                  color: form.cond === o.c ? 'var(--bg)' : 'var(--ink)',
                  border: '1px solid', borderColor: form.cond === o.c ? 'var(--ink)' : 'var(--line)',
                  cursor: 'pointer',
                }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{o.c}</div>
                  <div style={{ fontSize: 10, opacity: 0.7, marginTop: 2 }}>{o.d}</div>
                </button>
              ))}
            </div>
          </Field>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <Field label="Odometer" optional>
              <TextInput placeholder="1,20,000" value={form.run} onChange={v => setK('run', v)}
                trailing={<span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>KM</span>} />
            </Field>
            <Field label="Insurance">
              <SelectInput value={form.insurance} onChange={v => setK('insurance', v)}
                options={['Comprehensive','Third party','Expired','Not sure']} />
            </Field>
          </div>

          <Field label="Pin code" optional>
            <TextInput placeholder="411014" value={form.pin} onChange={v => setK('pin', v)}
              leading={<Icon.pin size={14} color="var(--muted)" />} />
          </Field>
        </div>

        {/* Submit */}
        <div style={{ padding: '4px 18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Button variant="lime" size="lg" wide onClick={submit} style={{ opacity: valid ? 1 : 0.5 }}>
            {valid ? `Apply valuation · save ₹${valuation.low}–${valuation.high} L` : 'Complete form to apply'}
          </Button>
          <Button variant="ghost" size="md" wide onClick={() => nav(returnTo, returnParams)}>
            Cancel — skip exchange
          </Button>
          <p style={{ textAlign: 'center', fontSize: 10, color: 'var(--muted)' }}>
            Adding an exchange is optional. You can submit a quote request without it.
          </p>
        </div>
      </div>
    </div>
  );
}

function ValBit({ label, value }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.18)', borderRadius: 8, padding: '6px 8px',
      backdropFilter: 'blur(8px)',
    }}>
      <div className="mono" style={{ fontSize: 9, letterSpacing: '0.12em', opacity: 0.8 }}>{label.toUpperCase()}</div>
      <div style={{ fontSize: 11, fontWeight: 700, marginTop: 1 }}>{value}</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// LOAN — instant eligibility: capture Aadhaar/PAN/business docs
// (camera-only), then reveal available finance offers.
// ═══════════════════════════════════════════════════════════
function LoanScreen({ state, nav, set, params }) {
  const [biz, setBiz] = useStateF(state.loanBiz || { name: '', type: 'Proprietorship', turnover: '', vintage: '3+ years' });
  const setBizK = (k, val) => { const n = { ...biz, [k]: val }; setBiz(n); set({ loanBiz: n }); };
  const [docCam, setDocCam] = useStateF(false);
  const [revealed, setRevealed] = useStateF(false);

  const docs = state.loanDocs || [];
  const needDocs = ['PAN card', 'Aadhaar · front', 'Aadhaar · back', 'Business proof / GST'];
  const allDocs = docs.length >= needDocs.length;
  const ready = allDocs && biz.name && biz.turnover;

  if (docCam) {
    return (
      <div className="app" style={{ background: '#000' }}>
        <LiveCameraCapture
          title="Capture documents"
          angles={needDocs}
          onComplete={(photos) => { set({ loanDocs: photos }); setDocCam(false); }}
          onClose={() => setDocCam(false)}
        />
      </div>
    );
  }

  // ── Offers revealed ──
  if (revealed) {
    const turnoverNum = parseInt((biz.turnover || '').replace(/[^0-9]/g, '')) || 50;
    const maxLoan = Math.min(60, Math.max(15, Math.round(turnoverNum * 0.6)));
    const offers = [
      { b: 'HDFC Bank',  r: 8.9,  max: maxLoan,        tenure: '60 mo', badge: 'BEST RATE' },
      { b: 'ICICI Bank', r: 9.1,  max: maxLoan - 2,    tenure: '60 mo', badge: null },
      { b: 'SBI',        r: 9.25, max: maxLoan + 4,    tenure: '84 mo', badge: 'HIGH AMOUNT' },
      { b: 'Axis Bank',  r: 9.4,  max: maxLoan - 4,    tenure: '48 mo', badge: null },
      { b: 'Kotak',      r: 9.5,  max: maxLoan - 6,    tenure: '48 mo', badge: null },
      { b: 'Bajaj Fin.', r: 9.75, max: maxLoan,        tenure: '60 mo', badge: 'FAST PAYOUT' },
    ];
    return (
      <div className="app">
        <div className="scroll">
          <StatusBar />
          <TopBar onBack={() => setRevealed(false)} title="Your loan offers" subtitle="Pre-qualified · soft check" />

          <div style={{ padding: '4px 18px 14px' }}>
            <Card padding={18} style={{ background: 'var(--accent)', color: '#fff', borderRadius: 20 }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', fontWeight: 700, opacity: 0.9 }}>YOU'RE PRE-QUALIFIED FOR</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6, whiteSpace: 'nowrap' }}>
                <span className="serif" style={{ fontSize: 42, fontWeight: 800, lineHeight: 1 }}>₹{maxLoan + 4}</span>
                <span style={{ fontSize: 16, fontWeight: 600, opacity: 0.9 }}>Lakh</span>
              </div>
              <div style={{ fontSize: 12, opacity: 0.9, marginTop: 6 }}>Across 6 lenders · rates from 8.9% p.a. · disbursal in 48h</div>
            </Card>
          </div>

          <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {offers.map((o, i) => {
              const ri = o.r / 12 / 100, n = 48;
              const p = o.max * 100000;
              const emi = Math.round((p * ri * Math.pow(1 + ri, n)) / (Math.pow(1 + ri, n) - 1));
              return (
                <Card key={i} padding={14} style={{ border: '1px solid var(--line)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--bg-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800 }}>{o.b.slice(0, 2).toUpperCase()}</div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700 }}>{o.b}</div>
                        <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>{o.tenure} · up to ₹{o.max} L</div>
                      </div>
                    </div>
                    {o.badge && <Tag variant="lime" size="xs">{o.badge}</Tag>}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 12, paddingTop: 12, borderTop: '1px dashed var(--line)' }}>
                    <div>
                      <div className="mono" style={{ fontSize: 9, letterSpacing: '0.14em', color: 'var(--muted)' }}>RATE</div>
                      <div style={{ fontSize: 16, fontWeight: 800 }}>{o.r}%</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div className="mono" style={{ fontSize: 9, letterSpacing: '0.14em', color: 'var(--muted)' }}>EMI</div>
                      <div style={{ fontSize: 16, fontWeight: 800 }}>₹{emi.toLocaleString('en-IN')}</div>
                    </div>
                    <Button variant="ink" size="sm" onClick={() => nav('quote', { id: 'al-2820' })}>Select</Button>
                  </div>
                </Card>
              );
            })}
          </div>

          <div style={{ padding: '16px 18px 24px' }}>
            <p style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'center', lineHeight: 1.5 }}>
              Indicative offers based on a soft check — no impact on your credit score. Final approval after document verification.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ── Intake form ──
  return (
    <div className="app">
      <div className="scroll no-scroll">
        <StatusBar />
        <TopBar onBack={() => nav('listing')} title="Check loan eligibility" subtitle="2 minutes · soft check" />

        <div style={{ padding: '4px 18px 14px' }}>
          <h1 className="serif" style={{ margin: 0, fontSize: 28, lineHeight: 1.05, fontWeight: 800 }}>
            See your finance<br /><span style={{ color: 'var(--accent)' }}>offers instantly.</span>
          </h1>
          <p style={{ marginTop: 8, fontSize: 12.5, color: 'var(--ink-2)', maxWidth: '34ch' }}>
            Share your business details and capture your KYC documents. We'll show pre-qualified offers from 6 lenders — no credit-score impact.
          </p>
        </div>

        {/* Business details */}
        <div style={{ padding: '0 18px 14px' }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--muted)', fontWeight: 700, marginBottom: 8 }}>01 · BUSINESS DETAILS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Field label="Business / firm name">
              <TextInput placeholder="e.g. Jadhav Crushers" value={biz.name} onChange={v => setBizK('name', v)} />
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Field label="Business type">
                <SelectInput value={biz.type} onChange={v => setBizK('type', v)}
                  options={['Proprietorship','Partnership','Pvt Ltd','LLP','Individual']} />
              </Field>
              <Field label="Annual turnover">
                <SelectInput placeholder="₹ Lakh" value={biz.turnover} onChange={v => setBizK('turnover', v)}
                  options={['Below ₹25 L','₹25–50 L','₹50–100 L','₹1–2 Cr','Above ₹2 Cr']} />
              </Field>
            </div>
            <Field label="Business vintage">
              <SelectInput value={biz.vintage} onChange={v => setBizK('vintage', v)}
                options={['< 1 year','1–3 years','3+ years','5+ years']} />
            </Field>
          </div>
        </div>

        {/* KYC documents — camera only */}
        <div style={{ padding: '0 18px 14px' }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--muted)', fontWeight: 700, marginBottom: 8 }}>02 · KYC DOCUMENTS</div>
          <Card padding={0} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
            {needDocs.map((d, i) => (
              <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderTop: i === 0 ? 'none' : '1px solid var(--line)' }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: docs[i] ? 'transparent' : 'var(--bg-2)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  {docs[i] ? <img src={docs[i].data} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span className="mono" style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 700 }}>{i + 1}</span>}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{d}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>{docs[i] ? 'Captured · live' : 'Not captured'}</div>
                </div>
                {docs[i]
                  ? <Tag variant="good" size="xs" icon={<Icon.check size={10} color="var(--good)"/>}>Done</Tag>
                  : <Tag variant="outline" size="xs">Required</Tag>}
              </div>
            ))}
          </Card>
          <Button variant="ink" size="md" wide style={{ marginTop: 10 }} onClick={() => setDocCam(true)}
            icon={<svg width="16" height="16" viewBox="0 0 18 18" fill="none"><path d="M3 6h2l1.5-2h5L13 6h2a1 1 0 011 1v7a1 1 0 01-1 1H3a1 1 0 01-1-1V7a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5"/><circle cx="9" cy="11" r="3" stroke="currentColor" strokeWidth="1.5"/></svg>}>
            {docs.length === 0 ? 'Open camera · capture documents' : `Continue · ${docs.length}/${needDocs.length} captured`}
          </Button>
          <p style={{ textAlign: 'center', fontSize: 10, color: 'var(--muted)', marginTop: 8 }}>
            Live camera only · no gallery uploads accepted for KYC.
          </p>
        </div>

        <div style={{ padding: '4px 18px 24px' }}>
          <Button variant="lime" size="lg" wide onClick={() => ready && setRevealed(true)} style={{ opacity: ready ? 1 : 0.5 }}>
            {ready ? 'Show my loan offers →' : 'Complete details & KYC'}
          </Button>
          <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--muted)', marginTop: 8 }}>
            Soft check only · won't affect your credit score
          </p>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  SCREENS_EXTRA: {
    chat: ChatScreen,
    accept: AcceptOfferScreen,
    negotiate: NegotiateScreen,
    gallery: GalleryScreen,
    'inspection-report': InspectionReportScreen,
    'test-drive': TestDriveScreen,
    quote: QuoteScreen,
    exchange: ExchangeScreen,
    loan: LoanScreen,
  },
});
