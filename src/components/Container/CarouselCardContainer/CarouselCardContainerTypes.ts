import { CarouselCardDetails_t } from "../../Card/CarousalCard/CarouselCardTypes";
import { Settings } from "react-slick";
export interface CardCarousalContainer_t {
    containerTitle?: string;
    subTitle?: string;
    cards: CarouselCardDetails_t[];
    carouselSettings?: Settings;
    footerButtonHandleClick?: (id: string) => void;
}