import { Button, Flex, Image, Link, SimpleGrid, Tag, Text, Wrap, WrapItem } from "@chakra-ui/react"
import { FiExternalLink } from "react-icons/fi"
import Container from "./Container"

const projects = [
    {
        title: "Rokaterres Loja Pet",
        description:
            "Online store and vet clinic website for a pet shop in Viamão/RS, Brazil. Product catalogue by animal and pharmacy category, shopping cart and customer accounts, online booking for veterinary appointments, Google reviews and WhatsApp integration. I also built a custom admin panel that gives the owner full control to manage products, prices and site content without touching code.",
        image: "/icons/projects/rokaterres.jpg",
        link: "https://www.rokaterres.com.br/",
        tags: ["Next.js", "Supabase", "E-commerce", "Admin dashboard", "Online booking"],
    },
    {
        title: "Raquel Steffen Fitness",
        description:
            "Fitness and wellness platform for personal training, pilates, yoga and group classes. Clients buy classes online, book sessions synced with Google Calendar, get automated email notifications and pay securely.",
        image: "/icons/projects/mainPage.png",
        link: "https://www.raquelsteffen.com.au/",
        tags: ["Next.js", "Payments", "Google Calendar", "Email automation"],
    },
]

const Projects = () => {
    return (
        <Container
            id="Projects"
            height={"auto"}
            backgroundColor="rgba(49,49,51,0.7)"
            borderRadius="30px"
            maxW="1500px"
            marginX="auto"
            marginY={10}
            padding={{ base: "20px", lg: "32px" }}>
            <Flex flexDir="column">
                <Text as="h2" color="#ff6b31" fontSize={{ base: 24, md: 32, lg: 40 }} fontWeight="bold" mb={6}>
                    Featured Projects
                </Text>
                <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={8}>
                    {projects.map((project) => (
                        <Flex
                            key={project.title}
                            as="article"
                            flexDir="column"
                            bg="rgba(0,0,0,0.25)"
                            borderRadius="20px"
                            overflow="hidden">
                            <Link href={project.link} isExternal aria-label={`Open ${project.title}`}>
                                <Image
                                    src={project.image}
                                    alt={`${project.title} homepage`}
                                    w="full"
                                    aspectRatio={16 / 10}
                                    objectFit="cover"
                                    objectPosition="top"
                                    loading="lazy"
                                    transition="transform 0.3s ease"
                                    _hover={{ transform: "scale(1.02)" }}
                                />
                            </Link>
                            <Flex flexDir="column" p={{ base: 4, lg: 6 }} gap={3} flex={1}>
                                <Text as="h3" fontWeight="bold" fontSize={{ base: 18, lg: 22 }} color="#ff6b31">
                                    {project.title}
                                </Text>
                                <Text fontSize={{ base: 14, lg: 16 }} color="rgba(255,255,255,0.85)" flex={1}>
                                    {project.description}
                                </Text>
                                <Wrap spacing={2}>
                                    {project.tags.map((tag) => (
                                        <WrapItem key={tag}>
                                            <Tag size="sm" borderRadius="full" bg="rgba(255,107,49,0.15)" color="#ff6b31">
                                                {tag}
                                            </Tag>
                                        </WrapItem>
                                    ))}
                                </Wrap>
                                <Button
                                    as="a"
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    alignSelf="flex-start"
                                    size="sm"
                                    variant="outline"
                                    borderColor="#ff6b31"
                                    color="#ff6b31"
                                    borderRadius="full"
                                    rightIcon={<FiExternalLink />}
                                    _hover={{ bg: "rgba(255,107,49,0.1)" }}>
                                    Visit site
                                </Button>
                            </Flex>
                        </Flex>
                    ))}
                </SimpleGrid>
            </Flex>
        </Container>
    )
}

export default Projects
