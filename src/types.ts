/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AnimatronicId = 'dreadbear' | 'kuntilanak' | 'pocong' | 'screechy';

export type LocationId =
  | 'CAM_01' // Main Stage
  | 'CAM_02' // Dark Hallway
  | 'CAM_03' // Supply Closet/Kitchen
  | 'CAM_04' // Left Vent Shaft
  | 'CAM_05' // Right Vent Shaft
  | 'DOOR_LEFT'
  | 'DOOR_RIGHT'
  | 'VENT_GATE'
  | 'OFFICE';

export interface Animatronic {
  id: AnimatronicId;
  name: string;
  indonesianName: string;
  description: string;
  avatarEmoji: string;
  location: LocationId;
  baseBehavior: string;
  color: string;
  aggression: number; // 0 to 20 AI level
  movementTimer: number; // current progress counting towards next move
  isAngry: boolean;
}

export interface SecurityCamera {
  id: string;
  name: string;
  description: string;
  staticGlitchLevel: number; // 0 to 100
}

export interface NightConfig {
  night: number;
  title: string;
  durationSeconds: number; // Night length, usually 360s (6 mins - each hour is 60s)
  animatronicsDifficulty: {
    dreadbear: number;
    kuntilanak: number;
    pocong: number;
    screechy: number;
  };
  tips: string;
}

export interface GameLog {
  id: string;
  time: string;
  text: string;
  type: 'info' | 'warning' | 'danger';
}
