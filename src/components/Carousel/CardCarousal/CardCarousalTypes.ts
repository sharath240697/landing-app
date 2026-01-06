import { CarouselCardDetails_t } from "../../Card/CarousalCard/CarouselCardTypes";
import { Settings } from "react-slick";

export interface CardCarousalProps_t {
    cards: CarouselCardDetails_t[];
    imageHeight: string;
    containerTitle?: string;
    subTitle?: string;
    carouselSettings?: Settings;
    footerButtonHandleClick?: (id: string) => void;
}