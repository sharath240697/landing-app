import { Box, useBreakpointValue } from "@chakra-ui/react"
import Carousel from "../Carousel";
import { CarouselcontainerStyles_t } from "../CarousalTypes";
import { imageList } from "./MainImageCarousalData";

export default function MainImageCarousel() {

    // Style for carousel container
    const carouselContainerStyle: CarouselcontainerStyles_t = {
        position: "relative",
        height: useBreakpointValue({ base: "40vh", md: "70vh" })!,
        minHeight: useBreakpointValue({ base: "15rem", md: "40rem" })!,
        maxHeight: useBreakpointValue({ base: "50vh", md: "70vh" })!,
        width: 'full',
        overflow: 'hidden',
        zIndex: 0
    }
    //Generate cards
    const boxtToBeRendered = imageList.map((image, index) => (
        <Box
            key={index}
            h={{ base: "15rem", md: "35rem" }}
            minH={{ base: "10rem", md: "38rem" }}
            maxH={{ base: "40vh", md: "50vH" }}
            position="relative"
            overflow={"hidden"}
        >
            <img src={image.url} alt={image.alt} width={"100%"} object-fit="cover" />
        </Box>
    ));
    return (<>
        <Carousel cards={boxtToBeRendered} containerStyles={carouselContainerStyle} />
    </>)
}


