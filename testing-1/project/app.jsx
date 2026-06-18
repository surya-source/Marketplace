// Main app — router + state + page layout.

const { useState: useStateA } = React;

function App() {
  const [t, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "palette": ["#FFFFFF", "#0E1316", "#0E7C5A", "#C8932E"],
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
    saved: ['eicher-3015', 'volvo-l60h'],
    compared: ['al-2820', 'eicher-3015', 'tata-2823k'],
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
  const showTabBar = ['home', 'category', 'enquiries', 'profile', 'compare'].includes(current.id);

  // Variation thumbnails - all screen IDs to show in the right rail
  const thumbScreens = [
    { id: 'home', label: '01 Market' },
    { id: 'category', label: '02 Browse' },
    { id: 'listing', label: '03 Listing' },
    { id: 'loan', label: '03a Loan offers' },
    { id: 'product', label: '04 Product', params: { id: 'al-2820' } },
    { id: 'inspection-report', label: '04a Report', params: { id: 'al-2820' } },
    { id: 'test-drive', label: '04b Test Drive', params: { id: 'al-2820' } },
    { id: 'quote', label: '05 Quote', params: { id: 'al-2820' } },
    { id: 'exchange', label: '05a Exchange', params: { returnTo: 'quote', returnParams: { id: 'al-2820' } } },
    { id: 'enquiries', label: '06 Enquiries' },
    { id: 'enquiry', label: '07 Status', params: { id: 'SC1256' } },
    { id: 'chat', label: '07a Chat', params: { id: 'SC1256' } },
    { id: 'accept', label: '07b Accept', params: { id: 'al-2820' } },
    { id: 'negotiate', label: '07c Negotiate', params: { id: 'al-2820' } },
    { id: 'support', label: '08 Support' },
    { id: 'finance', label: '09 Finance' },
    { id: 'compare', label: '10 Compare' },
    { id: 'sell', label: '11 Sell' },
    { id: 'profile', label: '12 Profile' },
  ];

  const currentLabel = thumbScreens.find(s => s.id === current.id)?.label || current.id;

  return (
    <>
      <div className="page">
        {/* Left: intro / context */}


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

      </div>


    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
