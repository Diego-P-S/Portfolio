"use client"

import { Box, chakra, Container, Link, Stack, Text, VisuallyHidden } from "@chakra-ui/react"
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa"
import { ReactNode } from "react"
import Image from "next/image"
import { profile } from "../data/profile"

const SocialButton = ({ children, label, href }: { children: ReactNode; label: string; href: string }) => (
    <chakra.a
        bg="whiteAlpha.100"
        rounded={"full"}
        w={10}
        h={10}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        display={"inline-flex"}
        alignItems={"center"}
        justifyContent={"center"}
        transition={"background 0.3s ease"}
        _hover={{ bg: "whiteAlpha.300" }}>
        <VisuallyHidden>{label}</VisuallyHidden>
        {children}
    </chakra.a>
)

export default function Footer() {
    return (
        <Box as="footer" bg="gray.900" color="gray.200" mt={10}>
            <Container
                as={Stack}
                maxW="1500px"
                py={6}
                direction={{ base: "column", md: "row" }}
                spacing={4}
                justify={{ base: "center", md: "space-between" }}
                align="center">
                <Image src={"/icons/DiegoLogo.svg"} width={100} height={53} alt={"Diego logo"} />
                <Link href={`mailto:${profile.email}`} fontSize={{ base: 16, md: 20 }} fontWeight={500} _hover={{ color: "#ff6b31" }}>
                    {profile.email}
                </Link>
                <Stack direction={"row"} spacing={4}>
                    <SocialButton label={"LinkedIn"} href={profile.linkedin}>
                        <FaLinkedin size={22} />
                    </SocialButton>
                    <SocialButton label={"GitHub"} href={profile.github}>
                        <FaGithub size={22} />
                    </SocialButton>
                    <SocialButton label={"Instagram"} href={profile.instagram}>
                        <FaInstagram size={22} />
                    </SocialButton>
                </Stack>
            </Container>
            <Text textAlign="center" fontSize="12px" color="gray.500" pb={4}>
                © {new Date().getFullYear()} {profile.name}
            </Text>
        </Box>
    )
}
