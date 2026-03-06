import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import CoverScreen from "@/components/CoverScreen";
import HeroSection from "@/components/HeroSection";
import CountdownSection from "@/components/CountdownSection";
import EventsSection from "@/components/EventsSection";
import PhotoCarousel from "@/components/PhotoCarousel";
import GiftsSection from "@/components/GiftsSection";
import GuestsSection from "@/components/GuestsSection";
import SocialSection from "@/components/SocialSection";
import FooterSection from "@/components/FooterSection";
import { Music, VolumeX } from "lucide-react";

// Dos tonos alternados del azul/verde oscuro
const MAIN = "hsl(200 25% 15%)";   // tono principal más oscuro
const ALT  = "hsl(200 22% 20%)";   // tono alternado un poco más claro

const Index = () => {
  const [entered, setEntered] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const params = new URLSearchParams(window.location.search);
  const hasGuests = !!params.get("nombres");

  // Colores alternados automáticos según si hay invitados
  // Sin invitados: Conteo, Events, Carrusel, Regalos, Social, Footer
  // Con invitados: Conteo, Invitados, Events, Carrusel, Regalos, Social, Footer
  const sections = hasGuests
    ? [ALT, MAIN, ALT, MAIN, ALT, MAIN, ALT]
    : [ALT, MAIN, MAIN, ALT, MAIN, ALT, MAIN];

  const [countdownColor, guestsColor, eventsColor, carouselColor, giftsColor, socialColor, footerColor] = sections;

  const handleEnter = (withMusic: boolean) => {
    setEntered(true);
    setMusicOn(withMusic);
  };

  useEffect(() => {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [musicOn]);

  useEffect(() => {
    if (!entered) return;
    const handleVisibilityChange = () => {
      if (!audioRef.current) return;
      if (document.hidden) {
        audioRef.current.pause();
      } else if (musicOn) {
        audioRef.current.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [entered, musicOn]);

  return (
    <div className="min-h-screen" style={{ background: "#7a5c1e" }}>
      {!entered && <CoverScreen onEnter={handleEnter} />}
      {entered && (
        <>
          <audio ref={audioRef} src="/audio/background-music.mp3" loop preload="auto" />
          <button
            onClick={() => setMusicOn(!musicOn)}
            className="fixed top-4 right-4 z-40 w-10 h-10 rounded-full bg-gold/20 backdrop-blur-sm flex items-center justify-center text-gold hover:bg-gold/30 transition-colors"
            aria-label="Toggle music"
          >
            {musicOn ? <Music className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="scroll-shadow max-w-5xl mx-auto"
          >
            <HeroSection />
            <CountdownSection color={countdownColor} />
            <GuestsSection color={guestsColor} />
            <EventsSection color={eventsColor} />
            <PhotoCarousel color={carouselColor} />
            <GiftsSection color={giftsColor} />
            <SocialSection color={socialColor} />
            <FooterSection color={footerColor} />
          </motion.div>
        </>
      )}
    </div>
  );
};

export default Index;
