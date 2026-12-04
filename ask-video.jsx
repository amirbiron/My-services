(function () {
  const C = {
    bg: '#f3f2f2', surface: '#eae9e9', text: '#201f1d', n300: '#d7d3d3', n700: '#605d5d', n800: '#444141',
    divider: 'rgba(32,31,29,0.16)',
    a: 'oklch(0.6 0.12 240)', a100: 'oklch(0.965 0.018 235)', a200: 'oklch(0.92 0.04 237)',
    a300: 'oklch(0.85 0.07 238)', a400: 'oklch(0.74 0.1 238)', a700: 'oklch(0.46 0.11 245)',
    a800: 'oklch(0.37 0.09 248)', a900: 'oklch(0.28 0.06 250)',
  };
  const SERIF = "'Frank Ruhl Libre', serif";
  const BODY = "'Noto Serif Hebrew', serif";
  const HAND = "'Playpen Sans Hebrew', 'Frank Ruhl Libre', serif";

  const MOTION = {
    enter: (T, s, d) => animate({ from: 0, to: 1, start: s, end: s + d, ease: Easing.easeOutCubic })(T),
    pop: (T, s, d) => animate({ from: 0, to: 1, start: s, end: s + d, ease: Easing.easeOutBack })(T),
    glide: (T, s, d) => animate({ from: 0, to: 1, start: s, end: s + d, ease: Easing.easeInOutCubic })(T),
  };

  const BUBBLES = [
    { text: 'פיתוח של מיזם קטן?', self: 'flex-start', ms: '0%', rot: -1.6, tail: 'R', tailPos: '22%', r: '510px 30px 450px 30px / 30px 450px 30px 510px', g: '450px 36px 510px 30px / 36px 510px 30px 450px', gi: '-12px -8px -5px -14px', period: 5.4, phase: 1.1 },
    { text: 'אוטומציה לעסק?', self: 'flex-end', ms: '0%', rot: 1.3, tail: 'L', tailPos: '24%', r: '30px 510px 30px 450px / 450px 30px 510px 30px', g: '36px 450px 30px 510px / 510px 30px 450px 36px', gi: '-8px -14px -12px -5px', period: 6.1, phase: 3.2 },
    { text: 'ייעוץ אישי?', self: 'flex-start', ms: '6%', rot: 0.9, tail: 'R', tailPos: '26%', r: '450px 36px 510px 30px / 36px 510px 30px 450px', g: '510px 30px 450px 36px / 30px 450px 36px 510px', gi: '-10px -12px -8px -8px', period: 5.7, phase: 0.4 },
    { text: 'ניהול העסק מהנייד?', self: 'flex-end', ms: '0%', rot: -1.1, tail: 'L', tailPos: '20%', r: '36px 450px 30px 510px / 510px 30px 450px 36px', g: '30px 510px 36px 450px / 450px 36px 510px 30px', gi: '-5px -10px -12px -12px', period: 6.6, phase: 2.3 },
    { text: 'ממשק מעוצב?', self: 'flex-start', ms: '2%', rot: 1.7, tail: 'R', tailPos: '24%', r: '450px 30px 510px 36px / 36px 510px 30px 450px', g: '510px 36px 450px 30px / 30px 450px 36px 510px', gi: '-12px -5px -8px -12px', period: 5.9, phase: 4.5 },
  ];

  const PROMISES = [
    ['ביטחון', 'מקום שאפשר לסמוך עליו'],
    ['זמינות', 'אפשר לבקש שינויים באופן שוטף'],
    ['יחס אישי', 'הקשבה מלאה לצרכי העסק שלך'],
  ];

  function Laser({ angle, children }) {
    const grad = `conic-gradient(from 0deg, transparent 0deg, transparent 290deg, ${C.a300} 335deg, ${C.a} 355deg, transparent 360deg)`;
    const spin = { position: 'absolute', display: 'block', top: '50%', left: '50%', width: '170%', aspectRatio: '1', transform: `translate(-50%,-50%) rotate(${angle}deg)`, background: grad };
    return (
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', inset: -26, borderRadius: 44, overflow: 'hidden', filter: 'blur(26px)', opacity: 0.6 }}><span style={spin} /></div>
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 19, padding: 4, background: C.n300 }}>
          <span style={spin} />
          <div style={{ position: 'relative', borderRadius: 16, background: C.bg }}>{children}</div>
        </div>
      </div>
    );
  }

  function Bubble({ b, T, start }) {
    const p = MOTION.pop(T, start, 0.85);
    const o = MOTION.enter(T, start, 0.3);
    const fy = Math.sin((T / b.period) * Math.PI * 2 + b.phase) * 12;
    const R = b.tail === 'R';
    return (
      <div style={{ alignSelf: b.self, marginInlineStart: b.ms, opacity: o, transform: `translateY(${(1 - p) * 220 + fy}px) scale(${0.8 + 0.2 * p})`, transformOrigin: R ? '75% 100%' : '25% 100%' }}>
        <div style={{ position: 'relative', transform: `rotate(${b.rot}deg)` }}>
          <span style={{ position: 'absolute', inset: b.gi, border: `4px solid ${C.a300}`, borderRadius: b.g }} />
          <div style={{ position: 'relative', padding: '40px 72px 42px', background: C.a100, border: `5px solid ${C.a800}`, borderRadius: b.r, boxShadow: `8px 11px 0 ${C.a200}`, fontFamily: HAND, fontSize: 50, lineHeight: 1.3, color: C.a900, whiteSpace: 'nowrap' }}>{b.text}</div>
          <svg width="72" height="48" viewBox="0 0 30 20" style={{ position: 'absolute', bottom: -41, [R ? 'right' : 'left']: b.tailPos, transform: R ? 'none' : 'scaleX(-1)', overflow: 'visible' }}>
            <path d="M3 0 C 6 8, 12 14, 26 18 C 18 11, 16 6, 17 0" style={{ fill: C.a100, stroke: C.a800, strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }} />
          </svg>
        </div>
      </div>
    );
  }

  function Hero({ T, CUES }) {
    const cardIn = MOTION.enter(T, 0.5, 1.1);
    return (
      <section style={{ position: 'absolute', top: 0, left: 0, width: 1080, height: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 230, boxSizing: 'border-box' }}>
        <div style={{ width: 950, opacity: cardIn, transform: `translateY(${(1 - cardIn) * 50}px)` }}>
          <Laser angle={(T * 90) % 360}>
            <div style={{ padding: '84px 70px', textAlign: 'center' }}>
              <h1 style={{ margin: 0, fontFamily: SERIF, fontWeight: 300, fontSize: 96, lineHeight: 1.14, letterSpacing: '-0.01em', color: C.text }}>
                <span style={{ display: 'block' }}>אתם מבקשים —</span>
                <span style={{ display: 'block', color: C.a700 }}>אנחנו בונים לכם</span>
              </h1>
            </div>
          </Laser>
        </div>
        <div style={{ width: 972, marginTop: 110, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 50 }}>
          {BUBBLES.map((b, i) => <Bubble key={i} b={b} T={T} start={CUES.Requests + 0.3 + i * 1.7} />)}
        </div>
      </section>
    );
  }

  function PromiseCard({ word, line, i, T, CUES }) {
    const s = CUES.Promises + 1.2 + i * 0.3;
    const e = MOTION.enter(T, s, 0.45);
    const o = MOTION.enter(T, s, 0.15);
    const hs = CUES.Promises + 3.0 + i * 2.4;
    const h = MOTION.glide(T, hs, 0.5) - MOTION.glide(T, hs + 1.5, 0.6);
    const rule = MOTION.enter(T, hs, 0.7);
    const dir = i === 1 ? 1 : -1;
    return (
      <div style={{ opacity: o, transform: `translateY(${(1 - e) * 1100}px)` }}>
        <div style={{ transform: `perspective(2400px) rotateX(${h * -4}deg) rotateY(${h * 5 * dir}deg) translateY(${h * -12}px)`, border: `3px solid ${C.n300}`, borderRadius: 6, background: C.bg, boxShadow: `0 ${2 + 12 * h}px ${5 + 28 * h}px rgba(45,43,43,${0.14 + 0.06 * h})`, padding: '96px 88px', display: 'flex', flexDirection: 'column', gap: 46 }}>
          <div style={{ fontFamily: SERIF, fontWeight: 400, fontSize: 124, lineHeight: 1, letterSpacing: '-0.01em', color: C.a700 }}>{word}</div>
          <div style={{ width: 110 + 150 * rule, height: 3, background: C.a }} />
          <div style={{ fontFamily: BODY, fontSize: 50, lineHeight: 1.6, color: C.n800 }}>{line}</div>
        </div>
      </div>
    );
  }

  function Promises({ T, CUES }) {
    return (
      <section style={{ position: 'absolute', top: 1920, left: 54, width: 972, height: 1920, paddingTop: 170, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 48 }}>
        {PROMISES.map(([w, l], i) => <PromiseCard key={i} word={w} line={l} i={i} T={T} CUES={CUES} />)}
      </section>
    );
  }

  function Close({ T, CUES }) {
    const c = CUES.Close;
    const lg = MOTION.enter(T, c + 1.1, 0.9);
    const step = (k) => MOTION.enter(T, c + k, 0.8);
    const rise = (v) => ({ opacity: v, transform: `translateY(${(1 - v) * 50}px)` });
    const tap = c + 6.6;
    const dot = MOTION.enter(T, tap, 0.2) - MOTION.enter(T, tap + 0.6, 0.25);
    const ring = MOTION.enter(T, tap + 0.2, 0.7);
    const ringOn = T >= tap + 0.2 && T < tap + 0.9;
    const press = MOTION.glide(T, tap + 0.15, 0.12) - MOTION.glide(T, tap + 0.5, 0.25);
    return (
      <section style={{ position: 'absolute', top: 3840, left: 0, width: 1080, height: 1920, paddingTop: 210, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 64, textAlign: 'center' }}>
        <div style={{ opacity: lg, transform: `translateY(${(1 - lg) * 60}px) scale(${0.9 + 0.1 * lg})` }}>
          <div style={{ width: 600, height: 600, borderRadius: '50%', padding: 16, boxSizing: 'border-box', background: C.surface, boxShadow: `0 0 0 3px ${C.divider}, 0 8px 26px rgba(45,43,43,0.16)` }}>
            <img src={window.AWB_LOGO} alt="אוטומציה בקלות — ייעול עסקי חכם" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%' }} />
          </div>
        </div>
        <div style={{ ...rise(step(1.6)), display: 'flex', alignItems: 'center', gap: 30, fontFamily: BODY, fontSize: 46, letterSpacing: '0.04em', color: C.a700 }}>
          <span style={{ width: 76, height: 3, background: C.a400 }} />
          <span>מחירים נוחים</span>
          <span style={{ width: 76, height: 3, background: C.a400 }} />
        </div>
        <h2 style={{ ...rise(step(1.9)), margin: 0, maxWidth: 880, fontFamily: SERIF, fontWeight: 300, fontSize: 96, lineHeight: 1.15, letterSpacing: '-0.01em', color: C.text, textWrap: 'balance' }}>ספרו לנו איך העסק שלכם עובד.</h2>
        <div style={{ ...rise(step(2.3)), marginTop: 10 }}>
          <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 26, border: `3px solid ${C.a}`, borderRadius: 11, padding: '36px 100px', fontFamily: SERIF, fontWeight: 500, fontSize: 58, lineHeight: 1.2, whiteSpace: 'nowrap', color: C.a700, transform: `scale(${1 - 0.035 * press})` }}>
            <span style={{ position: 'absolute', inset: 0, borderRadius: 8, background: C.a200, opacity: press }} />
            <span style={{ position: 'relative' }}>בונים את זה ביחד</span>
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'relative' }}><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>
            <span style={{ position: 'absolute', left: '58%', top: '55%', width: 140, height: 140, borderRadius: '50%', border: `5px solid ${C.a400}`, transform: `translate(-50%,-50%) scale(${0.5 + 1.5 * ring})`, opacity: ringOn ? (1 - ring) * 0.8 : 0 }} />
            <span style={{ position: 'absolute', left: '58%', top: '55%', width: 120, height: 120, borderRadius: '50%', background: 'rgba(27,53,80,0.2)', transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * dot})`, opacity: dot }} />
          </div>
        </div>
        <div style={{ ...rise(step(2.6)), display: 'inline-flex', alignItems: 'center', gap: 18, fontFamily: BODY, fontSize: 44, color: C.n700, textDecoration: 'underline', textDecorationColor: C.a300, textUnderlineOffset: 12 }}>
          <span>לפורטפוליו</span>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
        </div>
      </section>
    );
  }

  function Piece() {
    const { T, CUES, authoredTotal } = useComposition();
    const total = authoredTotal || 40;
    const scroll = 1920 * MOTION.glide(T, CUES.Promises, 1.1) + 1920 * MOTION.glide(T, CUES.Close, 1.1);
    const inClose = T >= CUES.Close;
    const zoom = inClose
      ? 1 + 0.06 * MOTION.glide(T, CUES.Close + 7.6, 5.2)
      : 1.12 - 0.12 * MOTION.glide(T, 0, CUES.Requests + 0.5);
    const fade = 1 - MOTION.glide(T, total - 0.9, 0.9);
    return (
      <div data-screen-label={`t=${Math.floor(T)}s`} style={{ position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: inClose ? '540px 1300px' : '540px 420px', opacity: fade }}>
          <div dir="rtl" style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 5760, transform: `translateY(${-scroll}px)`, fontFamily: BODY, color: C.text }}>
            <Hero T={T} CUES={CUES} />
            <div style={{ position: 'absolute', top: 1920, left: 54, right: 54, height: 3, background: C.divider }} />
            <Promises T={T} CUES={CUES} />
            <div style={{ position: 'absolute', top: 3840, left: 54, right: 54, height: 3, background: C.divider }} />
            <Close T={T} CUES={CUES} />
          </div>
        </div>
      </div>
    );
  }

  function AskWeBuildVideo() {
    const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS || { motionEditor: true });
    return (
      <React.Fragment>
        <CompositionStage width={1080} height={1920} bg={C.bg} scenes={window.OM_SCENES} playback={window.OM_PLAYBACK}>
          <Piece />
        </CompositionStage>
        <TweaksPanel>
          <TweakToggle label="Motion editor" value={t.motionEditor} onChange={(v) => setTweak('motionEditor', v)} />
        </TweaksPanel>
      </React.Fragment>
    );
  }

  window.AskWeBuildVideo = AskWeBuildVideo;
})();
