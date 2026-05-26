/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, ShieldAlert, Zap, Sun, DoorClosed, AlertTriangle, AlertOctagon, RotateCw, Compass } from 'lucide-react';
import { Animatronic } from '../types';

// --- Local compact graphic SVGs for character silhouettes ---

// Dreadbear peering menacingly into the left window
const OfficeDreadbearSVG = () => (
  <svg viewBox="0 0 100 100" className="w-24 h-24 filter drop-shadow-[0_0_12px_rgba(234,88,12,0.6)] animate-[pulse_1s_infinite_ease-in-out]">
    {/* Body */}
    <rect x="25" y="55" width="50" height="42" rx="10" fill="#2d1502" stroke="#1c0d02" strokeWidth="2" />
    {/* Head */}
    <rect x="28" y="16" width="44" height="34" rx="12" fill="#3b1d04" stroke="#1c0d02" strokeWidth="2" />
    <circle cx="28" cy="16" r="8" fill="#1c0d02" />
    <circle cx="72" cy="16" r="8" fill="#1c0d02" />
    {/* Top Hat */}
    <rect x="36" y="8" width="28" height="4" fill="#02040a" />
    <rect x="42" y="2" width="16" height="8" fill="#02040a" />
    {/* Snout with sharp teeth */}
    <rect x="38" y="34" width="24" height="12" rx="5" fill="#ca8a04" opacity="0.3" stroke="#2d1502" />
    <path d="M 38 44 L 62 44 M 42 44 L 42 46 M 46 44 L 46 46 M 50 44 L 50 46 M 54 44 L 54 46" stroke="#cbd5e1" strokeWidth="1.5" />
    {/* Dreadful glowing orange eyes */}
    <circle cx="41" cy="27" r="4" fill="#f97316" />
    <circle cx="41" cy="27" r="1.5" fill="#fff" />
    <circle cx="59" cy="27" r="4" fill="#f97316" />
    <circle cx="59" cy="27" r="1.5" fill="#fff" />
  </svg>
);

// Kuntilanak floating in the right hallway window frame
const OfficeKuntilanakSVG = () => (
  <svg viewBox="0 0 100 100" className="w-24 h-24 filter drop-shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-[bounce_2s_infinite_alternate_ease-in-out]">
    {/* White Ragged shroud dress drapes */}
    <path d="M 40 32 L 18 96 L 82 96 L 60 32 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <path d="M 18 96 Q 30 88 50 96 Q 70 88 82 96 Z" fill="#7f1d1d" />
    {/* Face and long black hair cascading forward */}
    <circle cx="50" cy="22" r="10" fill="#e2e8f0" />
    {/* Hanging hair blocks covering eyes */}
    <path d="M 41 14 C 41 38 34 70 32 85" stroke="#090d16" strokeWidth="3" fill="none" />
    <path d="M 59 14 C 59 38 66 70 68 85" stroke="#090d16" strokeWidth="3" fill="none" />
    <path d="M 50 12 C 50 38 48 62 50 90" stroke="#020617" strokeWidth="3.5" fill="none" />
    {/* Pinpoint red hollow eyes */}
    <circle cx="46" cy="22" r="1.5" fill="#ef4444" />
    <circle cx="54" cy="22" r="1.5" fill="#ef4444" />
  </svg>
);

interface OfficeProps {
  isLeftDoorClosed: boolean;
  isRightDoorClosed: boolean;
  isVentGateClosed: boolean;
  isLeftLightOn: boolean;
  isRightLightOn: boolean;
  powerRemaining: number;
  powerUsage: number; // 1 to 5 units
  animatronics: Animatronic[];
  onToggleLeftDoor: () => void;
  onToggleRightDoor: () => void;
  onToggleVentGate: () => void;
  onToggleLeftLight: (on: boolean) => void;
  onToggleRightLight: (on: boolean) => void;
}

export default function Office({
  isLeftDoorClosed,
  isRightDoorClosed,
  isVentGateClosed,
  isLeftLightOn,
  isRightLightOn,
  powerRemaining,
  powerUsage,
  animatronics,
  onToggleLeftDoor,
  onToggleRightDoor,
  onToggleVentGate,
  onToggleLeftLight,
  onToggleRightLight,
}: OfficeProps) {
  
  // Detect proximity threats at immediate office entranceways
  const isDreadbearAtLeftDoor = animatronics.some((a) => a.id === 'dreadbear' && a.location === 'DOOR_LEFT');
  const isKuntiAtRightDoor = animatronics.some((a) => a.id === 'kuntilanak' && a.location === 'DOOR_RIGHT');
  const isPocongAtVentGate = animatronics.some((a) => a.id === 'pocong' && a.location === 'VENT_GATE');

  return (
    <div id="office-viewport" className="relative bg-[#0d0d0f] border-4 border-[#1c1917] rounded-none p-4 lg:p-6 text-zinc-300 font-mono overflow-hidden shadow-2xl flex flex-col gap-6">
      
      {/* 1. CINEMATIC GRAPHIC VIEWPORT (The Visual Places) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-64 md:h-72 w-full relative z-10 border border-zinc-800 bg-[#060608]">
        
        {/* === A. LEFT DOORWAY WATCH WINDOW === */}
        <div className="relative border-r border-zinc-900 bg-[#030304] overflow-hidden flex flex-col justify-end group">
          {/* Senter Flashlight Cone (Projects when left light is on and door is OPEN) */}
          {isLeftLightOn && !isLeftDoorClosed && (
            <div
              className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-r from-yellow-300/25 via-yellow-600/10 to-transparent"
              style={{ mixBlendMode: 'screen' }}
            />
          )}

          {/* Receding Hallway Background representation */}
          <div className="absolute inset-0 flex items-center justify-center opacity-25">
            <svg className="w-full h-full stroke-zinc-800" viewBox="0 0 100 100" fill="none">
              <polygon points="0,0 35,35 35,65 0,100" />
              <line x1="35" y1="35" x2="100" y2="35" />
              <line x1="35" y1="65" x2="100" y2="65" />
            </svg>
          </div>

          <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 bg-black/60 px-2 py-0.5 border border-zinc-800 text-[9px]">
            <span className={`w-1.5 h-1.5 rounded-full ${isLeftLightOn ? 'bg-yellow-500 animate-ping' : 'bg-zinc-700'}`} />
            WEST WINDOW (GRIZZ_BAY)
          </div>

          {/* Show the scary physical intruder or empty corridor feedback */}
          <div className="flex-1 flex items-center justify-center relative pb-8">
            {isLeftLightOn ? (
              isDreadbearAtLeftDoor ? (
                /* Dreadbear looms outside the glass! */
                <div className="z-10 bg-yellow-950/20 px-3 py-2 border border-orange-500/30 flex flex-col items-center justify-center gap-1">
                  <span className="text-[7px] text-orange-500 font-bold tracking-widest uppercase mb-1">ANOMALI DETECTED</span>
                  <OfficeDreadbearSVG />
                </div>
              ) : (
                /* Empty lit hallway */
                <span className="text-[10px] text-yellow-600 font-bold opacity-70 border border-yellow-900/30 px-2 py-1 bg-yellow-950/10">
                  LALUAN BERANGIN (KOSONG)
                </span>
              )
            ) : (
              /* Pitch black shadows */
              <div className="text-center opacity-40 select-none">
                <span className="text-[8px] text-zinc-600 uppercase">GELAP (SENTER OFF)</span>
              </div>
            )}
          </div>

          {/* Heavy Steel Sliding Metal Gate Shutter (Rolls down when locked!) */}
          <div
            className={`absolute inset-x-0 top-0 bg-gradient-to-b from-stone-800 via-stone-900 to-stone-950 border-b-8 border-yellow-600/60 flex flex-col justify-end p-2 transition-all duration-300 select-none ease-in-out z-20 ${
              isLeftDoorClosed ? 'h-full opacity-100' : 'h-0 opacity-0 pointer-events-none'
            }`}
          >
            {isLeftDoorClosed && (
              <div className="text-center pb-2 w-full">
                <div className="text-[9px] text-green-500 font-bold uppercase tracking-wider bg-black/80 py-1 px-2 border border-green-800 inline-block animate-pulse">
                  SLIDING SHUTTER LOCKED
                </div>
                <div className="flex justify-around mt-4">
                  <div className="w-1.5 h-10 bg-stone-700 border-l border-zinc-900" />
                  <div className="w-1.5 h-10 bg-stone-700 border-l border-zinc-900" />
                  <div className="w-1.5 h-10 bg-stone-700 border-l border-zinc-900" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* === B. MIDDLE WALL POSTERS & ROTATING FAN === */}
        <div className="relative bg-[#09080a] p-4 flex flex-col justify-between items-center bg-radial-gradient">
          {/* Wall texture / Creepy kids drawing */}
          <div className="absolute top-2 left-2 text-[8px] text-zinc-600 border border-zinc-900 px-1 py-0.5 pointer-events-none uppercase">
            SEC_OFFICE_01
          </div>

          {/* Creepy poster "CELEBRATE!" or clock face */}
          <div className="absolute right-3 top-3 bg-zinc-950 border border-zinc-800 p-1.5 text-[8px] flex flex-col items-center rotate-3 opacity-70">
            <span className="text-red-500 font-extrabold uppercase scale-90">AWASI!</span>
            <div className="w-6 h-6 rounded-full border border-red-800 flex items-center justify-center text-[7px] text-zinc-500 mt-1 font-sans">
              ⊙
            </div>
          </div>

          {/* Heavy Desk Osilator Fan (Rotates super fast!) */}
          <div className="flex-1 flex flex-col justify-center items-center py-2 mt-4">
            <div className="w-24 h-24 rounded-full border-4 border-[#292524] p-1 bg-neutral-900/90 shadow-[0_0_20px_rgba(0,0,0,0.8)] flex items-center justify-center relative z-10 group-hover:scale-105 transition-all">
              {/* Spinning Blades */}
              <RotateCw className="w-14 h-14 text-stone-600 animate-[spin_0.35s_infinite_linear]" />
              {/* Centered nose cap */}
              <div className="absolute w-4 h-4 rounded-full bg-zinc-400 border border-zinc-700" />
              {/* Safety outer grid spokes mock */}
              <div className="absolute inset-0 rounded-full border border-dashed border-zinc-800/40 pointer-events-none" />
            </div>
            <span className="text-[10px] text-amber-500 uppercase font-extrabold tracking-widest mt-2 px-1 bg-black border border-zinc-900">
              KIPAS ANGIN COLD
            </span>
          </div>

          {/* Ventilation warning layout */}
          <div className="w-full">
            {isPocongAtVentGate ? (
              <div className="bg-red-950/85 border-2 border-red-700 text-red-400 text-[9px] p-2 text-center animate-pulse rounded-none font-bold uppercase flex items-center justify-center gap-1.5 z-10 shadow-lg">
                <AlertOctagon className="w-4 h-4 text-red-500 animate-ping" />
                POCI MENELUSURI VENT KIRI!
              </div>
            ) : isVentGateClosed ? (
              <div className="bg-purple-950/40 border border-purple-800 text-purple-400 text-[8px] p-1.5 text-center rounded-none font-bold uppercase">
                PAGAR KAWAT VENT TERKUNCI
              </div>
            ) : (
              <div className="text-[8px] text-zinc-600 text-center uppercase tracking-wide">
                Sirkuasi Vent Utara: Ambil Udara
              </div>
            )}
          </div>
        </div>

        {/* === C. RIGHT DOORWAY WATCH WINDOW === */}
        <div className="relative border-l border-zinc-900 bg-[#030304] overflow-hidden flex flex-col justify-end group">
          {/* Senter Flashlight Cone (Projects when right light is on and door is OPEN) */}
          {isRightLightOn && !isRightDoorClosed && (
            <div
              className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-l from-yellow-300/25 via-yellow-600/10 to-transparent"
              style={{ mixBlendMode: 'screen' }}
            />
          )}

          {/* Receding Hallway Background representation */}
          <div className="absolute inset-0 flex items-center justify-center opacity-25">
            <svg className="w-full h-full stroke-zinc-800" viewBox="0 0 100 100" fill="none">
              <polygon points="100,0 65,35 65,65 100,100" />
              <line x1="65" y1="35" x2="0" y2="35" />
              <line x1="65" y1="65" x2="0" y2="65" />
            </svg>
          </div>

          <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-black/60 px-2 py-0.5 border border-zinc-800 text-[9px]">
            <span className={`w-1.5 h-1.5 rounded-full ${isRightLightOn ? 'bg-yellow-500 animate-ping' : 'bg-zinc-700'}`} />
            EAST WINDOW (KUNTI_BAY)
          </div>

          {/* Show the scary physical intruder or empty corridor feedback */}
          <div className="flex-1 flex items-center justify-center relative pb-8">
            {isRightLightOn ? (
              isKuntiAtRightDoor ? (
                /* Kuntilanak looms outside the glass! */
                <div className="z-10 bg-yellow-950/20 px-3 py-2 border border-red-500/30 flex flex-col items-center justify-center gap-1">
                  <span className="text-[7px] text-red-500 font-bold tracking-widest uppercase mb-1">ANOMALI DETECTED</span>
                  <OfficeKuntilanakSVG />
                </div>
              ) : (
                /* Empty lit hallway */
                <span className="text-[10px] text-yellow-600 font-bold opacity-70 border border-yellow-900/30 px-2 py-1 bg-yellow-950/10">
                  LALUAN BERANGIN (KOSONG)
                </span>
              )
            ) : (
              /* Pitch black shadows */
              <div className="text-center opacity-40 select-none">
                <span className="text-[8px] text-zinc-600 uppercase">GELAP (SENTER OFF)</span>
              </div>
            )}
          </div>

          {/* Heavy Steel Sliding Metal Gate Shutter (Rolls down when locked!) */}
          <div
            className={`absolute inset-x-0 top-0 bg-gradient-to-b from-stone-800 via-stone-900 to-stone-950 border-b-8 border-yellow-600/60 flex flex-col justify-end p-2 transition-all duration-300 select-none ease-in-out z-20 ${
              isRightDoorClosed ? 'h-full opacity-100' : 'h-0 opacity-0 pointer-events-none'
            }`}
          >
            {isRightDoorClosed && (
              <div className="text-center pb-2 w-full">
                <div className="text-[9px] text-green-500 font-bold uppercase tracking-wider bg-black/80 py-1 px-2 border border-green-800 inline-block animate-pulse">
                  SLIDING SHUTTER LOCKED
                </div>
                <div className="flex justify-around mt-4">
                  <div className="w-1.5 h-10 bg-stone-700 border-l border-zinc-900" />
                  <div className="w-1.5 h-10 bg-stone-700 border-l border-zinc-900" />
                  <div className="w-1.5 h-10 bg-stone-700 border-l border-zinc-900" />
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* 2. SECURITY OFFICE DASHBOARD / TACTILE CONTROLS (Manual widgets & toggle buttons) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 pt-2 border-t border-zinc-800/60">
        
        {/* LEFT BAR SYSTEM BUTTONS */}
        <div className="bg-zinc-900/30 p-3.5 border border-zinc-800/80 rounded-none flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <span className="text-[10px] text-zinc-400 font-bold tracking-wider">WEST PORT KEYS</span>
              <span className={`px-1.5 py-0.5 text-[8.5px] font-bold ${isLeftDoorClosed ? 'bg-green-950 border border-green-700 text-green-400' : 'bg-red-950 border border-red-700 text-red-500 animate-pulse'}`}>
                {isLeftDoorClosed ? 'LOCKED' : 'OPEN'}
              </span>
            </div>
            
            <p className="text-[9.5px] text-zinc-500 leading-normal mb-4">
              Pintu baja berat menyerap 1 bar daya saat ditutup. Gunakan tombol SENTER untuk mendeteksi bayangan Dreadbear terlebih dahulu!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              id="btn-toggle-left-door"
              onClick={onToggleLeftDoor}
              className={`py-3 text-[10px] font-bold uppercase transition-all flex flex-col items-center justify-center border cursor-pointer rounded-none outline-none ${
                isLeftDoorClosed
                  ? 'bg-green-950/80 border-green-500 text-green-400 shadow-[0_0_8px_rgba(34,197,94,0.2)]'
                  : 'bg-zinc-950 border-red-900 text-red-500 hover:bg-red-950/20'
              }`}
            >
              <DoorClosed className="w-4 h-4 mb-1" />
              SLIDE DOOR ({isLeftDoorClosed ? 'OPEN' : 'LOCK'})
            </button>

            <button
              id="btn-light-left"
              onMouseDown={() => onToggleLeftLight(true)}
              onMouseUp={() => onToggleLeftLight(false)}
              onMouseLeave={() => onToggleLeftLight(false)}
              onTouchStart={() => onToggleLeftLight(true)}
              onTouchEnd={() => onToggleLeftLight(false)}
              className={`py-3 text-[10px] font-bold uppercase transition-all flex flex-col items-center justify-center border cursor-pointer select-none rounded-none outline-none ${
                isLeftLightOn
                  ? 'bg-yellow-500 text-black border-yellow-400 font-extrabold shadow-[0_0_15px_rgba(234,179,8,0.5)] scale-102'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              <Sun className="w-4 h-4 mb-1 animate-pulse" />
              SENTER (HOLD)
            </button>
          </div>
        </div>

        {/* MID BAR POWER STATION */}
        <div className="bg-zinc-900/30 p-3.5 border border-zinc-800/80 rounded-none flex flex-col justify-between items-center text-center">
          <div className="w-full">
            <div className="flex items-center justify-center gap-1.5 mb-1.5">
              <Zap className="w-4 h-4 text-green-500 animate-pulse" />
              <span className="text-[10px] text-zinc-450 uppercase font-bold tracking-wider">BATTERY STATION</span>
            </div>

            {/* Huge numerical power status */}
            <div className="text-3xl font-extrabold tracking-wider text-green-400 font-mono my-1 animate-[pulse_1.5s_infinite]">
              {Math.max(0, Math.floor(powerRemaining))}%
            </div>

            {/* Multi-levels warning bar */}
            <div className="flex items-center justify-center gap-1.5 mt-2">
              {[1, 2, 3, 4, 5].map((u) => (
                <span
                  key={u}
                  className={`w-4 h-2 rounded-sm transition-all duration-150 ${
                    u <= powerUsage
                      ? u >= 4
                        ? 'bg-red-600 shadow-[0_0_6px_rgba(239,68,68,0.6)]'
                        : u >= 3
                        ? 'bg-yellow-600 shadow-[0_0_6px_rgba(234,179,8,0.6)]'
                        : 'bg-green-600 shadow-[0_0_6px_rgba(34,197,94,0.6)]'
                      : 'bg-zinc-800'
                  }`}
                />
              ))}
            </div>
            
            <div className="text-[8.5px] text-zinc-500 mt-2 uppercase tracking-wide">
              {powerRemaining > 50 ? 'KONSUMSI DAYA: ORIENTASI' : powerRemaining > 20 ? 'KONDISI LISTRIK STABIL' : 'PERINGATAN! DAYA KRITIS'}
            </div>
          </div>

          {/* Toggle Vent Gate Button */}
          <div className="w-full mt-4">
            <button
              id="btn-toggle-vent-gate"
              onClick={onToggleVentGate}
              className={`w-full py-2.5 text-[9.5px] font-bold uppercase transition-all border flex items-center justify-center gap-2 cursor-pointer rounded-none outline-none ${
                isVentGateClosed
                  ? 'bg-purple-950/70 border-purple-500 text-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.2)]'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-300'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              PAGAR VENT: {isVentGateClosed ? 'CLOSED (SAFE)' : 'OPENED'}
            </button>
          </div>
        </div>

        {/* RIGHT BAR SYSTEM BUTTONS */}
        <div className="bg-zinc-900/30 p-3.5 border border-zinc-800/80 rounded-none flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <span className="text-[10px] text-zinc-400 font-bold tracking-wider">EAST PORT KEYS</span>
              <span className={`px-1.5 py-0.5 text-[8.5px] font-bold ${isRightDoorClosed ? 'bg-green-950 border border-green-700 text-green-400' : 'bg-red-950 border border-red-700 text-red-500 animate-pulse'}`}>
                {isRightDoorClosed ? 'LOCKED' : 'OPEN'}
              </span>
            </div>

            <p className="text-[9.5px] text-zinc-500 leading-normal mb-4">
              Mbak Kunti datang dengan suara tawa lirih di lorong timur. Nyalakan senter segera, dan kunci pintu baja kanan untuk menolaknya!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              id="btn-toggle-right-door"
              onClick={onToggleRightDoor}
              className={`py-3 text-[10px] font-bold uppercase transition-all flex flex-col items-center justify-center border cursor-pointer rounded-none outline-none ${
                isRightDoorClosed
                  ? 'bg-green-950/80 border-green-500 text-green-400 shadow-[0_0_8px_rgba(34,197,94,0.2)]'
                  : 'bg-zinc-950 border-red-900 text-red-500 hover:bg-red-950/20'
              }`}
            >
              <DoorClosed className="w-4 h-4 mb-1" />
              SLIDE DOOR ({isRightDoorClosed ? 'OPEN' : 'LOCK'})
            </button>

            <button
              id="btn-light-right"
              onMouseDown={() => onToggleRightLight(true)}
              onMouseUp={() => onToggleRightLight(false)}
              onMouseLeave={() => onToggleRightLight(false)}
              onTouchStart={() => onToggleRightLight(true)}
              onTouchEnd={() => onToggleRightLight(false)}
              className={`py-3 text-[10px] font-bold uppercase transition-all flex flex-col items-center justify-center border cursor-pointer select-none rounded-none outline-none ${
                isRightLightOn
                  ? 'bg-yellow-500 text-black border-yellow-400 font-extrabold shadow-[0_0_15px_rgba(234,179,8,0.5)] scale-102'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              <Sun className="w-4 h-4 mb-1 animate-pulse" />
              SENTER (HOLD)
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
