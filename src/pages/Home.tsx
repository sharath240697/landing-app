import IntroductionWithImage from "../components/IntroductionWithImage/IntroductionWithImage";
import MainImageCarousel from "../components/Carousel/MainImageCarousal/MainImageCarousel";
import CardCarousalContainer from "../components/Container/CarouselCardContainer/CardCarousalContainer";
import StickyNavAndFooter from "./layout/StickyNavAndFooter";
import { mainPageIntroduction } from "../components/IntroductionWithImage/IntroductionWithImageData";
import { visionCards, missionCards } from "../components/Card/CarousalCard/CarouselCardData";
import IEngg from "../components/IE/IEngg";
import blossomintoinnerfreedom from '../resources/images/blossomintoinnerfreedom.png'
import { Box, Card, CardBody } from "@chakra-ui/react";

export default function Home() {
    return (
        <StickyNavAndFooter>
            <MainImageCarousel />
            <Card>
                <CardBody>
                    <IntroductionWithImage img={blossomintoinnerfreedom} id={"main-introduction"}>
                        {mainPageIntroduction}
                    </IntroductionWithImage>
                </CardBody>
            </Card>

            <IEngg id={"ie-introduction"} />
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