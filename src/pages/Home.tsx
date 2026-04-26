import IntroductionWithImage from "../components/IntroductionWithImage";
import MainImageCarousel from "../components/MainImageCarousel";
import CardCarousalContainer from "../components/CardCarousalContainer";
import StickyNavAndFooter from "./layout/StickyNavAndFooter";
import { mainPageIntroduction, missionCards, visionCards } from "../data/data";
import IEngg from "../components/IE";
import blossomintoinnerfreedom from '../resources/images/blossomintoinnerfreedom.png'
import aLetterToSelf from '../resources/images/a-letter-to-self.png'
import { Box, Button, Card, CardBody } from "@chakra-ui/react";
import { primaryColor, secondaryColorTwo } from "../config";

export default function Home() {
    return (
        <StickyNavAndFooter>
            <MainImageCarousel />
            <Card>
                <CardBody>
                    <IntroductionWithImage img={aLetterToSelf} id={"main-introduction"}>
                        {mainPageIntroduction}
                        <br />
                        <Box textAlign={"right"}>
                            <Button bg={primaryColor} color={"white"}
                                as={'a'}
                                href={"/activities"}
                                _hover={{
                                    backgroundColor: secondaryColorTwo,
                                }}>Take a Step!</Button>
                        </Box>
                    </IntroductionWithImage>
                </CardBody>
            </Card>

            {/* <IEngg id={"ie-introduction"} /> */}
            <br />
            <Box id={"vision"}>
                <CardCarousalContainer cards={visionCards} containerTitle={"Vision"} />
            </Box>
            <br />
            <br />
            <Box id='mission'>
                <CardCarousalContainer cards={missionCards} containerTitle="Mission" />
            </Box>
        </StickyNavAndFooter>
    )
}