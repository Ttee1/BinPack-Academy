import React from "react";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

// --- Card Component ---
export type CardAccentColor = 'emerald' | 'cyan' | 'orange' | 'magenta' | 'purple' | 'amber';

export interface CardProps {
  key?: React.Key;
  number?: string;
  tag?: string;
  badge?: string;
  heading: string;
  description: string;
  imgSrc: string;
  className?: string;
  onClick?: () => void;
  actionLabel?: string;
  accentColor?: CardAccentColor;
}

const letterVariants: Variants = {
  hover: {
    y: "-50%",
  },
};

const accentStyles: Record<
  CardAccentColor,
  {
    tag: string;
    borderHover: string;
    btnHover: string;
    actionText: string;
    glow: string;
  }
> = {
  emerald: {
    tag: 'text-emerald-400',
    borderHover: 'hover:border-emerald-400/90',
    btnHover: 'group-hover:bg-[#229938] group-hover:border-[#229938]',
    actionText: 'text-emerald-300',
    glow: 'from-emerald-600/30'
  },
  cyan: {
    tag: 'text-sky-300',
    borderHover: 'hover:border-sky-400/90',
    btnHover: 'group-hover:bg-[#009fe3] group-hover:border-[#009fe3]',
    actionText: 'text-sky-300',
    glow: 'from-sky-600/30'
  },
  orange: {
    tag: 'text-amber-300',
    borderHover: 'hover:border-orange-500/90',
    btnHover: 'group-hover:bg-[#f37021] group-hover:border-[#f37021]',
    actionText: 'text-amber-300',
    glow: 'from-orange-600/30'
  },
  magenta: {
    tag: 'text-pink-300',
    borderHover: 'hover:border-pink-500/90',
    btnHover: 'group-hover:bg-[#e01479] group-hover:border-[#e01479]',
    actionText: 'text-pink-300',
    glow: 'from-pink-600/30'
  },
  purple: {
    tag: 'text-purple-300',
    borderHover: 'hover:border-purple-500/90',
    btnHover: 'group-hover:bg-[#7c3aed] group-hover:border-[#7c3aed]',
    actionText: 'text-purple-300',
    glow: 'from-purple-600/30'
  },
  amber: {
    tag: 'text-yellow-300',
    borderHover: 'hover:border-yellow-400/90',
    btnHover: 'group-hover:bg-[#eab308] group-hover:border-[#eab308]',
    actionText: 'text-yellow-300',
    glow: 'from-yellow-600/30'
  }
};

export const AnimatedLetter = ({ letter }: { letter: string; key?: React.Key }) => {
  if (letter === " ") {
    return <span className="inline-block w-1.5">&nbsp;</span>;
  }
  return (
    <div className="inline-block h-[26px] sm:h-[30px] overflow-hidden font-bold text-lg sm:text-xl">
      <motion.span
        className="flex min-w-[2px] flex-col"
        style={{ y: "0%" }}
        variants={letterVariants}
        transition={{ duration: 0.4 }}
      >
        <span>{letter}</span>
        <span>{letter}</span>
      </motion.span>
    </div>
  );
};

export const Card: React.FC<CardProps> = ({
  number: _number,
  tag,
  badge: _badge,
  heading,
  description,
  imgSrc,
  className = "",
  onClick,
  actionLabel,
  accentColor = 'emerald'
}) => {
  const currentAccent = accentStyles[accentColor] || accentStyles.emerald;

  return (
    <motion.div
      onClick={onClick}
      transition={{ staggerChildren: 0.02 }}
      whileHover="hover"
      className={`group relative h-[26rem] sm:h-[28rem] lg:h-[30rem] w-full cursor-pointer overflow-hidden rounded-none border border-slate-700/60 shadow-md transition-all duration-500 hover:shadow-2xl ${currentAccent.borderHover} ${className}`}
    >
      {/* Background Image: Full color with smooth zoom on hover */}
      <div
        className="absolute inset-0 saturate-100 transition-transform duration-700 ease-out group-hover:scale-108"
        style={{
          backgroundImage: `url(${imgSrc})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Neutral dark gradient overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/50 to-slate-950/20 transition-all duration-500 group-hover:from-slate-950/95 group-hover:via-slate-950/55" />

      {/* Dynamic bottom-corner colored glow on hover */}
      <div className={`absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-gradient-to-br ${currentAccent.glow} to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

      {/* Subtle top vignette for top badge & button contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent to-transparent pointer-events-none" />

      {/* Foreground Content */}
      <div className="relative z-20 flex h-full flex-col justify-between p-6 sm:p-7 lg:p-8 text-white">
        {/* Top Header Row: Card Topic Header on top & Sharp Action Button */}
        <div className="flex items-start justify-between gap-4 w-full">
          <div className="flex-1 min-w-0 pr-2">
            {tag && (
              <p className={`${currentAccent.tag} font-extrabold text-xs sm:text-sm tracking-wider uppercase mb-2 sm:mb-2.5 drop-shadow-xs`}>
                {tag}
              </p>
            )}
            <h4
              aria-label={heading}
              className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-white font-extrabold text-2xl sm:text-3xl lg:text-[2rem] drop-shadow-md tracking-tight leading-tight"
            >
              {heading.split(" ").map((word, wIdx) => (
                <span key={wIdx} aria-hidden="true" className="inline-flex whitespace-nowrap">
                  {word.split("").map((letter, lIdx) => (
                    <AnimatedLetter letter={letter} key={lIdx} />
                  ))}
                </span>
              ))}
            </h4>
          </div>

          {/* Action Arrow Icon Button with sharp corners matching the card style */}
          <div className={`mt-1 flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-none border border-white/30 bg-black/40 backdrop-blur-xs text-white transition-all duration-300 ${currentAccent.btnHover} group-hover:text-white shadow-md`}>
            <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-500 group-hover:-rotate-45" />
          </div>
        </div>

        {/* Bottom Content Area: Description and optional action link */}
        <div className="mt-auto pt-6">
          <p className="text-slate-100 text-sm sm:text-base leading-relaxed line-clamp-4 group-hover:text-white transition-colors duration-300 drop-shadow-xs">
            {description}
          </p>
          {actionLabel && (
            <div className={`mt-3.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${currentAccent.actionText} group-hover:text-white transition-colors`}>
              <span>{actionLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const ColorChangeCards = () => {
  return (
    <div className="p-4 py-12 md:p-8">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        <Card
          number="01"
          heading="Plan"
          description="Developing smart circular waste models and strategic minimization technologies."
          imgSrc="https://cdn.21st.dev/assets/mirror/0c/0cc3b668ef22fda106ef841eb4be48b778db39102a491ba73f2204b21207b549.jpg"
        />
        <Card
          number="02"
          heading="Play"
          description="Interactive circular education and community gamified sorting programs."
          imgSrc="https://cdn.21st.dev/assets/mirror/f1/f1c5fdf6a772a0fe68b644c520d34a3bbde50699503fdbdd088eec228e24cdbb.jpg"
        />
        <Card
          number="03"
          heading="Connect"
          description="Connecting haulers, collectors, and recyclers through reliable digital platforms."
          imgSrc="https://cdn.21st.dev/assets/mirror/8f/8fc0496dbc528cacc508210b9af7dad8af1ae9db59d58321050482026deb6e3f.jpg"
        />
        <Card
          number="04"
          heading="Support"
          description="Continuous operational tracking, ESG reporting, and community empowerment."
          imgSrc="https://cdn.21st.dev/assets/mirror/b2/b20c5987b8d52c5750be0d3a25ca90bf83ea9311e9b6da36039b23740f9f35ed.jpg"
        />
      </div>
    </div>
  );
};

export default ColorChangeCards;
