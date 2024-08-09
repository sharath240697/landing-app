import React from 'react'
import { Box, useBreakpointValue } from '@chakra-ui/react'
import Slider, { Settings } from 'react-slick'
import {RightCarouselArrow, LeftCarouselArrow} from './CarouselArrows'

interface CarouselsProps_t {
    cards: any;
    containerStyles?: React.CSSProperties;
    carouselSettings?: Settings;

}

export default function Carousel({ cards,
    carouselSettings = {
        fade: true,
        autoplay: true,
        autoplaySpeed: 5000,
        speed: 50,
        adaptiveHeight: true,
        dots: true,
        arrows: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
    },
    containerStyles = {
        position: "relative",
        height: useBreakpointValue({base:"40vh", md:"70vh"}),
        minHeight: useBreakpointValue({base:"15rem", md:"40rem"}),
        maxHeight: useBreakpointValue({base:"50vh", md:"70vh"}),
        width: 'full',
        overflow: 'hidden',
        zIndex:0
    }
}: CarouselsProps_t) {
    // As we have used custom buttons, we need a reference variable to
    // change the state
    const [slider, setSlider] = React.useState<Slider | null>(null)

    // These are the breakpoints which changes the position of the
    // buttons as the screen size changes
    const top = useBreakpointValue({ base: '50%', md: '50%' })
    const side = useBreakpointValue({ base: '10px', md: '10px' })

    const infinite = cards.length >  3;
    // Settings for the slider
    const settings = {
        dots: carouselSettings.dots,
        arrows: carouselSettings.arrows,
        fade: carouselSettings.fade,
        slidesToShow: carouselSettings.slidesToShow,
        infinite: carouselSettings.infinite,
        autoplay: carouselSettings.autoplay,
        speed: carouselSettings.speed,
        autoplaySpeed: carouselSettings.autoplaySpeed,
        adaptiveHeight: carouselSettings.adaptiveHeight,
        responsive: carouselSettings.responsive,
        nextArrow: <RightCarouselArrow slider={slider} top={top} side={side}/>,
        prevArrow: <LeftCarouselArrow slider={slider} top={top} side={side}/>,

        // https://chakra-templates.vercel.app/page-sections/carousels
        // https://react-slick.neostack.com/docs/example/adaptive-height
        // https://stackoverflow.com/questions/67493795/modify-css-on-react-slick
        // https://codesandbox.io/p/sandbox/custom-dots-react-slick-pl27t?file=%2Fsrc%2F_SlickSliderStyle.js%3A4%2C16
    }

    return (
        <Box position={containerStyles.position}
        height={containerStyles.height} 
        minHeight={containerStyles.minHeight} 
        width={containerStyles.width} 
        overflow={containerStyles.overflow} 
        zIndex={containerStyles.zIndex}>
            {/* CSS files for react-slick */}
            <link
                rel="stylesheet"
                type="text/css"
                href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
            />
            <link
                rel="stylesheet"
                type="text/css"
                href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
            />
            <Slider {...settings} ref={(slider) => setSlider(slider)}>
                {
                    cards.map((card: any) => card)
                }
            </Slider>
        </Box>
    )
}
