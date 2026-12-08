import React from 'react';
import { AbsoluteFill } from 'remotion';

const FONT =
  '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif';
const MONO = '"JetBrains Mono", "Consolas", monospace';

function BrandLogo({ id, size = 72 }: { id: string; size?: number }) {
  if (id === 'workbuddy') {
    return (
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
        <defs>
          <linearGradient id="wbGrad43" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect x="10" y="10" width="100" height="100" rx="26" fill="url(#wbGrad43)" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="3.5" />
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
          <linearGradient id="gemGrad43" x1="22" y1="22" x2="98" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#E879F9" />
          </linearGradient>
        </defs>
        <rect x="10" y="10" width="100" height="100" rx="26" fill="url(#gemGrad43)" fillOpacity="0.22" stroke="#818CF8" strokeWidth="3.5" />
        <path d="M60 22C64 46 74 56 98 60C74 64 64 74 60 98C56 74 46 64 22 60C46 56 56 46 60 22Z" fill="url(#gemGrad43)" stroke="#FFFFFF" strokeWidth="2.2" />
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
          'radial-gradient(circle at 38% 30%, rgba(56, 189, 248, 0.15) 0%, rgba(7, 13, 25, 0) 45%), radial-gradient(circle at 80% 66%, rgba(56, 189, 248, 0.18) 0%, rgba(7, 13, 25, 0) 44%), linear-gradient(135deg, #060B16 0%, #091224 54%, #060C18 100%)',
        fontFamily: FONT,
        color: '#F8FAFC',
        overflow: 'hidden',
      }}
    >
      {/* Subtle dark-tech grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.045) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Signature Chamfered Outer Tech Frame + 4 Amber-Gold Corner Brackets (1440x1080) */}
      <svg
        width="1440"
        height="1080"
        viewBox="0 0 1440 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <path
          d="M 56 26 L 1384 26 L 1414 56 L 1414 1024 L 1384 1054 L 56 1054 L 26 1024 L 26 56 Z"
          fill="none"
          stroke="rgba(56, 189, 248, 0.48)"
          strokeWidth="2.5"
        />
        <path d="M 26 122 L 26 56 L 56 26 L 122 26" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
        <path d="M 1318 26 L 1384 26 L 1414 56 L 1414 122" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
        <path d="M 26 958 L 26 1024 L 56 1054 L 122 1054" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
        <path d="M 1318 1054 L 1384 1054 L 1414 1024 L 1414 958" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />

        {/* Glowing holographic standing platform for right-side Xiaojun */}
        <defs>
          <radialGradient id="holoBase43" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.92" />
            <stop offset="58%" stopColor="#38BDF8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="1175" cy="990" rx="190" ry="38" fill="url(#holoBase43)" />
        <ellipse cx="1175" cy="990" rx="156" ry="24" fill="rgba(224,242,254,0.82)" stroke="#38BDF8" strokeWidth="3" />
      </svg>

      {/* Left Content Column (Leaves Right Side for Full-Body Xiaojun) */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          top: 60,
          width: 878,
          bottom: 60,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Row: Rose-Red Badge + Cyan Subtitle Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'nowrap' }}>
          <div
            style={{
              padding: '10px 26px',
              borderRadius: 14,
              background: 'linear-gradient(90deg, #E11D48 0%, #F43F5E 100%)',
              border: '2px solid #FDA4AF',
              boxShadow: '0 8px 26px rgba(225, 29, 72, 0.45)',
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: '0.04em',
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
            }}
          >
            零模板 · 同题实测
          </div>
          <div
            style={{
              padding: '10px 24px',
              borderRadius: 999,
              background: 'rgba(15, 23, 42, 0.86)',
              border: '2px solid #38BDF8',
              fontSize: 24,
              fontWeight: 800,
              color: '#E0F2FE',
              whiteSpace: 'nowrap',
            }}
          >
            WorkBuddy · GPT · Gemini · Claude
          </div>
        </div>

        {/* Two-Line Giant Title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 900,
              letterSpacing: '0.03em',
              lineHeight: 1.08,
              color: '#FFFFFF',
              textShadow: '0 0 26px rgba(56, 189, 248, 0.42), 0 8px 22px rgba(0,0,0,0.85)',
            }}
          >
            四大AI谁最会剪片？
          </div>
          <div
            style={{
              fontSize: 84,
              fontWeight: 900,
              letterSpacing: '0.04em',
              lineHeight: 1.08,
              background: 'linear-gradient(180deg, #FEF08A 0%, #FACC15 48%, #EA580C 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 8px 18px rgba(245, 158, 11, 0.38))',
            }}
          >
            同题实测见真章！
          </div>
        </div>

        {/* Glowing 4-Model Logo Showcase Card (Neutral — No Spoilers!) */}
        <div
          style={{
            borderRadius: 22,
            background:
              'linear-gradient(160deg, rgba(13, 24, 44, 0.94) 0%, rgba(8, 15, 30, 0.96) 100%)',
            border: '2.5px solid rgba(56, 189, 248, 0.72)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 26px rgba(56, 189, 248, 0.18)',
            padding: '22px 22px 20px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            {models.map((m) => (
              <div
                key={m.id}
                style={{
                  borderRadius: 16,
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: `1.6px solid ${m.color}66`,
                  padding: '18px 10px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                <BrandLogo id={m.id} size={74} />
                <div style={{ fontSize: 25, fontWeight: 900, color: '#FFFFFF' }}>
                  {m.name}
                </div>
                <div style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: m.color, letterSpacing: '0.05em' }}>
                  {m.sub}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div
              style={{
                padding: '7px 22px',
                borderRadius: 10,
                background: 'linear-gradient(90deg, #E11D48 0%, #F43F5E 100%)',
                fontSize: 23,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
              }}
            >
              不给模板 · 不给参考图
            </div>
            <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 800, color: '#FBBF24' }}>
              同台 100% 盲测
            </span>
          </div>
        </div>

        {/* Bottom Two Numbered Point Bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div
            style={{
              padding: '15px 24px',
              borderRadius: 14,
              background: 'rgba(13, 24, 44, 0.9)',
              border: '2px solid rgba(56, 189, 248, 0.65)',
              fontSize: 27,
              fontWeight: 800,
              color: '#F8FAFC',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{ fontFamily: MONO, color: '#38BDF8', fontWeight: 900 }}>01 ·</span>
            <span>同一段提示词，全程 AI 全自动剪辑</span>
          </div>
          <div
            style={{
              padding: '15px 24px',
              borderRadius: 14,
              background: 'rgba(13, 24, 44, 0.9)',
              border: '2px solid rgba(245, 158, 11, 0.72)',
              fontSize: 27,
              fontWeight: 800,
              color: '#F8FAFC',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{ fontFamily: MONO, color: '#FBBF24', fontWeight: 900 }}>02 ·</span>
            <span>四大模型同台盲测，看真实成片说话</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
