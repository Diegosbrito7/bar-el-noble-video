import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const FPS = 30;
export const TOTAL_SECONDS = 30;

// ---------- EDITÁ ACÁ ----------
const COVER_SECONDS = 4; // portada
const OUTRO_SECONDS = 3; // cierre
const VIDEO_SECONDS = TOTAL_SECONDS - COVER_SECONDS - OUTRO_SECONDS; // 23 s del recorrido

// Textos de las mejoras. "from" y "to" son segundos DENTRO del recorrido (0 a 23).
const CAPTIONS = [
  {from: 0.5, to: 7, text: 'Fachada renovada'},
  {from: 8, to: 15, text: 'Salón con nuevos colores'},
  {from: 16, to: 22.5, text: 'Barra y cafetera'},
];

const SLOGAN = 'Se mejora continuamente para sus clientes y amigos';
const GOLD = '#E8C46A';
const DARK = '#140C0C';
const SERIF = "Georgia, 'Times New Roman', serif";
// --------------------------------

const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const horse = spring({frame, fps, config: {damping: 200}, durationInFrames: 40});
  const name = interpolate(frame, [30, 55], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const slogan = interpolate(frame, [60, 85], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [COVER_SECONDS * fps - 10, COVER_SECONDS * fps], [1, 0], {
    extrapolateLeft: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, #2a1a14 0%, ${DARK} 70%)`,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fadeOut,
      }}
    >
      <Img
        src={staticFile('caballito.png')}
        style={{
          width: 640,
          opacity: horse,
          transform: `scale(${interpolate(horse, [0, 1], [0.8, 1])})`,
          filter: 'drop-shadow(0 0 40px rgba(232,196,106,0.35))',
        }}
      />
      <div
        style={{
          marginTop: 60,
          fontFamily: SERIF,
          fontSize: 120,
          letterSpacing: 14,
          color: GOLD,
          opacity: name,
          transform: `translateY(${interpolate(name, [0, 1], [30, 0])}px)`,
        }}
      >
        EL NOBLE
      </div>
      <div
        style={{
          fontFamily: SERIF,
          fontSize: 40,
          letterSpacing: 10,
          color: '#f4e6c4',
          opacity: name,
          marginTop: 10,
        }}
      >
        BAR
      </div>
      <div
        style={{
          marginTop: 90,
          width: 800,
          textAlign: 'center',
          fontFamily: SERIF,
          fontStyle: 'italic',
          fontSize: 50,
          lineHeight: 1.3,
          color: '#fff',
          opacity: slogan,
          transform: `translateY(${interpolate(slogan, [0, 1], [20, 0])}px)`,
        }}
      >
        {SLOGAN}
      </div>
    </AbsoluteFill>
  );
};

const Caption: React.FC<{text: string; duration: number}> = ({text, duration}) => {
  const frame = useCurrentFrame();
  const inn = interpolate(frame, [0, 12], [0, 1], {easing: Easing.out(Easing.cubic), extrapolateRight: 'clamp'});
  const out = interpolate(frame, [duration - 10, duration], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 220}}>
      <div
        style={{
          opacity: inn * out,
          transform: `translateY(${interpolate(inn, [0, 1], [40, 0])}px)`,
          background: 'rgba(20,12,12,0.78)',
          border: `3px solid ${GOLD}`,
          borderRadius: 24,
          padding: '28px 54px',
          fontFamily: SERIF,
          fontSize: 66,
          color: GOLD,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

const Tour: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: DARK, opacity: fadeIn}}>
      {/* El video original es vertical y de baja resolución: se amplía para llenar la pantalla */}
      <OffthreadVideo
        src={staticFile('local.mp4')}
        muted
        style={{width: '100%', height: '100%', objectFit: 'cover'}}
      />
      <AbsoluteFill
        style={{background: 'linear-gradient(to top, rgba(0,0,0,0.45), transparent 35%)'}}
      />
      {CAPTIONS.map((c) => (
        <Sequence key={c.text} from={Math.round(c.from * fps)} durationInFrames={Math.round((c.to - c.from) * fps)}>
          <Caption text={c.text} duration={Math.round((c.to - c.from) * fps)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const a = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, #2a1a14 0%, ${DARK} 70%)`,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: a,
      }}
    >
      <Img src={staticFile('caballito.png')} style={{width: 420}} />
      <div style={{marginTop: 50, fontFamily: SERIF, fontSize: 96, letterSpacing: 12, color: GOLD}}>
        EL NOBLE
      </div>
      <div style={{marginTop: 40, fontFamily: SERIF, fontSize: 52, color: '#fff', textAlign: 'center', width: 800}}>
        ¡Te esperamos!
      </div>
    </AbsoluteFill>
  );
};

export const ElNoble: React.FC = () => (
  <AbsoluteFill style={{background: DARK}}>
    <Sequence from={0} durationInFrames={COVER_SECONDS * FPS}>
      <Cover />
    </Sequence>
    <Sequence from={COVER_SECONDS * FPS} durationInFrames={VIDEO_SECONDS * FPS}>
      <Tour />
    </Sequence>
    <Sequence from={(COVER_SECONDS + VIDEO_SECONDS) * FPS} durationInFrames={OUTRO_SECONDS * FPS}>
      <Outro />
    </Sequence>
  </AbsoluteFill>
);
