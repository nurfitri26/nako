/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Animatronic, NightConfig, SecurityCamera } from './types';

export const INITIAL_ANIMATRONICS: Animatronic[] = [
  {
    id: 'dreadbear',
    name: 'Dreadbear (Beruang Rusak)',
    indonesianName: 'Taring Mas (Golden Freddy)',
    description: 'Datang lewat koridor kiri (CAM_02). Tutup Pintu Kiri jika ia mendekat di pintu masuk pintu!',
    avatarEmoji: '🐻',
    location: 'CAM_01',
    baseBehavior: 'Bergerak pelan tapi pasti melintasi CAM_01 -> CAM_02 -> DOOR_LEFT -> OFFICE.',
    color: 'from-amber-600 to-yellow-800',
    aggression: 1,
    movementTimer: 0,
    isAngry: false,
  },
  {
    id: 'kuntilanak',
    name: 'Kuntilanak (Mbak Kunti)',
    indonesianName: 'Dewi Putih (White Lady)',
    description: 'Menyusup di pojokan gelap (CAM_03) lalu koridor kanan. Tutup Pintu Kanan bila terdengar tawa lirihnya!',
    avatarEmoji: '‍♀️',
    location: 'CAM_01',
    baseBehavior: 'Bergerak senyap melintasi CAM_01 -> CAM_03 -> DOOR_RIGHT -> OFFICE. Sulit diprediksi.',
    color: 'from-slate-100 to-zinc-400',
    aggression: 1,
    movementTimer: 0,
    isAngry: false,
  },
  {
    id: 'pocong',
    name: 'Pocong (Si Loncat)',
    indonesianName: 'Loncatan Bayangan',
    description: 'Menyusup sangat cepat dari dalam Vent Kiri (CAM_04). Segera aktifkan Pagar Vent sebelum dia menerobos!',
    avatarEmoji: '🧟',
    location: 'CAM_04',
    baseBehavior: 'Bergerak cepat melintasi CAM_04 -> VENT_GATE -> OFFICE. Sangat responsif terhadap aktivitas pintu.',
    color: 'from-stone-300 to-stone-500',
    aggression: 0, // Inactive on night 1
    movementTimer: 0,
    isAngry: false,
  },
  {
    id: 'screechy',
    name: 'Screechy (Burung Hantu Logam)',
    indonesianName: 'Burung Besi',
    description: 'Mengintai di Vent Kanan (CAM_05). Menguras daya tahan CCTV jika terus ditatap dalam mode pasif.',
    avatarEmoji: '🦉',
    location: 'CAM_05',
    baseBehavior: 'Berpindah cepat antara CAM_05 -> DOOR_RIGHT -> VENT_GATE -> OFFICE.',
    color: 'from-amber-700 to-red-950',
    aggression: 0,
    movementTimer: 0,
    isAngry: false,
  },
];

export const CAMERAS: SecurityCamera[] = [
  {
    id: 'CAM_01',
    name: 'Panggung Animatronik (Main Stage)',
    description: 'Tempat berkumpulnya Dreadbear dan Kuntilanak sebelum merambah.',
    staticGlitchLevel: 10,
  },
  {
    id: 'CAM_02',
    name: 'Koridor Barat (West Corridor)',
    description: 'Koridor panjang berlampu remang-remang menuju pintu kiri kantor keamanan.',
    staticGlitchLevel: 25,
  },
  {
    id: 'CAM_03',
    name: 'Gudang Belakang/Dapur (Kitchen)',
    description: 'Ruang persediaan barang berantakan. Hanya bisa dipantau lewat sensor audio & kamera mati/glitch.',
    staticGlitchLevel: 90,
  },
  {
    id: 'CAM_04',
    name: 'Saluran Udara Kiri (Left Vent Shaft)',
    description: 'Ventilasi udara logam tebal. Pancaran mata merah Pocong sering terlihat di sini.',
    staticGlitchLevel: 30,
  },
  {
    id: 'CAM_05',
    name: 'Saluran Udara Kanan (Right Vent Shaft)',
    description: 'Pipa ventilasi sisi timur. Tempat favorit Screechy bertengger mengintai.',
    staticGlitchLevel: 40,
  },
];

export const NIGHTS_CONFIG: NightConfig[] = [
  {
    night: 1,
    title: 'Malam Pertama: Pelatihan Sederhana',
    durationSeconds: 300, // 5 Menit
    animatronicsDifficulty: {
      dreadbear: 2,
      kuntilanak: 1,
      pocong: 0,
      screechy: 0,
    },
    tips: 'Mengecek CCTV tempat boneka berada akan mengunci dan membatalkan pergerakan mereka! Namun, semakin sering membuka monitor CCTV, baterai akan terkuras jauh lebih boros. Gunakan insting Anda untuk memantau pintu kanan-kiri saat tidak membuka CCTV!',
  },
  {
    night: 2,
    title: 'Malam Kedua: Bisikan Dari Vent',
    durationSeconds: 300, // 5 Menit
    animatronicsDifficulty: {
      dreadbear: 4,
      kuntilanak: 3,
      pocong: 2,
      screechy: 0,
    },
    tips: 'Pocong mulai bergerak di CAM_04 (Left Vent). Tetap pantau dia di CCTV untuk menghambat jalannya, atau segera tutup pagar kawat vent jika dia sudah berada tepat di depan ventilasi kantor Anda!',
  },
  {
    night: 3,
    title: 'Malam Ketiga: Orkestra Logam',
    durationSeconds: 300, // 5 Menit
    animatronicsDifficulty: {
      dreadbear: 6,
      kuntilanak: 5,
      pocong: 4,
      screechy: 3,
    },
    tips: 'Screechy sekarang aktif. Jangan biarkan mata Anda lepas dari CCTV terlalu lama, namun awasi konsumsi daya baterai yang semakin ekstra boros saat memantau kamera!',
  },
  {
    night: 4,
    title: 'Malam Keempat: Mimpi Buruk Ganda',
    durationSeconds: 300, // 5 Menit
    animatronicsDifficulty: {
      dreadbear: 9,
      kuntilanak: 8,
      pocong: 8,
      screechy: 6,
    },
    tips: 'Jangan panik! Selaraskan jeda buka-tutup CCTV. Ingat bahwa boneka tidak akan bisa berpindah dari ruangan yang sedang Anda pantau langsung lewat kamera!',
  },
  {
    night: 5,
    title: 'Malam Terakhir: Agresi Maksimum (Custom Night 20/20)',
    durationSeconds: 300, // 5 Menit
    animatronicsDifficulty: {
      dreadbear: 20,
      kuntilanak: 20,
      pocong: 20,
      screechy: 20,
    },
    tips: 'Agresi Level 20! Uji ketangkasan tersulit selama 5 menit penuh. Lakukan penutupan pintu kilat dan gunakan monitor hanya ketika sangat mendesak!',
  },
];
