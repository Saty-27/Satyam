import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

export default function SpinningMarketChart() {
  const data = [
    { label: "Tech", value: 65, color: "#60A5FA" },
    { label: "Pharma", value: 58, color: "#34D399" },
    { label: "Auto", value: 42, color: "#FBBF24" },
    { label: "Energy", value: 71, color: "#FF6B6B" },
    { label: "Finance", value: 55, color: "#A78BFA" },
    { label: "Real Estate", value: 48, color: "#F97316" },
  ];

  // Responsive sizing
  const outerRing = { mobile: "w-40 h-40", tablet: "w-56 h-56", desktop: "w-72 h-72" };
  const middleRing = { mobile: "w-32 h-32", tablet: "w-44 h-44", desktop: "w-56 h-56" };
  const innerRing = { mobile: "w-24 h-24", tablet: "w-32 h-32", desktop: "w-40 h-40" };
  const centerOrb = { mobile: "w-16 h-16", tablet: "w-20 h-20", desktop: "w-24 h-24" };
  const dataDots = { mobile: "w-8 h-8", tablet: "w-10 h-10", desktop: "w-12 h-12" };
  const centerIcon = { mobile: "w-6 h-6", tablet: "w-8 h-8", desktop: "w-10 h-10" };
  const orbitalRadius = { mobile: 80, tablet: 110, desktop: 140 };
  const labelRadius = { mobile: 120, tablet: 160, desktop: 200 };

  return (
    <div className="w-full h-64 sm:h-80 md:h-96 flex items-center justify-center relative">
      {/* Outer rotating ring */}
      <motion.div
        className={`absolute hidden md:block ${outerRing.desktop} rounded-full border-2 sm:hidden lg:block`}
        style={{ borderColor: "rgba(139, 92, 246, 0.3)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className={`absolute sm:block md:hidden ${outerRing.tablet} rounded-full border-2`}
        style={{ borderColor: "rgba(139, 92, 246, 0.3)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className={`absolute sm:hidden ${outerRing.mobile} rounded-full border-2`}
        style={{ borderColor: "rgba(139, 92, 246, 0.3)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Middle rotating ring */}
      <motion.div
        className={`absolute hidden md:block ${middleRing.desktop} rounded-full border-2`}
        style={{ borderColor: "rgba(59, 130, 246, 0.3)" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className={`absolute sm:block md:hidden ${middleRing.tablet} rounded-full border-2`}
        style={{ borderColor: "rgba(59, 130, 246, 0.3)" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className={`absolute sm:hidden ${middleRing.mobile} rounded-full border-2`}
        style={{ borderColor: "rgba(59, 130, 246, 0.3)" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      {/* Inner rotating ring */}
      <motion.div
        className={`absolute hidden md:block ${innerRing.desktop} rounded-full border-2`}
        style={{ borderColor: "rgba(80, 245, 166, 0.3)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className={`absolute sm:block md:hidden ${innerRing.tablet} rounded-full border-2`}
        style={{ borderColor: "rgba(80, 245, 166, 0.3)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className={`absolute sm:hidden ${innerRing.mobile} rounded-full border-2`}
        style={{ borderColor: "rgba(80, 245, 166, 0.3)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      {/* Center circle with icon */}
      <motion.div
        className={`absolute hidden md:flex ${centerOrb.desktop} rounded-full bg-gradient-to-br from-purple-500 to-blue-500 items-center justify-center shadow-lg`}
        animate={{ 
          scale: [1, 1.1, 1],
          boxShadow: [
            "0 0 20px rgba(139, 92, 246, 0.5)",
            "0 0 40px rgba(139, 92, 246, 0.8)",
            "0 0 20px rgba(139, 92, 246, 0.5)"
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <TrendingUp className={`${centerIcon.desktop} text-white`} />
      </motion.div>
      <motion.div
        className={`absolute sm:flex md:hidden ${centerOrb.tablet} rounded-full bg-gradient-to-br from-purple-500 to-blue-500 items-center justify-center shadow-lg`}
        animate={{ 
          scale: [1, 1.1, 1],
          boxShadow: [
            "0 0 20px rgba(139, 92, 246, 0.5)",
            "0 0 40px rgba(139, 92, 246, 0.8)",
            "0 0 20px rgba(139, 92, 246, 0.5)"
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <TrendingUp className={`${centerIcon.tablet} text-white`} />
      </motion.div>
      <motion.div
        className={`absolute sm:hidden ${centerOrb.mobile} rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg`}
        animate={{ 
          scale: [1, 1.1, 1],
          boxShadow: [
            "0 0 20px rgba(139, 92, 246, 0.5)",
            "0 0 40px rgba(139, 92, 246, 0.8)",
            "0 0 20px rgba(139, 92, 246, 0.5)"
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <TrendingUp className={`${centerIcon.mobile} text-white`} />
      </motion.div>

      {/* Orbiting data points - Desktop */}
      {data.map((item, i) => {
        const angle = (i / data.length) * 360;
        const radiusDesktop = 140;
        const radiusTablet = 110;
        const radiusMobile = 80;
        const x = Math.cos((angle * Math.PI) / 180) * radiusDesktop;
        const y = Math.sin((angle * Math.PI) / 180) * radiusDesktop;
        const xTablet = Math.cos((angle * Math.PI) / 180) * radiusTablet;
        const yTablet = Math.sin((angle * Math.PI) / 180) * radiusTablet;
        const xMobile = Math.cos((angle * Math.PI) / 180) * radiusMobile;
        const yMobile = Math.sin((angle * Math.PI) / 180) * radiusMobile;

        return (
          <div key={i}>
            {/* Desktop version */}
            <motion.div
              className={`absolute hidden md:flex ${dataDots.desktop} rounded-full items-center justify-center shadow-lg cursor-pointer`}
              style={{
                background: `linear-gradient(135deg, ${item.color}, ${item.color}dd)`,
                border: `2px solid ${item.color}`,
              }}
              animate={{
                x: [x, x * 0.9, x],
                y: [y, y * 0.9, y],
                rotate: -angle,
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              whileHover={{ scale: 1.2 }}
            >
              <span className="text-xs font-bold text-white">{item.value}%</span>
            </motion.div>
            {/* Tablet version */}
            <motion.div
              className={`absolute sm:flex md:hidden ${dataDots.tablet} rounded-full items-center justify-center shadow-lg cursor-pointer`}
              style={{
                background: `linear-gradient(135deg, ${item.color}, ${item.color}dd)`,
                border: `2px solid ${item.color}`,
              }}
              animate={{
                x: [xTablet, xTablet * 0.9, xTablet],
                y: [yTablet, yTablet * 0.9, yTablet],
                rotate: -angle,
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              whileHover={{ scale: 1.2 }}
            >
              <span className="text-xs font-bold text-white">{item.value}%</span>
            </motion.div>
            {/* Mobile version */}
            <motion.div
              className={`absolute sm:hidden ${dataDots.mobile} rounded-full flex items-center justify-center shadow-lg cursor-pointer`}
              style={{
                background: `linear-gradient(135deg, ${item.color}, ${item.color}dd)`,
                border: `2px solid ${item.color}`,
              }}
              animate={{
                x: [xMobile, xMobile * 0.9, xMobile],
                y: [yMobile, yMobile * 0.9, yMobile],
                rotate: -angle,
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              whileHover={{ scale: 1.2 }}
            >
              <span className="text-xs font-bold text-white hidden sm:block">{item.value}%</span>
              <span className="text-xs font-bold text-white sm:hidden">{item.value}%</span>
            </motion.div>
          </div>
        );
      })}

      {/* Orbiting labels */}
      {data.map((item, i) => {
        const angle = (i / data.length) * 360 + 90;
        const radiusDesktop = 200;
        const radiusTablet = 160;
        const radiusMobile = 120;
        const x = Math.cos((angle * Math.PI) / 180) * radiusDesktop;
        const y = Math.sin((angle * Math.PI) / 180) * radiusDesktop;
        const xTablet = Math.cos((angle * Math.PI) / 180) * radiusTablet;
        const yTablet = Math.sin((angle * Math.PI) / 180) * radiusTablet;
        const xMobile = Math.cos((angle * Math.PI) / 180) * radiusMobile;
        const yMobile = Math.sin((angle * Math.PI) / 180) * radiusMobile;

        return (
          <div key={`label-${i}`}>
            {/* Desktop */}
            <motion.div
              className="absolute hidden md:block text-xs font-semibold whitespace-nowrap"
              style={{ color: item.color }}
              animate={{
                x: [x, x * 0.95, x],
                y: [y, y * 0.95, y],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              {item.label}
            </motion.div>
            {/* Tablet */}
            <motion.div
              className="absolute sm:block md:hidden text-xs font-semibold whitespace-nowrap"
              style={{ color: item.color }}
              animate={{
                x: [xTablet, xTablet * 0.95, xTablet],
                y: [yTablet, yTablet * 0.95, yTablet],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              {item.label}
            </motion.div>
            {/* Mobile */}
            <motion.div
              className="absolute sm:hidden text-xs font-semibold whitespace-nowrap"
              style={{ color: item.color }}
              animate={{
                x: [xMobile, xMobile * 0.95, xMobile],
                y: [yMobile, yMobile * 0.95, yMobile],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              {item.label}
            </motion.div>
          </div>
        );
      })}

      {/* Animated connecting lines */}
      <svg className="absolute w-full h-full max-w-xs sm:max-w-sm" viewBox="0 0 400 400">
        {data.map((item, i) => {
          const angle = (i / data.length) * 360;
          const radius = 140;
          const x = 200 + Math.cos((angle * Math.PI) / 180) * radius;
          const y = 200 + Math.sin((angle * Math.PI) / 180) * radius;

          return (
            <motion.line
              key={`line-${i}`}
              x1="200"
              y1="200"
              x2={x}
              y2={y}
              stroke={item.color}
              strokeWidth="2"
              opacity="0.3"
              animate={{ opacity: [0.1, 0.5, 0.1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}
