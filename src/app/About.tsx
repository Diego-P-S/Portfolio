/* eslint-disable react/no-unescaped-entities */
import { Button, Flex, Heading, Text } from "@chakra-ui/react"
import { profile, yearsOfExperience } from "../data/profile"

interface Props {
    onOpen: () => void
}

const About = ({ onOpen }: Props) => {
    const years = yearsOfExperience()

    return (
        <Flex marginX="auto" maxW="1500px" padding="20px" flexDir="column">
            <Text fontSize={{ base: 14, lg: 18 }} color="rgba(255,255,255,0.6)" mb={2}>
                Hi, I'm
            </Text>
            <Heading as="h1" fontSize={{ base: 36, md: 48, lg: 64 }} lineHeight={1.1} mb={3}>
                {profile.name}
            </Heading>
            <Text as="h2" fontSize={{ base: 18, md: 24, lg: 30 }} fontWeight="bold" color="#ff6b31" mb={2}>
                {profile.title}
            </Text>
            <Text fontSize={{ base: 13, lg: 16 }} color="rgba(255,255,255,0.6)" mb={6}>
                {years}+ years in software · {profile.location}
            </Text>

            <Flex gap={4} mb={10} wrap="wrap">
                <Button bg="#ff6b31" color="#fff" _hover={{ bg: "#e85a22" }} borderRadius="full" onClick={onOpen}>
                    Let's talk
                </Button>
                <Button
                    as="a"
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    borderColor="#ff6b31"
                    color="#ff6b31"
                    _hover={{ bg: "rgba(255,107,49,0.1)" }}
                    borderRadius="full">
                    Download resume
                </Button>
            </Flex>

            <Text as="h3" fontSize={{ base: 24, md: 32, lg: 40 }} color="#ff6b31" fontWeight="bold" mb={5}>
                About me
            </Text>
            <Text fontSize={{ base: 14, md: 16, lg: 20 }}>
                I'm a Brazilian software professional based in {profile.location}, with {years}+ years building and
                testing software. I started as a front-end developer shipping React and React Native products, and today
                I work as a Software Tester on safety-critical medical devices at Vitaltrace.
                <br />
                <br />
                That mix is my edge: I understand how software is built, so I know where it breaks. I design test
                strategies and automate them with Robot Framework against a C++/Qt desktop application, run them in CI
                with GitHub Actions, validate HL7 integrations end to end, and keep full traceability in Zephyr Scale,
                which is the level of rigour medical software demands.
                <br />
                <br />
                On the front end, TypeScript is my language of choice, and I still build production websites for small
                businesses with React and Next.js. For automation I reach for Python to write scripts that save time,
                and I use AI tools to ramp up quickly in unfamiliar codebases like C++. I care about great user
                experience and software you can trust.
            </Text>
        </Flex>
    )
}

export default About
