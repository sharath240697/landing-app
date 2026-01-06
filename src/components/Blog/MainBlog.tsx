import { Box, Text, useBreakpointValue } from "@chakra-ui/react";
import { headingPrimaryFont, headingSecondaryFont, headingTertiaryFont, maxWidth, primaryColor, primaryFontSize, secondaryColorTwo } from "../../config";
import CardCarousalContainer from "../Container/CarouselCardContainer/CardCarousalContainer";
import { missionCards, visionCards } from "../Card/CarousalCard/CarouselCardData";
import ModalPost from "../Post/ModalPost/ModalPost";
import { Author } from "../CustomUtilComponents/Author";
import allthatiam from "../../resources/images/allthatiam.jpeg"
import { useBlogPostHandler } from "./useBlogPostHandler";



export const MainBlogHeader =
    <Box ml={{ base: headingSecondaryFont, }}>
        <Text color={primaryColor} fontSize={headingSecondaryFont}
            mt={primaryFontSize}>SwaDharma Spandana</Text>
        <Text color={secondaryColorTwo} fontSize={headingTertiaryFont} mb={primaryFontSize}>What, Why, How, Who? Know Us!</Text>
    </Box>

export const MainBlogsContent = <Box as='i'>
    All That I Am...
    <Text color={secondaryColorTwo} fontSize={headingTertiaryFont}>
        I write to know,
        <br />
        I write to learn,
        <br />
        I write to surpass myself,
        <br />
        BeCause writings are as hallow as hell,
        <br />
        when written without Awareness,
        <br />
        Pretence in writing,
        <br />
        nothing short of self-deception again,
        <br />
        so, this is all I am,
        <br />
        naked in your hands...
    </Text>
</Box>

export default function MainBlog() {
    const cards = [...missionCards, ...visionCards]
    const { onClose, isOpen, handleClick, modelPost } = useBlogPostHandler(cards);

    return (
        <>
            {MainBlogHeader}
            <Box
                ml={headingSecondaryFont}
                mr={{ base: headingSecondaryFont, lg: primaryFontSize }}
                mb={{ base: headingSecondaryFont, lg: headingPrimaryFont }}
                display={"flex"}
                justifyContent={"space-around"}
                alignItems={"center"}
                flexDirection={{ base: "column", lg: "row" }}>

                <Box width={{ base: "100%", lg: "40vw" }}
                    height={{ base: "auto", lg: "30rem" }}
                    minH={{ base: "25rem", lg: "auto" }}
                    minW={{ base: "100%", lg: "10rem" }}
                    backgroundImage={allthatiam}
                    backgroundSize={useBreakpointValue({ base: "20rem", md: "30rem" })}
                    backgroundPosition={"50%"}
                    backgroundRepeat={"no-repeat"}>
                </Box>

                <Box
                    width={{ base: "100%", lg: "50vw" }}
                    maxW={{ base: "100%", lg: "50rem" }}
                    paddingTop={{ base: headingSecondaryFont, lg: "0" }}>
                    <Box textAlign={"center"} fontSize={headingSecondaryFont} color={primaryColor} >
                        {MainBlogsContent}
                    </Box>
                    <br />
                    <Author />
                </Box>
            </Box>
            <Box id="vision">
                <CardCarousalContainer
                    footerButtonHandleClick={handleClick} cards={visionCards}
                    containerTitle={"Vision"}
                    subTitle={"BeiNg LarGer ThaN that of An IdentTitY."}
                />
            </Box>

            <Box id="mission">
                <CardCarousalContainer
                    footerButtonHandleClick={handleClick}
                    cards={missionCards} containerTitle={"Mission"} subTitle={"ThE StORy wE waNNa TeLL"} />
            </Box>
            <Box>

                {modelPost
                    && <ModalPost card={modelPost}
                        closeButtonHref={`/blog#${modelPost.groupId}`}
                        isOpen={isOpen}
                        onClose={onClose} />}
            </Box>
        </>
    )
}