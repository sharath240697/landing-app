import IntroductionWithImage from "../../components/IntroductionWithImage";
import MainImageCarousel from "../../components/MainImageCarousel";
import StickyNavAndFooter from "../layout/StickyNavAndFooter";
import {
    choiceOfAWisePoem,
    genericLearningPageIntroduction,
    independentThinkingAndIndividualDevelopment,
    individualAndProfessionalDevelopment,
    LearningProgramme,
    libraryWeAcceptBooks,
    libraryWeHaveBooks
} from "../../data/data";
import { Box, Card, CardBody, CardFooter, CardHeader, Text, Tooltip, useBreakpointValue } from "@chakra-ui/react";
import choiceOfAWise from '../../resources/images/choiceOfAWise.png'
import { bodyBGColor, headingPrimaryFont, headingSecondaryFont, headingTertiaryFont, primaryColor, primaryFontSize, secondaryColorTwo } from "../../config";
import DividerAbsoluteCenter from "../../components/DividerAbsoluteCenter";
import ElevatedCardCarousal from "../../components/Carousels/ElevatedSideImageCardCarousal";
import wehavebooks from '../../resources/images/wehavebooks.jpg'
import mailUsBooks from '../../resources/images/mailusbooks.jpg'

export default function LifeActivities() {

    return (
        <StickyNavAndFooter>
            <MainImageCarousel />
            <Card>
                <CardBody>
                    <IntroductionWithImage img={choiceOfAWise}>
                        {choiceOfAWisePoem}
                        <br />
                    </IntroductionWithImage>
                </CardBody>
            </Card>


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
                        Joy Or Suffering?
                    </Text>
                    <Text fontSize={{ base: primaryFontSize, md: primaryFontSize }} color={secondaryColorTwo}
                        alignSelf={"center"}>
                        Every moment shall we choose...
                    </Text>
                </Box>
            </DividerAbsoluteCenter>
            <br />

            {/* <Card pl={{ base: 0, md: "4rem" }} pr={{ base: 0, md: "4rem" }} id="lets-read">
                <CardHeader p={0} pt={"2rem"}>
                    <Text fontSize={headingPrimaryFont}
                        color={primaryColor}
                        textAlign={"center"}></Text>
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
                <CardFooter cursor={"pointer"} as="a" href={"#contactUs"}>
                    <Tooltip label="" aria-label="Contact Us for more information">
                        <Box m='auto' fontSize={headingTertiaryFont}
                            color={primaryColor}>
                            Contact Us for more information
                        </Box>
                    </Tooltip>
                </CardFooter>
                <br />
            </Card> */}

            <Card pl={{ base: 0, md: "4rem" }} id="lets-read">
                <CardHeader p={0} pt={"2rem"}>
                    <Text fontSize={headingPrimaryFont} color={primaryColor}
                        textAlign={"center"}
                    >Holistic Development Activities</Text>
                </CardHeader>
                <CardBody p={0}>
                    <Box overflow={"scroll"}>
                        <Box id={"main-introduction"}>
                            <IntroductionWithImage img={wehavebooks}
                                className="library"
                                invert={useBreakpointValue({ base: false, lg: true })!}>
                                {independentThinkingAndIndividualDevelopment}
                            </IntroductionWithImage>
                        </Box>
                        <Box>
                            <IntroductionWithImage img={mailUsBooks}
                                className="library">
                                {individualAndProfessionalDevelopment}
                            </IntroductionWithImage>
                        </Box>
                    </Box>
                </CardBody>
            </Card>
            <Box textAlign={"center"} as="a" href={"#contactUs"}>
                <Tooltip label="" aria-label="Contact Us for more information">
                    <Box m='auto' fontSize={headingTertiaryFont}
                        color={primaryColor}>
                        Contact Us for more information
                    </Box>
                </Tooltip>
            </Box>
        </StickyNavAndFooter>
    )
}