import { motion } from "framer-motion";

const CONFIRM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfihMMzM0r0wmtJ-7TTirHk179zc3e_VRC--UXJwN-v_59SOw/viewform?usp=publish-editor";

interface EventCardProps {
  icon: React.ReactNode;
  title: string;
  day: string;
  time: string;
  place: string;
  address: string;
}

// Marco decorativo con líneas finas doradas y puntos en esquinas como en la imagen
const OrnamentalFrame = ({ children }: { children: React.ReactNode }) => (
  <div className="relative p-6">
    {/* Marco exterior */}
    <div className="absolute inset-0 pointer-events-none">
      {/* Líneas del marco exterior */}
      <div className="absolute inset-[6px] border border-gold/40" />
      {/* Líneas del marco interior */}
      <div className="absolute inset-[12px] border border-gold/20" />

      {/* Puntos en esquinas - exterior */}
      <div className="absolute top-[4px] left-[4px] w-2 h-2 rounded-full bg-gold/60" />
      <div className="absolute top-[4px] right-[4px] w-2 h-2 rounded-full bg-gold/60" />
      <div className="absolute bottom-[4px] left-[4px] w-2 h-2 rounded-full bg-gold/60" />
      <div className="absolute bottom-[4px] right-[4px] w-2 h-2 rounded-full bg-gold/60" />

      {/* Puntos en esquinas - interior */}
      <div className="absolute top-[10px] left-[10px] w-1.5 h-1.5 rounded-full bg-gold/40" />
      <div className="absolute top-[10px] right-[10px] w-1.5 h-1.5 rounded-full bg-gold/40" />
      <div className="absolute bottom-[10px] left-[10px] w-1.5 h-1.5 rounded-full bg-gold/40" />
      <div className="absolute bottom-[10px] right-[10px] w-1.5 h-1.5 rounded-full bg-gold/40" />

      {/* Líneas decorativas en lados - horizontales centro */}
      <div className="absolute top-[6px] left-[20px] right-[20px] h-px bg-gold/30" />
      <div className="absolute bottom-[6px] left-[20px] right-[20px] h-px bg-gold/30" />
      {/* Líneas decorativas verticales centro */}
      <div className="absolute left-[6px] top-[20px] bottom-[20px] w-px bg-gold/30" />
      <div className="absolute right-[6px] top-[20px] bottom-[20px] w-px bg-gold/30" />
    </div>
    <div className="relative z-10 px-4 py-4">
      {children}
    </div>
  </div>
);

const EventCard = ({ icon, title, day, time, place, address }: EventCardProps) => (
  <motion.div
    className="flex-1 max-w-sm"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    <OrnamentalFrame>
      <div className="text-center">
        <div className="mb-4 flex justify-center text-gold">{icon}</div>
        <h3 className="font-heading text-3xl text-gold italic mb-2">{title}</h3>
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />

        <h4 className="font-heading text-xl text-foreground italic mb-1">Día</h4>
        <p className="font-body text-sm text-muted-foreground mb-4">{day} - {time}</p>
        <a
          href={`https://calendar.google.com/calendar/r/eventedit`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-2.5 bg-primary text-primary-foreground font-body text-sm rounded-md hover:bg-gold-dark transition-colors mb-6 w-full max-w-[200px]"
        >
          Agendar
        </a>

        <h4 className="font-heading text-xl text-foreground italic mb-1">Lugar</h4>
        <p className="font-body text-sm text-muted-foreground mb-4">{place}</p>
        <a
          href={CONFIRM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-2.5 bg-primary text-primary-foreground font-body text-sm rounded-md hover:bg-gold-dark transition-colors mb-6 w-full max-w-[200px]"
        >
          Confirmar asistencia
        </a>

        <h4 className="font-heading text-xl text-foreground italic mb-1">Dirección</h4>
        <p className="font-body text-sm text-muted-foreground mb-4">{address}</p>
        <a
          href="https://maps.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-2.5 bg-primary text-primary-foreground font-body text-sm rounded-md hover:bg-gold-dark transition-colors w-full max-w-[200px]"
        >
          ¿Cómo llegar?
        </a>
      </div>
    </OrnamentalFrame>
  </motion.div>
);

const CeremonyIcon = () => (
  <lord-icon
    src="https://cdn.lordicon.com/fshosubk.json"
    trigger="loop"
    stroke="light"
    colors="primary:#b8944f,secondary:#c4a96a"
    style={{ width: '64px', height: '64px' }}
  />
);

const CelebrationIcon = () => (
  <lord-icon
    src="https://cdn.lordicon.com/yvgmrqny.json"
    trigger="loop"
    stroke="light"
    colors="primary:#b8944f,secondary:#c4a96a"
    style={{ width: '64px', height: '64px' }}
  />
);

const EventsSection = ({ color }: { color: string }) => (
  <section style={{ background: color }} className="py-8 px-4 shadow-md">
    <div className="flex flex-col md:flex-row gap-8 max-w-4xl mx-auto items-stretch justify-center">
      <EventCard
        icon={<CeremonyIcon />}
        title="Ceremonia"
        day="Sábado 15 de Mayo"
        time="17hs"
        place="Parroquia Nuestra Señora de Lujan"
        address="Av. Pergamino 203 - Santo Domingo"
      />
      <EventCard
        icon={<CelebrationIcon />}
        title="Celebración"
        day="Sábado 15 de Mayo"
        time="20hs"
        place="Salon de fiestas Avril"
        address="Av. Los Reartes 12 - Santo Domingo"
      />
    </div>
  </section>
);

export default EventsSection;
