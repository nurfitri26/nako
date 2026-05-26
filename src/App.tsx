/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldAlert,
  Clock,
  Zap,
  Volume2,
  VolumeX,
  AlertTriangle,
  Play,
  RotateCcw,
  BookOpen,
  Camera,
  DoorClosed,
  Home,
  CheckCircle,
  XCircle,
  HelpCircle,
  Radio,
  Gamepad2,
  ListRestart
} from 'lucide-react';
import { soundEngine } from './utils/audio';
import { Animatronic, LocationId, NightConfig, GameLog } from './types';
import { INITIAL_ANIMATRONICS, CAMERAS, NIGHTS_CONFIG } from './data';
import SoundToggle from './components/SoundToggle';
import CameraMonitor from './components/CameraMonitor';
import Office from './components/Office';
import JumpscareOverlay from './components/JumpscareOverlay';

export default function App() {
  // Navigation stages
  const [stage, setStage] = useState<'start' | 'lore' | 'tutorial' | 'night_select' | 'playing' | 'survived' | 'gameover'>('start');
  const [activeNightIndex, setActiveNightIndex] = useState(0);

  // Survival level state
  const [powerRemaining, setPowerRemaining] = useState<number>(100);
  const [timeHour, setTimeHour] = useState<number>(12); // From 12 AM to 5 AM, then 6 AM (Win!)
  const [timeLeftForHour, setTimeLeftForHour] = useState<number>(50); // 50 seconds per hour (total 5 minutes)
  const [isLeftDoorClosed, setIsLeftDoorClosed] = useState<boolean>(false);
  const [isRightDoorClosed, setIsRightDoorClosed] = useState<boolean>(false);
  const [isVentGateClosed, setIsVentGateClosed] = useState<boolean>(false);
  const [isLeftLightOn, setIsLeftLightOn] = useState<boolean>(false);
  const [isRightLightOn, setIsRightLightOn] = useState<boolean>(false);
  const [isCameraOpen, setIsCameraOpen] = useState<boolean>(false);
  const [activeCameraId, setActiveCameraId] = useState<string>('CAM_01');

  // Logs
  const [logs, setLogs] = useState<GameLog[]>([]);

  // Threat system state
  const [animatronics, setAnimatronics] = useState<Animatronic[]>(INITIAL_ANIMATRONICS);
  const [jumpscareTarget, setJumpscareTarget] = useState<Animatronic | null>(null);

  // General state
  const [muted, setMuted] = useState(!soundEngine.enabled);
  const [highNightUnlocked, setHighNightUnlocked] = useState<number>(1);
  const [showTipsModal, setShowTipsModal] = useState<boolean>(false);

  // Reference trackers for loops
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const moveTickRef = useRef<NodeJS.Timeout | null>(null);
  const blackoutThreatRef = useRef<NodeJS.Timeout | null>(null);
  const powerRemainingRef = useRef<number>(100);

  // Refs to avoid stale closures in the intervals
  const isLeftDoorClosedRef = useRef<boolean>(false);
  const isRightDoorClosedRef = useRef<boolean>(false);
  const isVentGateClosedRef = useRef<boolean>(false);
  const isLeftLightOnRef = useRef<boolean>(false);
  const isRightLightOnRef = useRef<boolean>(false);
  const isCameraOpenRef = useRef<boolean>(false);
  const activeCameraIdRef = useRef<string>('CAM_01');

  // Sync references to avoid closure capture issues
  useEffect(() => {
    powerRemainingRef.current = powerRemaining;
  }, [powerRemaining]);

  useEffect(() => { isLeftDoorClosedRef.current = isLeftDoorClosed; }, [isLeftDoorClosed]);
  useEffect(() => { isRightDoorClosedRef.current = isRightDoorClosed; }, [isRightDoorClosed]);
  useEffect(() => { isVentGateClosedRef.current = isVentGateClosed; }, [isVentGateClosed]);
  useEffect(() => { isLeftLightOnRef.current = isLeftLightOn; }, [isLeftLightOn]);
  useEffect(() => { isRightLightOnRef.current = isRightLightOn; }, [isRightLightOn]);
  useEffect(() => { isCameraOpenRef.current = isCameraOpen; }, [isCameraOpen]);
  useEffect(() => { activeCameraIdRef.current = activeCameraId; }, [activeCameraId]);

  // Load persistence (how many nights completed)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedNight = localStorage.getItem('malam_teror_highest_completed_night');
      if (storedNight) {
        setHighNightUnlocked(Math.min(5, parseInt(storedNight, 10) + 1));
      }
    }
    // Start ambient horror humming if unmuted
    soundEngine.stopAmbientHum();
  }, []);

  // Set visual ambient elements on change stage
  useEffect(() => {
    if (stage === 'playing') {
      soundEngine.startAmbientHum();
    } else {
      soundEngine.stopAmbientHum();
    }
  }, [stage]);

  // Push custom live events to log bar
  const logMessage = (text: string, type: 'info' | 'warning' | 'danger' = 'info') => {
    const timeFormatted = `${timeHour === 12 ? '12' : timeHour} AM`;
    const newLog: GameLog = {
      id: `log_${Date.now()}_${Math.random()}`,
      time: timeFormatted,
      text,
      type,
    };
    setLogs((prev) => [newLog, ...prev.slice(0, 5)]);
  };

  // Turn active level properties
  const currentNightConfig = NIGHTS_CONFIG[activeNightIndex];

  // Calculate current power consumption usage (1 to 5 bars)
  const getPowerUsage = (): number => {
    let usage = 1; // Base osc fan always drawing
    // CCTV is exceptionally hungry for battery (extra 2.5 usage instead of 1)
    if (isCameraOpenRef.current) usage += 2.5;
    if (isLeftDoorClosedRef.current) usage += 1;
    if (isRightDoorClosedRef.current) usage += 1;
    if (isVentGateClosedRef.current) usage += 1;
    if (isLeftLightOnRef.current || isRightLightOnRef.current) usage += 1;
    return Math.min(5, usage);
  };

  // Trigger win condition (6 AM chime)
  const trigger6AMWin = () => {
    clearIntervals();
    soundEngine.stopAmbientHum();
    soundEngine.play6AMWin();
    setStage('survived');
    const nextNightProposed = activeNightIndex + 2; // e.g index 0 represents night 1, next is night 2
    if (nextNightProposed > highNightUnlocked) {
      setHighNightUnlocked(Math.min(5, nextNightProposed));
      localStorage.setItem('malam_teror_highest_completed_night', (activeNightIndex + 1).toString());
    }
  };

  // Trigger game over from animatronic entering office
  const triggerDefeat = (threat: Animatronic) => {
    clearIntervals();
    setJumpscareTarget(threat);
    soundEngine.stopAmbientHum();
    setStage('gameover');
  };

  // Clear running loops
  const clearIntervals = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (moveTickRef.current) clearInterval(moveTickRef.current);
    if (blackoutThreatRef.current) clearTimeout(blackoutThreatRef.current);
  };

  // Start the survival level play state
  const startSurvivalSession = (nightIdx: number) => {
    setActiveNightIndex(nightIdx);
    setPowerRemaining(100);
    setTimeHour(12);
    setTimeLeftForHour(50); // 50 seconds per hour (6 hours * 50s = 300s / 5 minutes)
    setIsLeftDoorClosed(false);
    setIsRightDoorClosed(false);
    setIsVentGateClosed(false);
    setIsLeftLightOn(false);
    setIsRightLightOn(false);
    setIsCameraOpen(false);
    setJumpscareTarget(null);
    setLogs([]);

    // Initialize Animatronics with difficulty settings
    const config = NIGHTS_CONFIG[nightIdx];
    const initializedThreats = INITIAL_ANIMATRONICS.map((threat) => ({
      ...threat,
      location: threat.id === 'pocong' ? 'CAM_04' : threat.id === 'screechy' ? 'CAM_05' : 'CAM_01' as LocationId,
      aggression: config.animatronicsDifficulty[threat.id],
      movementTimer: 0,
    }));

    setAnimatronics(initializedThreats);
    setStage('playing');

    logMessage(`Sistem Keamanan Kantor Utama Berhasil Diaktifkan!`, 'info');
    logMessage(`Hati-hati, pergerakan terbaca di koridor barat (CAM_02).`, 'warning');

    // Make sure old intervals are dead
    clearIntervals();

    // 1. Core clock & power drain timer (ticks every 1s)
    timerRef.current = setInterval(() => {
      // Drain Power
      const usage = getPowerUsage();
      const drainAmt = usage * 0.28 + 0.12; // Adjusted difficulty drain speed

      setPowerRemaining((prev) => {
        const next = prev - drainAmt;
        if (next <= 0) {
          // BLACKOUT DISASTROUS OVERFLOW CHALLENGE
          handleBlackoutCycle();
          return 0;
        }
        return next;
      });

      // Hour ticking down
      setTimeLeftForHour((prevHourTime) => {
        if (prevHourTime <= 1) {
          // Increment hour!
          setTimeHour((prevHour) => {
            const nextHour = prevHour === 12 ? 1 : prevHour + 1;
            if (nextHour === 6) {
              trigger6AMWin();
              return 6;
            } else {
              logMessage(`Waktu berputar menjadi pukul ${nextHour} AM.`, 'info');
              soundEngine.playCameraBleep();
            }
            return nextHour;
          });
          return 50; // reset 50s for next hour
        }
        return prevHourTime - 1;
      });
    }, 1000);

    // 2. Animatronic movement test timer (ticks every 1.5s for snappy retro responsiveness)
    moveTickRef.current = setInterval(() => {
      setAnimatronics((prevList) => {
        return prevList.map((threat) => {
          if (threat.aggression === 0) return threat; // Inactive on early levels

          // CCTV Stalling Mechanic: If player is watching the exact camera where this boneka is, it freezes!
          const isStalledByCctv = isCameraOpenRef.current && (activeCameraIdRef.current === threat.location);
          if (isStalledByCctv) {
            return threat; // Stays frozen and doesn't run away or move
          }

          // Roll standard 1-20 AI difficulty check
          const roll = Math.floor(Math.random() * 20) + 1;
          const passesCheck = roll <= threat.aggression;

          if (!passesCheck) return threat; // Failed trial, stays put

          // Execute specific movement logic per character
          let nextLoc: LocationId = threat.location;

          if (threat.id === 'dreadbear') {
            if (threat.location === 'CAM_01') {
              nextLoc = 'CAM_02';
              soundEngine.playVentThud(); // Ambient metal sound
            } else if (threat.location === 'CAM_02') {
              nextLoc = 'DOOR_LEFT';
              soundEngine.playGiggle();
              logMessage(`Gumpalan bayangan terekam bergerak ke sisi barat (DOOR_LEFT)!`, 'danger');
            } else if (threat.location === 'DOOR_LEFT') {
              // Tested at door step!
              if (isLeftDoorClosedRef.current) {
                // Prevented! Retreats back to Stage
                nextLoc = 'CAM_01';
                soundEngine.playDoorSlam(); // Metallic retreat thud
                logMessage(`Terdengar bantingan drum keras di luar Pintu Kiri. Dreadbear tertinggal mundur.`, 'info');
              } else {
                // Failed defense! Jumpscare triggered immediately but with 1.5s visual warning leeway if light is active
                setTimeout(() => {
                  triggerDefeat(threat);
                }, 100);
              }
            }
          }

          else if (threat.id === 'kuntilanak') {
            if (threat.location === 'CAM_01') {
              nextLoc = 'CAM_03'; // Dapur (audio only / camera glitch)
              soundEngine.playGiggle();
            } else if (threat.location === 'CAM_03') {
              nextLoc = 'DOOR_RIGHT';
              soundEngine.playGiggle();
              logMessage(`Suara tawa melengking halus terdengar di lorong kanan (DOOR_RIGHT)!`, 'danger');
            } else if (threat.location === 'DOOR_RIGHT') {
              if (isRightDoorClosedRef.current) {
                nextLoc = 'CAM_01';
                soundEngine.playDoorSlam();
                logMessage(`Tawa kuntilanak meredup menjauh ke panggung utama. Kondisi timur aman.`, 'info');
              } else {
                setTimeout(() => {
                  triggerDefeat(threat);
                }, 100);
              }
            }
          }

          else if (threat.id === 'pocong') {
            if (threat.location === 'CAM_04') {
              nextLoc = 'VENT_GATE';
              soundEngine.playVentThud();
              logMessage(`Sesosok kain kafan meloncat menuju sirkulasi pipa kantor (VENT_GATE)!`, 'warning');
            } else if (threat.location === 'VENT_GATE') {
              if (isVentGateClosedRef.current) {
                nextLoc = 'CAM_04';
                soundEngine.playVentThud();
                logMessage(`Dentingan keras di kawat vent! Pocong terhalang jeruji pagar pelindung.`, 'info');
              } else {
                setTimeout(() => {
                  triggerDefeat(threat);
                }, 100);
              }
            }
          }

          else if (threat.id === 'screechy') {
            if (threat.location === 'CAM_05') {
              // Glitches cameras or moves direct to doorstep
              nextLoc = 'DOOR_RIGHT';
              soundEngine.playGlitchNoise(0.12, 0.25);
            } else if (threat.location === 'DOOR_RIGHT') {
              if (isRightDoorClosedRef.current) {
                nextLoc = 'CAM_05';
                soundEngine.playDoorSlam();
              } else {
                setTimeout(() => {
                  triggerDefeat(threat);
                }, 100);
              }
            }
          }

          return { ...threat, location: nextLoc };
        });
      });
    }, 1500);
  };

  // Immediate fatal blackout event if fuel runs completely thin
  const handleBlackoutCycle = () => {
    clearIntervals();
    setIsLeftDoorClosed(false);
    setIsRightDoorClosed(false);
    setIsVentGateClosed(false);
    setIsLeftLightOn(false);
    setIsRightLightOn(false);
    setIsCameraOpen(false);

    logMessage(`DAYA KHUSUS MATI TOTAL! MENUNGGU SERANGAN AKHIR...`, 'danger');
    soundEngine.stopAmbientHum();

    // Trigger glowing dreadbear eyes in dark darkness, then jumpscare after 3.5s
    blackoutThreatRef.current = setTimeout(() => {
      const killer = INITIAL_ANIMATRONICS.find((a) => a.id === 'dreadbear') || INITIAL_ANIMATRONICS[0];
      triggerDefeat(killer);
    }, 3500);
  };

  // Toggle defensive door locks
  const toggleLeftDoor = () => {
    if (powerRemainingRef.current <= 0) return;
    soundEngine.playDoorSlam();
    setIsLeftDoorClosed((prev) => !prev);
  };

  const toggleRightDoor = () => {
    if (powerRemainingRef.current <= 0) return;
    soundEngine.playDoorSlam();
    setIsRightDoorClosed((prev) => !prev);
  };

  const toggleVentGate = () => {
    if (powerRemainingRef.current <= 0) return;
    soundEngine.playVentThud();
    setIsVentGateClosed((prev) => !prev);
  };

  // Turn corridor monitor light triggers on/off
  const toggleLeftLight = (turnOn: boolean) => {
    if (powerRemainingRef.current <= 0) return;
    if (turnOn) soundEngine.playClick();
    setIsLeftLightOn(turnOn);
  };

  const toggleRightLight = (turnOn: boolean) => {
    if (powerRemainingRef.current <= 0) return;
    if (turnOn) soundEngine.playClick();
    setIsRightLightOn(turnOn);
  };

  // Toggle Camera monitoring deck
  const toggleCameraDeck = () => {
    if (powerRemainingRef.current <= 0) return;
    soundEngine.playCameraBleep();
    setIsCameraOpen((prev) => !prev);
  };

  // Change active CCTV feed selection
  const changeActiveCamera = (camId: string) => {
    soundEngine.playCameraBleep();
    soundEngine.playGlitchNoise(0.04, 0.12);
    setActiveCameraId(camId);
  };

  return (
    <div id="horror-game-root" className="min-h-screen bg-neutral-950 text-stone-200 flex flex-col font-mono select-none overflow-x-hidden antialiased relative">
      
      {/* Absolute CRT Line Glitch Visual Filter */}
      <div className="absolute inset-0 pointer-events-none z-40 opacity-[0.03] bg-repeat" style={{ backgroundImage: 'radial-gradient(circle, #fff 10%, transparent 11%)', backgroundSize: '3px 3px' }} />

      {/* 1. START PORTAL */}
      {stage === 'start' && (
        <div id="horror-portal-start" className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-900 via-neutral-950 to-black relative">
          
          <div className="absolute top-10 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-red-950/40 border border-red-900 border-dashed text-red-500 text-[10px] uppercase font-bold px-3 py-1 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-red-600 block animate-ping" />
            LIVE SECURITY SIMULATOR // VER.07
          </div>

          <div className="max-w-2xl px-4 flex flex-col items-center">
            {/* Glowing scary face logo decoration */}
            <div className="relative mb-8 text-neutral-800 animate-pulse">
              <span className="text-9xl tracking-tighter select-none font-extrabold text-stone-900 opacity-20 hover:opacity-40 transition-opacity">
                🐻‍♀️🧟🦉
              </span>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl animate-ping opacity-60">👁️</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-black font-sans tracking-tight bg-gradient-to-b from-stone-100 via-stone-300 to-stone-400 bg-clip-text text-transparent uppercase mb-2">
              MALAM TEROR
            </h1>
            <p className="text-xs md:text-sm font-bold text-red-500 tracking-[0.15em] uppercase mb-8 pb-3 border-b border-dashed border-red-900/60 w-80">
              LIMA MALAM DI KANTOR MISTIS
            </p>

            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed max-w-md mb-8">
              Ambil shift malam sebagai penjaga kantor keamanan tersembunyi. Awasi CCTV panggung, kunci gerbang mekanik, dan bertahan hidup dari teror jam malam boneka mistis liar hingga fajar menyingsing pukul 6 pagi.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md">
              <button
                id="btn-nav-play"
                onClick={() => {
                  soundEngine.playClick();
                  setStage('night_select');
                }}
                className="bg-red-900 hover:bg-red-800 border-2 border-red-700 text-white font-extrabold px-8 py-3.5 rounded-none flex items-center justify-center gap-2 transform active:scale-95 transition-all duration-150 cursor-pointer text-sm shadow-[0_0_15px_rgba(185,28,28,0.3)] uppercase tracking-wide font-sans font-bold"
              >
                <Play className="w-4 h-4" /> MULAI SURVIVAL
              </button>

              <button
                id="btn-nav-tips"
                onClick={() => {
                  soundEngine.playClick();
                  setStage('tutorial');
                }}
                className="bg-zinc-900 hover:bg-zinc-800 border-2 border-zinc-700 text-zinc-300 font-bold px-8 py-3.5 rounded-none flex items-center justify-center gap-2 transform active:scale-95 transition-all cursor-pointer text-sm uppercase tracking-wide font-sans"
              >
                <BookOpen className="w-4 h-4" /> BUKU PANDUAN
              </button>
            </div>

            {/* Visual warning disclaimer */}
            <div className="mt-12 bg-red-950/20 border border-red-900/40 p-4 rounded-none max-w-sm flex items-start gap-3 text-left">
              <AlertTriangle className="w-6 h-6 text-red-600 shrink-0" />
              <div>
                <p className="text-[9px] text-red-400 font-bold uppercase tracking-wider">PERINGATAN JUMPSCARE / HORROR</p>
                <p className="text-[8px] text-zinc-500 leading-tight mt-1">
                  Game ini mengandung efek suara kejut mendadak (jumpscare) dan flashing lampu cepat yang dapat memicu kecemasan. Kurangi volume speaker jika sensitif.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. TUTORIAL / CORE MECHANICS SCREEN */}
      {stage === 'tutorial' && (
        <div id="horror-tutorial" className="flex-1 flex flex-col items-center justify-center p-6 bg-black relative">
          <div className="max-w-2xl w-full bg-neutral-900 border-2 border-zinc-800 p-8 rounded-none relative">
            <div className="flex justify-between items-center mb-6 border-b border-zinc-800 pb-3">
              <h2 className="text-lg font-black text-yellow-500 uppercase tracking-widest flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-yellow-500 animate-pulse" />
                SECURITY MANUAL MANUAL BOOK [VER 1.7]
              </h2>
              <button
                id="btn-tutorial-close"
                onClick={() => {
                  soundEngine.playClick();
                  setStage('start');
                }}
                className="text-stone-400 hover:text-white cursor-pointer"
              >
                [KEMBALI]
              </button>
            </div>

            <div className="space-y-4 text-xs text-stone-300 overflow-y-auto max-h-[55vh] pr-2">
              <div className="bg-zinc-950 border border-zinc-800 p-3.5 rounded-none">
                <span className="text-yellow-500 font-bold block mb-1">🔌 1. KONSUMSI BATERAI & SISTEM CCTV BOROS</span>
                Daya baterai Anda terbatas (100%). Menutup pintu kiri/kanan, menutup pagar ventilasi, dan menyalakan monitor CCTV akan meningkatkan daya pelepas listrik secara kumulatif. **Sering membuka monitor CCTV akan menghabiskan baterai dengan jauh lebih boros!** Atur frekuensi membuka monitor Anda dengan cerdas agar tidak kehabisan daya sebelum subuh tiba!
              </div>

              <div className="bg-zinc-950 border border-zinc-800 p-3.5 rounded-none">
                <span className="text-emerald-500 font-bold block mb-1">📹 2. FITUR LOCKING BANTALAN CCTV (STALL DAMAGE)</span>
                Mengecek ruangan di mana boneka mistis berada di CCTV berguna **untuk menghambat pergerakan mereka (mereka tidak akan bisa kabur atau bergerak ke ruangan lain saat Anda pantau)**. Selalu kunci posisi mereka dengan cara menatap CCTV sebelum mereka melangkah terlalu dekat!
              </div>

              <div className="bg-zinc-950 border border-zinc-800 p-3.5 rounded-none">
                <span className="text-red-500 font-bold block mb-1">🚪 3. PEMANTAUAN PINTU DAN LAMPU KANAN-KIRI</span>
                Saat Anda **tidak sedang mengecek CCTV**, Anda diwajibkan untuk memeriksa koridor kanan-kiri menggunakan lampu sensor (SENTER). Jika Anda melihat siluet bayangan boneka mendekat secara perlahan di dekat kaca pintu, **segera tutup pintu tersebut** untuk menjamin keselamatan Anda!
              </div>

              <div className="bg-zinc-950 border border-zinc-800 p-3.5 rounded-none">
                <span className="text-purple-400 font-bold block mb-1">⏱️ 4. WAKTU PENDEK SURVIVAL (5 MENIT)</span>
                Pemain hanya diberikan waktu **tepat 5 menit (300 detik)** untuk bertahan hidup dan memantau pergerakan boneka. Waktu akan berputar dari pukul 12 AM sampai dengan 6 AM (50 detik per jam). Bertahanlah!
              </div>
            </div>

            <button
              id="btn-tutorial-finish"
              onClick={() => {
                soundEngine.playClick();
                setStage('night_select');
              }}
              className="mt-6 w-full py-3 bg-red-950 border border-red-700 hover:bg-red-900 text-red-400 uppercase font-black text-xs tracking-wider cursor-pointer"
            >
              Uji Coba Malam Pertama sekarang
            </button>
          </div>
        </div>
      )}

      {/* 3. NIGHT SELECTION PANEL */}
      {stage === 'night_select' && (
        <div id="horror-night-select" className="flex-1 p-6 flex flex-col items-center bg-zinc-950 justify-center">
          <div className="max-w-4xl w-full">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4 mb-8">
              <div>
                <h2 className="text-xl font-bold uppercase tracking-widest text-red-500">PILIH JAM SHIFT MALAM</h2>
                <p className="text-[10px] text-zinc-500 uppercase mt-1">Lalui lima malam berturut-turut untuk sertifikasi keamanan penuh</p>
              </div>
              <button
                id="btn-select-back"
                onClick={() => {
                  soundEngine.playClick();
                  setStage('start');
                }}
                className="text-xs font-bold text-zinc-500 hover:text-white underline cursor-pointer"
              >
                KEMBALI KE BERANDA
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {NIGHTS_CONFIG.map((nightConfig, idx) => {
                const isUnlocked = idx + 1 <= highNightUnlocked;

                return (
                  <div
                    key={nightConfig.night}
                    className={`border-2 p-4 h-72 flex flex-col justify-between transition-all ${
                      isUnlocked
                        ? 'bg-neutral-900/40 border-red-900/40 hover:border-red-600 hover:shadow-[0_0_15px_rgba(220,38,38,0.2)]'
                        : 'bg-neutral-950 border-zinc-900 opacity-30 select-none'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[9px] font-bold bg-zinc-950 border border-zinc-800 px-2.5 py-1 text-red-500">
                          MALAM {nightConfig.night}
                        </span>
                        <span>{isUnlocked ? '🟢' : '🔒'}</span>
                      </div>
                      <h4 className="font-extrabold text-white text-[12px] uppercase mt-1 leading-snug tracking-wide">
                        {nightConfig.title.split(': ')[1] || nightConfig.title}
                      </h4>
                      <p className="text-[9px] text-zinc-500 leading-normal mt-2.5">
                        Agresi Boneka: 
                        🐻{nightConfig.animatronicsDifficulty.dreadbear} | 
                        ‍♀️{nightConfig.animatronicsDifficulty.kuntilanak} | 
                        🧟{nightConfig.animatronicsDifficulty.pocong} | 
                        🦉{nightConfig.animatronicsDifficulty.screechy}
                      </p>
                    </div>

                    <div>
                      <div className="border-t border-zinc-800/80 pt-3 mb-3">
                        <span className="text-[8px] text-zinc-500 uppercase font-bold block">TEMPO SURVIVAL</span>
                        <span className="text-[11px] font-bold text-red-500">{nightConfig.durationSeconds} Detik (12AM - 6AM)</span>
                      </div>

                      <button
                        id={`btn-start-night-${nightConfig.night}`}
                        disabled={!isUnlocked}
                        onClick={() => {
                          soundEngine.playClick();
                          startSurvivalSession(idx);
                        }}
                        className={`w-full py-2 border font-bold text-[10px] uppercase transition-all tracking-wider ${
                          isUnlocked
                            ? 'bg-red-950/40 border-red-700 text-red-400 hover:bg-red-900 hover:text-white cursor-pointer'
                            : 'bg-zinc-950 border-zinc-900 text-zinc-600 cursor-not-allowed'
                        }`}
                      >
                        MULAI SHIFT MALAM
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 4. ACTIVE GAMEPLAY SHIELD */}
      {stage === 'playing' && (
        <div id="horror-gameplay-arena" className="flex-1 flex flex-col p-4 max-w-7xl mx-auto w-full gap-4">
          
          {/* Top Control Bar Status */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-none p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
            {/* Status Info */}
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 flex items-center justify-center font-black bg-red-950 border border-red-700 text-red-500 shadow-sm animate-pulse">
                {currentNightConfig.night}
              </div>
              <div>
                <h2 className="text-xs uppercase font-extrabold tracking-widest text-zinc-200">
                  {currentNightConfig.title}
                </h2>
                <div className="flex items-center gap-2 mt-0.5 font-bold font-mono text-xs text-red-500">
                  <Clock className="w-3.5 h-3.5 animate-pulse" />
                  <span>JAM KEAMANAN: {timeHour === 12 ? '12' : timeHour} AM</span>
                  <span className="text-zinc-500 font-normal">({timeLeftForHour}s sisa jam)</span>
                </div>
              </div>
            </div>

            {/* Quick Tips and Log list */}
            <div className="flex-1 max-w-[400px] w-full bg-black/40 border border-zinc-900 p-2.5 font-mono text-[9px] text-zinc-500 overflow-hidden h-11 relative">
              <div className="absolute top-1 text-yellow-600/70 uppercase font-black">LOG PERISTIWA CCTV:</div>
              <div className="mt-3 text-zinc-400 font-bold truncate">
                {logs.length > 0 ? (
                  <span className={logs[0].type === 'danger' ? 'text-red-500' : 'text-zinc-300'}>
                    [{logs[0].time}] - {logs[0].text}
                  </span>
                ) : (
                  'Sistem log berjalan normal. Keamanan terjamin.'
                )}
              </div>
            </div>

            {/* Power Grid */}
            <div className="flex items-center gap-4">
              <div className="bg-black border border-zinc-800 p-2 px-3.5 min-w-28 text-center">
                <p className="text-[8px] text-zinc-500 uppercase font-bold tracking-wider">RESERVOIR DAYA</p>
                <p className={`text-sm font-black font-mono leading-none mt-1 animate-pulse ${
                  powerRemaining < 25 ? 'text-red-500 font-black' : 'text-green-500'
                }`}>
                  {Math.max(0, Math.floor(powerRemaining))}%
                </p>
              </div>

              {/* Sound and Close panel controls */}
              <div className="flex gap-2">
                <button
                  id="btn-tips-toggle"
                  onClick={() => setShowTipsModal(true)}
                  className="p-2.5 bg-yellow-950/20 border border-yellow-900/40 text-yellow-500 text-xs uppercase hover:bg-yellow-900/30 cursor-pointer text-[10px]"
                >
                  TIPS MALAM
                </button>
                <SoundToggle />
                <button
                  id="btn-force-quit-horror"
                  onClick={() => {
                    if (confirm('Keluar dari shift malam saat ini? Seluruh progress malam ini akan hangus.')) {
                      clearIntervals();
                      soundEngine.stopAmbientHum();
                      setStage('night_select');
                    }
                  }}
                  className="p-2.5 bg-red-950/40 border border-red-900/50 text-red-500 hover:bg-red-900/30 cursor-pointer"
                  title="Return to Menu"
                >
                  Return
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Office Hub Viewport */}
          <Office
            isLeftDoorClosed={isLeftDoorClosed}
            isRightDoorClosed={isRightDoorClosed}
            isVentGateClosed={isVentGateClosed}
            isLeftLightOn={isLeftLightOn}
            isRightLightOn={isRightLightOn}
            powerRemaining={powerRemaining}
            powerUsage={getPowerUsage()}
            animatronics={animatronics}
            onToggleLeftDoor={toggleLeftDoor}
            onToggleRightDoor={toggleRightDoor}
            onToggleVentGate={toggleVentGate}
            onToggleLeftLight={toggleLeftLight}
            onToggleRightLight={toggleRightLight}
          />

          {/* Bottom Control Monitor triggers */}
          <div className="flex flex-col gap-4">
            
            <div className="flex justify-center">
              <button
                id="btn-toggle-camera-feed"
                onClick={toggleCameraDeck}
                className={`px-12 py-3.5 text-xs font-black uppercase tracking-widest transition-all duration-200 cursor-pointer border-2 ${
                  isCameraOpen
                    ? 'bg-yellow-500 text-black border-yellow-400 font-extrabold shadow-[0_0_15px_rgba(234,179,8,0.4)]'
                    : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-700 text-zinc-300'
                }`}
              >
                {isCameraOpen ? '▲ SEMBUNYIKAN PANEL CCTV' : '▼ BUKA MONITOR CCTV'}
              </button>
            </div>

            {/* Camera Monitor Overlay Panel */}
            {isCameraOpen && (
              <CameraMonitor
                activeCameraId={activeCameraId}
                onChangeCamera={changeActiveCamera}
                animatronics={animatronics}
                powerRemaining={powerRemaining}
              />
            )}
          </div>
        </div>
      )}

      {/* 5. NIGHT SURVIVED SUCCESS BANNER */}
      {stage === 'survived' && (
        <div id="horror-survived" className="flex-1 flex flex-col items-center justify-center p-6 bg-black text-center relative">
          
          <div className="absolute inset-x-0 top-1/4 select-none pointer-events-none text-9xl text-green-950 font-black tracking-widest animate-pulse opacity-10">
            6 AM
          </div>

          <div className="max-w-md w-full bg-neutral-900 border-2 border-green-900 p-8 rounded-none relative z-10 shadow-[0_0_25px_rgba(34,197,94,0.15)]">
            <div className="w-20 h-20 bg-green-950 rounded-full border-4 border-green-500 flex items-center justify-center text-5xl mx-auto mb-6 animate-[bounce_1s_infinite_0s]">
              ⏰
            </div>
            
            <h1 className="text-4xl font-extrabold text-green-500 tracking-wider mb-2 uppercase font-sans animate-pulse">
              6:00 AM
            </h1>
            <h2 className="text-md font-bold text-white uppercase tracking-widest mb-4">
              ANDA BERHASIL BERTAHAN HIDUP!
            </h2>
            <p className="text-zinc-400 text-xs mb-8">
              Fajar menyingsing di jendela kantor keamanan. Malam ke-{activeNightIndex + 1} berhasil dilewati dengan selamat! Jam kerja Anda untuk sementara waktu telah selesai.
            </p>

            <div className="space-y-3">
              {activeNightIndex < NIGHTS_CONFIG.length - 1 ? (
                <button
                  id="btn-survived-next-night"
                  onClick={() => {
                    soundEngine.playClick();
                    startSurvivalSession(activeNightIndex + 1);
                  }}
                  className="w-full py-3 bg-green-950 hover:bg-green-900 text-green-400 font-bold text-xs uppercase tracking-widest border border-green-700 cursor-pointer"
                >
                  Lanjutkan ke Malam {activeNightIndex + 2}
                </button>
              ) : (
                <div className="border border-yellow-700 bg-yellow-950/20 text-yellow-500 p-3.5 mb-4 text-[10px] leading-relaxed uppercase">
                  🏆 SELAMAT! ANDA TELAH MENAMATKAN SELURUH 5 MALAM MALAM TEROR TERSEBUT! ANDA ADALAH SANG PENJAGA TERHEBAT!
                </div>
              )}

              <button
                id="btn-survived-home"
                onClick={() => {
                  soundEngine.playClick();
                  setStage('night_select');
                }}
                className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white font-bold text-xs uppercase tracking-widest border border-zinc-800 cursor-pointer"
              >
                KEMBALI KE MENU UTAMA
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. JUMPSCARE GAME OVER TRIGGER VIEW */}
      {stage === 'gameover' && jumpscareTarget && (
        <JumpscareOverlay
          animatronicId={jumpscareTarget.id}
          name={jumpscareTarget.name}
          onRestart={() => {
            soundEngine.playClick();
            setStage('night_select');
          }}
        />
      )}

      {/* Night Tips Info Modal Overlay */}
      {showTipsModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-neutral-900 border-2 border-yellow-700 p-6 max-w-sm w-full font-mono text-xs">
            <h3 className="text-yellow-500 font-bold uppercase tracking-widest mb-3 flex items-center gap-1">
              💡 STRATEGI PENCEGAHAN MALAM {currentNightConfig?.night}
            </h3>
            <p className="text-zinc-300 leading-relaxed uppercase pb-3 border-b border-zinc-800 mb-4 text-[10px]">
              {currentNightConfig?.tips || 'Dodge the animatronics at all costs.'}
            </p>
            <button
              id="btn-close-tips-modal"
              onClick={() => {
                soundEngine.playClick();
                setShowTipsModal(false);
              }}
              className="w-full py-2 bg-yellow-950 text-yellow-500 border border-yellow-700 uppercase font-black cursor-pointer text-[10px]"
            >
              MEMAHAMI TUGAS
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
