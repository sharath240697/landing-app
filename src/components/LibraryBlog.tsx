import { Box, Text, Card, CardBody } from "@chakra-ui/react";
import { headingPrimaryFont, headingSecondaryFont, headingTertiaryFont, maxWidth, primaryColor, primaryFontSize, secondaryColorTwo } from "../config";
import CardCarousalContainer from "./CardCarousalContainer";
import { libraryCards, missionCards, visionCards } from "../data/data";
import Post from "./Post";
import { Author } from "./CustomUtilComponents";

export default function LibraryBlog() {
    const urlParam = new URLSearchParams(window.location.search);

    return (
        <>
            <Box ml={{ base: headingSecondaryFont, }}>
                <Text color={primaryColor} fontSize={headingSecondaryFont}
                    mt={primaryFontSize}>Library</Text>
                {/* <Text color={secondaryColorTwo} fontSize={headingTertiaryFont} mb={primaryFontSize}>What, Why, How, Who? Know Us!</Text> */}
            </Box>
            {/* <Box
                ml={headingSecondaryFont}
                mr={{ base: headingSecondaryFont, lg: primaryFontSize }}
                mb={{ base: headingSecondaryFont, lg: headingPrimaryFont }}
                display={"flex"}
                justifyContent={"space-around"}
                alignItems={"center"}
                flexDirection={{ base: "column", lg: "row" }}>

                <Card width={{ base: "100%", lg: "40vw" }}
                    height={{ base: "auto", lg: "30rem" }}
                    minH={{ base: "25rem", lg: "auto" }}
                    minW={{ base: "100%", lg: "10rem" }}>
                    <CardBody textAlign={"center"} alignContent={"center"}>Image Place Holder</CardBody>
                </Card>

                <Box
                    width={{ base: "100%", lg: "50vw" }}
                    maxW={{ base: "100%", lg: "50rem" }}
                    paddingTop={{ base: headingSecondaryFont, lg: "0" }}>
                    <Box textAlign={"center"} fontSize={headingSecondaryFont} color={primaryColor} >
                        <Box as='i'>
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
                                when written without feelings,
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
                    </Box>
                    <br />
                    <Author />
                </Box>
            </Box> */}
            <Box id="library">
                <CardCarousalContainer cards={libraryCards} carouselSettings={{
                    fade: false,
                    slidesToShow: libraryCards.length,
                    slidesToScroll: 1,
                    responsive: [
                        {
                            breakpoint: 1800,
                            settings: {
                                slidesToShow: libraryCards.length,
                                slidesToScroll: 1,
                                infinite: libraryCards.length > 3,
                                dots: false,
                                arrows: libraryCards.length > 3,
                            }
                        },

                        {
                            breakpoint: 1100,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1,
                                infinite: libraryCards.length > 3,
                                dots: true,
                                autoplay: true,
                                autoplaySpeed: 5000
                            }
                        },
                    ]
                }} />
                {(urlParam.get("id") && libraryCards.filter(card => card.id == urlParam.get("id")).length === 1)
                    && <Post card={libraryCards.filter(card => card.id == urlParam.get("id"))[0]} parentId="library" />}
            </Box>
        </>
    )
}