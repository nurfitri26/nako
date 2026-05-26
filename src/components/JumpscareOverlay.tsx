/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { AnimatronicId } from '../types';
import { soundEngine } from '../utils/audio';

interface JumpscareOverlayProps {
  animatronicId: AnimatronicId;
  name: string;
  onRestart: () => void;
}

export default function JumpscareOverlay({ animatronicId, name, onRestart }: JumpscareOverlayProps) {
  useEffect(() => {
    // Play jumpscare scream immediately!
    soundEngine.playJumpscare();
  }, [animatronicId]);

  // Design modular scary SVG assets representing different monsters for max fidelity
  const renderMonsterFace = () => {
    switch (animatronicId) {
      case 'dreadbear':
        return (
          <svg className="w-80 h-80 text-yellow-600 animate-pulse drop-shadow-[0_0_35px_rgba(234,179,8,0.8)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Bear head */}
            <path d="M15,40 C15,15 85,15 85,40 C85,65 75,80 50,80 C25,80 15,65 15,40 Z" fill="#451a03" stroke="#eab308" strokeWidth="2.5" />
            {/* Ears */}
            <circle cx="20" cy="20" r="14" fill="#3b0764" stroke="#eab308" strokeWidth="2" />
            <circle cx="20" cy="20" r="8" fill="#1e1b4b" />
            <circle cx="80" cy="20" r="14" fill="#3b0764" stroke="#eab308" strokeWidth="2" />
            <circle cx="80" cy="20" r="8" fill="#1e1b4b" />
            {/* Hat */}
            <rect x="35" y="2" width="30" height="20" fill="#09090b" rx="2" stroke="#eab308" />
            <rect x="25" y="18" width="50" height="4" fill="#09090b" rx="1" />
            {/* Scary glowing eyes */}
            <circle cx="35" cy="40" r="9" fill="#09090b" />
            <circle cx="35" cy="40" r="3.5" fill="#facc15" className="animate-ping" />
            <circle cx="35" cy="40" r="2" fill="#ef4444" />
            
            <circle cx="65" cy="40" r="9" fill="#09090b" />
            <circle cx="65" cy="40" r="3.5" fill="#facc15" className="animate-ping" />
            <circle cx="65" cy="40" r="2" fill="#ef4444" />
            {/* Rotten muzzle */}
            <ellipse cx="50" cy="62" rx="16" ry="10" fill="#7c2d12" stroke="#eab308" />
            <polygon points="46,57 54,57 50,62" fill="#09090b" />
            {/* Horrific metal teeth */}
            <path d="M38,68 L42,68 L40,73 Z M44,68 L48,68 L46,73 Z M50,68 L54,68 L52,73 Z M56,68 L60,68 L58,73 Z" fill="#94a3b8" />
            <path d="M38,76 L42,76 L40,71 Z M44,76 L48,76 L46,71 Z M50,76 L54,76 L52,71 Z M56,76 L60,76 L58,71 Z" fill="#94a3b8" />
            {/* Stitches/Scars */}
            <line x1="25" y1="32" x2="33" y2="28" stroke="#ef4444" strokeWidth="1.5" />
            <line x1="28" y1="28" x2="26" y2="34" stroke="#ef4444" strokeWidth="1" />
            <line x1="31" y1="27" x2="29" y2="33" stroke="#ef4444" strokeWidth="1" />
          </svg>
        );
      case 'kuntilanak':
        return (
          <svg className="w-80 h-80 text-neutral-300 animate-pulse drop-shadow-[0_0_35px_rgba(255,255,255,0.7)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Hair outline (long, messy, covering) */}
            <path d="M10,95 L25,10 C40,-5 60,-5 75,10 L90,95 L80,50 L50,15 L20,50 Z" fill="#09090b" />
            {/* Pale skull face */}
            <path d="M30,35 C30,22 70,22 70,35 C70,55 65,72 50,72 C35,72 30,55 30,35 Z" fill="#f5f5f5" stroke="#ef4444" strokeWidth="1.5" />
            {/* Completely dark void eyes with tiny red points */}
            <ellipse cx="42" cy="42" rx="7" ry="9" fill="#020617" />
            <circle cx="42" cy="42" r="2" fill="#ef4444" className="animate-bounce" />
            
            <ellipse cx="58" cy="42" rx="7" ry="9" fill="#020617" />
            <circle cx="58" cy="42" r="2" fill="#ef4444" className="animate-bounce" />
            {/* Bloody mouth scream void */}
            <path d="M40,60 Q50,78 60,60" fill="#750b0b" stroke="#000" strokeWidth="2" />
            <path d="M42,61 L45,61 L43,65 Z M47,61 L50,61 L48,65 Z M52,61 L55,61 L53,65 Z" fill="#ffffff" />
            {/* Blood drips falling from eyes */}
            <path d="M40,48 L42,56 M58,48 L56,56" stroke="#b91c1c" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'pocong':
        return (
          <svg className="w-80 h-80 text-zinc-500 animate-pulse drop-shadow-[0_0_35px_rgba(34,197,94,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Pocong head cloth tie */}
            <path d="M50,2 L44,15 L56,15 Z" fill="#ffffff" stroke="#374151" strokeWidth="2" />
            {/* Tied knot */}
            <circle cx="50" cy="14" r="5" fill="#1e293b" />
            {/* Mummified pale face inside cloth opening */}
            <ellipse cx="50" cy="48" rx="26" ry="32" fill="#ffffff" stroke="#4b5563" strokeWidth="3" />
            <ellipse cx="50" cy="48" rx="20" ry="24" fill="#1e293b" />
            {/* Rotten decaying face patches */}
            <circle cx="40" cy="38" r="6" fill="#14532d" opacity="0.8" />
            <circle cx="62" cy="52" r="5" fill="#14532d" opacity="0.8" />
            {/* Glowing Red Gaze */}
            <circle cx="48" cy="42" r="4" fill="#ff0000" className="animate-ping" />
            <circle cx="48" cy="42" r="2" fill="#ffffff" />
            <circle cx="58" cy="42" r="4" fill="#ff0000" className="animate-ping" />
            <circle cx="58" cy="42" r="2" fill="#ffffff" />
            {/* Decayed open mouth with sharp dark cavity */}
            <ellipse cx="51" cy="60" rx="9" ry="7" fill="#000000" />
            <line x1="45" y1="58" x2="57" y2="62" stroke="#ef4444" strokeWidth="2" />
          </svg>
        );
      case 'screechy':
        return (
          <svg className="w-80 h-80 text-orange-600 animate-pulse drop-shadow-[0_0_35px_rgba(239,68,68,0.8)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Owl face plate */}
            <circle cx="50" cy="50" r="42" fill="#361111" stroke="#f97316" strokeWidth="3" />
            <path d="M15,25 Q50,45 85,25" fill="none" stroke="#f97316" strokeWidth="4" />
            {/* Glowing cameras inside eyes */}
            <circle cx="34" cy="44" r="14" fill="#0c0a09" stroke="#ef4444" strokeWidth="2" />
            <circle cx="34" cy="44" r="5" fill="#ef4444" />
            <circle cx="34" cy="44" r="2" fill="#ffffff" className="animate-ping" />
            
            <circle cx="66" cy="44" r="14" fill="#0c0a09" stroke="#ef4444" strokeWidth="2" />
            <circle cx="66" cy="44" r="5" fill="#ef4444" />
            <circle cx="66" cy="44" r="2" fill="#ffffff" className="animate-ping" />
            {/* Metal razor beak */}
            <polygon points="50,48 40,64 60,64" fill="#e2e8f0" stroke="#f97316" strokeWidth="2" />
            <line x1="50" y1="48" x2="50" y2="64" stroke="#000000" />
            {/* Screws and wires */}
            <circle cx="20" cy="74" r="2" fill="#94a3b8" />
            <circle cx="80" cy="74" r="2" fill="#94a3b8" />
            <path d="M20,74 Q35,85 50,78 Q65,85 80,74" fill="none" stroke="#dc2626" strokeWidth="1.5" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div id="jumpscare-viewport" className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* Glitching fullscreen red flashes */}
      <div className="absolute inset-0 bg-red-950/40 pointer-events-none animate-ping duration-100" />
      <div className="absolute inset-0 bg-zinc-950/20 pointer-events-none mix-blend-color-burn" style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 2px, transparent 2px, transparent 4px)' }} />

      {/* Extreme zoom & shake horror container */}
      <motion.div
        initial={{ scale: 0.1, rotate: -30 }}
        animate={{
          scale: [0.3, 1.3, 1.1, 1.4, 1.25, 1.5],
          rotate: [15, -15, 10, -10, 5, 0],
          x: [10, -10, 8, -8, 5, -5, 0],
          y: [-10, 10, -8, 8, -5, 5, 0],
        }}
        transition={{
          duration: 0.8,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        className="relative flex items-center justify-center p-4 z-10"
      >
        {renderMonsterFace()}
      </motion.div>

      {/* Red Ambient Light Burst */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-red-600/20 blur-3xl pointer-events-none animate-pulse" />

      {/* Screen Static Error Message */}
      <div className="z-20 text-center mt-10 px-4">
        <h1 className="text-red-600 font-mono tracking-widest text-4xl font-extrabold mb-2 uppercase animate-bounce">
          KORBAN DIKANDANGKAN
        </h1>
        <p className="text-zinc-400 font-mono text-sm max-w-md mx-auto mb-6">
          Anda tertangkap oleh <span className="text-white font-bold">{name}</span> pada pukul pagi yang gelap. Sistem ventilasi & CCTV kantor offline total.
        </p>
        <button
          id="btn-restart-horror"
          onClick={onRestart}
          className="px-8 py-3 bg-red-700 hover:bg-red-600 text-white font-mono uppercase font-bold text-lg rounded-none border-2 border-red-500 hover:scale-105 duration-150 transition-all cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.4)]"
        >
          COBA LAGI (Malam 1)
        </button>
      </div>

      {/* Scary code background elements */}
      <div className="absolute bottom-4 left-4 font-mono text-xs text-red-900 opacity-40">
        <div>ERR_SYS_FATAL_COLLAPSE_0x777</div>
        <div>CPU_TEMP: 105C - LOCKOUT</div>
      </div>
    </div>
  );
}
