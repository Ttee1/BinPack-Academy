"use client";
import React from "react";
import { motion } from "framer-motion";

const transition = {
  type: "spring",
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
};

export const MenuItem = ({
  setActive,
  active,
  item,
  children,
  className,
  triggerClassName,
  align = "center",
}: {
  setActive: (item: string) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
  className?: string;
  triggerClassName?: string;
  align?: "center" | "left" | "right";
}) => {
  const alignClass =
    align === "left"
      ? "left-0"
      : align === "right"
      ? "right-0"
      : "left-1/2 transform -translate-x-1/2";

  return (
    <div onMouseEnter={() => setActive(item)} className={`relative ${className || ""}`}>
      <motion.div
        transition={{ duration: 0.2 }}
        className={triggerClassName || "cursor-pointer text-slate-800 hover:text-[#229938] transition-colors"}
      >
        {item}
      </motion.div>
      {active !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 8 }}
          transition={transition}
        >
          {active === item && (
            <div className={`absolute top-[calc(100%_+_0.6rem)] ${alignClass} pt-2 z-50`}>
              <motion.div
                transition={transition}
                layoutId="active" // layoutId ensures smooth animation
                className="bg-white/98 backdrop-blur-md rounded-2xl overflow-hidden border border-slate-200/90 shadow-2xl ring-1 ring-black/5"
              >
                <motion.div
                  layout // layout ensures smooth animation
                  className="w-max h-full p-4"
                >
                  {children}
                </motion.div>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export const Menu = ({
  setActive,
  children,
  className,
}: {
  setActive: (item: string | null) => void;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <nav
      onMouseLeave={() => setActive(null)} // resets the state
      className={`relative flex items-center space-x-1 sm:space-x-2 ${className || ""}`}
    >
      {children}
    </nav>
  );
};

export const ProductItem = ({
  title,
  description,
  href = "#",
  src,
  onClick,
  badge,
}: {
  title: string;
  description: string;
  href?: string;
  src: string;
  onClick?: () => void;
  badge?: string;
}) => {
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="flex space-x-3 group p-2 rounded-xl hover:bg-[#f0faf3] transition-colors cursor-pointer text-left"
    >
      <img
        src={src}
        width={140}
        height={70}
        alt={title}
        className="w-28 h-18 sm:w-32 sm:h-20 object-cover flex-shrink-0 rounded-lg shadow-md border border-slate-200/80 group-hover:scale-[1.02] transition-transform"
      />
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5 mb-1">
          <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#229938] transition-colors">
            {title}
          </h4>
          {badge && (
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              {badge}
            </span>
          )}
        </div>
        <p className="text-slate-600 text-xs max-w-[13rem] leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>
    </a>
  );
};

export const HoveredLink = ({
  children,
  href = "#",
  onClick,
  className,
  ...rest
}: any) => {
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      {...rest}
      className={`text-slate-700 hover:text-[#229938] text-xs font-semibold hover:translate-x-0.5 transition-all block ${className || ""}`}
    >
      {children}
    </a>
  );
};
