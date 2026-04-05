"use client";

import { useState, useRef, useEffect, useCallback } from "react";

const SUPPORTED_LANGS = ["en", "es", "fr", "de", "it", "pt", "zh-CN", "ja", "ko", "ar"];

function getSelectedLanguage(): string {
  if (typeof document === "undefined") return "en";
  const cookie = document.cookie
    .split(";")
    .find((c) => c.trim().startsWith("googtrans="));
  if (cookie) {
    const val = cookie.split("=")[1];
    const code = val?.split("/").pop() || "en";
    if (SUPPORTED_LANGS.includes(code)) return code;
    const prefix = code.split("-")[0];
    const match = SUPPORTED_LANGS.find((l) => l.startsWith(prefix));
    return match || "en";
  }
  return "en";
}

interface SpeakButtonProps {
  audioKey: "elephant" | "molerat" | "whale";
  label?: string;
}

export default function SpeakButton({
  audioKey,
  label = "Listen to explanation",
}: SpeakButtonProps) {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [showControls, setShowControls] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const controlsRef = useRef<HTMLDivElement>(null);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlaying(false);
    setProgress(0);
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        controlsRef.current &&
        !controlsRef.current.contains(e.target as Node)
      ) {
        if (!playing) setShowControls(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [playing]);

  function play() {
    if (playing) {
      stop();
      return;
    }

    const lang = getSelectedLanguage();
    const src = `/audio/${audioKey}-${lang}.mp3`;

    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    const audio = audioRef.current;
    audio.src = src;
    audio.volume = volume;

    audio.onended = () => {
      setPlaying(false);
      setProgress(0);
    };
    audio.onerror = () => {
      // Fallback to English if language file not found
      audio.src = `/audio/${audioKey}-en.mp3`;
      audio.play().catch(() => setPlaying(false));
    };
    audio.ontimeupdate = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    setPlaying(true);
    setShowControls(true);
    audio.play().catch(() => setPlaying(false));
  }

  function handleVolumeChange(val: number) {
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
  }

  return (
    <div ref={controlsRef} className="mt-3">
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={play}
          className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
            playing
              ? "bg-forest text-white shadow-lg shadow-forest/25"
              : "bg-forest/10 text-forest hover:bg-forest/20 hover:shadow-md"
          }`}
          title={label}
        >
          {/* Doctor / medical expert icon */}
          <svg
            className={`w-5 h-5 flex-shrink-0 ${playing ? "animate-pulse" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 11c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 3.5a2.5 2.5 0 010 5"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 14v3m-2-1.5h4"
            />
          </svg>
          <span>{playing ? "Speaking..." : "Hear Dr. Stu Explain"}</span>
          <svg
            className="w-4 h-4 opacity-60"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M11 5L6 9H2v6h4l5 4V5z"
            />
          </svg>
        </button>

        {showControls && (
          <div className="flex items-center gap-2 bg-white rounded-xl border border-forest/10 shadow-lg px-3 py-2">
            {/* Volume low icon */}
            <svg
              className="w-4 h-4 text-text-light flex-shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 5L6 9H2v6h4l5 4V5z"
              />
            </svg>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
              className="w-20 h-1.5 accent-forest rounded-full cursor-pointer"
              title={`Volume: ${Math.round(volume * 100)}%`}
            />
            {/* Volume high icon */}
            <svg
              className="w-4 h-4 text-text-light flex-shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.536 8.464a5 5 0 010 7.072M11 5L6 9H2v6h4l5 4V5z"
              />
            </svg>

            {/* Stop / Close button */}
            <button
              onClick={() => {
                stop();
                setShowControls(false);
              }}
              className="ml-1 w-7 h-7 flex items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-100 transition-colors flex-shrink-0"
              title="Stop & close"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Progress bar */}
      {playing && (
        <div className="mt-2 h-1 bg-forest/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-forest/60 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
}
