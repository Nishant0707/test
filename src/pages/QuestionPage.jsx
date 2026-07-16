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
import { Heart, Move, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router";

import FloatingHearts from "../components/FloatingHearts";
import LoveBackground from "../components/LoveBackground";
import PageTransition from "../components/PageTransition";

const MotionBox = motion.create(Box);
const MotionButton = motion.create(Button);

const escapeMessages = [
  "Choose carefully... 🥺",
  "Oops, too slow! 😜",
  "Are you completely sure? 🥹",
  "That button seems a little shy 🙈",
  "Wrong choice, beautiful 😂",
  "Nice try! 💘",
  "Love says: try the other button 💕",
  "You cannot escape this date 😌",
  "The Yes button is much friendlier ✨",
  "Okay, now you are just teasing me 😭",
  "I believe in your next choice 💗",
  "Just press Yes already! 😤💕",
];

const buttonPositions = [
  { x: 2, y: 2 },
  { x: 67, y: 5 },
  { x: 4, y: 67 },
  { x: 68, y: 66 },
  { x: 36, y: 8 },
  { x: 8, y: 38 },
  { x: 68, y: 37 },
  { x: 38, y: 68 },
  { x: 21, y: 19 },
  { x: 56, y: 22 },
  { x: 20, y: 55 },
  { x: 54, y: 53 },
];

export default function QuestionPage() {
  const navigate = useNavigate();
  const playAreaRef = useRef(null);

  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState(escapeMessages[0]);
  const [noPosition, setNoPosition] = useState({
    left: "60%",
    top: "70%",
  });

  const moveNoButton = useCallback((event) => {
    event?.preventDefault();
    event?.stopPropagation();

    setAttempts((currentAttempts) => {
      const nextAttempts = currentAttempts + 1;
      const position =
        buttonPositions[nextAttempts % buttonPositions.length];

      setNoPosition({
        left: `${position.x}%`,
        top: `${position.y}%`,
      });

      setMessage(
        escapeMessages[
          Math.min(nextAttempts, escapeMessages.length - 1)
        ]
      );

      return nextAttempts;
    });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 480) {
        setNoPosition({
          left: "52%",
          top: "72%",
        });
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <PageTransition>
      <LoveBackground />
      <FloatingHearts amount={8} />

      <Flex
        minH="100dvh"
        width="100%"
        align="center"
        justify="center"
        px={{ base: "12px", sm: "20px", md: "36px" }}
        py={{ base: "12px", sm: "22px", md: "36px" }}
      >
        <Box
          className="glass-card"
          position="relative"
          width="100%"
          maxW="1120px"
          minH={{
            base: "calc(100dvh - 24px)",
            sm: "auto",
            lg: "690px",
          }}
          overflow="hidden"
          borderRadius={{ base: "26px", md: "42px" }}
          p={{ base: "18px", sm: "28px", md: "45px" }}
        >
          <MotionBox
            position="absolute"
            top="-90px"
            left="44%"
            w="260px"
            h="260px"
            borderRadius="full"
            bg="rgba(255, 173, 210, 0.14)"
            filter="blur(4px)"
            animate={{ scale: [1, 1.13, 1] }}
            transition={{ duration: 5, repeat: Infinity }}
          />

          <Flex
            position="relative"
            zIndex="1"
            minH={{ lg: "590px" }}
            direction={{ base: "column", lg: "row" }}
            align="center"
            gap={{ base: "22px", lg: "56px" }}
          >
            <Flex
              position="relative"
              width={{ base: "100%", lg: "43%" }}
              minH={{ base: "210px", sm: "285px", lg: "500px" }}
              align="center"
              justify="center"
            >
              <MotionBox
                position="absolute"
                w={{ base: "210px", sm: "285px", lg: "390px" }}
                h={{ base: "210px", sm: "285px", lg: "390px" }}
                borderRadius="46% 54% 58% 42% / 42% 44% 56% 58%"
                bg="linear-gradient(145deg, rgba(255,216,234,0.95), rgba(232,218,255,0.75))"
                animate={{
                  borderRadius: [
                    "46% 54% 58% 42% / 42% 44% 56% 58%",
                    "56% 44% 43% 57% / 53% 59% 41% 47%",
                    "46% 54% 58% 42% / 42% 44% 56% 58%",
                  ],
                  rotate: [0, 3, 0],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <MotionBox
                position="relative"
                zIndex="2"
                width={{ base: "195px", sm: "270px", lg: "355px" }}
                initial={{ opacity: 0, x: -28 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: [0, -8, 0],
                }}
                transition={{
                  opacity: { duration: 0.5 },
                  x: { duration: 0.55 },
                  y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              >
                <Image
                  className="character-image"
                  src="/question-character.png"
                  alt="Cute character asking a question"
                  width="100%"
                  maxH={{ base: "225px", sm: "310px", lg: "455px" }}
                  objectFit="contain"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </MotionBox>
            </Flex>

            <Stack
              width={{ base: "100%", lg: "57%" }}
              align="center"
              textAlign="center"
              gap={{ base: "13px", sm: "17px" }}
            >
              <Badge
                display="inline-flex"
                alignItems="center"
                gap="7px"
                px="13px"
                py="7px"
                borderRadius="full"
                color="#b63070"
                bg="rgba(255, 225, 239, 0.92)"
                fontWeight="700"
              >
                <Heart size={14} fill="currentColor" />
                The important question
              </Badge>

              <Text
                className="love-script"
                color="#df4f8d"
                fontSize={{ base: "25px", sm: "32px", md: "38px" }}
                lineHeight="1.25"
              >
                So, here it goes...
              </Text>

              <Heading
                as="h1"
                maxW="650px"
                color="#3c1d34"
                fontSize={{
                  base: "37px",
                  sm: "47px",
                  md: "58px",
                  lg: "62px",
                }}
                lineHeight="1.08"
                letterSpacing="-0.04em"
                fontWeight="800"
              >
                Will you go on a{" "}
                <Box as="span" color="#df4b8b">
                  date
                </Box>{" "}
                with me?
              </Heading>

              <Text
                maxW="560px"
                minH={{ base: "28px", md: "32px" }}
                color={attempts > 0 ? "#d34483" : "#856378"}
                fontSize={{ base: "14px", sm: "16px" }}
                lineHeight="1.7"
                fontWeight={attempts > 0 ? "700" : "500"}
              >
                {message}
              </Text>

              <Box
                ref={playAreaRef}
                position="relative"
                width="100%"
                maxW="590px"
                h={{ base: "215px", sm: "240px", md: "265px" }}
                mt={{ base: "1px", md: "5px" }}
                overflow="hidden"
                borderRadius={{ base: "22px", md: "28px" }}
                bg="rgba(255, 245, 250, 0.68)"
                border="1px dashed rgba(218, 73, 137, 0.22)"
                boxShadow="inset 0 0 40px rgba(230, 105, 161, 0.04)"
              >
                <Flex
                  position="absolute"
                  inset="0"
                  align="center"
                  justify="center"
                  pointerEvents="none"
                  opacity="0.1"
                >
                  <Heart size={135} fill="#ed6aa3" />
                </Flex>

                <MotionButton
                  position="absolute"
                  zIndex="3"
                  left={{ base: "8%", sm: "16%" }}
                  top={{ base: "68%", sm: "68%" }}
                  transform="translateY(-50%)"
                  minW={{ base: "124px", sm: "155px" }}
                  h={{ base: "54px", sm: "60px" }}
                  border="none"
                  borderRadius="17px"
                  color="white"
                  bg="linear-gradient(135deg, #ef5c9b, #d83d82)"
                  boxShadow="0 15px 32px rgba(215, 57, 127, 0.29)"
                  fontSize={{ base: "15px", sm: "17px" }}
                  fontWeight="800"
                  cursor="pointer"
                  whileHover={{ scale: 1.07, y: -4 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => navigate("/success")}
                  _hover={{
                    bg: "linear-gradient(135deg, #f269a5, #d93980)",
                  }}
                >
                  <Flex align="center" gap="8px">
                    <Heart size={18} fill="currentColor" />
                    Yes, please!
                  </Flex>
                </MotionButton>

                <MotionButton
                  position="absolute"
                  zIndex="4"
                  left={noPosition.left}
                  top={noPosition.top}
                  minW={{ base: "104px", sm: "125px" }}
                  h={{ base: "50px", sm: "56px" }}
                  borderRadius="16px"
                  color="#9a4870"
                  bg="rgba(255, 255, 255, 0.96)"
                  border="1px solid rgba(205, 83, 139, 0.2)"
                  boxShadow="0 10px 25px rgba(113, 52, 83, 0.11)"
                  fontSize={{ base: "14px", sm: "16px" }}
                  fontWeight="700"
                  cursor="pointer"
                  transition={{
                    left: {
                      type: "spring",
                      stiffness: 370,
                      damping: 24,
                    },
                    top: {
                      type: "spring",
                      stiffness: 370,
                      damping: 24,
                    },
                  }}
                  onPointerEnter={moveNoButton}
                  onPointerDown={moveNoButton}
                  onTouchStart={moveNoButton}
                  onFocus={moveNoButton}
                  onClick={moveNoButton}
                  _hover={{
                    bg: "white",
                  }}
                  aria-label="No, but this button keeps moving"
                >
                  <Flex align="center" gap="7px">
                    <Move size={16} />
                    No
                  </Flex>
                </MotionButton>
              </Box>

              <Flex
                minH="24px"
                align="center"
                justify="center"
                gap="6px"
                color="#a97d96"
                fontSize={{ base: "12px", sm: "13px" }}
                fontWeight="600"
              >
                <Sparkles size={14} />
                {attempts === 0
                  ? "Take your time. There is definitely no pressure."
                  : `${attempts} ${
                      attempts === 1 ? "attempt" : "attempts"
                    } to catch the shy button`}
              </Flex>
            </Stack>
          </Flex>
        </Box>
      </Flex>
    </PageTransition>
  );
}