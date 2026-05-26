/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Camera, AlertCircle, EyeOff, Radio, RefreshCw, Volume2 } from 'lucide-react';
import { Animatronic } from '../types';
import { CAMERAS } from '../data';

// --- Animatronic SVG Illustrations ---

interface SVGProps {
  className?: string;
}

// 🐻 Dreadbear Animatronic - Large damaged mechanical golden brown grizzly bear
const DreadbearSVG = ({ className = 'w-32 h-32' }: SVGProps) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-[0_0_8px_rgba(202,138,4,0.4)]`}>
    {/* Body */}
    <rect x="25" y="55" width="50" height="42" rx="12" fill="#451a03" stroke="#291305" strokeWidth="2.5" />
    <rect x="35" y="62" width="30" height="25" rx="6" fill="#ca8a04" opacity="0.25" />
    <circle cx="50" cy="70" r="4.5" fill="#0f172a" />
    
    {/* Shoulders & joints */}
    <circle cx="20" cy="65" r="9" fill="#291305" />
    <rect x="11" y="70" width="12" height="22" rx="5" fill="#451a03" stroke="#291305" />
    
    <circle cx="80" cy="65" r="9" fill="#291305" />
    <rect x="77" y="70" width="12" height="22" rx="5" fill="#451a03" stroke="#291305" />
    
    {/* Neck */}
    <rect x="44" y="47" width="12" height="9" fill="#334155" />
    <rect x="42" y="50" width="16" height="3" fill="#0f172a" />
    
    {/* Head */}
    <rect x="28" y="18" width="44" height="32" rx="14" fill="#451a03" stroke="#291305" strokeWidth="2.5" />
    
    {/* Ears */}
    <circle cx="26" cy="18" r="9" fill="#291305" />
    <circle cx="26" cy="18" r="4.5" fill="#ca8a04" />
    <circle cx="74" cy="18" r="9" fill="#291305" />
    <circle cx="74" cy="18" r="4.5" fill="#ca8a04" />
    
    {/* Bear Top Hat */}
    <rect x="36" y="8" width="28" height="6" fill="#090d16" />
    <rect x="42" y="2" width="16" height="10" fill="#090d16" />
    
    {/* Snout */}
    <rect x="37" y="34" width="26" height="13" rx="6" fill="#b45309" stroke="#451a03" strokeWidth="1.5" />
    <ellipse cx="50" cy="37" rx="5" ry="3.5" fill="#090d16" />
    
    {/* Creepy mechanical jaw & sharp steel teeth */}
    <path d="M 37 45 L 63 45 M 40 45 L 40 48 M 44 45 L 44 48 M 48 45 L 48 48 M 52 45 L 52 48 M 56 45 L 56 48 M 60 45 L 60 48" stroke="#94a3b8" strokeWidth="1.5" />
    
    {/* Glowing Orange Eyes */}
    <g className="animate-pulse">
      <circle cx="41" cy="27" r="4.5" fill="#ea580c" />
      <circle cx="41" cy="27" r="1.5" fill="#fff" />
      <circle cx="59" cy="27" r="4.5" fill="#ea580c" />
      <circle cx="59" cy="27" r="1.5" fill="#fff" />
    </g>
    
    {/* Damage stitches */}
    <path d="M 32 23 L 36 27 M 32 27 L 36 23" stroke="#1e293b" strokeWidth="1" />
    <path d="M 68 31 L 64 35" stroke="#1e293b" strokeWidth="1.5" />
  </svg>
);

// ‍♀️ Kuntilanak Animatronic - Creepy Indonesian white lady ghost with long dark hair
const KuntilanakSVG = ({ className = 'w-28 h-32' }: SVGProps) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-[0_0_12px_rgba(239,68,68,0.3)]`}>
    <defs>
      <radialGradient id="kuntiGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
      </radialGradient>
    </defs>
    
    {/* Ambient spectral glow */}
    <ellipse cx="50" cy="50" rx="35" ry="48" fill="url(#kuntiGlow)" className="animate-pulse" />
    
    {/* White long dress (Ragged) */}
    <path d="M 40 34 L 14 96 L 86 96 L 60 34 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
    <path d="M 40 34 L 32 70 L 22 96 M 60 34 L 68 70 L 78 96" stroke="#cbd5e1" strokeWidth="1" />
    
    {/* Blood on lower skirt hem */}
    <path d="M 14 96 Q 25 85 36 96 Q 48 83 60 96 Q 72 84 86 96 Z" fill="#7f1d1d" />
    
    {/* Base pale grey head */}
    <circle cx="50" cy="22" r="11" fill="#e2e8f0" stroke="#94a3b8" />
    
    {/* Black shroud hair covering head and framing face */}
    <path d="M 38 18 C 38 5 62 5 62 18 C 62 26 58 30 58 35" fill="none" stroke="#090d16" strokeWidth="3" />
    
    {/* Overhanging dark hair strands (cascading across eyes) */}
    <path d="M 41 14 C 41 36 34 68 32 80" stroke="#090d16" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M 59 14 C 59 36 66 68 68 80" stroke="#090d16" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M 45 12 C 45 36 43 58 38 84" stroke="#090d16" strokeWidth="2" strokeLinecap="round" />
    <path d="M 55 12 C 55 36 57 58 62 84" stroke="#090d16" strokeWidth="2" strokeLinecap="round" />
    <path d="M 50 12 C 50 36 48 60 50 88" stroke="#030712" strokeWidth="3" strokeLinecap="round" />
    
    {/* Glowing pin-point red eyes shining from dark hair shroud */}
    <circle cx="46" cy="22" r="2" fill="#ef4444" className="animate-ping" style={{ animationDuration: '0.8s' }} />
    <circle cx="46" cy="22" r="1.5" fill="#ef4444" />
    
    <circle cx="54" cy="22" r="2" fill="#ef4444" className="animate-ping" style={{ animationDuration: '0.8s' }} />
    <circle cx="54" cy="22" r="1.5" fill="#ef4444" />
    
    {/* Pale creepy hands with dark sharp claws */}
    <path d="M 32 50 C 26 53 22 57 16 55" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M 16 55 L 11 58 M 16 55 L 12 54 M 16 55 L 13 52" stroke="#7f1d1d" strokeWidth="1.5" />
    
    <path d="M 68 50 C 74 53 78 57 84 55" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M 84 55 L 89 58 M 84 55 L 88 54 M 84 55 L 87 52" stroke="#7f1d1d" strokeWidth="1.5" />
  </svg>
);

// 🧟 Pocong Animatronic - Shroud bundle with glowing red eyes
const PocongSVG = ({ className = 'w-24 h-32' }: SVGProps) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-[0_0_8px_rgba(239,68,68,0.25)]`}>
    {/* Top tie knot representation */}
    <ellipse cx="50" cy="7" rx="7" ry="5.5" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
    <path d="M 47 7 L 44 2 M 53 7 L 56 2" stroke="#475569" strokeWidth="2" />
    
    {/* Top collar line rope */}
    <path d="M 38 18 Q 50 21 62 18" stroke="#94a3b8" strokeWidth="2" fill="none" />
    
    {/* Wrapped head shroud */}
    <path d="M 37 11 C 33 26 33 34 37 42 C 43 45 57 45 63 42 C 67 34 67 26 63 11 Z" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
    
    {/* Rotting black face socket */}
    <ellipse cx="50" cy="26" rx="16" ry="11" fill="#090d16" />
    
    {/* Pin-point bright red eyes */}
    <g className="animate-pulse">
      <circle cx="44" cy="26" r="3" fill="#ef4444" />
      <circle cx="44" cy="26" r="1" fill="#fff" />
      <circle cx="56" cy="26" r="3" fill="#ef4444" />
      <circle cx="56" cy="26" r="1" fill="#fff" />
    </g>
    
    {/* Dirt stains on head */}
    <circle cx="50" cy="15" r="1.5" fill="#78350f" opacity="0.4" />
    <path d="M 38 31 Q 42 33 40 37" stroke="#78350f" strokeWidth="1" fill="none" />
    
    {/* Neck knot node */}
    <ellipse cx="50" cy="43" rx="11" ry="3.5" fill="#94a3b8" />
    
    {/* Tall shroud body wrapping */}
    <path d="M 37 45 C 30 52 30 82 35 96 C 43 98 57 98 65 96 C 70 82 70 52 63 45 Z" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
    
    {/* String binding wrapping lines */}
    <path d="M 33 56 Q 50 60 67 55" stroke="#94a3b8" strokeWidth="2" fill="none" />
    <path d="M 32 70 Q 50 74 68 68" stroke="#94a3b8" strokeWidth="2" fill="none" />
    <path d="M 33 84 Q 50 88 67 82" stroke="#94a3b8" strokeWidth="2" fill="none" />
    
    {/* Dark soil and dirt stains across the mummy linen */}
    <path d="M 36 49 C 40 54 44 48 40 60 Z" fill="#78350f" opacity="0.3" />
    <path d="M 58 75 C 64 78 62 84 55 81 Z" fill="#451a03" opacity="0.35" />
    <path d="M 42 81 C 38 88 48 90 46 84 Z" fill="#78350f" opacity="0.25" />
    
    {/* Bottom tie node */}
    <ellipse cx="50" cy="97" rx="6" ry="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />
  </svg>
);

// 🦉 Screechy Animatronic - Mechanical cybernetic clockwork owl
const ScreechySVG = ({ className = 'w-24 h-28' }: SVGProps) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]`}>
    {/* Body chassis */}
    <rect x="28" y="44" width="44" height="42" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
    
    {/* Metallic internal breast plate */}
    <rect x="36" y="52" width="28" height="26" rx="5" fill="#0f172a" stroke="#64748b" />
    
    {/* Gears representation */}
    <g className="animate-spin" style={{ transformOrigin: '50px 65px', animationDuration: '4s' }}>
      <circle cx="50" cy="65" r="7" fill="#854d0e" opacity="0.6" />
      <line x1="50" y1="55" x2="50" y2="75" stroke="#ca8a04" strokeWidth="1.5" />
      <line x1="40" y1="65" x2="60" y2="65" stroke="#ca8a04" strokeWidth="1.5" />
    </g>
    
    {/* Metal wire conduits */}
    <path d="M 32 76 Q 42 82 50 76" fill="none" stroke="#dc2626" strokeWidth="1" />
    <path d="M 68 76 Q 58 82 50 76" fill="none" stroke="#2563eb" strokeWidth="1" />
    
    {/* Wing blades */}
    {/* Left metallic wing */}
    <path d="M 28 48 C 12 50 6 72 8 87 L 24 81 Z" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
    <line x1="14" y1="62" x2="22" y2="68" stroke="#64748b" strokeWidth="1.5" />
    <line x1="10" y1="74" x2="20" y2="78" stroke="#64748b" strokeWidth="1.5" />
    
    {/* Right metallic wing */}
    <path d="M 72 48 C 88 50 94 72 92 87 L 76 81 Z" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
    <line x1="86" y1="62" x2="78" y2="68" stroke="#64748b" strokeWidth="1.5" />
    <line x1="90" y1="74" x2="80" y2="78" stroke="#64748b" strokeWidth="1.5" />
    
    {/* Swivel neck bar */}
    <rect x="44" y="37" width="12" height="8" fill="#475569" />
    <circle cx="50" cy="41" r="3.5" fill="#ca8a04" />
    
    {/* Mechanical owl head */}
    <rect x="24" y="14" width="52" height="26" rx="7" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
    
    {/* Big round lens sockets */}
    <circle cx="37" cy="27" r="9" fill="#020617" stroke="#ca8a04" strokeWidth="2" />
    {/* Cyan glowing digital aperture */}
    <g className="animate-pulse">
      <circle cx="37" cy="27" r="4" fill="#06b6d4" />
      <circle cx="37" cy="27" r="1" fill="#fff" />
    </g>
    
    <circle cx="63" cy="27" r="9" fill="#020617" stroke="#ca8a04" strokeWidth="2" />
    <g className="animate-pulse">
      <circle cx="63" cy="27" r="4" fill="#06b6d4" />
      <circle cx="63" cy="27" r="1" fill="#fff" />
    </g>
    
    {/* Brass beak */}
    <path d="M 50 28 L 46 39 L 54 39 Z" fill="#eab308" stroke="#854d0e" strokeWidth="1.5" />
    
    {/* Cylindrical cyber-ears */}
    <path d="M 28 14 L 16 2 L 24 10 Z" fill="#0f172a" stroke="#475569" />
    <path d="M 72 14 L 84 2 L 76 10 Z" fill="#0f172a" stroke="#475569" />
    
    {/* Talons grasping base */}
    <path d="M 38 86 L 35 93 M 43 86 L 43 93 M 57 86 L 57 93 M 62 86 L 65 93" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

interface CameraMonitorProps {
  activeCameraId: string;
  onChangeCamera: (camId: string) => void;
  animatronics: Animatronic[];
  powerRemaining: number;
}

export default function CameraMonitor({
  activeCameraId,
  onChangeCamera,
  animatronics,
  powerRemaining,
}: CameraMonitorProps) {
  const currentCam = CAMERAS.find((c) => c.id === activeCameraId) || CAMERAS[0];

  // Get animatronics physically present in this camera room
  const localThreats = animatronics.filter((a) => a.location === activeCameraId);

  // Layout pins coordinates for drawing the map
  const camPositions: Record<string, { top: string; left: string }> = {
    CAM_01: { top: '22%', left: '50%' }, // Main Stage
    CAM_02: { top: '55%', left: '30%' }, // West Corridor
    CAM_04: { top: '40%', left: '20%' }, // Left Vent
    CAM_03: { top: '75%', left: '72%' }, // Kitchen
    CAM_05: { top: '40%', left: '80%' }, // Right Vent
  };

  /**
   * Renders the stylized vector layouts for each camera, matching the requested
   * rooms (Main Stage, West Hallway, Parts/Kitchen area, Left and Right ventilation)
   */
  const renderCCTVIChamber = () => {
    switch (currentCam.id) {
      case 'CAM_01': {
        const hasDreadbear = localThreats.some((t) => t.id === 'dreadbear');
        const hasKunti = localThreats.some((t) => t.id === 'kuntilanak');
        
        return (
          <div id="room-main-stage" className="w-full h-full min-h-[280px] md:min-h-[350px] bg-zinc-950 relative overflow-hidden flex flex-col justify-end border-2 border-zinc-900">
            {/* Purple velvet background stage drapes */}
            <div className="absolute top-0 left-0 bottom-0 w-12 bg-gradient-to-r from-purple-950 via-purple-900 to-transparent opacity-90 border-r border-purple-800/30" />
            <div className="absolute top-0 right-0 bottom-0 w-12 bg-gradient-to-l from-purple-950 via-purple-900 to-transparent opacity-90 border-l border-purple-800/30" />
            
            {/* Top curtain valance drapery */}
            <div className="absolute top-0 inset-x-0 h-10 bg-gradient-to-b from-purple-950 to-purple-900/40 border-b border-purple-800/30 flex items-center justify-center">
              {/* HAPPY BIRTHDAY flags banner streamer */}
              <div className="flex gap-1.5 opacity-60">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-3.5 h-4 bg-red-800 border-b border-red-500 rounded-b-sm rotate-6"
                    style={{
                      backgroundColor: i % 3 === 0 ? '#b91c1c' : i % 3 === 1 ? '#ca8a04' : '#1d4ed8',
                      transform: `rotate(${(i % 3 - i % 2) * 12}deg)`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Stars string light backdrop */}
            <div className="absolute top-12 left-16 right-16 h-8 flex justify-between items-center opacity-40 pointer-events-none">
              <span className="text-[10px] text-yellow-500 animate-ping">★</span>
              <span className="text-[8px] text-yellow-500">★</span>
              <span className="text-[12px] text-yellow-500 animate-pulse">★</span>
              <span className="text-[9px] text-yellow-500">★</span>
              <span className="text-[11px] text-yellow-500 animate-ping">★</span>
            </div>

            {/* Stage spotlight beams */}
            <div className="absolute inset-0 pointer-events-none">
              <div
                className="absolute top-0 left-1/4 w-32 h-full bg-gradient-to-b from-yellow-500/10 via-yellow-600/5 to-transparent origin-top -rotate-12 transform"
                style={{ mixBlendMode: 'screen' }}
              />
              <div
                className="absolute top-0 right-1/4 w-32 h-full bg-gradient-to-b from-yellow-500/10 via-yellow-600/5 to-transparent origin-top rotate-12 transform"
                style={{ mixBlendMode: 'screen' }}
              />
            </div>

            {/* Platform Stage */}
            <div className="h-20 bg-stone-900 border-t-4 border-stone-800 relative z-10 flex flex-col justify-between">
              {/* Checkboard line indicator near spotlight */}
              <div className="h-2 bg-zinc-950 flex">
                {Array.from({ length: 24 }).map((_, idx) => (
                  <div key={idx} className={`flex-1 ${idx % 2 === 0 ? 'bg-zinc-800' : 'bg-zinc-950'}`} />
                ))}
              </div>
              
              {/* Spooky spotlights reflections */}
              <div className="flex justify-around items-end h-full py-2">
                <div className="w-12 h-1.5 bg-yellow-600/20 blur-md rounded-full" />
                <div className="w-16 h-1.5 bg-yellow-600/20 blur-md rounded-full" />
                <div className="w-12 h-1.5 bg-yellow-600/20 blur-md rounded-full" />
              </div>
            </div>

            {/* Animatronics placement layout */}
            <div className="absolute inset-x-0 bottom-12 flex justify-center items-end gap-6 z-20">
              {hasDreadbear && (
                <div className="animate-[pulse_4s_infinite_ease-in-out]">
                  <DreadbearSVG className="w-28 h-28 md:w-32 md:h-32" />
                </div>
              )}
              {hasKunti && (
                <div className="animate-[bounce_2s_infinite_alternate_ease-in-out] -mb-1">
                  <KuntilanakSVG className="w-24 h-28 md:w-28 md:h-32" />
                </div>
              )}
              
              {/* Empty Microphone Stand if Dreadbear is absent */}
              {!hasDreadbear && (
                <svg viewBox="0 0 40 80" className="w-10 h-20 opacity-40">
                  <line x1="20" y1="75" x2="20" y2="25" stroke="#475569" strokeWidth="2.5" />
                  <ellipse cx="20" cy="76" rx="8" ry="4" fill="#1e293b" />
                  {/* Boom rod */}
                  <line x1="20" y1="25" x2="23" y2="15" stroke="#475569" strokeWidth="2" />
                  {/* Clip */}
                  <circle cx="23" cy="15" r="2.5" fill="#ca8a04" />
                </svg>
              )}
            </div>
            
            <div className="absolute top-12 left-12 text-[9px] text-zinc-500 uppercase tracking-widest bg-black/40 px-1 border border-zinc-900">
              STAGE_CAM_A
            </div>
          </div>
        );
      }
      
      case 'CAM_02': {
        const hasDreadbear = localThreats.some((t) => t.id === 'dreadbear');
        const hasKunti = localThreats.some((t) => t.id === 'kuntilanak');
        const hasAny = localThreats.length > 0;
        
        return (
          <div id="room-west-corridor" className="w-full h-full min-h-[280px] md:min-h-[350px] bg-stone-950 relative overflow-hidden flex flex-col justify-end border-2 border-zinc-900">
            {/* Checkerboard Floor Perspective using SVG polygons */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 300 180" preserveAspectRatio="none">
              <defs>
                <linearGradient id="wallShadeL" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0a0a0a" />
                  <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.15" />
                </linearGradient>
                <linearGradient id="wallShadeR" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#0a0a0a" />
                </linearGradient>
              </defs>
              
              {/* Ceiling lines */}
              <polygon points="0,0 300,0 210,48 90,48" fill="#1c1917" opacity="0.4" />
              <line x1="90" y1="48" x2="210" y2="48" stroke="#44403c" strokeWidth="1" />
              
              {/* Left Wall */}
              <polygon points="0,0 90,48 90,132 0,180" fill="url(#wallShadeL)" />
              <line x1="90" y1="48" x2="90" y2="132" stroke="#292524" strokeWidth="1.5" />
              
              {/* Receding brick markers left wall */}
              <line x1="0" y1="35" x2="90" y2="60" stroke="#1c1917" strokeWidth="0.5" />
              <line x1="0" y1="75" x2="90" y2="82" stroke="#1c1917" strokeWidth="0.5" />
              <line x1="0" y1="125" x2="90" y2="110" stroke="#1c1917" strokeWidth="0.5" />

              {/* Right Wall */}
              <polygon points="300,0 210,48 210,132 300,180" fill="url(#wallShadeR)" />
              <line x1="210" y1="48" x2="210" y2="132" stroke="#292524" strokeWidth="1.5" />
              <line x1="300" y1="35" x2="210" y2="60" stroke="#1c1917" strokeWidth="0.5" />
              <line x1="300" y1="125" x2="210" y2="110" stroke="#1c1917" strokeWidth="0.5" />

              {/* End corridor metal sliding security door */}
              <rect x="91" y="49" width="118" height="82" fill="#121214" />
              <line x1="150" y1="49" x2="150" y2="131" stroke="#374151" strokeWidth="1" />
              {/* Horiz line plates */}
              <line x1="91" y1="70" x2="209" y2="70" stroke="#1f2937" strokeWidth="0.5" />
              <line x1="91" y1="95" x2="209" y2="95" stroke="#1f2937" strokeWidth="0.5" />

              {/* Receding checkerboard floor columns */}
              <polygon points="90,132 210,132 300,180 0,180" fill="#100f0e" />
              {/* 3D floor tiles layout lines projection */}
              <line x1="90" y1="132" x2="0" y2="180" stroke="#2e2a24" strokeWidth="1.5" />
              <line x1="120" y1="132" x2="55" y2="180" stroke="#2e2a24" strokeWidth="1" />
              <line x1="150" y1="132" x2="150" y2="180" stroke="#2e2a24" strokeWidth="1.5" />
              <line x1="180" y1="132" x2="245" y2="180" stroke="#2e2a24" strokeWidth="1" />
              <line x1="210" y1="132" x2="300" y2="180" stroke="#2e2a24" strokeWidth="1.5" />
              {/* Horizontal grid rows */}
              <line x1="68" y1="144" x2="232" y2="144" stroke="#2e2a24" strokeWidth="1" />
              <line x1="45" y1="156" x2="255" y2="156" stroke="#2e2a24" strokeWidth="1" />
              <line x1="20" y1="168" x2="280" y2="168" stroke="#2e2a24" strokeWidth="1" />
            </svg>

            {/* Glowing neon stars "LET'S PARTY" poster dangling wireframe wrapper */}
            <div className="absolute top-14 right-2 w-14 h-16 bg-zinc-950/60 border border-zinc-800 p-1 flex flex-col justify-between items-center rotate-3 opacity-80 shadow-lg">
              <span className="text-[14px] text-green-500 animate-pulse font-extrabold">★</span>
              <span className="text-[6px] text-zinc-400 font-bold whitespace-nowrap text-center scale-90">LET'S PARTY</span>
              <span className="text-[7px] text-yellow-500 animate-ping">★</span>
            </div>

            {/* Vintage paper human doll chain across corridor ceiling */}
            <div className="absolute top-6 inset-x-12 h-4 opacity-55 flex justify-around pointer-events-none">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="w-5 h-5 border-l border-r border-zinc-700 rounded-b-md bg-stone-900 flex items-center justify-center text-[7px] text-zinc-500">
                  웃
                </div>
              ))}
            </div>

            {/* Flickering wall fluorescent neon light */}
            <div className="absolute top-1 left-24 right-24 h-1 bg-cyan-700/60 animate-pulse border-b border-cyan-400/30" />

            {/* Creeping animatronics loomed depth-wise in West Corridor */}
            {hasAny ? (
              <div className="absolute inset-x-0 bottom-6 flex justify-center items-end gap-3 z-20">
                {hasDreadbear && (
                  <div className="scale-90 animate-pulse">
                    <DreadbearSVG className="w-24 h-24 md:w-28 md:h-28" />
                  </div>
                )}
                {hasKunti && (
                  <div className="scale-75 translate-x-3 animate-[pulse_1s_infinite]">
                    <KuntilanakSVG className="w-20 h-24 md:w-22 md:h-28" />
                  </div>
                )}
              </div>
            ) : (
              // Empty corridor fog/mist overlay
              <div className="absolute bottom-6 inset-x-0 h-10 bg-gradient-to-t from-zinc-950/60 to-transparent pointer-events-none" />
            )}

            <div className="absolute top-12 left-12 text-[9px] text-zinc-500 uppercase tracking-widest bg-black/40 px-1 border border-zinc-900">
              HALL_WEST_B
            </div>
          </div>
        );
      }
      
      case 'CAM_03': {
        const hasKunti = localThreats.some((t) => t.id === 'kuntilanak');
        const hasDreadbear = localThreats.some((t) => t.id === 'dreadbear');
        const hasAny = localThreats.length > 0;
        
        return (
          <div id="room-backstage-kitchen" className="w-full h-full min-h-[280px] md:min-h-[350px] bg-neutral-950 relative overflow-hidden flex flex-col justify-end border-2 border-zinc-900">
            {/* Dark kitchen/supply closet concrete walls */}
            <div className="absolute inset-0 bg-stone-950 opacity-40" />

            {/* Low exposure checkerboard floor patterns */}
            <div className="absolute bottom-0 inset-x-0 h-1/3 bg-stone-900 border-t border-zinc-800 grid grid-cols-8 grid-rows-3 gap-[1px] p-0.5 pointer-events-none">
              {Array.from({ length: 24 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`w-full h-full ${
                    (Math.floor(idx / 8) + idx) % 2 === 0 ? 'bg-zinc-950' : 'bg-stone-850'
                  }`}
                />
              ))}
            </div>

            {/* Backstage storage shelves stacked with spare animatronic heads & copper wire loops */}
            <div className="absolute left-4 top-14 bottom-10 w-24 border border-zinc-800/40 bg-zinc-950/70 p-1 flex flex-col gap-2 rounded-none z-10 shadow-lg">
              <div className="h-5 border-b border-zinc-800/50 flex justify-between items-center px-1 text-[8px] text-zinc-500">
                <span>SHELF A</span>
                <span>[X]</span>
              </div>
              
              {/* Spare parts items drawn schematically */}
              <div className="flex-1 flex flex-col justify-around py-1">
                {/* Spare bear skull */}
                <div className="flex justify-center items-center opacity-40">
                  <span className="text-lg">🐻</span>
                  <span className="text-[6px] text-zinc-600 ml-1">#02</span>
                </div>
                {/* Hanging wire coil */}
                <div className="w-8 h-8 rounded-full border-2 border-dashed border-zinc-700/60 mx-auto opacity-35" />
                {/* Pots and pans */}
                <div className="flex justify-center gap-1 opacity-25">
                  <span className="text-xs">🍳</span>
                  <span className="text-xs">🥘</span>
                </div>
              </div>
            </div>

            {/* Labeled "EMPLOYEES ONLY" background locked steel door */}
            <div className="absolute right-8 top-12 bottom-10 w-20 bg-zinc-900/80 border-2 border-zinc-850 justify-between flex flex-col items-center p-1.5 rounded-none shadow-inner">
              <div className="text-[5px] text-center font-bold text-red-700 bg-red-950/20 border border-red-950 px-1 py-0.5 uppercase tracking-wide leading-none mt-1 shadow">
                EMPLOYEES ONLY
              </div>
              <div className="w-1.5 h-3 bg-zinc-800 border border-zinc-700 self-start ml-2 mb-8" />
            </div>

            {/* Spooky audio indicators because camera is analog and highly prone to static noise */}
            <div className="absolute top-12 left-1/3 right-1/3 h-12 flex flex-col items-center justify-center bg-black/50 border border-yellow-800/25 px-2 pointer-events-none z-20 animate-pulse">
              <div className="flex items-center gap-1 text-[8px] text-yellow-600 font-bold tracking-widest leading-none">
                <Volume2 className="w-3.5 h-3.5 animate-bounce" />
                MIC STAT: ACTIVE
              </div>
              <div className="flex justify-center items-end gap-1 mt-1.5 h-3 w-full">
                <span className="w-1 bg-yellow-600/60 animate-[pulse_0.4s_infinite_0.1s] rounded-t" style={{ height: '70%' }} />
                <span className="w-1 bg-yellow-600/60 animate-[pulse_0.6s_infinite_0s] rounded-t" style={{ height: '30%' }} />
                <span className="w-1 bg-yellow-600/60 animate-[pulse_0.8s_infinite_0.4s] rounded-t" style={{ height: '90%' }} />
                <span className="w-1 bg-yellow-600/60 animate-[pulse_0.5s_infinite_0.2s] rounded-t" style={{ height: '40%' }} />
              </div>
            </div>

            {/* Animatronics sitting / creeping inside backstage kitchen */}
            {hasAny ? (
              <div className="absolute inset-x-0 bottom-6 flex justify-center items-end gap-4 z-25">
                {hasKunti && (
                  <div className="animate-[pulse_1.5s_infinite] scale-95 drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]">
                    <KuntilanakSVG className="w-24 h-28 md:w-28 md:h-32" />
                  </div>
                )}
                {hasDreadbear && (
                  <div className="animate-pulse scale-90 translate-x-4 opacity-50">
                    <DreadbearSVG className="w-22 h-24 md:w-26 md:h-28" />
                  </div>
                )}
              </div>
            ) : (
              // Empty shadow details
              <div className="absolute bottom-6 left-1/2 -ml-2 text-[8px] text-zinc-700 tracking-wider">
                [EMPTY_BAY]
              </div>
            )}

            {/* Overlaid static noise (Since Kitchen is mostly glitch visual) */}
            <div
              className="absolute inset-0 pointer-events-none z-30 opacity-40 mix-blend-color-dodge"
              style={{
                backgroundImage: 'repeating-linear-gradient(45deg, #111, #111 2px, transparent 2px, transparent 4px)',
                animation: 'flicker 0.08s infinite',
              }}
            />

            <div className="absolute top-12 left-12 text-[9px] text-zinc-500 uppercase tracking-widest bg-black/40 px-1 border border-zinc-900">
              KITCHEN_MUTE_C
            </div>
          </div>
        );
      }
      
      case 'CAM_04': {
        const hasPocong = localThreats.some((t) => t.id === 'pocong');
        
        return (
          <div id="room-left-vent" className="w-full h-full min-h-[280px] md:min-h-[350px] bg-zinc-950 relative overflow-hidden flex flex-col justify-end border-2 border-zinc-900">
            {/* Green Night-Vision Tint overlay */}
            <div className="absolute inset-x-0 inset-y-0 bg-green-950/20 mix-blend-color pointer-events-none z-20" />
            
            {/* Circular Steel Vent Conduit perspective layout */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 300 180" preserveAspectRatio="none">
              {/* Outer tube ring */}
              <circle cx="150" cy="90" r="130" fill="none" stroke="#22c55e" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
              {/* Inner concentric conduit tube lines */}
              <circle cx="150" cy="90" r="90" fill="#14532d" fillOpacity="0.08" stroke="#15803d" strokeWidth="2" opacity="0.4" />
              <circle cx="150" cy="90" r="60" fill="#14532d" fillOpacity="0.12" stroke="#166534" strokeWidth="1.5" opacity="0.5" />
              <circle cx="150" cy="90" r="35" fill="#14532d" fillOpacity="0.2" stroke="#15803d" strokeWidth="1" opacity="0.6" />
              
              {/* Sector panel lines & rivets */}
              <line x1="150" y1="0" x2="150" y2="180" stroke="#166534" strokeWidth="1" opacity="0.3" />
              <line x1="0" y1="90" x2="300" y2="90" stroke="#166534" strokeWidth="1" opacity="0.3" />
              <line x1="43" y1="28" x2="257" y2="152" stroke="#14532d" strokeWidth="0.8" opacity="0.25" />
              <line x1="257" y1="28" x2="43" y2="152" stroke="#14532d" strokeWidth="0.8" opacity="0.25" />

              {/* Rivet pins */}
              <circle cx="150" cy="10" r="1.5" fill="#22c55e" opacity="0.6" />
              <circle cx="150" cy="170" r="1.5" fill="#22c55e" opacity="0.6" />
              <circle cx="10" cy="90" r="1.5" fill="#22c55e" opacity="0.6" />
              <circle cx="290" cy="90" r="1.5" fill="#22c55e" opacity="0.6" />
            </svg>

            {/* Industrial exhaust ventilation extraction fan spinning in background */}
            <div className="absolute top-[68px] left-[128px] w-11 h-11 bg-zinc-950 border border-green-800 rounded-full flex items-center justify-center">
              <RefreshCw className="w-8 h-8 text-green-700/60 animate-spin" style={{ animationDuration: '3s' }} />
            </div>

            {/* Cobwebs and iron debris along corners */}
            <div className="absolute top-8 left-8 text-xl text-green-800/40 pointer-events-none select-none">
              🕸
            </div>
            <div className="absolute top-10 right-10 text-xl text-green-800/40 pointer-events-none select-none">
              🕸
            </div>

            {/* Pocong placement in Left Shaft */}
            {hasPocong ? (
              <div className="absolute inset-x-0 bottom-2 flex justify-center items-end z-25 animate-[pulse_2s_infinite]">
                <PocongSVG className="w-22 h-28 md:w-24 md:h-32" />
              </div>
            ) : (
              // Empty pipe glow reflection
              <div className="absolute bottom-6 left-1/2 -ml-6 w-12 h-2.5 bg-green-900/10 border-t border-green-800/20 rounded-full blur-sm pointer-events-none" />
            )}

            <div className="absolute top-12 left-12 text-[9px] text-green-600 uppercase tracking-widest bg-black/40 px-1 border border-green-950">
              VENT_LEFT_NV
            </div>
          </div>
        );
      }
      
      case 'CAM_05': {
        const hasScreechy = localThreats.some((t) => t.id === 'screechy');
        
        return (
          <div id="room-right-vent" className="w-full h-full min-h-[280px] md:min-h-[350px] bg-stone-950 relative overflow-hidden flex flex-col justify-end border-2 border-zinc-900">
            {/* Square mechanical air duct structure lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 300 180" preserveAspectRatio="none">
              <defs>
                <linearGradient id="ventFloorG" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#020617" />
                </linearGradient>
              </defs>

              {/* Concentric squares receding perspective framing */}
              <rect x="0" y="0" width="300" height="180" fill="none" stroke="#2a2524" strokeWidth="2" opacity="0.4" />
              <rect x="30" y="18" width="240" height="144" fill="none" stroke="#2e2a24" strokeWidth="1.5" opacity="0.5" />
              <rect x="70" y="42" width="160" height="96" fill="none" stroke="#262524" strokeWidth="1.2" opacity="0.6" />
              <rect x="110" y="66" width="80" height="48" fill="#100d0c" stroke="#1f2937" strokeWidth="1" />

              {/* Perspective connecting lines corner grid columns */}
              <line x1="0" y1="0" x2="110" y2="66" stroke="#44403c" strokeWidth="1.5" />
              <line x1="300" y1="0" x2="190" y2="66" stroke="#44403c" strokeWidth="1.5" />
              <line x1="0" y1="180" x2="110" y2="114" stroke="#44403c" strokeWidth="1.5" />
              <line x1="300" y1="180" x2="190" y2="114" stroke="#44403c" strokeWidth="1.5" />
            </svg>

            {/* Orange hazard stripe decals on ceiling and left borders */}
            <div className="absolute top-[18px] left-[32px] right-[32px] h-2.5 opacity-30 pointer-events-none bg-repeating-linear-gradient"
                 style={{
                   backgroundImage: 'repeating-linear-gradient(-55deg, #eab308, #eab308 6px, #000 6px, #000 12px)'
                 }}
            />

            {/* Exposed dripping copper cables, conduits and wiring bundle */}
            <div className="absolute right-12 top-10 bottom-12 w-3.5 flex flex-col justify-between opacity-55 pointer-events-none">
              <div className="w-1 h-20 bg-amber-800 border-r border-amber-950 rounded" />
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-[pulse_1.5s_infinite]" />
            </div>
            
            <div className="absolute left-10 top-20 w-1 flex flex-col gap-4 opacity-40">
              <span className="w-1.5 h-20 bg-zinc-700 rounded-full" />
              <span className="w-1.5 h-10 bg-zinc-700 rounded-full" />
            </div>

            {/* Cybernetic warning neon lamp casting cyan light overlay */}
            <div className="absolute top-12 right-20 w-3 h-3 bg-cyan-500/30 border border-cyan-400 rounded-full animate-ping pointer-events-none" />
            <div className="absolute top-12 right-20 w-2.5 h-2.5 bg-cyan-500 border border-cyan-300 rounded-full pointer-events-none" />

            {/* Screechy placement perched in the right pipe corridor */}
            {hasScreechy ? (
              <div className="absolute inset-x-0 bottom-4 flex justify-center items-end z-25 animate-[bounce_2s_infinite_alternate]">
                <ScreechySVG className="w-22 h-26 md:w-24 md:h-28" />
              </div>
            ) : (
              // Empty vent description
              <div className="absolute bottom-6 left-1/2 -ml-3 text-[8px] text-zinc-700 tracking-widest">
                [SEC_D_5]
              </div>
            )}

            <div className="absolute top-12 left-12 text-[9px] text-zinc-500 uppercase tracking-widest bg-black/40 px-1 border border-zinc-900">
              VENT_RIGHT_C
            </div>
          </div>
        );
      }
      
      default:
        return (
          <div className="text-center z-20 pointer-events-none text-zinc-600 flex flex-col items-center">
            <EyeOff className="w-10 h-10 mb-2 opacity-30" />
            <span className="text-[10px] tracking-widest uppercase">TIDAK ADA AKTIVITAS TERDETEKSI</span>
          </div>
        );
    }
  };

  return (
    <div id="camera-monitor-panel" className="flex flex-col xl:flex-row gap-4 bg-zinc-950 p-4 border-2 border-zinc-800 rounded-none font-mono text-xs text-zinc-300 relative shadow-2xl">
      {/* Glitch Overlay for whole feed */}
      <div className="absolute top-0 left-0 w-full h-1 bg-red-600/10 pointer-events-none animate-pulse" />

      {/* Main CCTV Feed (Left side on big screens) */}
      <div className="flex-1 bg-black border border-zinc-700 min-h-[300px] md:min-h-[440px] relative flex flex-col justify-between p-4 overflow-hidden select-none">
        
        {/* Dynamic Static Glitch Screen */}
        <div 
          className="absolute inset-0 pointer-events-none z-10 opacity-15 mix-blend-screen"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, #fff, #fff 1px, transparent 1px, transparent 3px)`,
            animation: 'flicker 0.15s infinite',
          }}
        />
        
        {/* Cam Active Label / Static Watermark */}
        <div className="flex justify-between items-start z-25">
          <div className="bg-red-950/80 border border-red-800 text-red-500 px-3 py-1.5 flex items-center gap-2 animate-pulse uppercase tracking-wider font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 block animate-ping" />
            LIVE FEED: {currentCam.id}
          </div>
          <div className="text-right text-zinc-400 font-mono text-[10px] leading-tight bg-zinc-950/50 p-1.5 border border-zinc-800">
            <div>CAM SEC_00{currentCam.id.slice(-2)}</div>
            <div>FPS: 15.0 // DECAY_RAW</div>
            <div>STATUS: ONLINE</div>
          </div>
        </div>

        {/* Visualizer Frame Center (Beautifully immersive rooms & SVGs render here) */}
        <div className="flex-1 flex items-center justify-center p-2 relative">
          <div className="w-full h-full relative border border-dashed border-zinc-800 bg-zinc-950/40 rounded flex items-center justify-center">
            {renderCCTVIChamber()}
          </div>
        </div>

        {/* Cam description footer banner */}
        <div className="z-25 border-t border-zinc-800 pt-2.5 flex items-center justify-between bg-zinc-950/80 -mx-4 -mb-4 p-4">
          <div className="flex gap-2 items-center">
            <Camera className="w-4 h-4 text-zinc-400 animate-pulse" />
            <div>
              <div className="text-zinc-200 font-bold text-[11px]">{currentCam.name}</div>
              <div className="text-zinc-500 text-[9px] w-72 md:w-96 truncate">{currentCam.description}</div>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[9px] text-zinc-400 bg-zinc-900 border border-zinc-800 px-1 py-0.5">
              POWER CONSUMPTION: -{0.4}% / s
            </span>
          </div>
        </div>
      </div>

      {/* CCTV Navigation Hub & Map Layout (Right side) */}
      <div className="w-full xl:w-72 flex flex-col justify-between gap-4">
        
        {/* Selector Grid */}
        <div className="bg-zinc-900/60 p-3 border border-zinc-800 rounded-none">
          <h3 className="text-yellow-500 font-bold text-[10px] tracking-widest mb-2.5 uppercase border-b border-zinc-800 pb-1 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" />
            CCTV CHANNELS
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {CAMERAS.map((cam) => {
              const isActive = cam.id === activeCameraId;
              const hasThreat = animatronics.some((a) => a.location === cam.id);
              
              return (
                <button
                  id={`btn-cam-${cam.id.toLowerCase()}`}
                  key={cam.id}
                  onClick={() => onChangeCamera(cam.id)}
                  className={`p-2.5 border text-left font-mono text-[10px] leading-tight transition-all relative flex flex-col justify-between cursor-pointer ${
                    isActive
                      ? 'bg-yellow-950/40 border-yellow-500 text-yellow-400 font-bold shadow-[0_0_10px_rgba(234,179,8,0.25)]'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1">
                    {cam.id}
                    {hasThreat && (
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block animate-ping" />
                    )}
                  </div>
                  <div className="text-[8px] text-zinc-500 uppercase mt-0.5 truncate">{cam.name.split(' (')[0]}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Map Layout Vector Graphic */}
        <div className="bg-zinc-900/60 p-3 border border-zinc-800 rounded-none relative">
          <h3 className="text-zinc-400 font-bold text-[10px] tracking-widest mb-2.5 uppercase border-b border-zinc-800 pb-1">
            FACILITY FLOOR MAP
          </h3>

          <div className="w-full h-44 bg-zinc-950 border border-zinc-800 rounded-none relative overflow-hidden flex items-center justify-center">
            {/* Outline map shapes */}
            <div className="absolute inset-x-8 top-10 bottom-10 border border-zinc-800 pointer-events-none" />
            <div className="absolute inset-x-12 top-4 bottom-4 border border-zinc-800 pointer-events-none" />
            <div className="absolute inset-y-12 left-1/3 right-1/3 border border-zinc-800 pointer-events-none" />

            {/* Office Spot center bottom */}
            <div className="absolute bottom-4 left-1/2 -ml-6 w-12 h-8 bg-zinc-900 border-2 border-green-800 rounded-none flex items-center justify-center font-bold text-[8px] text-green-500 animate-pulse">
              OFFICE
            </div>

            {/* Render camera marker pins on map */}
            {CAMERAS.map((cam) => {
              const pos = camPositions[cam.id] || { top: '50%', left: '50%' };
              const isActive = cam.id === activeCameraId;
              const hasAnimatronic = animatronics.some((a) => a.location === cam.id);

              return (
                <button
                  id={`map-pin-${cam.id.toLowerCase()}`}
                  key={cam.id}
                  onClick={() => onChangeCamera(cam.id)}
                  style={{ top: pos.top, left: pos.left }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-1 py-0.5 rounded text-[8px] font-mono font-bold border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-yellow-500 text-black border-yellow-400 scale-110'
                      : hasAnimatronic
                      ? 'bg-red-950 text-red-500 border-red-700 animate-pulse'
                      : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:bg-zinc-800'
                  }`}
                >
                  {cam.id.slice(-2)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Security Alert Feed box */}
        <div className="bg-red-950/20 border border-red-900/50 p-3 text-[10px] text-red-400 font-mono flex gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <div>
            <div className="font-bold uppercase leading-tight">PERINGATAN MONITOR</div>
            <p className="text-zinc-400 leading-tight mt-0.5">
              Matikan panel kamera untuk menghemat konsumsi daya 4x lipat. Jangan biarkan pintu mengunci jika koridor kosong!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
