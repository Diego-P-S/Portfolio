"use client"

import React from "react"
import { Box, Flex, IconButton, Image } from "@chakra-ui/react"
import { BiLeftArrowAlt, BiRightArrowAlt } from "react-icons/bi"
import Slider from "react-slick"

const settings = {
    dots: false,
    arrows: false,
    fade: true,
    infinite: true,
    autoplay: true,
    pauseOnHover: true,
    speed: 500,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
}

interface CarouselProps {
    images: string[]
    label: string
}

const arrowProps = {
    bgColor: "#ff6b31",
    color: "#fff",
    borderRadius: "full",
    h: { base: "40px", md: "45px" },
    w: { base: "35px", md: "45px" },
    fontSize: { base: "25px", md: "30px" },
    _hover: { bgColor: "#e85a22" },
}

export default function Carousel({ images, label }: CarouselProps) {
    const [slider, setSlider] = React.useState<Slider | null>(null)

    return (
        <Box width={"full"}>
            <Flex mb={3} w="full" justify={"flex-end"} gap={3}>
                <IconButton aria-label={`Previous ${label} image`} onClick={() => slider?.slickPrev()} {...arrowProps}>
                    <BiLeftArrowAlt />
                </IconButton>
                <IconButton aria-label={`Next ${label} image`} onClick={() => slider?.slickNext()} {...arrowProps}>
                    <BiRightArrowAlt />
                </IconButton>
            </Flex>

            <Slider {...settings} ref={(s) => setSlider(s)}>
                {images.map((src, index) => (
                    <Box key={src}>
                        <Image
                            src={src}
                            alt={`${label} work sample ${index + 1}`}
                            w="full"
                            h="auto"
                            borderRadius="16px"
                            loading="lazy"
                        />
                    </Box>
                ))}
            </Slider>
        </Box>
    )
}
