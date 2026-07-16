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
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";

import FloatingHearts from "../components/FloatingHearts";
import LoveBackground from "../components/LoveBackground";
import PageTransition from "../components/PageTransition";

const MotionBox = motion.create(Box);
const MotionButton = motion.create(Button);

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <LoveBackground />
      <FloatingHearts />

      <Flex
        minH="100dvh"
        width="100%"
        align="center"
        justify="center"
        px={{ base: "16px", sm: "24px", md: "40px" }}
        py={{ base: "22px", md: "40px" }}
      >
        <Box
          className="glass-card"
          position="relative"
          width="100%"
          maxW="1120px"
          minH={{ base: "auto", lg: "680px" }}
          overflow="hidden"
          borderRadius={{ base: "28px", md: "42px" }}
          p={{ base: "22px", sm: "30px", md: "44px", lg: "58px" }}
        >
          <MotionBox
            position="absolute"
            top="-65px"
            right="-50px"
            w={{ base: "170px", md: "260px" }}
            h={{ base: "170px", md: "260px" }}
            borderRadius="full"
            bg="rgba(240, 109, 165, 0.12)"
            animate={{ scale: [1, 1.12, 1], rotate: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          />

          <MotionBox
            position="absolute"
            bottom="-90px"
            left="-60px"
            w={{ base: "210px", md: "330px" }}
            h={{ base: "210px", md: "330px" }}
            borderRadius="full"
            bg="rgba(181, 134, 255, 0.1)"
            animate={{ scale: [1, 1.09, 1] }}
            transition={{ duration: 7, repeat: Infinity }}
          />

          <Flex
            position="relative"
            zIndex="1"
            minH={{ lg: "560px" }}
            direction={{ base: "column", lg: "row" }}
            align="center"
            justify="space-between"
            gap={{ base: "30px", md: "42px", lg: "58px" }}
          >
            <Stack
              width={{ base: "100%", lg: "52%" }}
              align={{ base: "center", lg: "flex-start" }}
              textAlign={{ base: "center", lg: "left" }}
              gap={{ base: "18px", md: "22px" }}
            >
              <MotionBox
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <Badge
                  display="inline-flex"
                  alignItems="center"
                  gap="7px"
                  px="13px"
                  py="8px"
                  borderRadius="full"
                  color="#b42f6c"
                  bg="rgba(255, 225, 239, 0.9)"
                  border="1px solid rgba(230, 92, 153, 0.18)"
                  fontWeight="700"
                  letterSpacing="0.02em"
                >
                  <Sparkles size={14} />
                  A little surprise for you
                </Badge>
              </MotionBox>

              <MotionBox
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <Text
                  className="love-script"
                  color="#df4f8d"
                  fontSize={{ base: "30px", sm: "37px", md: "45px" }}
                  lineHeight="1.2"
                  mb="7px"
                >
                  Hey, beautiful...
                </Text>

                <Heading
                  as="h1"
                  maxW="700px"
                  color="#3d1d35"
                  fontSize={{
                    base: "40px",
                    sm: "52px",
                    md: "66px",
                    lg: "72px",
                  }}
                  lineHeight={{ base: "1.08", md: "1.02" }}
                  letterSpacing="-0.045em"
                  fontWeight="800"
                >
                  I have something{" "}
                  <Box
                    as="span"
                    color="#e34d8d"
                    position="relative"
                    whiteSpace="nowrap"
                  >
                    special
                    <Box
                      position="absolute"
                      left="4%"
                      right="2%"
                      bottom="-5px"
                      h="9px"
                      borderRadius="full"
                      bg="rgba(234, 83, 148, 0.16)"
                      transform="rotate(-2deg)"
                    />
                  </Box>{" "}
                  to ask you.
                </Heading>
              </MotionBox>

              <MotionBox
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38 }}
              >
                <Text
                  maxW="590px"
                  color="#76566d"
                  fontSize={{ base: "16px", md: "18px" }}
                  lineHeight="1.8"
                >
                  This tiny corner of the internet was made only for you.
                  There is one question waiting on the other side.
                </Text>
              </MotionBox>

              <MotionButton
                className="heart-shine"
                mt={{ base: "4px", md: "10px" }}
                minW={{ base: "100%", sm: "230px" }}
                h={{ base: "58px", md: "64px" }}
                px="28px"
                border="none"
                borderRadius="18px"
                color="white"
                bg="linear-gradient(135deg, #ef5b9a, #d93f83)"
                boxShadow="0 16px 35px rgba(217, 63, 131, 0.28)"
                fontSize={{ base: "17px", md: "18px" }}
                fontWeight="800"
                cursor="pointer"
                whileHover={{
                  y: -4,
                  scale: 1.025,
                  boxShadow: "0 20px 45px rgba(217, 63, 131, 0.36)",
                }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate("/question")}
                _hover={{
                  bg: "linear-gradient(135deg, #f267a3, #d9367d)",
                }}
              >
                <Flex align="center" gap="10px">
                  <Heart size={20} fill="currentColor" />
                  Click me
                  <ArrowRight size={19} />
                </Flex>
              </MotionButton>

              <Text
                color="#ad849b"
                fontSize="13px"
                fontWeight="600"
                letterSpacing="0.02em"
              >
                Made with courage, hope and too many hearts.
              </Text>
            </Stack>

            <Flex
              position="relative"
              width={{ base: "100%", sm: "82%", lg: "44%" }}
              minH={{ base: "290px", sm: "370px", lg: "510px" }}
              align="center"
              justify="center"
            >
              <MotionBox
                position="absolute"
                w={{ base: "245px", sm: "330px", lg: "400px" }}
                h={{ base: "245px", sm: "330px", lg: "400px" }}
                borderRadius="full"
                bg="linear-gradient(145deg, rgba(255,220,236,0.92), rgba(237,218,255,0.72))"
                boxShadow="inset 0 0 0 1px rgba(255,255,255,0.9)"
                animate={{
                  scale: [1, 1.035, 1],
                  rotate: [0, 2, 0, -2, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <MotionBox
                position="absolute"
                top={{ base: "4%", md: "3%" }}
                right={{ base: "6%", md: "2%" }}
                color="#e75494"
                animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Heart
                  size={40}
                  fill="rgba(231, 84, 148, 0.22)"
                  strokeWidth={1.8}
                />
              </MotionBox>

              <MotionBox
                position="absolute"
                bottom={{ base: "5%", md: "8%" }}
                left={{ base: "6%", md: "0" }}
                color="#b776e5"
                animate={{ y: [0, 10, 0], rotate: [0, -12, 0] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  delay: 0.5,
                }}
              >
                <Sparkles size={42} strokeWidth={1.6} />
              </MotionBox>

              <MotionBox
                position="relative"
                zIndex="2"
                width={{ base: "230px", sm: "310px", lg: "370px" }}
                initial={{ opacity: 0, scale: 0.82, y: 30 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -10, 0],
                }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.25 },
                  scale: { duration: 0.65, delay: 0.25 },
                  y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              >
                <Image
                  className="character-image"
                  src="/welcome-character.png"
                  alt="Cute welcome character"
                  width="100%"
                  maxH={{ base: "285px", sm: "380px", lg: "470px" }}
                  objectFit="contain"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </MotionBox>
            </Flex>
          </Flex>
        </Box>
      </Flex>
    </PageTransition>
  );
}