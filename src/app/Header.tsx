import { Button, Flex, IconButton, Link } from "@chakra-ui/react"
import Image from "next/image"
import { FaLinkedinIn, FaGithub } from "react-icons/fa"
import { profile } from "../data/profile"

interface Props {
    onOpen: () => void
}

const navItems = [
    { label: "Experience", href: "#Experiences" },
    { label: "Projects", href: "#Projects" },
    { label: "Technologies", href: "#Technologies" },
    { label: "Testimonials", href: "#Testimonials" },
]

const linkStyle = {
    fontSize: { base: "13px", lg: "18px" },
    fontWeight: 500,
    _hover: { color: "#ff6b31", textDecoration: "none" },
}

const Header = ({ onOpen }: Props) => {
    return (
        <Flex
            as="header"
            position={{ base: "absolute", lg: "sticky" }}
            top="0"
            left="0"
            right="0"
            zIndex={10}
            w="full"
            bg={{ base: "transparent", lg: "rgba(30,30,32,0.85)" }}
            backdropFilter={{ lg: "blur(8px)" }}>
            <Flex
                flexDir={{ base: "column", lg: "row" }}
                align="center"
                marginX="auto"
                maxW="1500px"
                padding="20px"
                w="full"
                gap={{ base: 3, lg: 0 }}
                justifyContent={"space-between"}>
                <Flex gap={4} alignItems={"center"}>
                    <IconButton
                        as="a"
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        borderRadius={"full"}
                        fontSize={"22px"}
                        icon={<FaLinkedinIn />}
                        aria-label={"LinkedIn"}
                    />
                    <a href="#About" aria-label="Back to top">
                        <Image
                            src={"/icons/DiegoLogo.svg"}
                            width={100}
                            height={53}
                            alt={"Diego logo"}
                            style={{ width: "100px", height: "auto" }}
                            priority
                        />
                    </a>
                    <IconButton
                        as="a"
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        borderRadius={"full"}
                        fontSize={"22px"}
                        icon={<FaGithub />}
                        aria-label={"GitHub"}
                    />
                </Flex>
                <Flex as="nav" aria-label="Main" wrap="wrap" justify="center" alignItems={"center"} gap={{ base: 3, lg: 6 }}>
                    {navItems.map((item) => (
                        <Link key={item.href} href={item.href} {...linkStyle}>
                            {item.label}
                        </Link>
                    ))}
                    <Link href={profile.resumeUrl} isExternal {...linkStyle} color="#ff6b31" _hover={{ color: "#fff" }}>
                        Resume
                    </Link>
                    <Button
                        size="sm"
                        bg="#ff6b31"
                        color="#fff"
                        borderRadius="full"
                        _hover={{ bg: "#e85a22" }}
                        onClick={onOpen}>
                        Let&apos;s talk
                    </Button>
                </Flex>
            </Flex>
        </Flex>
    )
}

export default Header
