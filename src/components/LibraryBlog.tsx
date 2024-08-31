import { Box, Text, Card, CardBody } from "@chakra-ui/react";
import { headingPrimaryFont, headingSecondaryFont, headingTertiaryFont, maxWidth, primaryColor, primaryFontSize, secondaryColorTwo } from "../config";
import CardCarousalContainer from "./CardCarousalContainer";
import { libraryCards, missionCards, visionCards } from "../data/data";
import Post from "./ModalPost";
import { Author } from "./CustomUtilComponents";

export default function LibraryBlog() {
    const urlParam = new URLSearchParams(window.location.search);

    return (
        <>
            <Box ml={{ base: headingSecondaryFont, }}>
                <Text color={primaryColor} fontSize={headingSecondaryFont}
                    mt={primaryFontSize}>Library</Text>
            </Box>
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