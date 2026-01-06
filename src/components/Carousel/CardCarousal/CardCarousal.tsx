import { Box, Text } from "@chakra-ui/react";
import Carousel from "../Carousel";
import { useBreakpointValue } from '@chakra-ui/react'
import CarouselCard from "../../Card/CarousalCard/CarouselCard";
import { bodyBGColor, headingPrimaryFont, headingSecondaryFont, maxWidth, primaryColor, primaryFontSize, secondaryColorTwo, secondaryFontSize } from "../../../config";
import { CarouselcontainerStyles_t } from "../CarousalTypes";
import DividerAbsoluteCenter from "../../CustomUtilComponents/DividerAbsoluteCenter/DividerAbsoluteCenter";
import { CardCarousalProps_t } from "./CardCarousalTypes";

export default function CardCarousal({ cards, imageHeight, containerTitle, subTitle, footerButtonHandleClick,
    carouselSettings = {
        fade: false,
        slidesToShow: 3,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1800,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: false,
                }
            },

            {
                breakpoint: 1100,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true,
                    autoplay: true,
                    autoplaySpeed: 5000
                }
            },
        ]
    } }: CardCarousalProps_t) {

    // Responsive arrows control
    const arrows = useBreakpointValue({ ssr: false, base: true, lg: false })
    if (!carouselSettings.arrows) {
        carouselSettings.arrows = arrows
    }

    // Style for carousel container
    const carouselContainerStyle: CarouselcontainerStyles_t = {
        position: useBreakpointValue({ base: "relative", lg: "static" })!,
        height: useBreakpointValue({ base: "30rem" })!,
        width: 'full',
        overflow: 'hidden',
        zIndex: 0
    }

    // Generate cards
    const carouselItems = cards.map(card => (
        <CarouselCard
            key={card.id}
            card={card}
            imageHeight={imageHeight!}
            footerButtonHandleClick={footerButtonHandleClick}
        />
    ))

    return (
        <Box
            ml={headingSecondaryFont}
            mr={headingSecondaryFont}
            mb={{ base: headingSecondaryFont, lg: primaryFontSize }}
            maxW={{ base: "100vW", "2xl": maxWidth }}
        >
            {containerTitle &&
                (<DividerAbsoluteCenter bg={bodyBGColor} dividerBorderColor={primaryColor}>
                    <Text fontSize={headingPrimaryFont} color={primaryColor}>{containerTitle}</Text>
                </DividerAbsoluteCenter>)
            }
            {
                subTitle && <Box textAlign={"center"}>
                    <Text fontSize={secondaryFontSize} color={secondaryColorTwo}>{subTitle}</Text>
                </Box>
            }
            <br />
            <Carousel cards={carouselItems} carouselSettings={carouselSettings}
                sliderArrowLeftTop={useBreakpointValue({ base: "30%" })}
                sliderArrowRightTop={useBreakpointValue({ base: "30%" })}
                containerStyles={carouselContainerStyle}
            />
        </Box>)
}