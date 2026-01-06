import IntroductionWithImage from "../components/IntroductionWithImage/IntroductionWithImage";
import MainImageCarousel from "../components/Carousel/MainImageCarousal/MainImageCarousel";
import StickyNavAndFooter from "./layout/StickyNavAndFooter";
import { LearningProgramme, CulturalLearningProgramme } from "../components/Card/ElevatedSideImageCard/ElevatedSideImageCardData";
import { libraryMainBlog } from "../components/Card/CarousalCard/CarouselCardData";
import { genericLearningPageIntroduction } from "../components/IntroductionWithImage/IntroductionWithImageData";
import { Box, Card, CardBody, CardHeader, Text, useDisclosure } from "@chakra-ui/react";
import krishnamutrthi from '../resources/images/krishnamutrthi.jpg'
import { bodyBGColor, headingPrimaryFont, headingSecondaryFont, primaryColor, primaryFontSize, secondaryColorTwo, white } from "../config";
import ModalPost from "../components/Post/ModalPost/ModalPost";
import { CarouselCardDetails_t } from "../components/Card/CarousalCard/CarouselCardTypes";
import DividerAbsoluteCenter from "../components/CustomUtilComponents/DividerAbsoluteCenter/DividerAbsoluteCenter";
import ElevatedCardCarousal from "../components/Carousel/ElevatedCardCarousal/ElevatedCardCarousal";

export default function GenericLearning() {
    const { isOpen, onToggle } = useDisclosure()
    const libraryMainBlogForLibPage: CarouselCardDetails_t = libraryMainBlog
    delete libraryMainBlogForLibPage.previous;
    delete libraryMainBlogForLibPage.next;
    function onClose() {
        onToggle()
    }

    return (
        <StickyNavAndFooter>
            <MainImageCarousel />
            <IntroductionWithImage img={krishnamutrthi}>
                {genericLearningPageIntroduction}
                <br />
            </IntroductionWithImage>
            <br />

            <DividerAbsoluteCenter bg={bodyBGColor} dividerBorderColor={primaryColor}>
                <Box
                    display={"flex"}
                    alignItems={"center"}
                    flexDir={"column"}
                >
                    <Text fontSize={{ base: primaryFontSize, md: headingSecondaryFont }}
                        color={primaryColor}
                    >
                        IF WE WERE YOUNG WHAT WOULD OUR LIFE BE?!
                    </Text>
                    <Text fontSize={{ base: primaryFontSize, md: primaryFontSize }} color={secondaryColorTwo}
                        alignSelf={"center"}>
                        Isn&apos;t age just a number?
                    </Text>
                </Box>
            </DividerAbsoluteCenter>
            <br />

            <Card pl={{ base: 0, md: "4rem" }} pr={{ base: 0, md: "4rem" }} id="lets-read">
                <CardHeader p={0} pt={"2rem"}>
                    <Text fontSize={headingPrimaryFont}
                        color={primaryColor}
                        textAlign={"center"}>Upskilling Programmes</Text>
                </CardHeader>
                <CardBody p={0} bg={"#000054"}>
                    <Box overflow={"scroll"}>

                        <Box >
                            <Box
                                display={{ base: "block", "lg": "flex" }}
                                flexDir={{ base: "column", lg: "row" }}
                                justifyContent={"space-evenly"} className="custom-slick-dots">
                                <ElevatedCardCarousal elevatedCards={LearningProgramme} />
                            </Box>
                        </Box>
                    </Box>
                    <br />

                </CardBody>
                <br />
            </Card>
            <br />
            <br />
            <Card pl={{ base: 0, md: "4rem" }} pr={{ base: 0, md: "4rem" }} id="lets-read">
                <CardHeader p={0} pt={"2rem"}>
                    <Text fontSize={headingPrimaryFont}
                        color={primaryColor}
                        textAlign={"center"}>Cultural Heritage</Text>
                </CardHeader>
                <CardBody p={0} bg={"#000054"}>
                    <Box overflow={"scroll"}>

                        <Box >
                            <Box
                                display={{ base: "block", "lg": "flex" }}
                                flexDir={{ base: "column", lg: "row" }}
                                justifyContent={"space-evenly"} className="custom-slick-dots">
                                <ElevatedCardCarousal elevatedCards={CulturalLearningProgramme} />
                            </Box>
                        </Box>
                    </Box>
                    <br />

                </CardBody>
                <br />
            </Card>
            {isOpen && <ModalPost card={libraryMainBlogForLibPage}
                isOpen={isOpen}
                onClose={onClose} />}
        </StickyNavAndFooter>
    )
}