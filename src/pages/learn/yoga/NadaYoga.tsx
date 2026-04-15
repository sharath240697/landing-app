import IntroductionWithImage from "../../../components/IntroductionWithImage";
import MainImageCarousel from "../../../components/MainImageCarousel";
import StickyNavAndFooter from "../../layout/StickyNavAndFooter";
import { yogaMainBlog, nadaYogaPageIntroduction } from "../../../data/data";
import nadaYogaImg from '../../../resources/images/nadayoga.png'
import { CarouselCardDetails_t } from "../../../components/Carousels/CarouselCard";


export default function NadaYoga() {
    const yogaMainBlogForYogaPage: CarouselCardDetails_t = yogaMainBlog
    delete yogaMainBlogForYogaPage.previous;
    delete yogaMainBlogForYogaPage.next;

    return (
        <StickyNavAndFooter>
            <MainImageCarousel />
            <IntroductionWithImage img={nadaYogaImg}>
                {nadaYogaPageIntroduction}
                <br />
            </IntroductionWithImage>
            <br />
        </StickyNavAndFooter>
    )
}