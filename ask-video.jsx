(function () {
  // הטקסטים מגיעים מ-content.js, כמו בדף. כאן רק העיצוב והתנועה, בקנה מידה של סרטון אנכי 1080 על 1920.
  const S = window.SITE_CONTENT;

  const C = {
    bg: '#f5f9fc', dot: '#d3e3ef', ink: '#13293d', body: '#3a5266', muted: '#5b7186',
    blue: '#246c9c', blueDark: '#1d4f73', cyan: '#54c0e4', orange: '#f09c48', orangeText: '#b35a0c',
    card: '#ffffff', line: '#dbe8f2', ring: '#cfe3f0',
    bubble: '#e6f5fb', bubbleShadow: '#bfe3f3', bubbleOutline: '#8ccbe6',
  };
  const HEAD = "'Secular One', sans-serif";
  const BODY = "'Heebo', sans-serif";
  const HAND = "'Playpen Sans Hebrew', sans-serif";

  const MOTION = {
    enter: (T, s, d) => animate({ from: 0, to: 1, start: s, end: s + d, ease: Easing.easeOutCubic })(T),
    pop: (T, s, d) => animate({ from: 0, to: 1, start: s, end: s + d, ease: Easing.easeOutBack })(T),
    glide: (T, s, d) => animate({ from: 0, to: 1, start: s, end: s + d, ease: Easing.easeInOutCubic })(T),
  };

  // אותן צורות כמו בבועות של הדף, בקנה מידה של הסרטון. בקשה שישית תשתמש שוב בצורות מתחילת הרשימה.
  const BUBBLE_SHAPES = [
    { self: 'flex-start', ms: '0%', rot: -1.6, tail: 'R', tailPos: '22%', r: '510px 30px 450px 30px / 30px 450px 30px 510px', g: '450px 36px 510px 30px / 36px 510px 30px 450px', gi: '-12px -8px -5px -14px', period: 5.4, phase: 1.1 },
    { self: 'flex-end', ms: '0%', rot: 1.3, tail: 'L', tailPos: '24%', r: '30px 510px 30px 450px / 450px 30px 510px 30px', g: '36px 450px 30px 510px / 510px 30px 450px 36px', gi: '-8px -14px -12px -5px', period: 6.1, phase: 3.2 },
    { self: 'flex-start', ms: '6%', rot: 0.9, tail: 'R', tailPos: '26%', r: '450px 36px 510px 30px / 36px 510px 30px 450px', g: '510px 30px 450px 36px / 30px 450px 36px 510px', gi: '-10px -12px -8px -8px', period: 5.7, phase: 0.4 },
    { self: 'flex-end', ms: '0%', rot: -1.1, tail: 'L', tailPos: '20%', r: '36px 450px 30px 510px / 510px 30px 450px 36px', g: '30px 510px 36px 450px / 450px 36px 510px 30px', gi: '-5px -10px -12px -12px', period: 6.6, phase: 2.3 },
    { self: 'flex-start', ms: '2%', rot: 1.7, tail: 'R', tailPos: '24%', r: '450px 30px 510px 36px / 36px 510px 30px 450px', g: '510px 36px 450px 30px / 30px 450px 36px 510px', gi: '-12px -5px -8px -12px', period: 5.9, phase: 4.5 },
  ];

  // אייקונים מחבילת Lucide (lucide-static 1.87.0), כמו בדף.
  const ICONS = {
    heartHandshake: ['M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762'],
    messageCircle: ['M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719'],
    shieldCheck: ['M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z', 'm9 12 2 2 4-4'],
    quote: ['M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z', 'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z'],
    arrowLeft: ['m12 19-7-7 7-7', 'M19 12H5'],
  };

  function Icon({ name, size, color, width = 2 }) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
        {(ICONS[name] || []).map((d, i) => <path key={i} d={d} />)}
      </svg>
    );
  }

  function Laser({ angle, children }) {
    const grad = `conic-gradient(from 0deg, transparent 0deg, transparent 280deg, ${C.cyan} 330deg, ${C.orange} 356deg, transparent 360deg)`;
    const spin = { position: 'absolute', display: 'block', top: '50%', left: '50%', width: '170%', aspectRatio: '1', transform: `translate(-50%,-50%) rotate(${angle}deg)`, background: grad };
    return (
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', inset: -26, borderRadius: 80, overflow: 'hidden', filter: 'blur(26px)', opacity: 0.55 }}><span style={spin} /></div>
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 58, padding: 5, background: C.ring, boxShadow: '0 40px 110px rgba(36,108,156,0.16)' }}>
          <span style={spin} />
          <div style={{ position: 'relative', borderRadius: 53, background: C.card }}>{children}</div>
        </div>
      </div>
    );
  }

  function Bubble({ text, b, T, start }) {
    const p = MOTION.pop(T, start, 0.85);
    const o = MOTION.enter(T, start, 0.3);
    const fy = Math.sin((T / b.period) * Math.PI * 2 + b.phase) * 12;
    const R = b.tail === 'R';
    return (
      <div style={{ alignSelf: b.self, marginInlineStart: b.ms, opacity: o, transform: `translateY(${(1 - p) * 220 + fy}px) scale(${0.8 + 0.2 * p})`, transformOrigin: R ? '75% 100%' : '25% 100%' }}>
        <div style={{ position: 'relative', transform: `rotate(${b.rot}deg)` }}>
          <span style={{ position: 'absolute', inset: b.gi, border: `4px solid ${C.bubbleOutline}`, borderRadius: b.g }} />
          <div style={{ position: 'relative', padding: '40px 72px 42px', background: C.bubble, border: `5px solid ${C.blueDark}`, borderRadius: b.r, boxShadow: `8px 11px 0 ${C.bubbleShadow}`, fontFamily: HAND, fontSize: 52, lineHeight: 1.3, color: C.blueDark, whiteSpace: 'nowrap' }}>{text}</div>
          <svg width="72" height="48" viewBox="0 0 30 20" style={{ position: 'absolute', bottom: -41, [R ? 'right' : 'left']: b.tailPos, transform: R ? 'none' : 'scaleX(-1)', overflow: 'visible' }}>
            <path d="M3 0 C 6 8, 12 14, 26 18 C 18 11, 16 6, 17 0" style={{ fill: C.bubble, stroke: C.blueDark, strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }} />
          </svg>
        </div>
      </div>
    );
  }

  function Hero({ T, CUES }) {
    const cardIn = MOTION.enter(T, 0.5, 1.1);
    const subIn = MOTION.enter(T, 1.5, 0.9);
    return (
      <section style={{ position: 'absolute', top: 0, left: 0, width: 1080, height: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 140, boxSizing: 'border-box' }}>
        <div style={{ width: 950, opacity: cardIn, transform: `translateY(${(1 - cardIn) * 50}px)` }}>
          <Laser angle={(T * 80) % 360}>
            <div style={{ padding: '84px 70px', textAlign: 'center' }}>
              <h1 style={{ margin: 0, fontFamily: HEAD, fontWeight: 400, fontSize: 112, lineHeight: 1.12, color: C.ink }}>
                <span style={{ display: 'block' }}>{S.hero.line1}</span>
                <span style={{ display: 'block', color: C.blue }}>{S.hero.line2}</span>
              </h1>
            </div>
          </Laser>
        </div>
        <p style={{ margin: '44px 0 0', maxWidth: 880, textAlign: 'center', fontFamily: BODY, fontSize: 46, lineHeight: 1.5, color: C.body, textWrap: 'balance', opacity: subIn, transform: `translateY(${(1 - subIn) * 30}px)` }}>{S.hero.sub}</p>
        <div style={{ width: 972, marginTop: 70, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 50 }}>
          {S.requests.items.map((text, i) => <Bubble key={i} text={text} b={BUBBLE_SHAPES[i % BUBBLE_SHAPES.length]} T={T} start={CUES.Requests + 0.3 + i * 1.7} />)}
        </div>
      </section>
    );
  }

  function SectionTitle({ text, v }) {
    return <h2 style={{ margin: 0, textAlign: 'center', fontFamily: HEAD, fontWeight: 400, fontSize: 92, lineHeight: 1.2, color: C.ink, opacity: v, transform: `translateY(${(1 - v) * 40}px)` }}>{text}</h2>;
  }

  function PromiseCard({ item, i, T, CUES }) {
    const s = CUES.Promises + 1.2 + i * 0.3;
    const e = MOTION.enter(T, s, 0.45);
    const o = MOTION.enter(T, s, 0.15);
    const hs = CUES.Promises + 3.0 + i * 2.4;
    const h = MOTION.glide(T, hs, 0.5) - MOTION.glide(T, hs + 1.5, 0.6);
    const dir = i === 1 ? 1 : -1;
    return (
      <div style={{ opacity: o, transform: `translateY(${(1 - e) * 1100}px)` }}>
        <div style={{ transform: `perspective(2400px) rotateX(${h * -4}deg) rotateY(${h * 5 * dir}deg) translateY(${h * -12}px)`, border: `3px solid ${h > 0.01 ? C.ring : C.line}`, borderRadius: 60, background: C.card, boxShadow: `0 ${4 + 18 * h}px ${12 + 40 * h}px rgba(19,41,61,${0.06 + 0.08 * h})`, padding: '64px 76px', display: 'flex', flexDirection: 'column', gap: 30 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
            <div style={{ width: 140, height: 140, flex: 'none', borderRadius: '50%', background: C.bubble, display: 'grid', placeItems: 'center' }}><Icon name={item.icon} size={70} color={C.blue} /></div>
            <div style={{ fontFamily: HEAD, fontSize: 92, lineHeight: 1.1, color: C.ink }}>{item.title}</div>
          </div>
          <div style={{ fontFamily: BODY, fontSize: 50, lineHeight: 1.55, color: C.body }}>{item.text}</div>
        </div>
      </div>
    );
  }

  function Promises({ T, CUES }) {
    const title = MOTION.enter(T, CUES.Promises + 0.8, 0.7);
    return (
      <section style={{ position: 'absolute', top: 1920, left: 54, width: 972, height: 1920, paddingTop: 150, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 46 }}>
        <SectionTitle text={S.promises.title} v={title} />
        {S.promises.items.map((item, i) => <PromiseCard key={i} item={item} i={i} T={T} CUES={CUES} />)}
      </section>
    );
  }

  function Testimonial({ T, CUES }) {
    const t0 = CUES.Testimonial;
    const item = S.testimonials.items[S.video.testimonial] || S.testimonials.items[0];
    const title = MOTION.enter(T, t0 + 1.0, 0.8);
    const card = MOTION.enter(T, t0 + 1.3, 0.7);
    const mark = MOTION.pop(T, t0 + 1.7, 0.7);
    const words = ('״' + item.pull + '״').split(' ');
    const step = 1.8 / Math.max(words.length, 1);
    const caption = MOTION.enter(T, t0 + 4.0, 0.6);
    return (
      <section style={{ position: 'absolute', top: 3840, left: 54, width: 972, height: 1920, paddingTop: 415, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 80 }}>
        <SectionTitle text={S.testimonials.title} v={title} />
        <div style={{ opacity: card, transform: `translateY(${(1 - card) * 160}px)`, border: `3px solid ${C.line}`, borderRadius: 60, background: C.card, boxShadow: '0 30px 80px rgba(19,41,61,0.08)', padding: '90px 84px 84px', display: 'flex', flexDirection: 'column', gap: 50 }}>
          <div style={{ transform: `scale(${mark})`, transformOrigin: '100% 50%' }}><Icon name="quote" size={110} color={C.cyan} /></div>
          <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 74, lineHeight: 1.4, color: C.ink }}>
            {words.map((w, k) => {
              const v = MOTION.enter(T, t0 + 2.0 + k * step, 0.4);
              return <span key={k} style={{ opacity: v }}>{w}{k < words.length - 1 ? ' ' : ''}</span>;
            })}
          </div>
          <div style={{ opacity: caption, transform: `translateY(${(1 - caption) * 24}px)`, display: 'flex', flexDirection: 'column', gap: 30 }}>
            <span style={{ width: 120, height: 6, borderRadius: 3, background: C.orange }} />
            <div dir="rtl" style={{ fontFamily: BODY, fontSize: 48, color: C.muted, textAlign: 'right' }}><bdi>{item.who}</bdi> | {item.what}</div>
          </div>
        </div>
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
      <section style={{ position: 'absolute', top: 5760, left: 0, width: 1080, height: 1920, paddingTop: 210, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 64, textAlign: 'center' }}>
        <div style={{ opacity: lg, transform: `translateY(${(1 - lg) * 60}px) scale(${0.9 + 0.1 * lg})` }}>
          <div style={{ width: 600, height: 600, borderRadius: '50%', padding: 16, boxSizing: 'border-box', background: C.card, boxShadow: '0 40px 110px rgba(36,108,156,0.2)' }}>
            <img src={window.AWB_LOGO} alt={S.brand.logoAlt} style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%' }} />
          </div>
        </div>
        <div style={{ ...rise(step(1.6)), display: 'flex', alignItems: 'center', gap: 30, fontFamily: BODY, fontWeight: 500, fontSize: 46, color: C.orangeText }}>
          <span style={{ width: 76, height: 5, background: C.orange }} />
          <span>{S.close.kicker}</span>
          <span style={{ width: 76, height: 5, background: C.orange }} />
        </div>
        <h2 style={{ ...rise(step(1.9)), margin: 0, maxWidth: 880, fontFamily: HEAD, fontWeight: 400, fontSize: 104, lineHeight: 1.15, color: C.ink, textWrap: 'balance' }}>{S.close.title}</h2>
        <div style={{ ...rise(step(2.3)), marginTop: 10 }}>
          <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 26, borderRadius: 999, padding: '40px 96px', background: C.orange, fontFamily: BODY, fontWeight: 700, fontSize: 58, lineHeight: 1.2, whiteSpace: 'nowrap', color: C.ink, boxShadow: `0 ${22 - 12 * press}px ${60 - 26 * press}px rgba(240,156,72,0.42)`, transform: `scale(${1 - 0.035 * press})` }}>
            <span style={{ position: 'absolute', inset: 0, borderRadius: 999, background: '#ffffff', opacity: 0.25 * press }} />
            <span style={{ position: 'relative', display: 'grid' }}><Icon name="messageCircle" size={60} color={C.ink} width={2} /></span>
            <span style={{ position: 'relative' }}>{S.cta}</span>
            <span style={{ position: 'absolute', left: '42%', top: '55%', width: 140, height: 140, borderRadius: '50%', border: `5px solid ${C.blue}`, transform: `translate(-50%,-50%) scale(${0.5 + 1.5 * ring})`, opacity: ringOn ? (1 - ring) * 0.8 : 0 }} />
            <span style={{ position: 'absolute', left: '42%', top: '55%', width: 120, height: 120, borderRadius: '50%', background: 'rgba(19,41,61,0.2)', transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * dot})`, opacity: dot }} />
          </div>
        </div>
        <div style={{ ...rise(step(2.6)), display: 'inline-flex', alignItems: 'center', gap: 18, fontFamily: BODY, fontSize: 44, color: C.blue, textDecoration: 'underline', textUnderlineOffset: 12 }}>
          <span>{S.portfolio.label}</span>
          <Icon name="arrowLeft" size={40} color={C.blue} />
        </div>
      </section>
    );
  }

  function Piece() {
    const { T, CUES, authoredTotal } = useComposition();
    const total = authoredTotal || 47;
    const scroll = 1920 * (MOTION.glide(T, CUES.Promises, 1.1) + MOTION.glide(T, CUES.Testimonial, 1.1) + MOTION.glide(T, CUES.Close, 1.1));
    const inClose = T >= CUES.Close;
    const zoom = inClose
      ? 1 + 0.06 * MOTION.glide(T, CUES.Close + 7.6, 5.2)
      : 1.12 - 0.12 * MOTION.glide(T, 0, CUES.Requests + 0.5);
    const fade = 1 - MOTION.glide(T, total - 0.9, 0.9);
    return (
      <div data-screen-label={`t=${Math.floor(T)}s`} style={{ position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: inClose ? '540px 1300px' : '540px 420px', opacity: fade }}>
          <div dir="rtl" style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 7680, transform: `translateY(${-scroll}px)`, fontFamily: BODY, color: C.ink, backgroundColor: C.bg, backgroundImage: `radial-gradient(${C.dot} 3px, transparent 3px)`, backgroundSize: '60px 60px' }}>
            <Hero T={T} CUES={CUES} />
            <Promises T={T} CUES={CUES} />
            <Testimonial T={T} CUES={CUES} />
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
