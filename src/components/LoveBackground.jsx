import { Box } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion.create(Box);

const glowOrbs = [
  {
    top: "-90px",
    left: "-80px",
    size: { base: "250px", md: "390px" },
    color: "rgba(255, 154, 201, 0.28)",
    duration: 8,
  },
  {
    top: "8%",
    right: "-120px",
    size: { base: "270px", md: "440px" },
    color: "rgba(198, 164, 255, 0.24)",
    duration: 10,
  },
  {
    bottom: "-150px",
    left: "25%",
    size: { base: "310px", md: "500px" },
    color: "rgba(255, 198, 221, 0.34)",
    duration: 12,
  },
];

export default function LoveBackground() {
  return (
    <Box
      position="fixed"
      inset="0"
      zIndex="-10"
      overflow="hidden"
      bg="#fff8fc"
      className="soft-grid"
      pointerEvents="none"
    >
      <Box
        position="absolute"
        inset="0"
        bg="linear-gradient(145deg, rgba(255,255,255,0.5), rgba(255,236,246,0.38))"
      />

      {glowOrbs.map((orb, index) => (
        <MotionBox
          key={index}
          position="absolute"
          top={orb.top}
          bottom={orb.bottom}
          left={orb.left}
          right={orb.right}
          w={orb.size}
          h={orb.size}
          borderRadius="full"
          bg={orb.color}
          filter="blur(12px)"
          animate={{
            x: [0, 25, -12, 0],
            y: [0, -18, 18, 0],
            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <Box
        position="absolute"
        inset="0"
        opacity="0.32"
        bgImage="radial-gradient(rgba(218, 84, 145, 0.16) 1.2px, transparent 1.2px)"
        bgSize="22px 22px"
        maskImage="linear-gradient(to bottom, black, transparent 85%)"
      />
    </Box>
  );
}