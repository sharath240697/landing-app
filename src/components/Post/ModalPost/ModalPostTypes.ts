import { CarouselCardDetails_t } from "../../Card/CarousalCard/CarouselCardTypes";

export interface PostProps_t {
    card: CarouselCardDetails_t;
    onClose: Function;
    isOpen: boolean;
    closeButtonHref?: string;
}