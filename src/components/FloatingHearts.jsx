import { Box } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion.create(Box);

const hearts = [
  { left: "4%", delay: 0, duration: 10, size: 20, symbol: "♡" },
  { left: "13%", delay: 3, duration: 13, size: 28, symbol: "♥" },
  { left: "22%", delay: 6, duration: 11, size: 16, symbol: "♡" },
  { left: "35%", delay: 1, duration: 15, size: 23, symbol: "♥" },
  { left: "48%", delay: 8, duration: 12, size: 18, symbol: "♡" },
  { left: "59%", delay: 4, duration: 14, size: 27, symbol: "♥" },
  { left: "69%", delay: 2, duration: 10, size: 18, symbol: "♡" },
  { left: "79%", delay: 7, duration: 13, size: 24, symbol: "♥" },
  { left: "88%", delay: 5, duration: 15, size: 17, symbol: "♡" },
  { left: "95%", delay: 9, duration: 11, size: 25, symbol: "♥" },
];

export default function FloatingHearts({ amount = hearts.length }) {
  return (
    <Box
      position="fixed"
      inset="0"
      zIndex="-1"
      overflow="hidden"
      pointerEvents="none"
      aria-hidden="true"
    >
      {hearts.slice(0, amount).map((heart, index) => (
        <MotionBox
          key={`${heart.left}-${index}`}
          position="absolute"
          left={heart.left}
          bottom="-80px"
          color={index % 2 === 0 ? "#f18db8" : "#e85291"}
          fontSize={`${heart.size}px`}
          lineHeight="1"
          opacity="0"
          textShadow="0 7px 18px rgba(207, 55, 123, 0.18)"
          animate={{
            y: ["0vh", "-115vh"],
            x: [0, index % 2 === 0 ? 35 : -35, 0],
            rotate: [0, index % 2 === 0 ? 25 : -25, 0],
            opacity: [0, 0.65, 0.75, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {heart.symbol}
        </MotionBox>
      ))}
    </Box>
  );
}