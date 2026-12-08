import React from 'react';
import { AbsoluteFill } from 'remotion';

const FONT =
  '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif';
const MONO = '"JetBrains Mono", "Consolas", monospace';

function BrandLogo({ id, size = 76 }: { id: string; size?: number }) {
  if (id === 'workbuddy') {
    return (
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
        <defs>
          <linearGradient id="wbGrad34" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect x="10" y="10" width="100" height="100" rx="26" fill="url(#wbGrad34)" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="3.5" />
        <path d="M32 42L44 78L60 50L76 78L88 42" stroke="#FFFFFF" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="92" cy="30" r="7" fill="#38BDF8" />
      </svg>
    );
  }
  if (id === 'gpt') {
    return (
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
        <rect x="10" y="10" width="100" height="100" rx="26" fill="rgba(16, 185, 129, 0.18)" stroke="#10B981" strokeWidth="3.5" />
        <g transform="translate(60,60)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              d="M -10 -34 C 6 -40, 26 -30, 26 -12 L 10 -2 L -10 -14 Z"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4.4"
              strokeLinejoin="round"
              transform={`rotate(${deg})`}
            />
          ))}
          <polygon points="0,-11 9.5,-5.5 9.5,5.5 0,11 -9.5,5.5 -9.5,-5.5" fill="#10B981" />
        </g>
      </svg>
    );
  }
  if (id === 'gemini') {
    return (
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
        <defs>
          <linearGradient id="gemGrad34" x1="22" y1="22" x2="98" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#E879F9" />
          </linearGradient>
        </defs>
        <rect x="10" y="10" width="100" height="100" rx="26" fill="url(#gemGrad34)" fillOpacity="0.22" stroke="#818CF8" strokeWidth="3.5" />
        <path d="M60 22C64 46 74 56 98 60C74 64 64 74 60 98C56 74 46 64 22 60C46 56 56 46 60 22Z" fill="url(#gemGrad34)" stroke="#FFFFFF" strokeWidth="2.2" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <rect x="10" y="10" width="100" height="100" rx="26" fill="rgba(245, 158, 11, 0.18)" stroke="#F59E0B" strokeWidth="3.5" />
      <g transform="translate(60,60)">
        {Array.from({ length: 12 }).map((_, idx) => (
          <line
            key={idx}
            x1="0"
            y1="-12"
            x2="0"
            y2={idx % 2 === 0 ? '-36' : '-28'}
            stroke={idx % 2 === 0 ? '#F59E0B' : '#FDE68A'}
            strokeWidth={idx % 2 === 0 ? '6' : '4.2'}
            strokeLinecap="round"
            transform={`rotate(${idx * 30})`}
          />
        ))}
        <circle cx="0" cy="0" r="8" fill="#FFFBEB" />
      </g>
    </svg>
  );
}

export const MotionGraphic: React.FC = () => {
  const models = [
    { id: 'workbuddy', name: 'WorkBuddy', sub: 'AI WORKSPACE', color: '#38BDF8' },
    { id: 'gpt', name: 'GPT', sub: 'OPENAI', color: '#10B981' },
    { id: 'gemini', name: 'Gemini', sub: 'GOOGLE', color: '#818CF8' },
    { id: 'claude', name: 'Claude', sub: 'ANTHROPIC', color: '#F59E0B' },
  ];

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 24%, rgba(56, 189, 248, 0.14) 0%, rgba(7, 13, 25, 0) 44%), radial-gradient(circle at 78% 72%, rgba(56, 189, 248, 0.16) 0%, rgba(7, 13, 25, 0) 42%), linear-gradient(180deg, #060B16 0%, #091224 52%, #060C18 100%)',
        fontFamily: FONT,
        color: '#F8FAFC',
        overflow: 'hidden',
      }}
    >
      {/* Subtle dark-tech grid + faint timeline bars texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.045) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Signature Chamfered Outer Tech Frame + 4 Amber-Gold Corner Accents */}
      <svg
        width="1080"
        height="1440"
        viewBox="0 0 1080 1440"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {/* Main cyan chamfered frame */}
        <path
          d="M 56 28 L 1024 28 L 1052 56 L 1052 1384 L 1024 1412 L 56 1412 L 28 1384 L 28 56 Z"
          fill="none"
          stroke="rgba(56, 189, 248, 0.48)"
          strokeWidth="2.5"
        />
        {/* 4 Amber-gold corner accent brackets */}
        <path d="M 28 120 L 28 56 L 56 28 L 120 28" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
        <path d="M 960 28 L 1024 28 L 1052 56 L 1052 120" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
        <path d="M 28 1320 L 28 1384 L 56 1412 L 120 1412" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
        <path d="M 960 1412 L 1024 1412 L 1052 1384 L 1052 1320" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />

        {/* Glowing holographic standing platform for right-side Xiaojun */}
        <defs>
          <radialGradient id="holoBase34" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.92" />
            <stop offset="58%" stopColor="#38BDF8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="835" cy="1338" rx="185" ry="44" fill="url(#holoBase34)" />
        <ellipse cx="835" cy="1338" rx="158" ry="30" fill="rgba(224,242,254,0.82)" stroke="#38BDF8" strokeWidth="3" />
      </svg>

      {/* 1. Top Rose-Red Pill Badge */}
      <div
        style={{
          position: 'absolute',
          top: 86,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            padding: '14px 48px',
            borderRadius: 18,
            background: 'linear-gradient(90deg, #E11D48 0%, #F43F5E 100%)',
            border: '2px solid #FDA4AF',
            boxShadow: '0 10px 32px rgba(225, 29, 72, 0.48)',
            fontSize: 40,
            fontWeight: 900,
            letterSpacing: '0.06em',
            color: '#FFFFFF',
          }}
        >
          零模板 · 四大模型同题实测
        </div>
      </div>

      {/* 2. Two-Line Giant Title (Line 1 Crisp White, Line 2 Metallic Gold) */}
      <div
        style={{
          position: 'absolute',
          top: 204,
          left: 48,
          right: 48,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            fontSize: 94,
            fontWeight: 900,
            letterSpacing: '0.03em',
            lineHeight: 1.12,
            color: '#FFFFFF',
            textShadow: '0 0 28px rgba(56, 189, 248, 0.42), 0 8px 24px rgba(0,0,0,0.85)',
          }}
        >
          四大AI谁最会剪片？
        </div>
        <div
          style={{
            fontSize: 98,
            fontWeight: 900,
            letterSpacing: '0.04em',
            lineHeight: 1.12,
            background: 'linear-gradient(180deg, #FEF08A 0%, #FACC15 48%, #EA580C 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 8px 20px rgba(245, 158, 11, 0.38))',
          }}
        >
          同题实测见真章！
        </div>
      </div>

      {/* 3. Cyan-Bordered Subtitle Pill */}
      <div
        style={{
          position: 'absolute',
          top: 472,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            padding: '14px 44px',
            borderRadius: 999,
            background: 'rgba(15, 23, 42, 0.86)',
            border: '2.5px solid #38BDF8',
            boxShadow: '0 0 26px rgba(56, 189, 248, 0.25)',
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: '0.03em',
            color: '#F8FAFC',
          }}
        >
          WorkBuddy · GPT · Gemini · Claude
        </div>
      </div>

      {/* 4. Left Glowing Showcase Card (4 Neutral Models with Crisp Logos — No Spoilers!) */}
      <div
        style={{
          position: 'absolute',
          top: 615,
          left: 62,
          width: 576,
          height: 492,
          borderRadius: 24,
          background:
            'linear-gradient(160deg, rgba(13, 24, 44, 0.94) 0%, rgba(8, 15, 30, 0.96) 100%)',
          border: '2.5px solid rgba(56, 189, 248, 0.72)',
          boxShadow:
            '0 22px 54px rgba(0, 0, 0, 0.65), 0 0 28px rgba(56, 189, 248, 0.2)',
          padding: '24px 24px 22px 24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Mini Console Top Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: 12,
            borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#38BDF8', boxShadow: '0 0 10px #38BDF8' }} />
            <span style={{ fontFamily: MONO, fontSize: 18, fontWeight: 700, color: '#94A3B8', letterSpacing: '0.06em' }}>
              AI VIDEO BENCHMARK · 4 MODELS
            </span>
          </div>
          <span style={{ fontFamily: MONO, fontSize: 17, fontWeight: 800, color: '#38BDF8' }}>
            VS
          </span>
        </div>

        {/* 2x2 Neutral Model Logo Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
            marginTop: 14,
            marginBottom: 14,
            flex: 1,
          }}
        >
          {models.map((m) => (
            <div
              key={m.id}
              style={{
                borderRadius: 16,
                background: 'rgba(15, 23, 42, 0.84)',
                border: `1.5px solid ${m.color}66`,
                padding: '14px 12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <BrandLogo id={m.id} size={74} />
              <div style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.1 }}>
                {m.name}
              </div>
              <div style={{ fontFamily: MONO, fontSize: 14, fontWeight: 700, color: m.color, letterSpacing: '0.06em' }}>
                {m.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom-left Rose-Red Tag inside Showcase Card (matching reference!) */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              padding: '8px 22px',
              borderRadius: 10,
              background: 'linear-gradient(90deg, #E11D48 0%, #F43F5E 100%)',
              fontSize: 24,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
              boxShadow: '0 6px 18px rgba(225, 29, 72, 0.4)',
            }}
          >
            不给模板 · 不给参考图
          </div>
          <span style={{ fontFamily: MONO, fontSize: 18, fontWeight: 800, color: '#FBBF24' }}>
            100% 盲测
          </span>
        </div>
      </div>

      {/* 5. Bottom-Left Two Numbered Point Bars (01 / 02) */}
      <div
        style={{
          position: 'absolute',
          bottom: 100,
          left: 62,
          width: 576,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div
          style={{
            padding: '18px 26px',
            borderRadius: 14,
            background: 'rgba(13, 24, 44, 0.9)',
            border: '2px solid rgba(56, 189, 248, 0.65)',
            fontSize: 30,
            fontWeight: 800,
            color: '#F8FAFC',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <span style={{ fontFamily: MONO, color: '#38BDF8', fontWeight: 900 }}>01 ·</span>
          <span>同一提示词，AI 全自动剪辑</span>
        </div>

        <div
          style={{
            padding: '18px 26px',
            borderRadius: 14,
            background: 'rgba(13, 24, 44, 0.9)',
            border: '2px solid rgba(245, 158, 11, 0.72)',
            fontSize: 30,
            fontWeight: 800,
            color: '#F8FAFC',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <span style={{ fontFamily: MONO, color: '#FBBF24', fontWeight: 900 }}>02 ·</span>
          <span>四大模型实测，成片一眼高下</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
