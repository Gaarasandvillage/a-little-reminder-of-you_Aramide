"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!siteData.music.enabled) return;

    // Create audio element only on the client.
    const audio = new Audio(siteData.music.src);
    audio.loop = true;
    audio.volume = 0.28;
    audio.preload = "none"; // Load audio only when the user requests playback.
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Keep the control hidden when background music is disabled in siteData.
  if (!siteData.music.enabled) return null;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      // Start loading only when the user requests it.
      audio.load();
      audio.play()
        .then(() => setPlaying(true))
        .catch(() => {
          // Autoplay policies or a missing audio file can prevent playback.
          setPlaying(false);
        });
    }
  };

  return (
    <button
      onClick={toggle}
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 px-3 py-2 rounded-full bg-warmwhite/90 border border-champagne shadow-md text-charcoal/80 hover:bg-butter/50 active:scale-95 transition-all min-h-[44px] text-xs sm:text-sm backdrop-blur-sm"
      aria-label={playing ? "Pause background music" : "Play soft background music"}
      title={playing ? "Pause music" : "Play soft music"}
    >
      {playing ? <Volume2 size={16} /> : <VolumeX size={16} />}
      <span className="hidden sm:inline">{playing ? "Sound on" : "Sound"}</span>
    </button>
  );
}
