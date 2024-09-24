import { Box, Text, useBreakpointValue } from "@chakra-ui/react";
import { bodyBGColor, headingPrimaryFont, headingSecondaryFont, primaryColor } from "../config";
import { libraryCards } from "../data/data";
import Post from "./ModalPost";
import { Author } from "./CustomUtilComponents";
import CarouselCardPost from "./Carousels/CarouselCardPost";
import DividerAbsoluteCenter from "./DividerAbsoluteCenter";

export default function LibraryBlog() {
    const urlParam = new URLSearchParams(window.location.search);
    const imageHeight = useBreakpointValue({ base: "75%", md: "60%" }, { ssr: false })
    return (
        <>
            <DividerAbsoluteCenter bg={bodyBGColor} dividerBorderColor={primaryColor} >
                <Text fontSize={{ base: headingSecondaryFont, lg: headingPrimaryFont }} textAlign={"center"}
                    color={primaryColor}
                >Library</Text>
            </DividerAbsoluteCenter>
            <Box id="library">
                <br />
                <CarouselCardPost card={libraryCards[0]} imageHeight={imageHeight!} parentId="library" />
                {(urlParam.get("id") && libraryCards.filter(card => card.id == urlParam.get("id")).length === 1)
                    && <Post card={libraryCards.filter(card => card.id == urlParam.get("id"))[0]} parentId="library" />}
            </Box>
        </>
    )
}