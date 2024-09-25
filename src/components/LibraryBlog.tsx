import { Box, Text, useBreakpointValue } from "@chakra-ui/react";
import { bodyBGColor, headingPrimaryFont, headingSecondaryFont, primaryColor } from "../config";
import { libraryCards } from "../data/data";
import Post from "./ModalPost";
import CarouselCardPost from "./Carousels/CarouselCardPost";
import DividerAbsoluteCenter from "./DividerAbsoluteCenter";
import { useState } from "react";

export default function LibraryBlog() {
    const urlParam = new URLSearchParams(window.location.search);
    const imageHeight = useBreakpointValue({ base: "15rem", md: "20rem" }, { ssr: false })
    const parentId = "library"
    const [isOpen, setIsOpen] = useState(true);
    function onClose(parentId: string) {
        setIsOpen(false)
    }

    return (
        <Box id="library">
            <DividerAbsoluteCenter bg={bodyBGColor} dividerBorderColor={primaryColor} >
                <Text fontSize={{ base: headingSecondaryFont, lg: headingPrimaryFont }} textAlign={"center"}
                    color={primaryColor}
                >Library</Text>
            </DividerAbsoluteCenter>
            <Box >
                <br />
                <CarouselCardPost card={libraryCards[0]} imageHeight={imageHeight!} parentId="library" />
                {(urlParam.get("id") && libraryCards.filter(card => card.id == urlParam.get("id")).length === 1)
                    && <Post card={libraryCards.filter(card => card.id == urlParam.get("id"))[0]}
                    closeButtonHref={`/blog#${parentId}`}
                    isOpen={isOpen}
                        onClose={onClose}
                        parentId={parentId} />}
            </Box>
        </Box>
    )
}