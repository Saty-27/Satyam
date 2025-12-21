import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface AIBotGreetingProps {
  isHeroSection?: boolean;
}

export default function AIBotGreeting({ isHeroSection = false }: AIBotGreetingProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  const messages = [
    "Hi! 👋",
    "Welcome to A.I.R.",
    "I'm your financial assistant",
    "I will help you grow your wealth"
  ];

  useEffect(() => {
    if (messageIndex < messages.length - 1) {
      const timer = setTimeout(() => {
        setMessageIndex(messageIndex + 1);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [messageIndex]);

  // Hero section positioning
  if (isHeroSection) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.8 }}
        className="flex flex-col-reverse md:flex-row items-center justify-end gap-6 md:gap-8 mt-12 md:mt-16"
      >
        {/* Bot Character */}
        <motion.div
          className="relative"
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Glow background */}
          <motion.div
            className="absolute -inset-6 bg-gradient-to-br from-cyan-500/40 to-purple-500/40 rounded-full blur-2xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Bot Container */}
          <div className="relative w-28 h-32 sm:w-36 sm:h-40 md:w-44 md:h-52 bg-gradient-to-br from-cyan-100 to-blue-200 rounded-3xl border-3 border-white/40 flex items-center justify-center shadow-2xl overflow-hidden">
            {/* Face background */}
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-50 to-blue-100 flex flex-col items-center justify-center">
              {/* Eyes */}
              <motion.div className="flex gap-5 md:gap-6 mb-4">
                <motion.div
                  className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full relative overflow-hidden"
                  animate={{
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                  }}
                >
                  <motion.div
                    className="absolute w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white rounded-full"
                    animate={{
                      x: [1, 3, 1],
                      y: [1, 2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                    style={{ left: "20%", top: "20%" }}
                  />
                </motion.div>
                <motion.div
                  className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full relative overflow-hidden"
                  animate={{
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                  }}
                >
                  <motion.div
                    className="absolute w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white rounded-full"
                    animate={{
                      x: [1, 3, 1],
                      y: [1, 2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                    style={{ left: "20%", top: "20%" }}
                  />
                </motion.div>
              </motion.div>

              {/* Smile */}
              <motion.div
                className="w-7 sm:w-9 md:w-11 h-3 sm:h-4 md:h-5 border-2 border-purple-600 rounded-b-full"
                animate={{
                  scaleY: [1, 1.25, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                }}
              />
            </div>
          </div>

          {/* Waving Hand */}
          <motion.div
            className="absolute -top-3 -right-4 sm:-right-6 md:-right-8 text-3xl sm:text-4xl md:text-5xl"
            animate={{
              rotate: [0, 25, 0, 25, 0],
              y: [0, -8, 0],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              repeatDelay: 1.2,
              delay: 0.5,
            }}
            style={{
              transformOrigin: "bottom center",
            }}
          >
            👋
          </motion.div>

          {/* Chat Bubble Indicator */}
          <motion.div
            className="absolute -bottom-2 -right-1 w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full border-2 border-white/60"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </motion.div>

        {/* Greeting Messages */}
        <motion.div
          initial={{ opacity: 0, x: 40, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, delay: 2, ease: "easeOut" }}
          className="flex flex-col gap-3 max-w-sm"
        >
          <motion.div
            key={messageIndex}
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-purple-600/90 to-cyan-600/90 backdrop-blur-xl rounded-2xl px-5 sm:px-6 md:px-7 py-4 sm:py-5 border-2 border-white/30 shadow-2xl"
          >
            <p className="text-base sm:text-lg md:text-xl font-bold text-white drop-shadow-lg">
              {messages[messageIndex]}
            </p>
          </motion.div>

          {messageIndex === messages.length - 1 && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-sm sm:text-base text-secondary font-semibold drop-shadow-lg"
            >
              ✨ Ready to help! 💚
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    );
  }

  // Original fixed bottom-right version (for other pages if needed)
  return null;
}
