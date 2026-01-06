
import { ReactElement } from "react";

export interface CarouselCardBody {
    title: string;
    shortContent: string;
    content: string | ReactElement;
}
export interface CarouselCardDetails_t {
    id: string;
    groupId: string;
    title: string;
    image: string;
    imageAlt: string;
    body: CarouselCardBody;
    footer: string;
    href: string;
    previous?: navigatableDetails_t;
    next?: navigatableDetails_t;
}

export interface navigatableDetails_t {
    href: string;
    title: string;
}

export interface CarouselCardProps_t {
    card: CarouselCardDetails_t;
    imageHeight: string;
    footerButtonHandleClick?: (id: string) => void;
}
