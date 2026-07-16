import {
  Badge,
  Box,
  Button,
  Flex,
  Heading,
  Image,
  Stack,
  Text,
} from "@chakra-ui/react";
import confetti from "canvas-confetti";
import {
  CalendarHeart,
  Clock3,
  Heart,
  MessageCircleHeart,
  PartyPopper,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router";

import FloatingHearts from "../components/FloatingHearts";
import LoveBackground from "../components/LoveBackground";
import PageTransition from "../components/PageTransition";

const MotionBox = motion.create(Box);
const MotionButton = motion.create(Button);

const WHATSAPP_NUMBER = "919990058270";

const WHATSAPP_MESSAGE =
  "Hey! 💖 I said YES! 🥰 Let's decide the date and time for our date. ✨";

function launchSideConfetti() {
  const duration = 2200;
  const endTime = Date.now() + duration;

  const colors = [
    "#e94f90",
    "#ff8fbd",
    "#b990f5",
    "#ffd3e5",
    "#ffffff",
    "#ffcf66",
  ];

  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 70,
      startVelocity: 42,
      origin: { x: 0, y: 0.72 },
      colors,
      disableForReducedMotion: true,
    });

    confetti({
      particleCount: 5,
      angle: 120,
      spread: 70,
      startVelocity: 42,
      origin: { x: 1, y: 0.72 },
      colors,
      disableForReducedMotion: true,
    });

    if (Date.now() < endTime) {
      requestAnimationFrame(frame);
    }
  };

  frame();
}

function launchCelebrationBurst() {
  const colors = [
    "#e94f90",
    "#ff8fbd",
    "#b990f5",
    "#ffd3e5",
    "#ffffff",
    "#ffcf66",
  ];

  confetti({
    particleCount: 130,
    spread: 100,
    startVelocity: 55,
    origin: { x: 0.5, y: 0.62 },
    colors,
    disableForReducedMotion: true,
  });

  window.setTimeout(() => {
    confetti({
      particleCount: 70,
      angle: 60,
      spread: 75,
      origin: { x: 0, y: 0.72 },
      colors,
      disableForReducedMotion: true,
    });

    confetti({
      particleCount: 70,
      angle: 120,
      spread: 75,
      origin: { x: 1, y: 0.72 },
      colors,
      disableForReducedMotion: true,
    });
  }, 220);
}

function openWhatsApp() {
  launchCelebrationBurst();

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  window.setTimeout(() => {
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }, 650);
}

export default function SuccessPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      launchSideConfetti();
    }, 350);

    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <PageTransition>
      <LoveBackground />
      <FloatingHearts />

      <Flex
        minH="100dvh"
        width="100%"
        align="center"
        justify="center"
        px={{ base: "12px", sm: "22px", md: "40px" }}
        py={{ base: "14px", md: "36px" }}
      >
        <Box
          className="glass-card"
          position="relative"
          width="100%"
          maxW="1120px"
          minH={{ base: "auto", lg: "690px" }}
          overflow="hidden"
          borderRadius={{ base: "28px", md: "44px" }}
          p={{ base: "20px", sm: "32px", md: "48px", lg: "58px" }}
        >
          <MotionBox
            position="absolute"
            top="-90px"
            right="-70px"
            w={{ base: "220px", md: "310px" }}
            h={{ base: "220px", md: "310px" }}
            borderRadius="full"
            bg="rgba(244, 113, 172, 0.16)"
            filter="blur(3px)"
            animate={{
              scale: [1, 1.14, 1],
              x: [0, -12, 0],
              y: [0, 12, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <MotionBox
            position="absolute"
            bottom="-110px"
            left="-90px"
            w={{ base: "250px", md: "350px" }}
            h={{ base: "250px", md: "350px" }}
            borderRadius="full"
            bg="rgba(183, 132, 239, 0.12)"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 8, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <MotionBox
            position="absolute"
            top={{ base: "10px", md: "28px" }}
            left={{ base: "14px", md: "34px" }}
            color="#e34c8d"
            opacity="0.55"
            animate={{
              rotate: [0, -15, 12, 0],
              scale: [1, 1.18, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            <PartyPopper size={34} />
          </MotionBox>

          <MotionBox
            position="absolute"
            top={{ base: "18px", md: "38px" }}
            right={{ base: "18px", md: "40px" }}
            color="#b276e3"
            opacity="0.58"
            animate={{
              y: [0, -10, 0],
              rotate: [0, 15, 0],
            }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
            }}
          >
            <Sparkles size={34} />
          </MotionBox>

          <Flex
            position="relative"
            zIndex="1"
            minH={{ lg: "570px" }}
            direction={{ base: "column", lg: "row-reverse" }}
            align="center"
            justify="space-between"
            gap={{ base: "26px", md: "42px", lg: "58px" }}
          >
            <Flex
              position="relative"
              width={{ base: "100%", sm: "80%", lg: "45%" }}
              minH={{ base: "270px", sm: "355px", lg: "510px" }}
              align="center"
              justify="center"
            >
              <MotionBox
                position="absolute"
                w={{ base: "235px", sm: "320px", lg: "410px" }}
                h={{ base: "235px", sm: "320px", lg: "410px" }}
                borderRadius="50%"
                bg="linear-gradient(145deg, rgba(255,214,233,0.98), rgba(226,212,255,0.78))"
                border="1px solid rgba(255,255,255,0.92)"
                boxShadow="0 25px 75px rgba(197, 74, 130, 0.14)"
                animate={{
                  scale: [1, 1.045, 1],
                  rotate: [0, 2.5, -2.5, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <MotionBox
                position="absolute"
                top={{ base: "4%", md: "7%" }}
                left={{ base: "7%", md: "3%" }}
                color="#e34c8d"
                animate={{
                  rotate: [0, -18, 14, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                }}
              >
                <PartyPopper size={48} />
              </MotionBox>

              <MotionBox
                position="absolute"
                top={{ base: "8%", md: "10%" }}
                right={{ base: "7%", md: "2%" }}
                color="#b276e3"
                animate={{
                  y: [0, -13, 0],
                  rotate: [0, 18, 0],
                }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  delay: 0.3,
                }}
              >
                <Sparkles size={46} />
              </MotionBox>

              <MotionBox
                position="absolute"
                bottom={{ base: "8%", md: "12%" }}
                left={{ base: "4%", md: "1%" }}
                color="#ef619f"
                animate={{
                  y: [0, 10, 0],
                  scale: [1, 1.18, 1],
                }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  delay: 0.5,
                }}
              >
                <Heart size={38} fill="rgba(239, 97, 159, 0.22)" />
              </MotionBox>

              <MotionBox
                position="relative"
                zIndex="2"
                width={{ base: "220px", sm: "300px", lg: "375px" }}
                initial={{
                  opacity: 0,
                  scale: 0.72,
                  rotate: -6,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                  y: [0, -10, 0],
                }}
                transition={{
                  opacity: {
                    duration: 0.55,
                  },
                  scale: {
                    type: "spring",
                    stiffness: 180,
                    damping: 14,
                  },
                  rotate: {
                    duration: 0.5,
                  },
                  y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              >
                <Image
                  className="character-image"
                  src="/celebration-character.png"
                  alt="Happy celebration character"
                  width="100%"
                  maxH={{ base: "280px", sm: "380px", lg: "475px" }}
                  objectFit="contain"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </MotionBox>
            </Flex>

            <Stack
              width={{ base: "100%", lg: "53%" }}
              align={{ base: "center", lg: "flex-start" }}
              textAlign={{ base: "center", lg: "left" }}
              gap={{ base: "15px", md: "20px" }}
            >
              <MotionBox
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Badge
                  display="inline-flex"
                  alignItems="center"
                  gap="7px"
                  px="14px"
                  py="8px"
                  borderRadius="full"
                  color="#b52f6c"
                  bg="rgba(255, 223, 238, 0.94)"
                  border="1px solid rgba(226, 82, 147, 0.14)"
                  fontWeight="800"
                >
                  <PartyPopper size={15} />
                  Best answer ever
                </Badge>
              </MotionBox>

              <MotionBox
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 }}
              >
                <Text
                  className="love-script"
                  color="#df4e8d"
                  fontSize={{ base: "31px", sm: "39px", md: "45px" }}
                  lineHeight="1.2"
                  mb="7px"
                >
                  Yayyy!
                </Text>

                <Heading
                  as="h1"
                  color="#3d1d35"
                  fontSize={{
                    base: "43px",
                    sm: "55px",
                    md: "65px",
                    lg: "70px",
                  }}
                  lineHeight="1.04"
                  letterSpacing="-0.045em"
                  fontWeight="800"
                >
                  It’s officially a{" "}
                  <Box
                    as="span"
                    position="relative"
                    color="#e34c8d"
                    whiteSpace="nowrap"
                  >
                    date!
                    <Box
                      position="absolute"
                      left="4%"
                      right="0"
                      bottom="-6px"
                      h="9px"
                      borderRadius="full"
                      bg="rgba(227, 76, 141, 0.16)"
                      transform="rotate(-2deg)"
                    />
                  </Box>
                </Heading>
              </MotionBox>

              <MotionBox
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28 }}
              >
                <Text
                  maxW="580px"
                  color="#75546b"
                  fontSize={{ base: "16px", md: "18px" }}
                  lineHeight="1.8"
                >
                  You just made me ridiculously happy. Now message me your
                  preferred date and time, and I’ll take care of everything
                  else. 💖
                </Text>
              </MotionBox>

              <Stack
                width="100%"
                maxW="550px"
                gap="12px"
                mt="3px"
              >
                <MotionBox
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.38 }}
                >
                  <Flex
                    align="center"
                    gap="13px"
                    p={{ base: "13px", sm: "15px" }}
                    borderRadius="18px"
                    bg="rgba(255,255,255,0.74)"
                    border="1px solid rgba(225,83,146,0.13)"
                    boxShadow="0 10px 30px rgba(178, 72, 119, 0.06)"
                  >
                    <Flex
                      flexShrink="0"
                      w="44px"
                      h="44px"
                      align="center"
                      justify="center"
                      borderRadius="14px"
                      color="#d94484"
                      bg="#ffe4f0"
                    >
                      <CalendarHeart size={22} />
                    </Flex>

                    <Box textAlign="left">
                      <Text
                        color="#4b2b40"
                        fontSize={{ base: "14px", sm: "15px" }}
                        fontWeight="800"
                      >
                        Pick your perfect day
                      </Text>

                      <Text color="#957187" fontSize="13px">
                        Any day that makes you happy.
                      </Text>
                    </Box>
                  </Flex>
                </MotionBox>

                <MotionBox
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.46 }}
                >
                  <Flex
                    align="center"
                    gap="13px"
                    p={{ base: "13px", sm: "15px" }}
                    borderRadius="18px"
                    bg="rgba(255,255,255,0.74)"
                    border="1px solid rgba(225,83,146,0.13)"
                    boxShadow="0 10px 30px rgba(178, 72, 119, 0.06)"
                  >
                    <Flex
                      flexShrink="0"
                      w="44px"
                      h="44px"
                      align="center"
                      justify="center"
                      borderRadius="14px"
                      color="#a95fd3"
                      bg="#f2e7ff"
                    >
                      <Clock3 size={22} />
                    </Flex>

                    <Box textAlign="left">
                      <Text
                        color="#4b2b40"
                        fontSize={{ base: "14px", sm: "15px" }}
                        fontWeight="800"
                      >
                        Tell me the time
                      </Text>

                      <Text color="#957187" fontSize="13px">
                        I promise I won’t keep you waiting.
                      </Text>
                    </Box>
                  </Flex>
                </MotionBox>
              </Stack>

              <MotionButton
                className="heart-shine"
                width={{ base: "100%", sm: "auto" }}
                minW={{ sm: "320px" }}
                h={{ base: "60px", md: "66px" }}
                mt={{ base: "5px", md: "9px" }}
                px={{ base: "20px", sm: "29px" }}
                border="none"
                borderRadius="19px"
                color="white"
                bg="linear-gradient(135deg, #25D366, #128C7E)"
                boxShadow="0 17px 38px rgba(37, 211, 102, 0.3)"
                fontSize={{ base: "15px", sm: "17px" }}
                fontWeight="800"
                cursor="pointer"
                whileHover={{
                  y: -5,
                  scale: 1.03,
                  boxShadow: "0 23px 48px rgba(37, 211, 102, 0.38)",
                }}
                whileTap={{
                  scale: 0.96,
                }}
                onClick={openWhatsApp}
                _hover={{
                  bg: "linear-gradient(135deg, #2be06e, #0f7d70)",
                }}
              >
                <Flex align="center" justify="center" gap="10px">
                  <MessageCircleHeart size={21} />
                  WhatsApp me the date and time
                  <Send size={18} />
                </Flex>
              </MotionButton>

              <Text
                color="#9e718a"
                fontSize={{ base: "12px", sm: "13px" }}
                fontWeight="600"
              >
                Clicking this opens WhatsApp with a message ready for you.
              </Text>

              <Button
                variant="ghost"
                color="#a26988"
                bg="transparent"
                border="none"
                fontWeight="700"
                cursor="pointer"
                onClick={() => navigate("/")}
                _hover={{
                  color: "#d94082",
                  bg: "rgba(255, 226, 239, 0.7)",
                }}
              >
                <Flex align="center" gap="7px">
                  <RotateCcw size={16} />
                  Replay the surprise
                </Flex>
              </Button>

              <Flex
                align="center"
                gap="7px"
                color="#b27f9b"
                fontSize="13px"
                fontWeight="600"
              >
                <Heart size={14} fill="currentColor" />
                Screenshot this. I’m keeping the evidence.
              </Flex>
            </Stack>
          </Flex>
        </Box>
      </Flex>
    </PageTransition>
  );
}