import { useState, useRef } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { Language } from '../types';

interface SoundAtmosphereProps {
  language: Language;
}

export default function SoundAtmosphere({ language }: SoundAtmosphereProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthNodesRef = useRef<{
    padOsc: OscillatorNode;
    padGain: GainNode;
    filter: BiquadFilterNode;
    intervals: number[];
  } | null>(null);

  const startAmbientSynth = () => {
    try {
      // 1. Create context
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtxClass();
      audioCtxRef.current = ctx;

      // 2. Base warm drone pad
      const padOsc = ctx.createOscillator();
      padOsc.type = 'triangle';
      padOsc.frequency.setValueAtTime(110, ctx.currentTime); // A2 note

      const padGain = ctx.createGain();
      padGain.gain.setValueAtTime(0.04, ctx.currentTime); // soft volume

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, ctx.currentTime);

      // Connect drone
      padOsc.connect(filter);
      filter.connect(padGain);
      padGain.connect(ctx.destination);
      padOsc.start();

      // Slow slow filter modulation (subtle breathing effect)
      let modDirection = 1;
      const filterInterval = window.setInterval(() => {
        if (ctx.state === 'suspended') return;
        const currentFreq = filter.frequency.value;
        let newFreq = currentFreq + (10 * modDirection);
        if (newFreq > 600) {
          modDirection = -1;
        } else if (newFreq < 250) {
          modDirection = 1;
        }
        filter.frequency.linearRampToValueAtTime(newFreq, ctx.currentTime + 0.9);
      }, 1000);

      // 3. Periodic beautiful glass chimes (simulating wind / crystal bells)
      // Chime frequencies (A major pentatonic scale for luxury feeling is harmonious)
      const scale = [440, 495, 554, 659, 740, 880, 990, 1108]; // A4, B4, C#5, E5, F#5, A5, etc.
      
      const chimeInterval = window.setInterval(() => {
        if (ctx.state === 'suspended') return;
        if (Math.random() > 0.4) {
          // Play a beautiful chime
          const freq = scale[Math.floor(Math.random() * scale.length)];
          const chimeOsc = ctx.createOscillator();
          const chimeGain = ctx.createGain();
          const delayNode = ctx.createDelay();

          chimeOsc.type = 'sine';
          chimeOsc.frequency.setValueAtTime(freq, ctx.currentTime);

          // Custom glass chime envelope
          chimeGain.gain.setValueAtTime(0.0, ctx.currentTime);
          chimeGain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.05); // sharp attack
          chimeGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3.0); // very long decay

          delayNode.delayTime.setValueAtTime(0.25, ctx.currentTime); // space reverb-like echo

          // Connect direct and delayed
          chimeOsc.connect(chimeGain);
          chimeGain.connect(ctx.destination);

          // Delay loop simulation
          chimeGain.connect(delayNode);
          delayNode.connect(ctx.destination);

          chimeOsc.start();
          chimeOsc.stop(ctx.currentTime + 4.0);
        }
      }, 3500);

      synthNodesRef.current = {
        padOsc,
        padGain,
        filter,
        intervals: [filterInterval, chimeInterval]
      };

      setIsPlaying(true);
    } catch (e) {
      console.error("Web Audio context failed to initialize: ", e);
    }
  };

  const stopAmbientSynth = () => {
    if (synthNodesRef.current) {
      // Clear scheduling intervals
      synthNodesRef.current.intervals.forEach(id => clearInterval(id));
      
      // Stop oscillators
      try {
        synthNodesRef.current.padOsc.stop();
      } catch (err) {}

      // Close context
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }

      synthNodesRef.current = null;
      audioCtxRef.current = null;
    }
    setIsPlaying(false);
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopAmbientSynth();
    } else {
      startAmbientSynth();
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2">
      <button
        onClick={toggleSound}
        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-full bg-[#1b1918]/90 text-amber-200 border border-amber-500/30 hover:border-amber-400 text-xs tracking-wider transition-all duration-300 shadow-xl backdrop-blur-md cursor-pointer hover:scale-105"
        title={language === 'ar' ? 'تشغيل الموسيقى الخلفية العطرية للرياض' : 'Toggle atmospheric Riad aroma pad sound'}
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-4.5 h-4.5 text-amber-300 animate-pulse" />
            <span className="hidden md:inline font-medium">
              {language === 'ar' ? 'موسيقى الرياض نشطة' : 'Riad Ambient Active'}
            </span>
          </>
        ) : (
          <>
            <VolumeX className="w-4.5 h-4.5 text-gray-400" />
            <span className="hidden md:inline text-gray-300">
              {language === 'ar' ? 'صوت الأجواء العطرية' : 'Scent Sound Environment'}
            </span>
          </>
        )}
      </button>

      {isPlaying && (
        <span className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 text-[10px] text-amber-300/90 border border-amber-500/20 backdrop-blur-md animate-fade-in">
          <Sparkles className="w-3 h-3 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>{language === 'ar' ? 'مولد صوتي نشط' : 'Audio Synth procedural'}</span>
        </span>
      )}
    </div>
  );
}
