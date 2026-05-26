/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/audio';

export default function SoundToggle() {
  const [muted, setMuted] = useState(!soundEngine.enabled);

  const toggleSound = () => {
    soundEngine.enabled = !soundEngine.enabled;
    setMuted(!soundEngine.enabled);
    if (soundEngine.enabled) {
      soundEngine.playClick(); // Play a nice diagnostic sound when unmuted
    }
  };

  return (
    <button
      id="sound-toggle-btn"
      onClick={toggleSound}
      className={`relative p-2.5 rounded-xl border flex items-center justify-center transition-all duration-200 cursor-pointer ${
        muted
          ? 'bg-red-950/40 border-red-900 text-red-500 hover:bg-red-900/40'
          : 'bg-yellow-950/30 border-yellow-800 text-yellow-500 hover:bg-yellow-900/30'
      }`}
      title={muted ? 'Aktifkan Suara' : 'Bisukan Suara'}
    >
      {muted ? <VolumeX className="w-5 h-5 animate-pulse" /> : <Volume2 className="w-5 h-5" />}
      <span className="sr-only">Toggle Suara</span>
    </button>
  );
}
