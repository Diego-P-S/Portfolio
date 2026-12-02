/* eslint-disable react/no-unescaped-entities */
import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    Flex,
    ModalCloseButton,
    ModalBody,
    FormControl,
    FormLabel,
    FormErrorMessage,
    Input,
    Textarea,
    Button,
    Text,
} from "@chakra-ui/react"
import Typewriter from "../components/TypeWriter"
import { FormEvent, useState } from "react"
import { profile } from "../data/profile"

interface Props {
    isOpen: boolean
    onClose: () => void
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const TalkModal = ({ isOpen, onClose }: Props) => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [message, setMessage] = useState("")
    const [submitted, setSubmitted] = useState(false)

    const errors = {
        name: name.trim() === "",
        email: !EMAIL_RE.test(email.trim()),
        message: message.trim() === "",
    }

    function sendEmail(e: FormEvent) {
        e.preventDefault()
        setSubmitted(true)
        if (errors.name || errors.email || errors.message) return

        const subject = encodeURIComponent(`Portfolio contact — ${name}`)
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
        window.location.assign(`mailto:${profile.email}?subject=${subject}&body=${body}`)
        onClose()
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered>
            <ModalOverlay />
            <ModalContent color="black" mx={4} padding={"20px"}>
                <ModalHeader>
                    <Flex flexDir="column">
                        <Text color="#ff6b31">LET'S TALK</Text>
                        <Typewriter text="Send me a message and I will reply ASAP" speed={50} />
                    </Flex>
                </ModalHeader>
                <ModalCloseButton />

                <ModalBody as="form" onSubmit={sendEmail} noValidate>
                    <FormControl isInvalid={submitted && errors.name}>
                        <FormLabel>Name</FormLabel>
                        <Input autoComplete="name" onChange={(e) => setName(e.target.value)} value={name} />
                        <FormErrorMessage>Please enter your name.</FormErrorMessage>
                    </FormControl>
                    <FormControl mt="10px" isInvalid={submitted && errors.email}>
                        <FormLabel>E-mail</FormLabel>
                        <Input
                            type="email"
                            autoComplete="email"
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                        />
                        <FormErrorMessage>Please enter a valid e-mail.</FormErrorMessage>
                    </FormControl>
                    <FormControl mt="10px" isInvalid={submitted && errors.message}>
                        <FormLabel>Message</FormLabel>
                        <Textarea value={message} onChange={(e) => setMessage(e.target.value)} />
                        <FormErrorMessage>Please write a message.</FormErrorMessage>
                    </FormControl>
                    <Flex marginTop="20px" gap={3}>
                        <Button variant="ghost" onClick={onClose}>
                            Close
                        </Button>
                        <Button type="submit" bg="#ff6b31" color="#fff" _hover={{ bg: "#e85a22" }}>
                            Send
                        </Button>
                    </Flex>
                </ModalBody>
            </ModalContent>
        </Modal>
    )
}

export default TalkModal
