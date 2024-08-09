import ResponsiveNavBarContainer from "../components/NavBar/ResponsiveNavBarContainer";
import IntroductionWithImage from "../components/IntroductionWithImage";
import MainImageCarousel from "../components/MainImageCarousel";
import CardCarousalContainer from "../components/CardCarousalContainer";
import StickyNavAndFooter from "./layout/StickyNavAndFooter";
import { missionCards, schoolPageIntroduction, visionCards } from "../data/data";

export default function HomeSchool() {
    return (
        <StickyNavAndFooter>
            <ResponsiveNavBarContainer />
            <MainImageCarousel />
            <IntroductionWithImage> 
                {schoolPageIntroduction}
            </IntroductionWithImage>
            {/* <CardCarousalContainer cards={visionCards} containerTitle={"Vision"}/>
            <br />
            <br />
            <CardCarousalContainer cards={missionCards} containerTitle="Mission"/> */}
        </StickyNavAndFooter>
    )
}