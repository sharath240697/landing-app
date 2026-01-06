import { Box, Text, useBreakpointValue } from "@chakra-ui/react";
import { bodyBGColor, primaryColor } from "../../config";
import { libraryCards } from "../Card/CarousalCard/CarouselCardData";
import ModalPost from "../Post/ModalPost/ModalPost";
import CarouselCardPost from "../Card/CarousalCard/CarousalCardPost/CarouselCardPost";
import DividerAbsoluteCenter from "../CustomUtilComponents/DividerAbsoluteCenter/DividerAbsoluteCenter";
import { useBlogPostHandler } from "./useBlogPostHandler";
import { headingPrimaryFont, headingSecondaryFont} from "../../config";

export const LibraryBlogsDividerAbsoluteCenterText =
    <Text fontSize={{ base: headingSecondaryFont, lg: headingPrimaryFont }} textAlign={"center"} color={primaryColor}>Library</Text>

export default function LibraryBlog() {
    const imageHeight = useBreakpointValue({ base: "15rem", md: "20rem" }, { ssr: false })
    const cards = [...libraryCards]
    const { onClose, isOpen, handleClick, modelPost } = useBlogPostHandler(cards);
    return (
        <Box id="library">
            <DividerAbsoluteCenter bg={bodyBGColor} dividerBorderColor={primaryColor} >
                {LibraryBlogsDividerAbsoluteCenterText}
            </DividerAbsoluteCenter>
            <Box >
                <br />
                <CarouselCardPost card={libraryCards[0]} imageHeight={imageHeight!} footerButtonHandleClick={handleClick} />
                {modelPost
                    && <ModalPost card={modelPost}
                        isOpen={isOpen}
                        onClose={onClose}
                    />}
            </Box>
        </Box>
    )
}