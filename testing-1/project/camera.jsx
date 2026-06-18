// Live camera capture component — uses getUserMedia for photo capture and
// MediaRecorder for short video walkaround. Camera-only by design: there is
// no file input anywhere in this flow.

const { useState: useStateC, useEffect: useEffectC, useRef: useRefC } = React;

// ────────────────────────────────────────────────────────────
// LiveCameraCapture — multi-angle photo capture workflow
// Props:
//   angles      — array of label strings, e.g. ['Front view','Rear view',...]
//   onComplete  — called with array of { angle, data } when all captured
//   onClose     — back/cancel
// ────────────────────────────────────────────────────────────
function LiveCameraCapture({ angles, onComplete, onClose, title = 'Capture photos' }) {
  const videoRef = useRefC(null);
  const canvasRef = useRefC(null);
  const streamRef = useRefC(null);

  const [error, setError] = useStateC(null);     // 'denied' | 'unavailable' | null
  const [ready, setReady]   = useStateC(false);
  const [idx, setIdx]       = useStateC(0);
  const [photos, setPhotos] = useStateC([]);
  const [flash, setFlash]   = useStateC(false);
  const [facing, setFacing] = useStateC('environment');

  const total = angles.length;
  const currentAngle = angles[idx];
  const done = idx >= total;

  // Start camera
  useEffectC(() => {
    let cancelled = false;
    // Hang-detector — iframe sandboxes without `allow="camera"` silently never
    // resolve getUserMedia. After 3s of no ready state, show the fallback.
    const hangTimer = setTimeout(() => {
      if (!cancelled && !streamRef.current) setError('unavailable');
    }, 3000);
    async function start() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError('unavailable');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach(t => t.stop());
          return;
        }
        clearTimeout(hangTimer);
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current.play().catch(() => {});
            setReady(true);
          };
        }
      } catch (err) {
        clearTimeout(hangTimer);
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') setError('denied');
        else setError('unavailable');
      }
    }
    start();
    return () => {
      cancelled = true;
      clearTimeout(hangTimer);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
        streamRef.current = null;
      }
    };
  }, [facing]);

  const capture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !ready) return;
    const w = video.videoWidth, h = video.videoHeight;
    canvas.width = w; canvas.height = h;
    canvas.getContext('2d').drawImage(video, 0, 0, w, h);
    const data = canvas.toDataURL('image/jpeg', 0.78);
    setPhotos(p => [...p, { angle: currentAngle, data }]);
    setFlash(true);
    setTimeout(() => setFlash(false), 150);
    setIdx(i => i + 1);
  };

  const retake = (i) => {
    setPhotos(p => p.filter((_, j) => j !== i));
    setIdx(i);
  };

  const finish = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    onComplete && onComplete(photos);
  };

  // ── Permission-denied / unavailable demo mode ──
  // Lets the prototype still demonstrate the flow with a synthetic capture.
  const simulate = () => {
    // Use a placeholder image (cached colored SVG data url so it always works)
    const colors = ['#0E7C5A','#0B1F3A','#C8932E','#3C6EA5','#D8602C','#7C2D12'];
    const c = colors[idx % colors.length];
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='800' height='600' fill='${c}'/><text x='400' y='280' font-family='Montserrat' font-size='48' fill='white' text-anchor='middle' font-weight='700'>${currentAngle}</text><text x='400' y='340' font-family='Montserrat' font-size='20' fill='white' text-anchor='middle' opacity='0.7'>Simulated capture</text></svg>`;
    const data = 'data:image/svg+xml;base64,' + btoa(svg);
    setPhotos(p => [...p, { angle: currentAngle, data, simulated: true }]);
    setIdx(i => i + 1);
    setFlash(true);
    setTimeout(() => setFlash(false), 150);
  };

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#000', zIndex: 1000, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        padding: '50px 16px 14px', position: 'relative', zIndex: 5,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)',
        color: '#fff',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={onClose} style={{
            width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.14)',
            border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}><Icon.back size={18} color="#fff" /></button>
          <div style={{ textAlign: 'center' }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', opacity: 0.75, fontWeight: 600 }}>LIVE CAMERA · {Math.min(idx + 1, total)}/{total}</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{done ? 'All captured' : currentAngle}</div>
          </div>
          <button onClick={() => setFacing(f => f === 'environment' ? 'user' : 'environment')} style={{
            width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.14)',
            border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3 8a6 6 0 0110-4.5M15 10a6 6 0 01-10 4.5M5 3v3h3M13 15v-3h-3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        {/* Step dots */}
        <div style={{ display: 'flex', gap: 4, marginTop: 14 }}>
          {angles.map((_, i) => (
            <span key={i} style={{
              flex: 1, height: 3, borderRadius: 2,
              background: i < idx ? 'var(--accent)' : i === idx ? '#fff' : 'rgba(255,255,255,0.25)',
            }} />
          ))}
        </div>
      </div>

      {/* Live preview */}
      <div style={{ position: 'relative', flex: 1, overflow: 'hidden', background: '#0a0a0a' }}>
        <video
          ref={videoRef}
          muted
          playsInline
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
            transform: facing === 'user' ? 'scaleX(-1)' : 'none',
            display: error ? 'none' : 'block',
          }}
        />

        {/* Permission/unavailable state */}
        {error && (
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center', color: '#fff',
          }}>
            <div style={{ width: 64, height: 64, borderRadius: 20, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none"><path d="M2 7l4-3h4l2 3h6a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V7zM2 2l20 20" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/></svg>
            </div>
            <h3 className="serif" style={{ fontSize: 22, margin: '20px 0 6px', fontWeight: 700 }}>
              {error === 'denied' ? 'Camera permission denied' : 'Camera unavailable'}
            </h3>
            <p style={{ fontSize: 13, opacity: 0.75, maxWidth: 280, lineHeight: 1.5 }}>
              {error === 'denied'
                ? 'Allow camera access in your browser settings to capture live photos. Or continue in demo mode below.'
                : 'No camera detected on this device. Continue in demo mode to see the flow.'}
            </p>
            <button onClick={simulate} style={{
              marginTop: 20, background: 'var(--accent)', color: '#fff', border: 'none',
              borderRadius: 999, padding: '12px 22px', fontSize: 13, fontWeight: 700,
            }}>Simulate capture</button>
          </div>
        )}

        {/* Framing guide */}
        {!error && !done && (
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{
              width: '78%', height: '52%', border: '2px solid rgba(255,255,255,0.55)', borderRadius: 22,
              position: 'relative',
            }}>
              {/* corner brackets */}
              {[[0,0],[1,0],[0,1],[1,1]].map(([x, y]) => (
                <span key={x+'-'+y} style={{
                  position: 'absolute',
                  top: y === 0 ? -3 : 'auto', bottom: y === 1 ? -3 : 'auto',
                  left: x === 0 ? -3 : 'auto', right: x === 1 ? -3 : 'auto',
                  width: 22, height: 22,
                  borderTop: y === 0 ? '3px solid var(--accent)' : 'none',
                  borderBottom: y === 1 ? '3px solid var(--accent)' : 'none',
                  borderLeft: x === 0 ? '3px solid var(--accent)' : 'none',
                  borderRight: x === 1 ? '3px solid var(--accent)' : 'none',
                  borderTopLeftRadius: x === 0 && y === 0 ? 22 : 0,
                  borderTopRightRadius: x === 1 && y === 0 ? 22 : 0,
                  borderBottomLeftRadius: x === 0 && y === 1 ? 22 : 0,
                  borderBottomRightRadius: x === 1 && y === 1 ? 22 : 0,
                }} />
              ))}
            </div>
          </div>
        )}

        {/* Hint */}
        {!error && !done && (
          <div style={{
            position: 'absolute', top: 16, left: 16, right: 16, display: 'flex', justifyContent: 'center',
          }}>
            <div style={{
              background: 'rgba(0,0,0,0.55)', color: '#fff', borderRadius: 999,
              padding: '6px 14px', fontSize: 11, fontWeight: 500, letterSpacing: 0.2,
              backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
            }}>Align vehicle within guides · tap shutter</div>
          </div>
        )}

        {/* Flash overlay */}
        {flash && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: 0.6, pointerEvents: 'none', animation: 'flash 150ms forwards' }} />}

        <canvas ref={canvasRef} style={{ display: 'none' }} />
      </div>

      {/* Captured photo thumbnails */}
      {photos.length > 0 && (
        <div style={{ background: 'rgba(0,0,0,0.85)', padding: '10px 16px 0', display: 'flex', gap: 6, overflowX: 'auto' }} className="no-scroll">
          {photos.map((p, i) => (
            <div key={i} style={{ position: 'relative', flex: '0 0 56px' }}>
              <img src={p.data} alt={p.angle}
                style={{ width: 56, height: 56, borderRadius: 8, objectFit: 'cover', border: '1.5px solid var(--accent)' }}
              />
              <button onClick={() => retake(i)} style={{
                position: 'absolute', top: -4, right: -4, width: 18, height: 18, borderRadius: '50%',
                background: '#fff', color: '#000', border: 'none', fontSize: 12, fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>×</button>
            </div>
          ))}
        </div>
      )}

      {/* Shutter / actions */}
      <div style={{
        padding: '16px 16px 40px', background: '#000',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
      }}>
        <button onClick={() => setPhotos([]) || setIdx(0)} disabled={photos.length === 0} style={{
          background: 'transparent', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 999,
          color: '#fff', padding: '10px 16px', fontSize: 12, fontWeight: 600,
          opacity: photos.length === 0 ? 0.35 : 1,
        }}>Reset</button>

        {/* Big shutter */}
        {!done ? (
          <button onClick={error ? simulate : capture}
            disabled={!error && !ready} style={{
              width: 72, height: 72, borderRadius: '50%',
              background: '#fff', border: '4px solid rgba(255,255,255,0.5)',
              boxShadow: '0 0 0 2px #000, 0 0 0 4px rgba(255,255,255,0.4)',
              padding: 0, cursor: 'pointer',
              transition: 'transform 80ms ease',
              opacity: (error || ready) ? 1 : 0.5,
            }} onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.92)'}
               onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
               onTouchStart={(e) => e.currentTarget.style.transform = 'scale(0.92)'}
               onTouchEnd={(e) => e.currentTarget.style.transform = 'scale(1)'}
          />
        ) : (
          <button onClick={finish} style={{
            background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 999,
            padding: '16px 28px', fontSize: 14, fontWeight: 700,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <Icon.check size={16} color="#fff" /> Done · {photos.length} photos
          </button>
        )}

        <div style={{ width: 76, textAlign: 'right' }}>
          <div className="mono" style={{ color: '#fff', fontSize: 10, opacity: 0.6, letterSpacing: '0.14em' }}>NEXT</div>
          <div style={{ color: '#fff', fontSize: 11, fontWeight: 600 }}>{angles[idx + 1] || '—'}</div>
        </div>
      </div>

      <style>{`@keyframes flash { from { opacity: 0.6 } to { opacity: 0 } }`}</style>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// LiveVideoCapture — record a short walkaround video (camera + mic, live only)
// ────────────────────────────────────────────────────────────
function LiveVideoCapture({ maxSec = 15, onComplete, onClose, title = 'Record walkaround' }) {
  const videoRef = useRefC(null);
  const streamRef = useRefC(null);
  const recorderRef = useRefC(null);
  const chunksRef = useRefC([]);
  const timerRef = useRefC(null);

  const [ready, setReady]     = useStateC(false);
  const [error, setError]     = useStateC(null);
  const [recording, setRec]   = useStateC(false);
  const [elapsed, setElapsed] = useStateC(0);
  const [clip, setClip]       = useStateC(null);

  useEffectC(() => {
    let cancelled = false;
    const hangTimer = setTimeout(() => {
      if (!cancelled && !streamRef.current) setError('unavailable');
    }, 3000);
    async function start() {
      if (!navigator.mediaDevices?.getUserMedia) { setError('unavailable'); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }, audio: true,
        });
        if (cancelled) { stream.getTracks().forEach(t => t.stop()); return; }
        clearTimeout(hangTimer);
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current.play().catch(() => {});
            setReady(true);
          };
        }
      } catch (err) {
        clearTimeout(hangTimer);
        setError(err.name === 'NotAllowedError' ? 'denied' : 'unavailable');
      }
    }
    start();
    return () => {
      cancelled = true;
      clearTimeout(hangTimer);
      if (recorderRef.current && recorderRef.current.state === 'recording') recorderRef.current.stop();
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
      clearInterval(timerRef.current);
    };
  }, []);

  const start = () => {
    if (!streamRef.current) return;
    chunksRef.current = [];
    try {
      const rec = new MediaRecorder(streamRef.current);
      rec.ondataavailable = e => { if (e.data?.size > 0) chunksRef.current.push(e.data); };
      rec.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || 'video/webm' });
        setClip(URL.createObjectURL(blob));
      };
      recorderRef.current = rec;
      rec.start();
      setRec(true);
      setElapsed(0);
      timerRef.current = setInterval(() => {
        setElapsed(e => {
          const next = e + 1;
          if (next >= maxSec) stop();
          return next;
        });
      }, 1000);
    } catch (e) { setError('unavailable'); }
  };

  const stop = () => {
    if (recorderRef.current && recorderRef.current.state === 'recording') recorderRef.current.stop();
    setRec(false);
    clearInterval(timerRef.current);
  };

  const useIt = () => {
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    onComplete && onComplete({ url: clip, duration: elapsed });
  };

  const simulate = () => {
    onComplete && onComplete({ url: null, duration: 12, simulated: true });
  };

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#000', zIndex: 1000, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '50px 16px 14px', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)' }}>
        <button onClick={onClose} style={{
          width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.14)',
          border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon.back size={18} color="#fff" /></button>
        <div style={{ textAlign: 'center' }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', opacity: 0.75, fontWeight: 600 }}>LIVE VIDEO · MAX {maxSec}s</div>
          <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{title}</div>
        </div>
        <div style={{ width: 38 }} />
      </div>

      <div style={{ position: 'relative', flex: 1, overflow: 'hidden', background: '#0a0a0a' }}>
        {!clip && <video ref={videoRef} muted playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: error ? 'none' : 'block' }} />}
        {clip && <video src={clip} controls playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}

        {error && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center', padding: 24 }}>
            <div style={{ width: 64, height: 64, borderRadius: 20, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none"><path d="M3 7v10a2 2 0 002 2h10a2 2 0 002-2v-3l5 3V7l-5 3v-3a2 2 0 00-2-2H5a2 2 0 00-2 2zM2 2l20 20" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/></svg>
            </div>
            <h3 className="serif" style={{ fontSize: 22, margin: '20px 0 6px', fontWeight: 700 }}>
              {error === 'denied' ? 'Camera/mic denied' : 'Recording unavailable'}
            </h3>
            <p style={{ fontSize: 13, opacity: 0.75, maxWidth: 280 }}>
              {error === 'denied'
                ? 'Allow camera and microphone to record a live walkaround. Or skip with simulated recording.'
                : 'Continue with a simulated 12-second walkaround.'}
            </p>
            <button onClick={simulate} style={{ marginTop: 20, background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 999, padding: '12px 22px', fontSize: 13, fontWeight: 700 }}>Simulate recording</button>
          </div>
        )}

        {/* Recording indicator */}
        {recording && !error && (
          <div style={{ position: 'absolute', top: 16, left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)', borderRadius: 999, padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 8, color: '#fff', fontSize: 12, fontWeight: 600 }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: '#FF3D3D', animation: 'pulse 1s infinite' }} />
            REC · {String(Math.floor(elapsed / 60)).padStart(2, '0')}:{String(elapsed % 60).padStart(2, '0')} / {String(maxSec).padStart(2, '0')}s
          </div>
        )}

        {!recording && !clip && !error && ready && (
          <div style={{ position: 'absolute', top: 16, left: 16, right: 16, display: 'flex', justifyContent: 'center' }}>
            <div style={{ background: 'rgba(0,0,0,0.55)', color: '#fff', borderRadius: 999, padding: '6px 14px', fontSize: 11, fontWeight: 500, backdropFilter: 'blur(8px)' }}>
              Walk around the vehicle slowly · tap red button to start
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div style={{ padding: '16px 16px 40px', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        {clip ? (
          <>
            <button onClick={() => { setClip(null); setElapsed(0); }} style={{
              background: 'transparent', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 999,
              color: '#fff', padding: '12px 18px', fontSize: 13, fontWeight: 600,
            }}>Retake</button>
            <button onClick={useIt} style={{
              background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 999,
              padding: '14px 24px', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8,
            }}><Icon.check size={16} color="#fff" /> Use this clip</button>
          </>
        ) : (
          <>
            <div style={{ width: 70 }} />
            <button onClick={recording ? stop : start} disabled={!error && !ready} style={{
              width: 72, height: 72, borderRadius: '50%',
              background: recording ? '#fff' : '#FF3D3D',
              border: '4px solid rgba(255,255,255,0.5)',
              boxShadow: '0 0 0 2px #000, 0 0 0 4px rgba(255,255,255,0.4)',
              padding: 0, opacity: (error || ready) ? 1 : 0.5,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {recording && <span style={{ width: 22, height: 22, background: '#FF3D3D', borderRadius: 4 }} />}
            </button>
            <div style={{ width: 70, textAlign: 'right' }}>
              <div className="mono" style={{ color: '#fff', fontSize: 10, opacity: 0.6, letterSpacing: '0.14em' }}>MAX</div>
              <div style={{ color: '#fff', fontSize: 11, fontWeight: 600 }}>{maxSec}s</div>
            </div>
          </>
        )}
      </div>

      <style>{`@keyframes pulse { 0%,100% { opacity: 1 } 50% { opacity: 0.35 } }`}</style>
    </div>
  );
}

Object.assign(window, { LiveCameraCapture, LiveVideoCapture });
