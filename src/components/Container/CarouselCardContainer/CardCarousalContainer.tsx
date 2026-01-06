import { useBreakpointValue } from '@chakra-ui/react'
import { CardCarousalContainer_t } from './CarouselCardContainerTypes';
import CardCarousal from '../../Carousel/CardCarousal/CardCarousal';

export default function CardCarousalContainer({
  cards,
  containerTitle,
  subTitle,
  carouselSettings,
  footerButtonHandleClick,
}: CardCarousalContainer_t) {
  const imageHeight = useBreakpointValue({ base: '75%', md: '60%' }, { ssr: false });

  const commonProps = {
    cards,
    imageHeight: imageHeight!,
    containerTitle,
    subTitle,
    footerButtonHandleClick,
    ...(carouselSettings && { carouselSettings }),
  };

  return <CardCarousal {...commonProps} />;
}