import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Mail, Image as ImageIcon, Gift, Heart, Play, Pause, SkipForward, SkipBack, X, Upload, Lock, ChevronRight, ChevronLeft, Disc, Sparkles } from 'lucide-react';
import { useSoundEffects } from './hooks/useSoundEffects';
import { ASSETS } from './assets';

// Types
interface Song {
  id: string;
  file: string; // URL
  cover: string | null; // URL
  title: string;
}

interface GalleryImage {
  id: string;
  url: string;
  effect: string;
}

// --- Animation Variants ---
const springTransition = {
  type: "spring",
  stiffness: 300,
  damping: 20,
};

const popVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: springTransition },
  exit: { scale: 0.8, opacity: 0, transition: { duration: 0.2 } },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: springTransition },
};

// --- Components ---

// 1. Background Animation
const Background = () => {
  // Generate random particles
  const particles = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 20 + 10,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    type: Math.random() > 0.5 ? 'heart' : 'circle',
  }));

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-pink-200 to-red-100 opacity-80" />
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute text-pink-300/40"
          initial={{ x: `${p.x}vw`, y: -50, rotate: 0 }}
          animate={{
            y: '110vh',
            rotate: 360,
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
          style={{ fontSize: p.size }}
        >
          {p.type === 'heart' ? <Heart fill="currentColor" /> : <div className="w-4 h-4 rounded-full bg-current opacity-60" />}
        </motion.div>
      ))}
    </div>
  );
};

// 2. Lock Screen
const LockScreen: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const correctCode = '1234'; 
  const { playSound } = useSoundEffects();

  const handlePress = (num: string) => {
    if (input.length < 4) {
      const newInput = input + num;
      setInput(newInput);
      if (newInput.length === 4) {
        if (newInput === correctCode) {
          playSound('success');
          onUnlock();
        } else {
          playSound('error');
          setError(true);
          setTimeout(() => {
            setInput('');
            setError(false);
          }, 500);
        }
      }
    }
  };

  const handleDelete = () => {
    if (input.length > 0) {
      playSound('click');
      setInput(input.slice(0, -1));
      setError(false);
    }
  };

  return (
    <motion.div
      className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
    >
      {/* Custom Background Image - Removed to show falling hearts */}
      {/* <div className="absolute inset-0 z-[-1]">
        <img src={ASSETS.lockScreenBg} alt="Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
      </div> */}

      <motion.div 
        className="bg-white/30 backdrop-blur-md border border-white/50 p-8 rounded-[40px] shadow-xl w-full max-w-md flex flex-col items-center"
        animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {/* Profile Image */}
        <motion.div 
          className="w-32 h-32 rounded-full bg-pink-200 mb-6 overflow-hidden shadow-inner border-4 border-white relative group"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
           <img 
             src={ASSETS.profileImage} 
             alt="Profile" 
             className="w-full h-full object-cover"
             referrerPolicy="no-referrer"
           />
        </motion.div>

        <div className="flex gap-4 mb-8">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className={`w-4 h-4 rounded-full transition-colors duration-300 ${
                i < input.length
                  ? error
                    ? 'bg-red-400'
                    : 'bg-pink-500'
                  : 'bg-white/50'
              }`}
              animate={i < input.length ? { scale: [1, 1.2, 1] } : {}}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 w-full max-w-[280px]">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <motion.button
              key={num}
              onClick={() => { playSound('click'); handlePress(num.toString()); }}
              className="w-16 h-16 rounded-full bg-white/40 hover:bg-white/60 flex items-center justify-center text-xl font-bold text-pink-600 shadow-sm"
              whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.8)" }}
              whileTap={{ scale: 0.9 }}
            >
              {num}
            </motion.button>
          ))}
          <div className="w-16 h-16" /> {/* Spacer */}
          <motion.button
            onClick={() => { playSound('click'); handlePress('0'); }}
            className="w-16 h-16 rounded-full bg-white/40 hover:bg-white/60 flex items-center justify-center text-xl font-bold text-pink-600 shadow-sm"
            whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.8)" }}
            whileTap={{ scale: 0.9 }}
          >
            0
          </motion.button>
          <motion.button
            onClick={() => { playSound('click'); handleDelete(); }}
            className="w-16 h-16 rounded-full bg-white/40 hover:bg-white/60 flex items-center justify-center text-pink-600 shadow-sm"
            whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.8)" }}
            whileTap={{ scale: 0.9 }}
          >
            <X size={24} />
          </motion.button>
        </div>
        <p className="mt-6 text-pink-700/60 text-sm font-medium">Passcode: 1234</p>
      </motion.div>
    </motion.div>
  );
};

// 3. Main Menu
const MainMenu: React.FC<{ onSelect: (screen: string) => void }> = ({ onSelect }) => {
  const { playSound } = useSoundEffects();
  const buttons = [
    { id: 'music', icon: Music, label: 'Music', color: 'bg-blue-100 text-blue-500' },
    { id: 'letter', icon: Mail, label: 'Letter', color: 'bg-pink-100 text-pink-500' },
    { id: 'gallery', icon: ImageIcon, label: 'Image', color: 'bg-purple-100 text-purple-500' },
    { id: 'gift', icon: Gift, label: 'Gift', color: 'bg-red-100 text-red-500' },
  ];

  return (
    <motion.div
      className="relative z-10 flex items-center justify-center min-h-screen p-4"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
    >
      <div className="grid grid-cols-2 gap-6 w-full max-w-md">
        {buttons.map((btn, index) => (
          <motion.button
            key={btn.id}
            variants={itemVariants}
            onClick={() => { playSound('click'); onSelect(btn.id); }}
            className="aspect-[4/3] bg-white/40 backdrop-blur-md border border-white/60 rounded-3xl shadow-lg flex flex-col items-center justify-center gap-3 hover:bg-white/60 transition-colors group"
            whileHover={{ 
              scale: 1.05, 
              rotate: index % 2 === 0 ? -3 : 3,
              onHoverStart: () => playSound('hover'),
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div 
              className={`p-4 rounded-2xl ${btn.color} shadow-inner`}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <btn.icon size={32} />
            </motion.div>
            <span className="font-bold text-gray-700 group-hover:text-pink-600 transition-colors">
              {btn.label}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

// 4. Music Player
const MusicPlayer = ({ onClose }: { onClose: () => void }) => {
  const [playlist, setPlaylist] = useState<Song[]>(ASSETS.music);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const { playSound } = useSoundEffects();

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        playSound('click');
      } else {
        audioRef.current.play();
        playSound('pop');
      }
      setIsPlaying(!isPlaying);
    }
  };

  const playSong = (index: number) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
    playSound('pop');
  };

  const nextSong = () => {
    if (playlist.length > 1) {
      playSound('click');
      setCurrentSongIndex((prev) => (prev + 1) % playlist.length);
    }
  };

  const prevSong = () => {
    if (playlist.length > 1) {
      playSound('click');
      setCurrentSongIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Playback prevented:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [currentSongIndex, isPlaying]);

  const currentSong = playlist[currentSongIndex];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
      variants={popVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="bg-white/80 backdrop-blur-xl rounded-[40px] shadow-2xl w-full max-w-md relative flex flex-col h-[80vh] overflow-hidden">
        {/* Background Cover Art */}
        {currentSong?.cover && (
          <div className="absolute inset-0 z-0">
            <img 
              src={currentSong.cover} 
              alt="" 
              className="w-full h-full object-cover blur-2xl opacity-40 scale-125 transition-all duration-1000" 
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-white/90" />
          </div>
        )}

        {/* Content Container */}
        <div className="relative z-10 flex flex-col h-full p-6">
          <motion.button
            onClick={() => { playSound('click'); onClose(); }}
            className="absolute top-0 right-0 p-2 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-colors z-20 shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <X size={20} />
          </motion.button>

          <h2 className="text-center text-pink-600 font-bold text-xl mb-4 flex items-center justify-center gap-2 drop-shadow-sm">
            <Music size={20} /> MUSIC PLAYER
          </h2>

          {playlist.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-500 gap-4 border-2 border-dashed border-pink-300 rounded-3xl m-4 bg-pink-50/50">
              <p>No music found in assets.</p>
            </div>
          ) : (
            <>
              {/* Player UI */}
              <div className="flex flex-col items-center mb-6 w-full">
                <motion.div 
                  className="w-64 h-64 rounded-full bg-gray-900 mb-6 shadow-2xl overflow-hidden relative group border-4 border-white/50 ring-4 ring-pink-200/50"
                  animate={{ rotate: isPlaying ? 360 : 0 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  {currentSong?.cover ? (
                    <img src={currentSong.cover} alt="Cover" className="w-full h-full object-cover opacity-90" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-800 text-gray-600">
                      <Disc size={100} />
                    </div>
                  )}
                  
                  {/* Center Hole */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/90 rounded-full border-4 border-gray-300 z-10 shadow-inner" />
                  
                  {/* Vinyl Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none rounded-full" />
                </motion.div>

                <h3 className="text-2xl font-bold text-gray-800 text-center truncate w-full px-4 mb-1 drop-shadow-sm">
                  {currentSong?.title}
                </h3>
                <p className="text-pink-600 text-sm font-medium bg-pink-100/80 px-3 py-1 rounded-full">Now Playing</p>

                {/* Controls */}
                <div className="flex items-center gap-8 mt-8">
                  <motion.button onClick={prevSong} whileTap={{ scale: 0.8 }} className="p-3 text-pink-500 hover:text-pink-700 transition-colors bg-white/50 rounded-full shadow-sm backdrop-blur-sm">
                    <SkipBack size={32} fill="currentColor" />
                  </motion.button>
                  <motion.button
                    onClick={togglePlay}
                    className="w-20 h-20 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-pink-500/40 border-4 border-white/30"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {isPlaying ? <Pause size={40} fill="currentColor" /> : <Play size={40} fill="currentColor" className="ml-1" />}
                  </motion.button>
                  <motion.button onClick={nextSong} whileTap={{ scale: 0.8 }} className="p-3 text-pink-500 hover:text-pink-700 transition-colors bg-white/50 rounded-full shadow-sm backdrop-blur-sm">
                    <SkipForward size={32} fill="currentColor" />
                  </motion.button>
                </div>

                <audio
                  ref={audioRef}
                  src={currentSong ? currentSong.file : undefined}
                  onEnded={nextSong}
                  onTimeUpdate={(e) => {
                    setCurrentTime(e.currentTarget.currentTime);
                    setDuration(e.currentTarget.duration || 0);
                  }}
                />
                
                {/* Progress Bar */}
                <div className="w-full px-4 mt-8">
                  <div className="w-full bg-gray-200/50 rounded-full h-2 overflow-hidden backdrop-blur-sm">
                    <motion.div 
                      className="bg-pink-500 h-full rounded-full shadow-[0_0_10px_rgba(236,72,153,0.5)]" 
                      style={{ width: `${(currentTime / duration) * 100}%` }}
                      layoutId="progress"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono font-bold">
                    <span>{Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60).toString().padStart(2, '0')}</span>
                    <span>{Math.floor(duration / 60)}:{Math.floor(duration % 60).toString().padStart(2, '0')}</span>
                  </div>
                </div>
              </div>

              {/* Playlist */}
              <div className="flex-1 overflow-y-auto w-full px-2 -mx-2 custom-scrollbar">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 px-2 sticky top-0 bg-white/30 backdrop-blur-md py-2 z-10 rounded-lg">Playlist</h4>
                <div className="space-y-2 pb-2">
                  {playlist.map((song, idx) => (
                    <motion.div
                      key={song.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`flex items-center gap-3 p-3 rounded-2xl transition-all ${
                        idx === currentSongIndex ? 'bg-pink-500 text-white shadow-md scale-[1.02]' : 'hover:bg-white/60 bg-white/30 text-gray-700'
                      }`}
                    >
                      <div 
                        className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer group shadow-sm"
                      >
                        {song.cover ? (
                          <img src={song.cover} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-pink-200 text-pink-400">
                            <Music size={16} />
                          </div>
                        )}
                        {/* Playing Indicator Overlay */}
                         {idx === currentSongIndex && isPlaying && (
                           <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                             <div className="flex gap-1 items-end h-4">
                               <motion.div className="w-1 bg-white rounded-full" animate={{ height: [4, 12, 6] }} transition={{ duration: 0.5, repeat: Infinity }} />
                               <motion.div className="w-1 bg-white rounded-full" animate={{ height: [10, 5, 12] }} transition={{ duration: 0.4, repeat: Infinity, delay: 0.1 }} />
                               <motion.div className="w-1 bg-white rounded-full" animate={{ height: [6, 14, 8] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} />
                             </div>
                           </div>
                         )}
                      </div>
                      <div 
                        className="flex-1 min-w-0 cursor-pointer"
                        onClick={() => playSong(idx)}
                      >
                        <p className={`text-sm font-bold truncate ${idx === currentSongIndex ? 'text-white' : 'text-gray-800'}`}>
                          {song.title}
                        </p>
                        <p className={`text-xs truncate ${idx === currentSongIndex ? 'text-pink-100' : 'text-gray-500'}`}>
                          Unknown Artist
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// 5. Letter
const Letter = ({ onClose }: { onClose: () => void }) => {
  const { playSound } = useSoundEffects();
  const message = `Happy International Women's Day! 🌸

I wanted to create something special for you, something that captures a little bit of the joy you bring into the world.

You are amazing, strong, and beautiful inside and out. Thank you for being you.

May your day be filled with as much happiness as you give to others.`;

  const words = message.split(" ");

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
      variants={popVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.div 
        className="bg-[#fffdf7] rounded-[20px] shadow-2xl w-full max-w-md p-8 relative overflow-hidden"
        initial={{ rotateX: 90 }}
        animate={{ rotateX: 0 }}
        transition={{ type: "spring", damping: 12 }}
      >
        <motion.button
          onClick={() => { playSound('click'); onClose(); }}
          className="absolute top-4 right-4 p-2 bg-pink-100 text-pink-500 rounded-full hover:bg-pink-200 transition-colors z-10"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <X size={20} />
        </motion.button>

        <div className="border-2 border-pink-200 border-dashed rounded-xl p-6 h-[60vh] overflow-y-auto custom-scrollbar">
          <h2 className="text-2xl font-bold text-pink-600 mb-6 font-serif italic text-center">To My Dearest</h2>
          
          <div className="text-gray-700 leading-relaxed font-serif text-lg">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
                className="inline-block mr-1"
              >
                {word === '\n' ? <br /> : word}
              </motion.span>
            ))}
            <motion.p 
              className="text-right mt-8 font-bold text-pink-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: words.length * 0.1 + 0.5 }}
            >
              With love, <br/>
              [Your Name]
            </motion.p>
          </div>
        </div>
        
        <div className="absolute bottom-0 right-0 p-4 opacity-20 pointer-events-none">
          <Heart size={120} className="text-pink-500" fill="currentColor" />
        </div>
      </motion.div>
    </motion.div>
  );
};

// 6. Gallery
const Gallery = ({ onClose }: { onClose: () => void }) => {
  const [images, setImages] = useState<GalleryImage[]>(
    ASSETS.gallery.map((url, i) => ({ id: i.toString(), url, effect: '' }))
  );
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const { playSound } = useSoundEffects();

  const applyEffect = (effectClass: string) => {
    if (selectedImageId) {
      setImages(prev => prev.map(img => 
        img.id === selectedImageId ? { ...img, effect: effectClass } : img
      ));
      playSound('click');
    }
  };

  const selectedImage = images.find(img => img.id === selectedImageId);

  const effects = [
    { label: 'Normal', class: '' },
    { label: 'B&W', class: 'grayscale' },
    { label: 'Sepia', class: 'sepia' },
    { label: 'Vintage', class: 'sepia contrast-125 brightness-90' },
    { label: 'Blur', class: 'blur-[2px]' },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
      variants={popVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="bg-white/90 backdrop-blur-xl rounded-[30px] shadow-2xl w-full max-w-4xl p-6 relative h-[60vh] flex flex-col justify-center">
        <div className="flex justify-between items-center mb-4 absolute top-6 left-6 right-6 z-10">
          <h2 className="text-xl font-bold text-pink-500 flex items-center gap-2 bg-white/50 backdrop-blur px-3 py-1 rounded-full">
            <ImageIcon size={24} /> MEMORIES ({images.length})
          </h2>
          <div className="flex gap-2">
             <motion.button
              onClick={() => { playSound('click'); onClose(); }}
              className="p-2 bg-pink-100 text-pink-500 rounded-full hover:bg-pink-200 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={20} />
            </motion.button>
          </div>
        </div>

        {/* Marquee Container */}
        <div className="w-full overflow-hidden relative flex items-center h-full">
          <motion.div 
            className="flex gap-6 absolute left-0 pl-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: images.length * 3, // Adjust speed based on image count
            }}
            style={{ width: "max-content" }}
          >
            {/* Duplicate images for seamless loop */}
            {[...images, ...images].map((img, idx) => (
              <motion.div
                key={`${idx}-${img.id}`}
                className="relative w-64 h-80 rounded-2xl overflow-hidden shadow-lg cursor-pointer flex-shrink-0 border-4 border-white bg-gray-100"
                whileHover={{ scale: 1.05, rotate: idx % 2 === 0 ? 2 : -2, zIndex: 10 }}
                onHoverStart={() => playSound('hover')}
                onClick={() => { playSound('pop'); setSelectedImageId(img.id); }}
              >
                <img 
                  src={img.url} 
                  alt={`Memory ${idx}`} 
                  className={`w-full h-full object-cover transition-all duration-300 ${img.effect}`} 
                  loading="lazy" 
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Zoomed Image Modal with Effects */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div 
              className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-md p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImageId(null)}
            >
              <motion.div
                className="relative max-w-full max-h-full flex flex-col items-center gap-4"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: "spring", damping: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-white max-h-[70vh]">
                  <img 
                    src={selectedImage.url} 
                    alt="Zoomed Memory" 
                    className={`max-w-full max-h-[70vh] object-contain transition-all duration-300 ${selectedImage.effect}`} 
                  />
                </div>
                
                {/* Effect Controls */}
                <div className="flex gap-2 bg-white/20 backdrop-blur-md p-2 rounded-full overflow-x-auto max-w-[90vw]">
                  {effects.map((effect) => (
                    <button
                      key={effect.label}
                      onClick={() => applyEffect(effect.class)}
                      className={`px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${
                        selectedImage.effect === effect.class 
                          ? 'bg-pink-500 text-white shadow-lg' 
                          : 'bg-white/80 text-gray-700 hover:bg-white'
                      }`}
                    >
                      {effect.label}
                    </button>
                  ))}
                </div>

                <button 
                  className="absolute -top-4 -right-4 bg-white text-pink-500 rounded-full p-2 shadow-lg hover:bg-gray-100"
                  onClick={() => setSelectedImageId(null)}
                >
                  <X size={24} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

// 7. Gift (Multi-Gift Animation)
const GiftScreen = ({ onClose }: { onClose: () => void }) => {
  const { playSound } = useSoundEffects();
  const [selectedGift, setSelectedGift] = useState<'garden' | 'bouquet' | 'cake' | 'fireworks'>('garden');

  const gifts = [
    { id: 'garden', label: 'Garden', icon: '🌸' },
    { id: 'bouquet', label: 'Bouquet', icon: '💐' },
    { id: 'cake', label: 'Cake', icon: '🎂' },
    { id: 'fireworks', label: 'Fireworks', icon: '🎆' },
  ];

  // --- Sub-components for each view ---

  const GardenView = () => {
    const flowers = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      scale: 0.5 + Math.random() * 0.8,
      delay: Math.random() * 2,
      height: 100 + Math.random() * 150,
      color: ['bg-pink-400', 'bg-red-400', 'bg-purple-400', 'bg-yellow-400'][Math.floor(Math.random() * 4)],
    }));

    return (
      <div className="absolute inset-0 bg-gradient-to-t from-green-100 via-sky-100 to-sky-200 flex items-end justify-center overflow-hidden">
        {/* Sun */}
        <motion.div 
          className="absolute top-10 left-10 w-24 h-24 bg-yellow-300 rounded-full blur-xl opacity-80"
          animate={{ scale: [1, 1.2, 1], opacity: [0.8, 0.6, 0.8] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        {/* Grass */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-green-600 to-green-400 rounded-t-[50%_20%] scale-150" />
        {/* Flowers */}
        <div className="relative w-full h-full pointer-events-none">
          {flowers.map((flower) => (
            <div 
              key={flower.id} 
              className="absolute bottom-10 origin-bottom flex flex-col items-center"
              style={{ left: `${flower.x}%`, scale: flower.scale, zIndex: Math.floor(flower.scale * 10) }}
            >
               <motion.div className="w-1 bg-green-600 origin-bottom" initial={{ height: 0 }} animate={{ height: flower.height }} transition={{ duration: 1.5, delay: flower.delay }} />
               <motion.div className="w-4 h-2 bg-green-500 rounded-full absolute bottom-4 -left-2 origin-right" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: flower.delay + 0.5, duration: 0.5 }} />
               <motion.div className="w-4 h-2 bg-green-500 rounded-full absolute bottom-8 -right-2 origin-left" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: flower.delay + 0.7, duration: 0.5 }} />
               <motion.div
                 className="absolute"
                 style={{ bottom: flower.height }}
                 initial={{ scale: 0 }}
                 animate={{ scale: 1, rotate: [0, 5, -5, 0] }}
                 transition={{ scale: { duration: 0.5, delay: flower.delay + 1.2, type: "spring" }, rotate: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: Math.random() } }}
               >
                 <div className="w-6 h-6 bg-yellow-300 rounded-full relative z-20 shadow-sm border border-yellow-400" />
                 {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                   <motion.div key={i} className={`w-8 h-8 ${flower.color} rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 opacity-90`} style={{ rotate: deg, transformOrigin: "center" }} initial={{ scale: 0 }} animate={{ scale: 1, x: Math.cos(deg * Math.PI / 180) * 12, y: Math.sin(deg * Math.PI / 180) * 12 }} transition={{ delay: flower.delay + 1.3 + (i * 0.05) }} />
                 ))}
               </motion.div>
            </div>
          ))}
        </div>
        <motion.h2 className="absolute top-1/3 text-pink-600 text-4xl font-bold text-center w-full drop-shadow-lg font-serif italic" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3 }}>A Garden For You! 🌸</motion.h2>
      </div>
    );
  };

  const BouquetView = () => {
    const flowers = [
      { delay: 0, x: 0, scale: 1, rotate: 0, height: 180 },
      { delay: 0.2, x: -40, scale: 0.8, rotate: -20, height: 150 },
      { delay: 0.4, x: 40, scale: 0.8, rotate: 20, height: 150 },
      { delay: 0.6, x: -70, scale: 0.6, rotate: -40, height: 120 },
      { delay: 0.8, x: 70, scale: 0.6, rotate: 40, height: 120 },
    ];
    return (
      <div className="absolute inset-0 flex items-end justify-center pb-32 bg-pink-50">
        <div className="relative w-full max-w-lg aspect-square flex items-end justify-center">
          {flowers.map((flower, idx) => (
            <div key={idx} className="absolute bottom-0 flex flex-col items-center origin-bottom" style={{ transform: `translateX(${flower.x}px) rotate(${flower.rotate}deg) scale(${flower.scale})` }}>
               <motion.div className="w-2 bg-green-500 origin-bottom rounded-full" initial={{ height: 0 }} animate={{ height: flower.height }} transition={{ duration: 1.5, delay: flower.delay }} />
               <motion.div className="absolute" style={{ bottom: flower.height }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5, delay: flower.delay + 1.2, type: "spring" }}>
                 <div className="w-12 h-12 bg-yellow-400 rounded-full relative z-20 shadow-inner" />
                 {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
                   <motion.div key={i} className="w-14 h-14 bg-pink-400 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 border border-pink-300" style={{ rotate: deg, transformOrigin: "center" }} initial={{ scale: 0 }} animate={{ scale: 1, x: Math.cos(deg * Math.PI / 180) * 20, y: Math.sin(deg * Math.PI / 180) * 20 }} transition={{ delay: flower.delay + 1.3 + (i * 0.05) }} />
                 ))}
               </motion.div>
            </div>
          ))}
          <motion.div className="absolute bottom-10 z-30" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.5 }}>
            <div className="relative">
              <div className="w-20 h-20 border-4 border-red-500 rounded-full absolute -left-8 -top-8 rotate-45 bg-red-500/20" />
              <div className="w-20 h-20 border-4 border-red-500 rounded-full absolute -right-8 -top-8 -rotate-45 bg-red-500/20" />
              <div className="w-8 h-8 bg-red-500 rounded-full relative z-40 shadow-lg" />
            </div>
          </motion.div>
        </div>
        <motion.h2 className="absolute top-1/4 text-pink-500 text-3xl font-bold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}>A Beautiful Bouquet! 💐</motion.h2>
      </div>
    );
  };

  const CakeView = () => (
    <div className="absolute inset-0 flex items-center justify-center bg-purple-50">
      <div className="relative flex flex-col items-center mt-20">
        {/* Layers */}
        <motion.div className="w-64 h-24 bg-pink-300 rounded-lg border-4 border-pink-400 relative" initial={{ scale: 0, y: -100 }} animate={{ scale: 1, y: 0 }} transition={{ delay: 0.5 }}>
           <div className="absolute -top-2 w-full h-4 bg-white/50 rounded-full" />
        </motion.div>
        <motion.div className="w-48 h-20 bg-pink-400 rounded-lg border-4 border-pink-500 relative -mt-2" initial={{ scale: 0, y: -100 }} animate={{ scale: 1, y: 0 }} transition={{ delay: 1 }}>
           <div className="absolute -top-2 w-full h-4 bg-white/50 rounded-full" />
        </motion.div>
        <motion.div className="w-32 h-16 bg-pink-500 rounded-lg border-4 border-pink-600 relative -mt-2" initial={{ scale: 0, y: -100 }} animate={{ scale: 1, y: 0 }} transition={{ delay: 1.5 }}>
           <div className="absolute -top-2 w-full h-4 bg-white/50 rounded-full" />
        </motion.div>
        {/* Candles */}
        <div className="flex gap-4 -mt-8 relative z-10">
          {[1, 2, 3].map((i) => (
            <motion.div key={i} className="flex flex-col items-center" initial={{ height: 0 }} animate={{ height: 'auto' }} transition={{ delay: 2 + i * 0.2 }}>
              <motion.div className="w-2 h-8 bg-yellow-200 border border-yellow-400" />
              <motion.div className="w-4 h-4 bg-orange-500 rounded-full blur-sm animate-pulse" />
            </motion.div>
          ))}
        </div>
        <motion.h2 className="mt-12 text-purple-600 text-4xl font-bold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}>Sweetest Wishes! 🎂</motion.h2>
      </div>
    </div>
  );

  const FireworksView = () => {
    const particles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100 - 50,
      y: Math.random() * 100 - 50,
      color: ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF'][Math.floor(Math.random() * 5)],
    }));
    return (
      <div className="absolute inset-0 bg-gray-900 flex items-center justify-center overflow-hidden">
        {[1, 2, 3].map((group, gIdx) => (
          <div key={group} className="absolute" style={{ top: `${20 + Math.random() * 60}%`, left: `${20 + Math.random() * 60}%` }}>
            {particles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute w-2 h-2 rounded-full"
                style={{ backgroundColor: p.color }}
                initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                animate={{ 
                  scale: [0, 1, 0], 
                  x: p.x * (2 + Math.random()), 
                  y: p.y * (2 + Math.random()), 
                  opacity: [1, 1, 0] 
                }}
                transition={{ duration: 1.5, repeat: Infinity, delay: gIdx * 0.5 + Math.random() * 0.2, ease: "easeOut" }}
              />
            ))}
          </div>
        ))}
        <motion.h2 className="absolute bottom-32 text-white text-4xl font-bold drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>Sparkle & Shine! ✨</motion.h2>
      </div>
    );
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.button
        onClick={() => { playSound('click'); onClose(); }}
        className="absolute top-6 right-6 p-3 bg-white/30 text-white rounded-full hover:bg-white/50 transition-colors z-50 shadow-lg backdrop-blur-md"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <X size={24} />
      </motion.button>

      {/* Main Display Area */}
      <div className="flex-1 w-full relative overflow-hidden rounded-t-[40px] mt-4 mx-4 mb-24 bg-white/5 border border-white/10 shadow-2xl">
        <AnimatePresence mode="wait">
          {selectedGift === 'garden' && <motion.div key="garden" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><GardenView /></motion.div>}
          {selectedGift === 'bouquet' && <motion.div key="bouquet" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><BouquetView /></motion.div>}
          {selectedGift === 'cake' && <motion.div key="cake" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><CakeView /></motion.div>}
          {selectedGift === 'fireworks' && <motion.div key="fireworks" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><FireworksView /></motion.div>}
        </AnimatePresence>
      </div>

      {/* Selection List */}
      <div className="absolute bottom-6 left-0 right-0 px-4">
        <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-2 flex gap-4 overflow-x-auto justify-center shadow-lg border border-white/30">
          {gifts.map((gift) => (
            <motion.button
              key={gift.id}
              onClick={() => { playSound('click'); setSelectedGift(gift.id as any); }}
              className={`flex flex-col items-center justify-center min-w-[80px] p-2 rounded-xl transition-all ${
                selectedGift === gift.id ? 'bg-white text-pink-600 shadow-md' : 'text-white hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl mb-1">{gift.icon}</span>
              <span className="text-xs font-bold">{gift.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<'lock' | 'menu' | 'music' | 'letter' | 'gallery' | 'gift'>('lock');

  return (
    <div className="relative w-full h-screen overflow-hidden text-gray-800 selection:bg-pink-200">
      <Background />
      
      <AnimatePresence mode="wait">
        {screen === 'lock' && (
          <LockScreen key="lock" onUnlock={() => setScreen('menu')} />
        )}
        
        {screen === 'menu' && (
          <MainMenu key="menu" onSelect={(s) => setScreen(s as any)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {screen === 'music' && <MusicPlayer onClose={() => setScreen('menu')} />}
        {screen === 'letter' && <Letter onClose={() => setScreen('menu')} />}
        {screen === 'gallery' && <Gallery onClose={() => setScreen('menu')} />}
        {screen === 'gift' && <GiftScreen onClose={() => setScreen('menu')} />}
      </AnimatePresence>
    </div>
  );
}
