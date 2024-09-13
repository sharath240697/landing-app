import { Box, Text, Card, CardBody, useBreakpointValue } from "@chakra-ui/react";
import { headingPrimaryFont, headingSecondaryFont, headingTertiaryFont, maxWidth, primaryColor, primaryFontSize, secondaryColorTwo } from "../config";
import CardCarousalContainer from "./CardCarousalContainer";
import { libraryCards, missionCards, visionCards } from "../data/data";
import Post from "./ModalPost";
import { Author } from "./CustomUtilComponents";
import CarouselCardPost from "./Carousels/CarouselCardPost";

export default function LibraryBlog() {
    const urlParam = new URLSearchParams(window.location.search);
    const imageHeight = useBreakpointValue({ base: "75%", md: "60%" }, { ssr: false })
    return (
        <>
            <Box ml={{ base: headingSecondaryFont, }}>
                <Text color={primaryColor} fontSize={headingSecondaryFont} textAlign={"center"}
                    mt={primaryFontSize}>Library</Text>
            </Box>
            <Box id="library">
                <br />
                <CarouselCardPost card={libraryCards[0]} imageHeight={imageHeight!} parentId="library" />
                {(urlParam.get("id") && libraryCards.filter(card => card.id == urlParam.get("id")).length === 1)
                    && <Post card={libraryCards.filter(card => card.id == urlParam.get("id"))[0]} parentId="library" />}
            </Box>
        </>
    )
}