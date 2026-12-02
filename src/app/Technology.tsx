/* eslint-disable react/no-unescaped-entities */
import { Box, Flex, Image, SimpleGrid, Text } from "@chakra-ui/react"
import type { IconType } from "react-icons"
import { SiRobotframework } from "react-icons/si"

type Tech = { name: string; src?: string; icon?: IconType; iconColor?: string }

const groups: { title: string; items: Tech[] }[] = [
    {
        title: "Development",
        items: [
            { name: "TypeScript", src: "icons/Technology/typescript-icon.svg" },
            { name: "React", src: "icons/Technology/react.svg" },
            { name: "Next.js", src: "icons/Technology/nextjs.svg" },
            { name: "React Native", src: "icons/Technology/reactNative.svg" },
            { name: "Expo", src: "icons/Technology/expo.svg" },
            { name: "JavaScript", src: "icons/Technology/logo-javascript.svg" },
            { name: "Storybook", src: "icons/Technology/storybook-icon.svg" },
            { name: "Figma", src: "icons/Technology/figma.svg" },
            { name: "Node.js", src: "icons/Technology/nodejs.svg" },
            { name: "C++", src: "icons/Technology/cpp.svg" },
        ],
    },
    {
        title: "Testing & QA",
        items: [
            { name: "Robot Framework", icon: SiRobotframework, iconColor: "#ffffff" },
            { name: "Python", src: "icons/Technology/python.svg" },
            { name: "Test Automation", src: "icons/Technology/test-automation.svg" },
            { name: "GitHub Actions", src: "icons/Technology/github-actions.svg" },
            { name: "Zephyr Scale", src: "icons/Technology/zephyr-scale.png" },
            { name: "Jira", src: "icons/Technology/jira.svg" },
            { name: "Git", src: "icons/Technology/git.svg" },
            { name: "Qt Creator", src: "icons/Technology/qt-creator.svg" },
            { name: "HL7", src: "icons/Technology/hl7.svg" },
            { name: "Mirth Connect", src: "icons/Technology/mirth-connect.svg" },
        ],
    },
]

const TechItem = ({ name, src, icon: Icon, iconColor }: Tech) => (
    <Flex
        flexDir="column"
        align="center"
        justify="center"
        gap={2}
        p={3}
        borderRadius="16px"
        bg="rgba(255,255,255,0.04)"
        transition="transform .2s ease, background .2s ease"
        _hover={{ transform: "translateY(-4px)", bg: "rgba(255,107,49,0.08)" }}
        sx={{ "@media (prefers-reduced-motion: reduce)": { _hover: { transform: "none" } } }}>
        <Box h="56px" w="56px" display="flex" alignItems="center" justifyContent="center">
            {Icon ? (
                <Icon size={48} color={iconColor} aria-hidden />
            ) : (
                <Image src={src} alt="" w="56px" h="56px" objectFit="contain" loading="lazy" />
            )}
        </Box>
        <Text fontSize={{ base: 11, md: 13 }} color="#ccc" textAlign="center">
            {name}
        </Text>
    </Flex>
)

const Technology = () => (
    <Flex id="Technologies" flexDir="column" maxW="1500px" color="#FFF" my={50} paddingX="20px" w="full" marginX="auto">
        <Text as="h2" marginBottom="20px" fontSize={{ base: 24, md: 32, lg: 40 }} color="#ff6b31" fontWeight="bold">
            Technologies
        </Text>
        <Text fontSize={{ base: 14, md: 16, lg: 20 }} marginBottom={8}>
            The tools I use day to day, across front-end development and software quality.
        </Text>

        {groups.map((group) => (
            <Box key={group.title} mb={10}>
                <Text as="h3" mb={4} fontSize={{ base: 18, md: 22, lg: 26 }} color="#ff6b31" fontWeight="bold">
                    {group.title}
                </Text>
                <SimpleGrid columns={{ base: 3, sm: 4, md: 6, lg: 9 }} spacing={{ base: 3, lg: 4 }}>
                    {group.items.map((item) => (
                        <TechItem key={item.name} {...item} />
                    ))}
                </SimpleGrid>
            </Box>
        ))}
    </Flex>
)

export default Technology
