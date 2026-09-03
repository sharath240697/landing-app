import IntroductionWithImage from "../components/IntroductionWithImage";
import MainImageCarousel from "../components/MainImageCarousel";
import StickyNavAndFooter from "./layout/StickyNavAndFooter";
import { yogaMainBlog, nadaYogaPageIntroduction } from "../data/data";
import nadaYogaImg from '../../../resources/images/nadayoga.png'
import { CarouselCardDetails_t } from "../components/Carousels/CarouselCard";
import { Flex, Text } from "@chakra-ui/react";
import { headingTertiaryFont, primaryColor } from "../config";
import { routes } from "../data/path";
import SoundExperience from "./learn/yoga/SoundExperience";
import U2LProto from "./U2LProto";


export default function U2LPage() {
    const yogaMainBlogForYogaPage: CarouselCardDetails_t = yogaMainBlog
    delete yogaMainBlogForYogaPage.previous;
    delete yogaMainBlogForYogaPage.next;

    return (
        <StickyNavAndFooter>
            {/* <MainImageCarousel /> */}
            {/* <IntroductionWithImage img={nadaYogaImg}>
                {nadaYogaPageIntroduction}
                <br />
            </IntroductionWithImage> */}
            <br />
           <U2LProto />
        </StickyNavAndFooter>
    )
}