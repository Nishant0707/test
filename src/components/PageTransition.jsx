import { Box } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion.create(Box);

export default function PageTransition({ children }) {
  return (
    <MotionBox
      minH="100dvh"
      width="100%"
      initial={{
        opacity: 0,
        y: 24,
        scale: 0.985,
        filter: "blur(8px)",
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      exit={{
        opacity: 0,
        y: -18,
        scale: 1.01,
        filter: "blur(6px)",
      }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </MotionBox>
  );
}