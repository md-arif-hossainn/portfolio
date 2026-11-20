import type { ReactNode } from 'react';

/**
 * Three stylised app screens in realistic phone frames. They are drawn in
 * markup (not screenshots) so they stay sharp at any size and recolor nothing
 * when the theme changes — the screens are the apps' own colors.
 */
export default function PhoneStack() {
  return (
    <div
      role="img"
      aria-label="App screens from DailyCal AI, FluentAI and GP VTS"
      className="flex h-[520px] min-w-0 flex-1 basis-[520px] items-center justify-center overflow-hidden sm:h-[640px] lg:overflow-visible"
    >
      <div className="flex scale-[0.78] items-center sm:scale-100">
        <Phone
          className="float-a z-[1] -mr-[60px]"
          tilt="rotate(-8deg) translateY(40px)"
          glow="rgba(16,185,129,0.55)"
        >
          <DailyCalScreen />
        </Phone>
        <Phone className="float-b z-[3]" glow="rgba(192,38,211,0.55)" large>
          <FluentScreen />
        </Phone>
        <Phone
          className="float-c z-[2] -ml-[60px]"
          tilt="rotate(8deg) translateY(40px)"
          glow="rgba(37,99,235,0.55)"
        >
          <VtsScreen />
        </Phone>
      </div>
    </div>
  );
}

function Phone({
  children,
  className = '',
  tilt,
  glow,
  large = false,
}: {
  children: ReactNode;
  className?: string;
  tilt?: string;
  glow: string;
  large?: boolean;
}) {
  const w = large ? 252 : 236;
  const h = large ? 516 : 486;

  return (
    <div className={`relative flex-none ${className}`}>
      {/* Colored light spilling onto the "floor" under the phone. */}
      <div
        aria-hidden
        className="opacity-phone-glow absolute inset-x-[8%] -bottom-10 h-[90px] rounded-full blur-[34px]"
        style={{ background: glow }}
      />
      <div
        className="phone-frame shadow-phone relative box-border p-[3px]"
        style={{ width: w, height: h, borderRadius: large ? 50 : 47, transform: tilt }}
      >
        {/* Side buttons */}
        <span aria-hidden className="absolute -left-[3px] top-[104px] h-7 w-[3px] rounded-l-sm bg-[#3A3D44]" />
        <span aria-hidden className="absolute -left-[3px] top-[146px] h-12 w-[3px] rounded-l-sm bg-[#3A3D44]" />
        <span aria-hidden className="absolute -right-[3px] top-[132px] h-[66px] w-[3px] rounded-r-sm bg-[#3A3D44]" />
        <div
          className="box-border h-full bg-[#040506] p-2"
          style={{ borderRadius: large ? 47 : 44 }}
        >
          <div
            className="relative h-full overflow-hidden"
            style={{ borderRadius: large ? 39 : 36 }}
          >
            {children}
            {/* Camera cut-out */}
            <span
              aria-hidden
              className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[76px] -translate-x-1/2 rounded-xl bg-[#040506]"
            />
            <span aria-hidden className="screen-glare pointer-events-none absolute inset-0 z-20" />
          </div>
        </div>
      </div>
    </div>
  );
}

function DailyCalScreen() {
  return (
    <div className="flex h-full flex-col gap-3.5 bg-[#F1FBF6] px-4 pb-4 pt-[42px] text-[#0B2B1E]">
      <div className="flex items-baseline justify-between">
        <span className="text-lg font-bold">Today</span>
        <span className="text-[11px] text-[#3F6B57]">DailyCal AI</span>
      </div>
      <div
        className="flex h-[148px] w-[148px] items-center justify-center self-center rounded-full"
        style={{
          background: 'conic-gradient(#10B981 0 71%, #CDEFE0 71% 100%)',
          boxShadow: '0 10px 24px rgba(16,185,129,0.25)',
        }}
      >
        <div className="flex h-[116px] w-[116px] flex-col items-center justify-center rounded-full bg-white shadow-[inset_0_2px_6px_rgba(11,43,30,0.08)]">
          <span className="font-display text-[26px] font-bold leading-none">1,420</span>
          <span className="text-[10px] text-[#3F6B57]">of 2,000 kcal</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-[10px] text-[#3F6B57]">
        {[
          ['Protein', '#10B981', 70],
          ['Carbs', '#F59E0B', 55],
          ['Fat', '#6366F1', 40],
        ].map(([label, color, pct]) => (
          <div key={label} className="flex flex-col gap-1">
            {label}
            <span
              className="h-[5px] rounded"
              style={{ background: `linear-gradient(90deg, ${color} ${pct}%, #CDEFE0 ${pct}%)` }}
            />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2.5 rounded-[14px] bg-white p-2.5 shadow-[0_4px_12px_rgba(11,43,30,0.06)]">
        <span className="h-[34px] w-[34px] flex-none rounded-[10px] bg-gradient-to-br from-[#BBF7D0] to-[#6EE7B7]" />
        <div className="flex flex-col text-[11px] leading-tight">
          <b className="text-xs">Chicken salad</b>
          <span className="text-[#3F6B57]">Lunch · 420 kcal</span>
        </div>
      </div>
      <div className="mt-auto flex h-[42px] items-center justify-center gap-2 rounded-full bg-[#065F46] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(6,95,70,0.35)]">
        <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
          <circle cx="12" cy="13" r="3.5" />
        </svg>
        Scan a meal
      </div>
    </div>
  );
}

const wave = [10, 18, 28, 40, 30, 46, 22, 34, 50, 38, 26, 44, 54, 36, 24, 42, 30, 20, 36, 48, 28, 18, 32, 22, 14, 10];
const scores: [string, number][] = [
  ['Pronunciation', 88],
  ['Fluency', 82],
  ['Grammar', 90],
  ['Vocabulary', 84],
];

function FluentScreen() {
  return (
    <div
      className="flex h-full flex-col gap-4 px-[18px] pb-[18px] pt-[46px] text-[#F5EEFF]"
      style={{ background: 'radial-gradient(120% 70% at 50% 0%, #3B1366 0%, #170A2B 60%)' }}
    >
      <span className="self-start rounded-full bg-[rgba(232,121,249,0.16)] px-3 py-[5px] text-[11px] font-semibold text-[#F0ABFC]">
        Roleplay · Job interview
      </span>
      <div className="flex flex-col items-center gap-0.5">
        <span className="font-display text-[58px] font-bold leading-none text-[#F0ABFC] [text-shadow:0_0_30px_rgba(232,121,249,0.5)]">
          86
        </span>
        <span className="text-[11px] text-[#C4B5D9]">Speaking score</span>
      </div>
      <div aria-hidden className="flex h-14 items-center justify-center gap-[3px]">
        {wave.map((h, i) => (
          <span
            key={i}
            className="w-1 rounded-sm bg-gradient-to-b from-[#F0ABFC] to-[#A855F7]"
            style={{ height: h }}
          />
        ))}
      </div>
      <div className="flex flex-col gap-[9px] text-[11px]">
        {scores.map(([label, value]) => (
          <div key={label} className="flex flex-col gap-1">
            <div className="flex justify-between text-[#C4B5D9]">
              <span>{label}</span>
              <span className="font-semibold text-[#F5EEFF]">{value}</span>
            </div>
            <span
              className="h-[5px] rounded"
              style={{
                background: `linear-gradient(90deg, #E879F9 ${value}%, rgba(255,255,255,0.1) ${value}%)`,
              }}
            />
          </div>
        ))}
      </div>
      <div className="mt-auto flex h-[62px] w-[62px] items-center justify-center self-center rounded-full bg-gradient-to-br from-[#A855F7] to-[#E879F9] shadow-[0_0_0_8px_rgba(232,121,249,0.14),0_0_40px_rgba(232,121,249,0.5)]">
        <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
        </svg>
      </div>
    </div>
  );
}

function VtsScreen() {
  return (
    <div
      className="relative h-full text-[#0B1B33]"
      style={{
        backgroundColor: '#E7EDF6',
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.95) 6px, transparent 6px), linear-gradient(90deg, rgba(255,255,255,0.95) 6px, transparent 6px)',
        backgroundSize: '74px 92px',
      }}
    >
      {/* Parks */}
      <span aria-hidden className="absolute left-5 top-[190px] h-[70px] w-[90px] rounded-[14px] bg-[#CFE8D5]" />
      <span aria-hidden className="absolute right-[18px] top-[300px] h-[50px] w-[70px] rounded-xl bg-[#CFE8D5]" />
      <svg aria-hidden width="220" height="470" viewBox="0 0 220 470" className="absolute inset-0">
        <path d="M30 400 C 60 330, 40 290, 100 250 S 170 170, 150 110" fill="none" stroke="#93B4F5" strokeWidth="10" strokeLinecap="round" />
        <path d="M30 400 C 60 330, 40 290, 100 250 S 170 170, 150 110" fill="none" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" />
        <circle cx="30" cy="400" r="7" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
      </svg>
      <div className="absolute inset-x-3.5 top-[42px] flex h-[38px] items-center gap-2 rounded-xl bg-white/90 px-3 text-[11px] font-semibold shadow-[0_6px_16px_rgba(11,27,51,0.12)]">
        <span className="h-2 w-2 rounded-full bg-[#16A34A]" />3 vehicles live
      </div>
      <div className="absolute left-[132px] top-[92px] flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-white bg-[#2563EB] shadow-[0_0_0_12px_rgba(37,99,235,0.18),0_6px_14px_rgba(37,99,235,0.45)]">
        <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 13l2-5h14l2 5v5H3zM7 18v2M17 18v2" />
        </svg>
      </div>
      <div className="absolute inset-x-3 bottom-3 flex flex-col gap-2.5 rounded-[20px] bg-white p-3.5 shadow-[0_12px_28px_rgba(11,27,51,0.18)]">
        <div className="flex items-baseline justify-between">
          <b className="text-[13px]">Pickup van 07</b>
          <span className="text-[11px] font-semibold text-[#15803D]">Engine on</span>
        </div>
        <div className="flex gap-3.5 text-[11px] text-[#46566E]">
          <span>42 km/h</span>
          <span>Geo-fence OK</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold">
          <span className="flex h-8 items-center justify-center rounded-[10px] bg-[#2563EB] text-white">Track</span>
          <span className="flex h-8 items-center justify-center rounded-[10px] bg-[#EEF2F8]">Engine lock</span>
        </div>
      </div>
    </div>
  );
}
