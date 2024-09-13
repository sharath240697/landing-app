import { Box, Card, CardHeader, Heading, CardBody, CardFooter, Button, Text, useBreakpointValue } from "@chakra-ui/react";
import { primaryColor, primaryFontSize, secondaryColorTwo, secondaryFontSize } from "../../config";
import { ReactElement } from "react";

export interface CarouselCardBody {
    title: string;
    shortContent: string;
    content: string | ReactElement;
}
export interface CarouselCardDetails_t {
    id: string;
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
}


export default function CarouselCard({ card, imageHeight }: CarouselCardProps_t) {
    return (<Box key={card.id} >
        <Card width={{ base: "100%", md: "30vw" }}
            height={{ base: "20rem", md: "30rem" }}
            minH={{ base: "20rem", md: "auto" }}
            minW={{ base: "100%", lg: "20rem" }}
            maxW={{ base: "100%", lg: "30rem" }}
        >
            <CardHeader textAlign={"center"} pb={0}>
                <Heading size='md' color={primaryColor}> {card.title}</Heading>
            </CardHeader>
            <CardBody pt={primaryFontSize} pr={0} pl={0} h="40%" >
                <Box height={imageHeight} width={"full"} overflow={"hidden"}
                    pr={{ base: "0", md: primaryFontSize }}
                    pl={{ base: "0", md: primaryFontSize }}
                    backgroundImage={card.image}
                    backgroundSize={"12rem"}
                    backgroundPosition={"50%"}
                    backgroundRepeat={"no-repeat"}
                    >
                    {/* <img src={card.image} alt={card.imageAlt}  object-fit="contain" /> */}
                </Box>
                <Box display="block" overflow={"scroll"} height={"50%"}>
                    <Box p={"0.5rem"}>
                        <Heading textAlign="center" fontSize={secondaryFontSize} color={primaryColor}>{card.body.title}</Heading>
                        <br />
                        <Text pr={"0.5rem"} pl={"0.5rem"} justifyContent={"center"} color={secondaryColorTwo} >
                            {card.body.shortContent}
                        </Text>
                    </Box>
                </Box>
            </CardBody>
            <CardFooter justifyContent={"center"}>
                <Button bg={primaryColor} color={"white"} as={"a"} href={card.href}
                    _hover={{
                        backgroundColor: secondaryColorTwo,
                    }}
                >{card.footer}</Button>
            </CardFooter>
        </Card>
    </Box>)
}