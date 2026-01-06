import ElevatedSideImageCardProps_t from "../../Card/ElevatedSideImageCard/ElevatedSideImageCardTypes";
import { NavigatableIntroCardProps_t } from "../../Card/NavigatableIntroCard/NavigatableIntroCardTypes";
import { Settings } from "react-slick";

export interface ElevatedCardCarousalProps_t {
    elevatedCards: ElevatedSideImageCardProps_t[] | NavigatableIntroCardProps_t[];
    // imageHeight: string;
    containerTitle?: string;
    subTitle?: string;
    carouselSettings?: Settings;
}