import {
    Box, Card, CardHeader, Heading, CardBody, CardFooter, Button, Text,
    useBreakpointValue
} from "@chakra-ui/react";
import { primaryColor, primaryFontSize, secondaryColorTwo, secondaryFontSize, white } from "../../config";
import { ReactElement, useState } from "react";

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
    parentId: string;
}


export default function CarouselCardPost({ card, imageHeight, parentId }: CarouselCardProps_t) {
    return (<Box key={card.id} display={"flex"} justifyContent={"center"} m={useBreakpointValue({base:"2rem", lg:0})}>
        <Card width={{ base: "100%", md: "90vw" }}
            height={{ base: "20rem", md: "90vh" }}
            minH={{ base: "20rem", md: "auto" }}
            minW={{ base: "100%", lg: "20rem" }}
            maxH={{ base: "100%", md: "60vh" }} 
            maxW={{ base: "100%", md: "70vw" }} 
             bg={white}
        >
            <CardHeader textAlign={"center"} pb={0} >
                <Heading size='md' color={primaryColor}> {card.title}</Heading>
            </CardHeader>
            <CardBody pt={primaryFontSize} pr={useBreakpointValue({base:0, md: "3rem"})} pl={useBreakpointValue({base:0, md: "3rem"})} h="40%" >
                <Box height={imageHeight} width={"full"} overflow={"hidden"}
                    pr={{ base: "0", md: primaryFontSize }}
                    pl={{ base: "0", md: primaryFontSize }}
                    backgroundImage={card.image}
                    backgroundSize={"24rem"}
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
                <Box display={"flex"} m="1rem" justifyContent={"space-between"}>
                    <Button bg={primaryColor} color={"white"} as="a" href={card.href}
                        _hover={{
                            backgroundColor: secondaryColorTwo,
                        }}>{card.footer}</Button>
                </Box>
            </CardFooter>
        </Card>

       
    </Box>)
}


