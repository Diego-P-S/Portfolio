/* eslint-disable react/no-unescaped-entities */
"use client"
import { useCallback } from "react"
import { Box, Flex, Image, Link, Tag, Text, useDisclosure, Wrap, WrapItem } from "@chakra-ui/react"
import { motion, useReducedMotion } from "framer-motion"
import Particles from "react-particles"
import { loadSlim } from "tsparticles-slim"
import type { Engine } from "tsparticles-engine"

import Footer from "./Footer"
import Technology from "./Technology"
import Header from "./Header"
import About from "./About"
import TalkModal from "./talkModal"
import Container from "../components/Container"
import Carousel from "../components/Carousel"
import Testimonials from "../components/Testimonials"
import Projects from "../components/Projects"
import experiencesData from "../data/experiences.json"

export default function Home() {
    const { isOpen, onOpen, onClose } = useDisclosure()
    const reduceMotion = useReducedMotion()

    const particlesInit = useCallback(async (engine: Engine) => {
        await loadSlim(engine)
    }, [])

    return (
        <Flex flexDir="column">
            <Header onOpen={onOpen} />
            <Flex as="main" flexDir="column" marginX={"20px"}>
                <Flex
                    marginTop={{ base: 180, lg: 0 }}
                    minH={{ base: "auto", lg: "100vh" }}
                    marginX="auto"
                    maxW="1500px"
                    id="About"
                    alignItems="center"
                    flexDir={{ base: "column", lg: "row" }}>
                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}>
                        <Image
                            src="icons/Profile/MeWithBorder.jpeg"
                            borderRadius="full"
                            height={{ base: 240, lg: 420 }}
                            width={{ base: 240, lg: 420 }}
                            minW={{ base: 240, lg: 420 }}
                            objectFit="cover"
                            alt="Portrait of Diego Santos"
                        />
                    </motion.div>

                    <About onOpen={onOpen} />
                </Flex>

                <Container
                    height={"auto"}
                    backgroundColor="rgba(49,49,51,0.7)"
                    borderRadius="30px"
                    maxW="1500px"
                    id="Experiences"
                    padding={{ base: "20px", lg: "32px" }}>
                    <Flex flexDir="column">
                        <Text
                            as="h2"
                            color="#ff6b31"
                            fontSize={{ base: 24, md: 32, lg: 40 }}
                            fontWeight="bold"
                            marginBottom="20px">
                            Experience
                        </Text>
                        <Flex flexDir="column" gap={12}>
                            {experiencesData.experiences.map((experience) => (
                                <Flex
                                    key={experience.id}
                                    as="article"
                                    gap={{ base: 4, xl: 10 }}
                                    flexDir={{ base: "column", xl: "row" }}>
                                    <Flex flexDir="column" flex={1}>
                                        <Link href={experience.website} isExternal>
                                            <Image
                                                src={experience.logo}
                                                w="90px"
                                                h="auto"
                                                objectFit="contain"
                                                alt={`${experience.company} logo`}
                                            />
                                        </Link>
                                        <Text
                                            as="h3"
                                            fontSize={{ base: 16, md: 18, lg: 22 }}
                                            fontWeight="bold"
                                            color="#ff6b31"
                                            mt={3}>
                                            {experience.role}
                                        </Text>
                                        <Text fontSize={{ base: 12, md: 14, lg: 15 }} color="rgba(255,255,255,0.6)" mb={3}>
                                            {experience.company} • {experience.period}
                                        </Text>
                                        <Text fontSize={{ base: 14, md: 16, lg: 18 }} mb={4}>
                                            {experience.description}
                                        </Text>
                                        <Wrap spacing={2}>
                                            {experience.technologies.map((tech) => (
                                                <WrapItem key={tech}>
                                                    <Tag
                                                        size="sm"
                                                        borderRadius="full"
                                                        bg="rgba(255,107,49,0.15)"
                                                        color="#ff6b31">
                                                        {tech}
                                                    </Tag>
                                                </WrapItem>
                                            ))}
                                        </Wrap>
                                    </Flex>
                                    <Box flex={1} minW={0}>
                                        <Carousel images={experience.carouselImages} label={experience.company} />
                                    </Box>
                                </Flex>
                            ))}
                        </Flex>
                    </Flex>
                </Container>
                <Projects />
            </Flex>
            <Technology />
            <Testimonials />
            <Footer />
            <TalkModal isOpen={isOpen} onClose={onClose} />
            {!reduceMotion && (
                <Box opacity={0.2} zIndex={-1} aria-hidden>
                    <Particles
                        id="tsparticles"
                        init={particlesInit}
                        options={{
                            background: { color: { value: "transparent" } },
                            fpsLimit: 60,
                            interactivity: {
                                events: {
                                    onHover: { enable: true, mode: "repulse" },
                                    resize: true,
                                },
                                modes: { repulse: { distance: 150, duration: 0.4 } },
                            },
                            particles: {
                                color: { value: "#ffffff" },
                                links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.5, width: 1 },
                                move: { enable: true, outModes: { default: "bounce" }, speed: 1.5 },
                                number: { density: { enable: true, area: 900 }, value: 50 },
                                opacity: { value: 0.5 },
                                shape: { type: "circle" },
                                size: { value: { min: 1, max: 4 } },
                            },
                            detectRetina: true,
                        }}
                    />
                </Box>
            )}
        </Flex>
    )
}
