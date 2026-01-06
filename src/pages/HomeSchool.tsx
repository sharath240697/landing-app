import IntroductionWithImage from "../components/IntroductionWithImage/IntroductionWithImage";
import MainImageCarousel from "../components/Carousel/MainImageCarousal/MainImageCarousel";
import StickyNavAndFooter from "./layout/StickyNavAndFooter";
import { schoolPageIntroduction } from "../components/IntroductionWithImage/IntroductionWithImageData";
import blossomintoinnerfreedom from '../resources/images/blossomintoinnerfreedom.png'

export default function HomeSchool() {
    return (
        <StickyNavAndFooter>
            <MainImageCarousel />
            <IntroductionWithImage img={blossomintoinnerfreedom}>
                {schoolPageIntroduction}
            </IntroductionWithImage>
            {/* <CardCarousalContainer cards={visionCards} containerTitle={"Vision"}/>
            <br />
            <br />
            <CardCarousalContainer cards={missionCards} containerTitle="Mission"/> */}
        </StickyNavAndFooter>
    )
}