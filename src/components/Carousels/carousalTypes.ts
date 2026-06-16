
import * as CSS from 'csstype';
import { ResponsiveValue } from "@chakra-ui/react";
import { Settings } from 'react-slick';


export type MainImageCarouselProps = {
    imageList?: MainCarouselImageListItem_t[];
}

export type MainCarouselImageListItem_t = {
    img: '*.png' | '*.jpg' | '*.jpeg' | '*.webp' | '*.svg';
    size: string | object;
    position: string | object;
    navigatableLink: string;
    alt: string;
}

export interface CarouselcontainerStyles_t {
    position: ResponsiveValue<CSS.Property.Position>,
    width: string,
    overflow: string,
    zIndex: number,
    height: string;
    minHeight?: string;
    maxHeight?: string;
    slider_height?: string
}

export interface CarouselsProps_t {
    cards: any;
    containerStyles: CarouselcontainerStyles_t;
    carouselSettings?: Settings;
    cauouselContainerClassName?: string;
    sliderArrowLeftSide?: string
    sliderArrowLeftTop?: string
    sliderArrowRightSide?: string
    sliderArrowRightTop?: string
}