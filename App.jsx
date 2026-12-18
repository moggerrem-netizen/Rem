import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Home,
  Search,
  Library,
  Heart,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  Volume1,
  VolumeX,
  ListMusic,
  Server,
  Upload,
  Music2,
  Disc3,
  Radio,
  X,
  Check,
  Headphones,
  Wifi,
  Plus,
  ChevronDown,
  AlignLeft,
  Sparkles,
  Image as ImageIcon,
  Maximize2,
} from 'lucide-react';

// ============================================================================
// REM MUSIC PLAYER — CONSTANTS & SAMPLE LIBRARY
// Opens with rich sample tracks (live Web Audio synth playback + synced lyrics)
// and also supports importing your own local MP3/WAV/M4A/OGG files.
// ============================================================================
const STORAGE_KEY_LIKES = 'rem-music-likes-v1';
const STORAGE_KEY_PLAYLISTS = 'rem-music-playlists-v1';
const STORAGE_KEY_SERVER = 'rem-music-server-v1';

const SAMPLE_TRACKS = [
  {
    id: 's1',
    title: 'Midnight Rain in Mandalay',
    artist: 'Studio Session',
    album: 'Personal Archive',
    duration: 212,
    genre: 'Lo-Fi',
    bpm: 84,
    wave: 'triangle',
    notes: [261.63, 329.63, 392, 493.88, 392, 329.63, 293.66, 349.23],
    bass: [130.81, 110, 87.31, 98],
    cover: 'from-rose-500 via-red-600 to-zinc-950',
    accent: '#fb7185',
    recommended: true,
    source: 'synth',
    lyrics: [
      { time: 0, text: 'Soft rain tapping on the quiet glass' },
      { time: 18, text: 'City lights reflecting where the evening passed' },
      { time: 38, text: 'Coffee cooling gently by the open door' },
      { time: 58, text: 'Every distant echo feels a little warmer' },
      { time: 80, text: 'Let the melody drift across the room' },
      { time: 105, text: 'Trading heavy silence for a midnight tune' },
      { time: 132, text: 'Slow beats rolling through the neon haze' },
      { time: 160, text: 'Holding onto calm until the break of day' },
    ],
  },
  {
    id: 's2',
    title: 'Electric Avenue Loop',
    artist: 'Synth Collective',
    album: 'Night Drives',
    duration: 234,
    genre: 'Synthwave',
    bpm: 114,
    wave: 'sawtooth',
    notes: [220, 261.63, 329.63, 392, 440, 392, 329.63, 293.66],
    bass: [110, 110, 87.31, 98],
    cover: 'from-fuchsia-600 via-purple-700 to-indigo-950',
    accent: '#e879f9',
    recommended: true,
    source: 'synth',
    lyrics: [
      { time: 0, text: 'Headlights cutting through the violet sky' },
      { time: 20, text: 'Dashboard glowing as the miles roll by' },
      { time: 42, text: 'Bassline steady like a racing heart' },
      { time: 65, text: 'Every turn feels like a brand new start' },
      { time: 92, text: 'Analog dreams in the rear-view glass' },
      { time: 120, text: 'Chasing the horizon moving twice as fast' },
      { time: 150, text: 'No destination just the open lane' },
      { time: 185, text: 'Riding on the rhythm till the morning came' },
    ],
  },
  {
    id: 's3',
    title: 'Soft Coffee Morning',
    artist: 'Nora Hayes',
    album: 'Acoustic Tapes',
    duration: 189,
    genre: 'Chill',
    bpm: 92,
    wave: 'sine',
    notes: [293.66, 369.99, 440, 554.37, 440, 369.99, 329.63, 440],
    bass: [146.83, 123.47, 98, 110],
    cover: 'from-amber-500 via-orange-600 to-rose-950',
    accent: '#fbbf24',
    recommended: true,
    source: 'synth',
    lyrics: [
      { time: 0, text: 'Golden sunlight spilling on the wooden floor' },
      { time: 22, text: 'Nothing rushing us outside the door' },
      { time: 45, text: 'Steam rising slowly from a ceramic cup' },
      { time: 70, text: 'Breathe in the quiet as the town wakes up' },
      { time: 98, text: 'Simple chords hanging in the morning air' },
      { time: 126, text: 'No need to hurry anywhere' },
      { time: 152, text: 'Just a peaceful rhythm keeping us aligned' },
    ],
  },
  {
    id: 's4',
    title: 'Deep Focus Signal',
    artist: 'Analog Drift',
    album: 'Work Mode',
    duration: 260,
    genre: 'Ambient',
    bpm: 76,
    wave: 'sine',
    notes: [196, 246.94, 293.66, 369.99, 293.66, 246.94, 220, 293.66],
    bass: [98, 98, 82.41, 110],
    cover: 'from-emerald-500 via-teal-700 to-slate-950',
    accent: '#34d399',
    recommended: true,
    source: 'synth',
    lyrics: [
      { time: 0, text: '[ Instrumental Ambient Loop ]' },
      { time: 45, text: 'Clear mind • steady signal • deep focus' },
      { time: 95, text: 'Let the background fade into soft waves' },
      { time: 150, text: '[ Soft Pad Swell ]' },
      { time: 205, text: 'Stay in flow until the task is done' },
    ],
  },
  {
    id: 's5',
    title: 'City Lights Express',
    artist: 'Jules Park',
    album: 'Late Metro',
    duration: 205,
    genre: 'Electronic',
    bpm: 122,
    wave: 'sawtooth',
    notes: [246.94, 293.66, 369.99, 440, 493.88, 440, 369.99, 329.63],
    bass: [123.47, 98, 110, 82.41],
    cover: 'from-sky-500 via-blue-700 to-slate-950',
    accent: '#38bdf8',
    recommended: false,
    source: 'synth',
    lyrics: [
      { time: 0, text: 'Late train humming under sleeping streets' },
      { time: 25, text: 'Electric pulse beneath the station lights' },
      { time: 52, text: 'Windows flashing silver through the dark' },
      { time: 82, text: 'Every shadow glowing with a spark' },
      { time: 118, text: 'One more stop before the silence falls' },
      { time: 155, text: 'Echoes dancing down the empty halls' },
    ],
  },
  {
    id: 's6',
    title: 'Golden Horizon',
    artist: 'Theo Lin',
    album: 'Home Recordings',
    duration: 221,
    genre: 'Indie',
    bpm: 96,
    wave: 'triangle',
    notes: [277.18, 329.63, 415.3, 493.88, 415.3, 369.99, 329.63, 277.18],
    bass: [138.59, 110, 123.47, 82.41],
    cover: 'from-orange-500 via-pink-600 to-purple-950',
    accent: '#fb923c',
    recommended: false,
    source: 'synth',
    lyrics: [
      { time: 0, text: 'Painted clouds drifting over distant hills' },
      { time: 28, text: 'Warm wind carrying a summer song' },
      { time: 58, text: 'Time slows down beneath the amber sky' },
      { time: 92, text: 'Watch the evening colors come alive' },
      { time: 130, text: 'Every moment humming soft and true' },
      { time: 168, text: 'Till the stars light up the fading blue' },
    ],
  },
  {
    id: 's7',
    title: 'Starlight Rooftop',
    artist: 'Kai Mercer',
    album: 'After Hours',
    duration: 198,
    genre: 'Pop',
    bpm: 108,
    wave: 'triangle',
    notes: [329.63, 392, 493.88, 587.33, 493.88, 392, 349.23, 440],
    bass: [164.81, 130.81, 146.83, 123.47],
    cover: 'from-violet-500 via-indigo-600 to-slate-950',
    accent: '#a78bfa',
    recommended: false,
    source: 'synth',
    lyrics: [
      { time: 0, text: 'Up above the noise the air is clear' },
      { time: 26, text: 'Silver constellations shining near' },
      { time: 54, text: 'Turn the speakers up a little more' },
      { time: 86, text: 'Let the night unfold like never before' },
      { time: 120, text: 'Dancing slowly underneath the glow' },
      { time: 155, text: 'Nowhere else we ever need to go' },
    ],
  },
  {
    id: 's8',
    title: 'Velvet Jazz Café',
    artist: 'Mina Sato',
    album: 'Rainy Evenings',
    duration: 244,
    genre: 'Jazz',
    bpm: 88,
    wave: 'sine',
    notes: [261.63, 311.13, 392, 466.16, 392, 349.23, 311.13, 261.63],
    bass: [130.81, 116.54, 103.83, 98],
    cover: 'from-teal-500 via-cyan-700 to-slate-950',
    accent: '#2dd4bf',
    recommended: false,
    source: 'synth',
    lyrics: [
      { time: 0, text: 'Soft snare brushes in the corner booth' },
      { time: 30, text: 'Warm piano rolling smooth and loose' },
      { time: 65, text: 'Rain drops swaying on the window pane' },
      { time: 105, text: 'Every note dissolving all the strain' },
      { time: 145, text: 'Stay a little longer by the light' },
      { time: 185, text: 'Let the melody carry through the night' },
    ],
  },
];

const INITIAL_PLAYLISTS = [
  {
    id: 'pl-night',
    name: 'Late Night Mix',
    description: 'Smooth synth and lo-fi tracks from your archive.',
    cover: 'from-rose-500 via-fuchsia-700 to-slate-950',
    trackIds: ['s1', 's2', 's5', 's7'],
  },
  {
    id: 'pl-work',
    name: 'Deep Focus',
    description: 'Minimal, distraction-free sounds for coding and study.',
    cover: 'from-emerald-500 via-teal-700 to-zinc-950',
    trackIds: ['s4', 's3', 's6', 's8'],
  },
];

const GENRE_TILES = [
  { name: 'Lo-Fi', color: 'from-rose-600 to-red-900' },
  { name: 'Synthwave', color: 'from-fuchsia-600 to-purple-900' },
  { name: 'Chill', color: 'from-amber-500 to-orange-800' },
  { name: 'Ambient', color: 'from-emerald-600 to-teal-900' },
  { name: 'Electronic', color: 'from-sky-600 to-blue-900' },
  { name: 'Indie', color: 'from-orange-500 to-pink-800' },
  { name: 'Pop', color: 'from-violet-600 to-indigo-900' },
  { name: 'Jazz', color: 'from-teal-500 to-cyan-900' },
];

// ============================================================================
// HELPERS
// ============================================================================
function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors gracefully
  }
}

function formatTime(sec) {
  const safe = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

// ============================================================================
// REUSABLE COMPONENTS
// ============================================================================
function AlbumCover({ gradient, size = 'md', isLiked = false, className = '' }) {
  const sizes = {
    xs: 'h-11 w-11 rounded-lg',
    sm: 'h-12 w-12 rounded-lg',
    md: 'h-14 w-14 rounded-xl',
    lg: 'h-44 w-44 rounded-2xl sm:h-52 sm:w-52',
    xl: 'h-56 w-56 rounded-3xl sm:h-72 sm:w-72',
    rec: 'h-44 w-44 rounded-2xl sm:h-48 sm:w-48',
  };

  if (isLiked) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-rose-500 via-pink-600 to-red-700 shadow-lg ${sizes[size]} ${className}`}
      >
        <Heart
          className={
            size === 'lg' || size === 'xl'
              ? 'h-16 w-16 fill-white text-white'
              : size === 'xs'
              ? 'h-4 w-4 fill-white text-white'
              : 'h-6 w-6 fill-white text-white'
          }
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br shadow-lg ${gradient} ${sizes[size]} ${className}`}
    >
      <div className="absolute -right-1/4 -top-1/4 h-2/3 w-2/3 rounded-full bg-white/15 blur-2xl" />
      <div className="absolute -bottom-1/4 -left-1/4 h-1/2 w-1/2 rounded-full bg-black/35 blur-xl" />
      {size === 'xl' || size === 'lg' ? (
        <Disc3 className="relative h-24 w-24 text-white/85 drop-shadow" strokeWidth={1.3} />
      ) : size === 'rec' ? (
        <Music2 className="relative h-14 w-14 text-white/85 drop-shadow" strokeWidth={1.4} />
      ) : (
        <Music2 className="relative h-5 w-5 text-white/85" strokeWidth={1.8} />
      )}
    </div>
  );
}

// Dynamic visualizer with 3 selectable visual shapes/styles
function DynamicVisualizer({ isPlaying, accentColor, styleType }) {
  const barHeights = [36, 74, 52, 94, 68, 86, 42, 80, 62, 90, 48, 72, 58, 84];

  if (styleType === 'orb') {
    return (
      <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
        <div
          className={`absolute inset-4 rounded-full blur-2xl transition-all duration-700 ${
            isPlaying ? 'animate-pulse opacity-70' : 'opacity-30'
          }`}
          style={{ backgroundColor: accentColor || '#1DB954' }}
        />
        <div
          className={`absolute inset-8 rounded-full border-2 border-white/25 transition-transform duration-700 ${
            isPlaying ? 'animate-spin' : ''
          }`}
          style={{ animationDuration: '9s' }}
        />
        <div
          className={`relative flex h-28 w-28 items-center justify-center rounded-full border border-white/30 bg-black/40 backdrop-blur-md transition-transform ${
            isPlaying ? 'scale-110' : 'scale-95'
          }`}
        >
          <Disc3
            className={`h-14 w-14 text-white ${isPlaying ? 'animate-spin' : ''}`}
            style={{ animationDuration: '4s' }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-44 w-full max-w-sm items-end justify-center gap-1.5 sm:h-52 sm:gap-2">
      {barHeights.map((h, i) => (
        <span
          key={i}
          className={`w-2.5 rounded-full transition-all duration-300 sm:w-3 ${
            isPlaying ? 'animate-pulse' : 'opacity-35'
          }`}
          style={{
            height: isPlaying ? `${h}%` : '14%',
            background: `linear-gradient(to top, ${accentColor || '#1DB954'}, #ffffff)`,
            animationDuration: `${0.42 + (i % 5) * 0.13}s`,
          }}
        />
      ))}
    </div>
  );
}

// Compact horizontal elongated track rows (used under Recommend & in lists)
function TrackRows({
  tracks,
  currentTrackId,
  isPlaying,
  likedIds,
  onPlay,
  onToggleLike,
  emptyMessage,
}) {
  if (tracks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-12 text-center">
        <Headphones className="mb-3 h-10 w-10 text-zinc-500" />
        <p className="text-sm text-zinc-400">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      {tracks.map((track) => {
        const isCurrent = track.id === currentTrackId;
        const isLiked = likedIds.includes(track.id);

        return (
          <div
            key={track.id}
            onClick={() => onPlay(track, tracks)}
            className={`group flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 transition ${
              isCurrent
                ? 'bg-white/12 ring-1 ring-white/10'
                : 'bg-white/[0.03] hover:bg-white/[0.08]'
            }`}
          >
            <div className="relative shrink-0">
              <AlbumCover gradient={track.cover} size="xs" />
              <div
                className={`absolute inset-0 flex items-center justify-center rounded-lg bg-black/45 transition ${
                  isCurrent && isPlaying
                    ? 'opacity-100'
                    : 'opacity-0 group-hover:opacity-100'
                }`}
              >
                {isCurrent && isPlaying ? (
                  <Radio className="h-4 w-4 animate-pulse text-[#1DB954]" />
                ) : (
                  <Play className="h-4 w-4 fill-white text-white" />
                )}
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <p
                className={`truncate text-sm font-medium ${
                  isCurrent ? 'text-[#1DB954]' : 'text-white'
                }`}
              >
                {track.title}
              </p>
              <p className="truncate text-xs text-zinc-400">
                {track.artist} • {track.genre}
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleLike(track.id);
              }}
              aria-label={isLiked ? 'Remove from Liked' : 'Add to Liked'}
              className={`rounded-full p-1.5 transition ${
                isLiked
                  ? 'text-[#1DB954]'
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-[#1DB954]' : ''}`} />
            </button>

            <span className="w-10 text-right text-xs tabular-nums text-zinc-400">
              {formatTime(track.duration)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================================
// MAIN APP: Rem Music Player
// ============================================================================
export default function App() {
  // Library state
  const [tracks, setTracks] = useState(SAMPLE_TRACKS);
  const [likedIds, setLikedIds] = useState(() => loadJson(STORAGE_KEY_LIKES, ['s1', 's3']));
  const [playlists, setPlaylists] = useState(() =>
    loadJson(STORAGE_KEY_PLAYLISTS, INITIAL_PLAYLISTS)
  );
  const [serverConfig, setServerConfig] = useState(() =>
    loadJson(STORAGE_KEY_SERVER, {
      type: 'navidrome',
      url: 'https://music.yourdomain.com',
      username: '',
    })
  );
  const [savedServerNotice, setSavedServerNotice] = useState(false);

  // Navigation & Full-Screen Player state
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'search' | 'library' | 'liked' | 'playlist' | 'server'
  const [activePlaylistId, setActivePlaylistId] = useState(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [fullScreenMode, setFullScreenMode] = useState('art'); // 'art' | 'lyrics' | 'visual'
  const [visualStyle, setVisualStyle] = useState('bars'); // 'bars' | 'orb'

  // Launch splash screen animation (auto-hides smoothly after ~1.8s)
  const [showSplash, setShowSplash] = useState(true);
  const [splashFading, setSplashFading] = useState(false);


  // Search & UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [showQueue, setShowQueue] = useState(false);
  const [isAddingPlaylist, setIsAddingPlaylist] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');

  // Playback state
  const [currentTrack, setCurrentTrack] = useState(SAMPLE_TRACKS[0]);
  const [queue, setQueue] = useState(SAMPLE_TRACKS);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(SAMPLE_TRACKS[0].duration);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState('all'); // 'off' | 'all' | 'one'

  // Audio refs
  const htmlAudioRef = useRef(null);
  const fileInputRef = useRef(null);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const stepIndexRef = useRef(0);

  // Persist user data
  useEffect(() => saveJson(STORAGE_KEY_LIKES, likedIds), [likedIds]);
  useEffect(() => saveJson(STORAGE_KEY_PLAYLISTS, playlists), [playlists]);
  useEffect(() => saveJson(STORAGE_KEY_SERVER, serverConfig), [serverConfig]);

  // Trigger launch splash fade-out on startup
  useEffect(() => {
    if (!showSplash) return;
    setSplashFading(false);
    const fadeTimer = setTimeout(() => setSplashFading(true), 1350);
    const hideTimer = setTimeout(() => setShowSplash(false), 1850);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [showSplash]);

  // Keep volume in sync
  useEffect(() => {
    const vol = isMuted ? 0 : volume;
    if (htmlAudioRef.current) htmlAudioRef.current.volume = vol;
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        vol * 0.22,
        audioCtxRef.current.currentTime,
        0.04
      );
    }
  }, [volume, isMuted]);

  function ensureAudioCtx() {
    if (!audioCtxRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      const ctx = new Ctx();
      const gain = ctx.createGain();
      gain.gain.value = (isMuted ? 0 : volume) * 0.22;
      gain.connect(ctx.destination);
      audioCtxRef.current = ctx;
      masterGainRef.current = gain;
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }

  // Local <audio> playback
  useEffect(() => {
    const el = htmlAudioRef.current;
    if (!el) return;
    if (currentTrack?.source === 'local' && currentTrack.url) {
      if (el.src !== currentTrack.url) {
        el.src = currentTrack.url;
        el.load();
      }
      if (isPlaying) el.play().catch(() => {});
      else el.pause();
    } else {
      el.pause();
    }
  }, [currentTrack, isPlaying]);

  // Built-in Web Audio synth playback for sample tracks
  useEffect(() => {
    if (!isPlaying || !currentTrack || currentTrack.source !== 'synth') return;
    const ctx = ensureAudioCtx();
    if (!ctx || !masterGainRef.current) return;

    const beatMs = (60 / currentTrack.bpm) * 500;
    function playStep() {
      const now = ctx.currentTime;
      const step = stepIndexRef.current;
      const note = currentTrack.notes[step % currentTrack.notes.length];
      const bass = currentTrack.bass[Math.floor(step / 4) % currentTrack.bass.length];

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const env = ctx.createGain();
      osc.type = currentTrack.wave;
      osc.frequency.setValueAtTime(note, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(currentTrack.wave === 'sawtooth' ? 1150 : 1900, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(0.3, now + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0001, now + (beatMs / 1000) * 0.94);

      osc.connect(filter);
      filter.connect(env);
      env.connect(masterGainRef.current);
      osc.start(now);
      osc.stop(now + beatMs / 1000);

      if (step % 4 === 0) {
        const bOsc = ctx.createOscillator();
        const bEnv = ctx.createGain();
        bOsc.type = 'sine';
        bOsc.frequency.setValueAtTime(bass, now);
        bEnv.gain.setValueAtTime(0.0001, now);
        bEnv.gain.exponentialRampToValueAtTime(0.5, now + 0.04);
        bEnv.gain.exponentialRampToValueAtTime(0.0001, now + (beatMs * 3.8) / 1000);
        bOsc.connect(bEnv);
        bEnv.connect(masterGainRef.current);
        bOsc.start(now);
        bOsc.stop(now + (beatMs * 4) / 1000);
      }
      stepIndexRef.current += 1;
    }

    playStep();
    const timer = setInterval(playStep, beatMs);
    return () => clearInterval(timer);
  }, [isPlaying, currentTrack]);

  // Synth timer for progress bar & synced lyrics
  useEffect(() => {
    if (!isPlaying || !currentTrack || currentTrack.source !== 'synth') return;
    const timer = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 1 >= currentTrack.duration) {
          handleEnded();
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, currentTrack, queue, shuffle, repeatMode]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, []);

  // Playback Handlers
  function handlePlayTrack(track, newQueue) {
    ensureAudioCtx();
    if (newQueue && newQueue.length > 0) setQueue(newQueue);
    if (currentTrack?.id === track.id) {
      setIsPlaying((p) => !p);
      return;
    }
    stepIndexRef.current = 0;
    setCurrentTrack(track);
    setCurrentTime(0);
    setDuration(track.duration || 0);
    setIsPlaying(true);
  }

  function handleNext() {
    if (queue.length === 0) return;
    ensureAudioCtx();
    if (shuffle && queue.length > 1) {
      const others = queue.filter((t) => t.id !== currentTrack?.id);
      const next = others[Math.floor(Math.random() * others.length)];
      stepIndexRef.current = 0;
      setCurrentTrack(next);
      setCurrentTime(0);
      setDuration(next.duration || 0);
      setIsPlaying(true);
      return;
    }
    const idx = queue.findIndex((t) => t.id === currentTrack?.id);
    const next = queue[(idx + 1) % queue.length];
    stepIndexRef.current = 0;
    setCurrentTrack(next);
    setCurrentTime(0);
    setDuration(next.duration || 0);
    setIsPlaying(true);
  }

  function handlePrev() {
    if (queue.length === 0) return;
    ensureAudioCtx();
    if (currentTime > 3) {
      if (currentTrack?.source === 'local' && htmlAudioRef.current) {
        htmlAudioRef.current.currentTime = 0;
      }
      setCurrentTime(0);
      return;
    }
    const idx = queue.findIndex((t) => t.id === currentTrack?.id);
    const prev = queue[(idx - 1 + queue.length) % queue.length];
    stepIndexRef.current = 0;
    setCurrentTrack(prev);
    setCurrentTime(0);
    setDuration(prev.duration || 0);
    setIsPlaying(true);
  }

  function handleEnded() {
    if (repeatMode === 'one') {
      if (currentTrack?.source === 'local' && htmlAudioRef.current) {
        htmlAudioRef.current.currentTime = 0;
        htmlAudioRef.current.play().catch(() => {});
      }
      stepIndexRef.current = 0;
      setCurrentTime(0);
      return;
    }
    if (repeatMode === 'off') {
      const idx = queue.findIndex((t) => t.id === currentTrack?.id);
      if (idx === queue.length - 1 && !shuffle) {
        setIsPlaying(false);
        return;
      }
    }
    handleNext();
  }

  function handleSeek(value) {
    const num = Number(value);
    setCurrentTime(num);
    if (currentTrack?.source === 'local' && htmlAudioRef.current) {
      htmlAudioRef.current.currentTime = num;
    }
  }

  function handleToggleLike(trackId) {
    setLikedIds((prev) =>
      prev.includes(trackId) ? prev.filter((id) => id !== trackId) : [trackId, ...prev]
    );
  }

  function handleLocalFiles(event) {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;
    const palette = [
      { cover: 'from-rose-600 via-pink-700 to-zinc-950', accent: '#fb7185' },
      { cover: 'from-indigo-600 via-blue-700 to-slate-950', accent: '#818cf8' },
      { cover: 'from-teal-500 via-emerald-700 to-zinc-950', accent: '#2dd4bf' },
    ];
    const imported = files.map((file, idx) => {
      const style = palette[idx % palette.length];
      return {
        id: `local-${Date.now()}-${idx}`,
        title: file.name.replace(/\.[^/.]+$/, ''),
        artist: 'Local Audio',
        album: 'My Device',
        duration: 0,
        genre: 'Local',
        cover: style.cover,
        accent: style.accent,
        recommended: true,
        source: 'local',
        url: URL.createObjectURL(file),
        lyrics: [
          { time: 0, text: 'No synced lyrics added for this local file yet.' },
        ],
      };
    });
    setTracks((prev) => [...imported, ...prev]);
    setQueue((prev) => [...imported, ...prev]);
    handlePlayTrack(imported[0], [...imported, ...queue]);
    event.target.value = '';
  }

  function handleCreatePlaylist(e) {
    e.preventDefault();
    const trimmed = newPlaylistName.trim();
    if (!trimmed) return;
    const newPl = {
      id: `pl-${Date.now()}`,
      name: trimmed,
      description: 'Personal playlist.',
      cover: 'from-emerald-500 via-teal-700 to-zinc-950',
      trackIds: currentTrack ? [currentTrack.id] : [],
    };
    setPlaylists((prev) => [newPl, ...prev]);
    setNewPlaylistName('');
    setIsAddingPlaylist(false);
    setActivePlaylistId(newPl.id);
    setActiveTab('playlist');
  }

  function handleSaveServerConfig(e) {
    e.preventDefault();
    setSavedServerNotice(true);
    setTimeout(() => setSavedServerNotice(false), 3000);
  }

  // Derived data
  const recommendedTracks = useMemo(
    () => tracks.filter((t) => t.recommended),
    [tracks]
  );

  const likedTracks = useMemo(
    () => likedIds.map((id) => tracks.find((t) => t.id === id)).filter(Boolean),
    [likedIds, tracks]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tracks.filter((t) => {
      const matchesGenre = selectedGenre === 'All' || t.genre === selectedGenre;
      if (!matchesGenre) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q) ||
        (t.genre && t.genre.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedGenre, tracks]);

  const activePlaylist =
    activeTab === 'playlist'
      ? playlists.find((p) => p.id === activePlaylistId)
      : null;

  const activePlaylistTracks = activePlaylist
    ? activePlaylist.trackIds.map((id) => tracks.find((t) => t.id === id)).filter(Boolean)
    : [];

  const isCurrentLiked = currentTrack ? likedIds.includes(currentTrack.id) : false;

  // Determine active lyric line based on currentTime
  const activeLyricIndex = useMemo(() => {
    const list = currentTrack?.lyrics || [];
    let idx = 0;
    for (let i = 0; i < list.length; i++) {
      if (currentTime >= list[i].time) idx = i;
    }
    return idx;
  }, [currentTrack, currentTime]);

  // Render active main screen
  function renderContent() {
    // 1. SEARCH
    if (activeTab === 'search') {
      return (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-white">Search</h1>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/20"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Add MP3/WAV</span>
            </button>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search songs, artists, albums, or genres..."
              autoFocus
              className="w-full rounded-full bg-white py-3 pl-11 pr-10 text-sm font-medium text-black placeholder-zinc-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
            />
            {(searchQuery || selectedGenre !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedGenre('All');
                }}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'Lo-Fi', 'Synthwave', 'Chill', 'Ambient', 'Electronic', 'Indie', 'Pop', 'Jazz'].map(
              (g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setSelectedGenre(g)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    selectedGenre === g
                      ? 'bg-[#1DB954] text-black'
                      : 'bg-white/10 text-zinc-200 hover:bg-white/20'
                  }`}
                >
                  {g}
                </button>
              )
            )}
          </div>

          {!searchQuery.trim() && selectedGenre === 'All' && (
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white">Browse all</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {GENRE_TILES.map((tile) => (
                  <button
                    key={tile.name}
                    type="button"
                    onClick={() => setSelectedGenre(tile.name)}
                    className={`relative h-24 overflow-hidden rounded-xl bg-gradient-to-br p-3.5 text-left transition hover:scale-[1.02] ${tile.color}`}
                  >
                    <span className="text-sm font-bold text-white">{tile.name}</span>
                    <Disc3 className="absolute -bottom-3 -right-3 h-14 w-14 rotate-12 text-white/25" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <p className="text-xs font-medium text-zinc-400">
              {searchResults.length} {searchResults.length === 1 ? 'track' : 'tracks'} found
            </p>
            <TrackRows
              tracks={searchResults}
              currentTrackId={currentTrack?.id}
              isPlaying={isPlaying}
              likedIds={likedIds}
              onPlay={handlePlayTrack}
              onToggleLike={handleToggleLike}
              emptyMessage="No matching songs found. Try another keyword or import your own MP3 files."
            />
          </div>
        </div>
      );
    }

    // 2. LIBRARY
    if (activeTab === 'library') {
      return (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-white">Your Library</h1>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAddingPlaylist((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-white/20"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>New Playlist</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('server')}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-white/20"
              >
                <Server className="h-3.5 w-3.5 text-[#1DB954]" />
                <span>Server</span>
              </button>
            </div>
          </div>

          {isAddingPlaylist && (
            <form onSubmit={handleCreatePlaylist} className="flex items-center gap-2">
              <input
                type="text"
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                placeholder="Enter playlist name..."
                autoFocus
                className="flex-1 rounded-xl border border-white/10 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-zinc-400 focus:border-[#1DB954] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#1DB954] px-4 py-2.5 text-sm font-semibold text-black hover:bg-[#1ed760]"
              >
                Create
              </button>
            </form>
          )}

          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setActiveTab('liked')}
              className="flex w-full items-center gap-3.5 rounded-xl bg-white/[0.04] p-3 text-left transition hover:bg-white/10"
            >
              <AlbumCover isLiked size="md" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white">Liked Songs</p>
                <p className="text-xs text-zinc-400">
                  Playlist • {likedIds.length} songs
                </p>
              </div>
            </button>

            {playlists.map((pl) => (
              <button
                key={pl.id}
                type="button"
                onClick={() => {
                  setActivePlaylistId(pl.id);
                  setActiveTab('playlist');
                }}
                className="flex w-full items-center gap-3.5 rounded-xl bg-white/[0.04] p-3 text-left transition hover:bg-white/10"
              >
                <AlbumCover gradient={pl.cover} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">{pl.name}</p>
                  <p className="truncate text-xs text-zinc-400">
                    Playlist • {pl.trackIds.length} songs
                  </p>
                </div>
              </button>
            ))}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full items-center gap-3.5 rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-3 text-left transition hover:bg-white/[0.06]"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <Upload className="h-5 w-5 text-[#1DB954]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white">Import Local Audio</p>
                <p className="text-xs text-zinc-400">
                  Add MP3, WAV, M4A, or OGG files from your device
                </p>
              </div>
            </button>
          </div>
        </div>
      );
    }

    // 3. SERVER SETTINGS
    if (activeTab === 'server') {
      return (
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">
                Self-Hosted Server
              </h1>
              <p className="mt-1 text-xs text-zinc-400">
                Save your Navidrome, Jellyfin, or Subsonic server settings.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('library')}
              className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/20"
            >
              Back
            </button>
          </div>

          <form
            onSubmit={handleSaveServerConfig}
            className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Server className="h-5 w-5 text-[#1DB954]" />
                <span className="text-sm font-semibold text-white">Connection</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-zinc-300">
                <Wifi className="h-3 w-3 text-amber-400" />
                Preview Mode
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block space-y-1 text-xs text-zinc-400">
                <span>Server Type</span>
                <select
                  value={serverConfig.type}
                  onChange={(e) =>
                    setServerConfig((p) => ({ ...p, type: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/10 bg-zinc-900 px-3 py-2.5 text-sm text-white focus:border-[#1DB954] focus:outline-none"
                >
                  <option value="navidrome">Navidrome (Subsonic API)</option>
                  <option value="jellyfin">Jellyfin</option>
                  <option value="plex">Plex</option>
                </select>
              </label>

              <label className="block space-y-1 text-xs text-zinc-400">
                <span>Username</span>
                <input
                  type="text"
                  value={serverConfig.username}
                  onChange={(e) =>
                    setServerConfig((p) => ({ ...p, username: e.target.value }))
                  }
                  placeholder="your-username"
                  className="w-full rounded-xl border border-white/10 bg-zinc-900 px-3 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#1DB954] focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs text-zinc-400">
              <span>Server URL</span>
              <input
                type="url"
                value={serverConfig.url}
                onChange={(e) =>
                  setServerConfig((p) => ({ ...p, url: e.target.value }))
                }
                placeholder="https://music.yourdomain.com"
                className="w-full rounded-xl border border-white/10 bg-zinc-900 px-3 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#1DB954] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-zinc-400">
                Preview plays sample synth tracks and local MP3/WAV imports; it cannot connect directly to your private server.
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1DB954] px-5 py-2 text-sm font-semibold text-black transition hover:bg-[#1ed760]"
              >
                {savedServerNotice ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Saved</span>
                  </>
                ) : (
                  <span>Save</span>
                )}
              </button>
            </div>
          </form>
        </div>
      );
    }

    // 4. LIKED SONGS OR PLAYLIST DETAIL
    if (activeTab === 'liked' || activePlaylist) {
      const isLikedView = activeTab === 'liked';
      const listTracks = isLikedView ? likedTracks : activePlaylistTracks;
      const title = isLikedView ? 'Liked Songs' : activePlaylist.name;
      const desc = isLikedView ? 'Your saved favorites.' : activePlaylist.description;
      const listPlaying = isPlaying && listTracks.some((t) => t.id === currentTrack?.id);

      return (
        <div className="space-y-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
            <AlbumCover
              gradient={isLikedView ? '' : activePlaylist.cover}
              isLiked={isLikedView}
              size="lg"
            />
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1DB954]">
                Playlist
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {title}
              </h1>
              <p className="text-sm text-zinc-300">{desc}</p>
              <p className="text-xs text-zinc-400">{listTracks.length} songs</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={listTracks.length === 0}
              onClick={() =>
                listPlaying
                  ? setIsPlaying(false)
                  : handlePlayTrack(listTracks[0], listTracks)
              }
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1DB954] text-black shadow-lg transition hover:scale-105 hover:bg-[#1ed760] disabled:opacity-40"
            >
              {listPlaying ? (
                <Pause className="h-5 w-5 fill-black" />
              ) : (
                <Play className="h-5 w-5 translate-x-0.5 fill-black" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setShuffle((p) => !p)}
              className={`rounded-full p-2.5 transition hover:bg-white/10 ${
                shuffle ? 'text-[#1DB954]' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Shuffle className="h-5 w-5" />
            </button>
          </div>

          <TrackRows
            tracks={listTracks}
            currentTrackId={currentTrack?.id}
            isPlaying={isPlaying}
            likedIds={likedIds}
            onPlay={handlePlayTrack}
            onToggleLike={handleToggleLike}
            emptyMessage="Tap the heart icon on any song to save it here."
          />
        </div>
      );
    }

    // 5. HOME VIEW: Top Horizontal Recommend Carousel + Compact Elongated Song Rows
    return (
      <div className="space-y-8">
        {/* App Header */}
        <header className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Welcome
          </h1>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/10 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-white/20"
          >
            <Upload className="h-3.5 w-3.5 text-[#1DB954]" />
            <span>Import MP3</span>
          </button>
        </header>

        {/* RECOMMEND — Large Horizontal Scrollable Cards */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight text-white">Recommend</h2>
            <span className="text-[11px] font-medium text-zinc-400">Swipe sideways →</span>
          </div>

          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-8 sm:px-8">
            {recommendedTracks.map((track) => {
              const isCurrent = track.id === currentTrack?.id;
              return (
                <div
                  key={track.id}
                  onClick={() => handlePlayTrack(track, tracks)}
                  className="group w-44 shrink-0 cursor-pointer snap-start sm:w-48"
                >
                  <div className="relative mb-2.5 overflow-hidden rounded-2xl">
                    <AlbumCover gradient={track.cover} size="rec" />
                    <button
                      type="button"
                      aria-label={isCurrent && isPlaying ? 'Pause' : 'Play'}
                      className={`absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#1DB954] text-black shadow-xl transition hover:scale-105 ${
                        isCurrent && isPlaying
                          ? 'opacity-100'
                          : 'translate-y-1 opacity-90 group-hover:translate-y-0 group-hover:opacity-100'
                      }`}
                    >
                      {isCurrent && isPlaying ? (
                        <Pause className="h-5 w-5 fill-black" />
                      ) : (
                        <Play className="h-5 w-5 translate-x-0.5 fill-black" />
                      )}
                    </button>
                  </div>
                  <p
                    className={`truncate text-sm font-semibold ${
                      isCurrent ? 'text-[#1DB954]' : 'text-white'
                    }`}
                  >
                    {track.title}
                  </p>
                  <p className="truncate text-xs text-zinc-400">{track.artist}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* COMPACT ELONGATED SONG LIST */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight text-white">More Music</h2>
            <span className="text-xs text-zinc-400">{tracks.length} tracks</span>
          </div>

          <TrackRows
            tracks={tracks}
            currentTrackId={currentTrack?.id}
            isPlaying={isPlaying}
            likedIds={likedIds}
            onPlay={handlePlayTrack}
            onToggleLike={handleToggleLike}
            emptyMessage="No tracks loaded yet."
          />
        </section>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-[#0a0a0c] text-white select-none">
      {/* LAUNCH SPLASH / ENTRANCE ANIMATION */}
      {showSplash && (
        <div
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0c] transition-opacity duration-500 ${
            splashFading ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          <div className="relative flex flex-col items-center gap-5">
            {/* Ambient glow behind emblem */}
            <div className="absolute -inset-10 animate-pulse rounded-full bg-gradient-to-tr from-[#1DB954]/30 via-sky-500/20 to-emerald-500/25 blur-3xl" />

            {/* Animated spinning vinyl emblem */}
            <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#1DB954] via-emerald-500 to-sky-500 shadow-2xl shadow-emerald-950/60">
              <Disc3
                className="h-14 w-14 animate-spin text-[#0a0a0c]"
                style={{ animationDuration: '2.4s' }}
                strokeWidth={2}
              />
            </div>

            {/* Title + Equalizer pulse */}
            <div className="relative text-center">
              <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Rem Music Player
              </h1>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
                Sound in Motion
              </p>
            </div>

            <div className="relative flex h-5 items-end gap-1.5">
              {[0.55, 0.9, 0.65, 1, 0.7].map((h, i) => (
                <span
                  key={i}
                  className="w-1.5 animate-pulse rounded-full bg-[#1DB954]"
                  style={{
                    height: `${Math.round(h * 20)}px`,
                    animationDuration: `${0.45 + i * 0.12}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hidden Audio + File Input */}
      <audio
        ref={htmlAudioRef}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={handleEnded}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        multiple
        onChange={handleLocalFiles}
        className="hidden"
      />

      {/* MAIN CONTENT */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-25 transition-colors duration-700"
            style={{
              background: `radial-gradient(circle at 25% 0%, ${
                currentTrack?.accent || '#1DB954'
              } 0%, transparent 70%)`,
            }}
          />

          <div className="relative z-10 flex-1 overflow-y-auto px-4 py-5 sm:px-8">
            <div className="mx-auto max-w-5xl">{renderContent()}</div>
          </div>
        </main>

        {/* Queue Drawer */}
        {showQueue && (
          <aside className="hidden w-72 shrink-0 flex-col border-l border-white/10 bg-[#111114]/95 p-4 lg:flex">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-bold text-white">Up Next</h2>
              <button
                type="button"
                onClick={() => setShowQueue(false)}
                className="rounded-full p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-1.5 overflow-y-auto">
              {queue.map((t) => {
                const isCurr = t.id === currentTrack?.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handlePlayTrack(t, queue)}
                    className={`flex w-full items-center gap-2.5 rounded-xl p-2 text-left transition ${
                      isCurr ? 'bg-white/10' : 'hover:bg-white/[0.06]'
                    }`}
                  >
                    <AlbumCover gradient={t.cover} size="xs" />
                    <div className="min-w-0">
                      <p
                        className={`truncate text-xs font-medium ${
                          isCurr ? 'text-[#1DB954]' : 'text-white'
                        }`}
                      >
                        {t.title}
                      </p>
                      <p className="truncate text-[10px] text-zinc-400">{t.artist}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        )}
      </div>

      {/* MINI-PLAYER BAR (click track info to expand FULL SCREEN!) */}
      <div className="shrink-0 border-t border-white/10 bg-[#141418]/95 px-3 py-2.5 backdrop-blur-xl sm:px-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          {/* Clickable area to open Full-Screen Player */}
          <button
            type="button"
            onClick={() => setIsFullScreen(true)}
            className="group flex min-w-0 flex-1 items-center gap-3 text-left"
            aria-label="Open full screen player"
          >
            {currentTrack && (
              <>
                <AlbumCover gradient={currentTrack.cover} size="xs" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white group-hover:underline">
                    {currentTrack.title}
                  </p>
                  <p className="truncate text-xs text-zinc-400">
                    {currentTrack.artist}
                  </p>
                </div>
                <Maximize2 className="ml-1 hidden h-3.5 w-3.5 shrink-0 text-zinc-500 transition group-hover:text-white sm:block" />
              </>
            )}
          </button>

          {/* Compact Controls */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => currentTrack && handleToggleLike(currentTrack.id)}
              aria-label="Like"
              className={`rounded-full p-1.5 transition ${
                isCurrentLiked ? 'text-[#1DB954]' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Heart className={`h-4 w-4 ${isCurrentLiked ? 'fill-[#1DB954]' : ''}`} />
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous"
              className="hidden text-zinc-300 transition hover:text-white sm:block"
            >
              <SkipBack className="h-5 w-5 fill-current" />
            </button>

            <button
              type="button"
              onClick={() => {
                ensureAudioCtx();
                setIsPlaying((p) => !p);
              }}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shadow transition hover:scale-105"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-black" />
              ) : (
                <Play className="h-4 w-4 translate-x-0.5 fill-black" />
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next"
              className="text-zinc-300 transition hover:text-white"
            >
              <SkipForward className="h-5 w-5 fill-current" />
            </button>

            <button
              type="button"
              onClick={() => setShowQueue((p) => !p)}
              aria-label="Queue"
              className={`hidden transition lg:block ${
                showQueue ? 'text-[#1DB954]' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <ListMusic className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* SPOTIFY-STYLE BOTTOM NAVIGATION BAR: Home | Search | Library */}
      <nav
        aria-label="Primary navigation"
        className="flex shrink-0 items-center justify-around border-t border-white/10 bg-black px-2 py-2"
      >
        {[
          { id: 'home', label: 'Home', icon: Home },
          { id: 'search', label: 'Search', icon: Search },
          { id: 'library', label: 'Library', icon: Library },
        ].map((item) => {
          const Icon = item.icon;
          const isActive =
            activeTab === item.id ||
            (item.id === 'library' &&
              (activeTab === 'liked' ||
                activeTab === 'playlist' ||
                activeTab === 'server'));

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-1 transition ${
                isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Icon
                className={`h-5 w-5 ${isActive ? 'text-[#1DB954]' : ''}`}
                strokeWidth={isActive ? 2.4 : 1.9}
              />
              <span className="text-[11px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ================================================================== */}
      {/* FULL-SCREEN SPOTIFY-STYLE PLAYER OVERLAY                           */}
      {/* Includes: Art Mode | Synced Lyrics Mode | Dynamic Visualizer Mode  */}
      {/* ================================================================== */}
      {isFullScreen && currentTrack && (
        <div
          className={`fixed inset-0 z-50 flex flex-col overflow-hidden bg-gradient-to-b ${currentTrack.cover} transition-colors duration-700`}
        >
          <div className="absolute inset-0 bg-black/55 backdrop-blur-2xl" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between px-4 py-4 sm:px-8">
            <button
              type="button"
              onClick={() => setIsFullScreen(false)}
              aria-label="Minimize player"
              className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            >
              <ChevronDown className="h-5 w-5" />
            </button>

            <div className="text-center">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-300">
                Rem Music Player
              </p>
              <p className="text-xs font-medium text-white">{currentTrack.album}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsFullScreen(false);
                setShowQueue(true);
              }}
              aria-label="Open queue"
              className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            >
              <ListMusic className="h-5 w-5" />
            </button>
          </div>

          {/* Mode Tabs: Art | Lyrics | Visualizer */}
          <div className="relative z-10 flex justify-center px-4">
            <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/35 p-1">
              {[
                { id: 'art', label: 'Cover', icon: ImageIcon },
                { id: 'lyrics', label: 'Lyrics', icon: AlignLeft },
                { id: 'visual', label: 'Visualizer', icon: Sparkles },
              ].map((m) => {
                const Icon = m.icon;
                const active = fullScreenMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setFullScreenMode(m.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active ? 'bg-white text-black' : 'text-zinc-200 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Stage */}
          <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center px-6 py-4">
            {fullScreenMode === 'art' && (
              <div className="transition-transform duration-500">
                <AlbumCover gradient={currentTrack.cover} size="xl" />
              </div>
            )}

            {fullScreenMode === 'lyrics' && (
              <div className="h-full w-full max-w-lg space-y-5 overflow-y-auto px-2 py-6 text-center">
                {(currentTrack.lyrics || []).map((line, i) => {
                  const isActiveLine = i === activeLyricIndex;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSeek(line.time)}
                      className={`block w-full text-center text-xl font-bold leading-relaxed transition-all duration-300 sm:text-2xl ${
                        isActiveLine
                          ? 'scale-105 text-white drop-shadow'
                          : 'text-white/40 hover:text-white/75'
                      }`}
                    >
                      {line.text}
                    </button>
                  );
                })}
              </div>
            )}

            {fullScreenMode === 'visual' && (
              <div className="flex flex-col items-center gap-6">
                <DynamicVisualizer
                  isPlaying={isPlaying}
                  accentColor={currentTrack.accent}
                  styleType={visualStyle}
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVisualStyle('bars')}
                    className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                      visualStyle === 'bars'
                        ? 'bg-[#1DB954] text-black'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    Bars
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisualStyle('orb')}
                    className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                      visualStyle === 'orb'
                        ? 'bg-[#1DB954] text-black'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    Orb
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Controls */}
          <div className="relative z-10 mx-auto w-full max-w-xl space-y-4 px-6 pb-8 pt-2">
            {/* Title / Artist / Heart */}
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h2 className="truncate text-2xl font-bold text-white">
                  {currentTrack.title}
                </h2>
                <p className="truncate text-sm text-zinc-300">{currentTrack.artist}</p>
              </div>
              <button
                type="button"
                onClick={() => handleToggleLike(currentTrack.id)}
                className={`rounded-full p-2 transition ${
                  isCurrentLiked ? 'text-[#1DB954]' : 'text-zinc-300 hover:text-white'
                }`}
              >
                <Heart className={`h-6 w-6 ${isCurrentLiked ? 'fill-[#1DB954]' : ''}`} />
              </button>
            </div>

            {/* Seek Slider */}
            <div className="space-y-1">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={Math.min(currentTime, duration || 100)}
                onChange={(e) => handleSeek(e.target.value)}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/25 accent-[#1DB954]"
              />
              <div className="flex justify-between text-xs tabular-nums text-zinc-300">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Main Buttons */}
            <div className="flex items-center justify-between px-2">
              <button
                type="button"
                onClick={() => setShuffle((p) => !p)}
                className={`transition ${
                  shuffle ? 'text-[#1DB954]' : 'text-zinc-300 hover:text-white'
                }`}
              >
                <Shuffle className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handlePrev}
                className="text-white transition hover:scale-105"
              >
                <SkipBack className="h-8 w-8 fill-white" />
              </button>

              <button
                type="button"
                onClick={() => {
                  ensureAudioCtx();
                  setIsPlaying((p) => !p);
                }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-black shadow-2xl transition hover:scale-105"
              >
                {isPlaying ? (
                  <Pause className="h-7 w-7 fill-black" />
                ) : (
                  <Play className="h-7 w-7 translate-x-0.5 fill-black" />
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="text-white transition hover:scale-105"
              >
                <SkipForward className="h-8 w-8 fill-white" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setRepeatMode((m) => (m === 'off' ? 'all' : m === 'all' ? 'one' : 'off'))
                }
                className={`transition ${
                  repeatMode !== 'off'
                    ? 'text-[#1DB954]'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                {repeatMode === 'one' ? (
                  <Repeat1 className="h-5 w-5" />
                ) : (
                  <Repeat className="h-5 w-5" />
                )}
              </button>
            </div>

            {/* Volume */}
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                className="text-zinc-300 hover:text-white"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : volume < 0.5 ? (
                  <Volume1 className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setVolume(v);
                  if (v > 0 && isMuted) setIsMuted(false);
                }}
                className="h-1 flex-1 cursor-pointer appearance-none rounded-lg bg-white/25 accent-[#1DB954]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
