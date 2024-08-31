import { Box, Card, CardBody, Image, useBreakpointValue } from "@chakra-ui/react";
import { headingPrimaryFont, headingSecondaryFont, primaryFontSize } from "../config";
import { PropsWithChildren } from "react";

interface IntroductionWithImage_t {
    img: any
}

export default function IntroductionWithImage({ img, children }: PropsWithChildren<IntroductionWithImage_t>) {
    return (
        <Box
            mt={{ base: 0, lg: primaryFontSize }}
            ml={headingSecondaryFont}
            mr={{ base: headingSecondaryFont, lg: primaryFontSize }}
            mb={{ base: headingSecondaryFont, lg: headingPrimaryFont }}
            display={"flex"}
            justifyContent={"space-around"}
            alignItems={"center"}
            flexDirection={{ base: "column", lg: "row" }}>

            <Box
                width={{ base: "100%", lg: "40vw" }}
                height={{ base: "auto", md: "30rem" }}
                minH={{ base: "25rem", lg: "auto" }}
                minW={{ base: "100%", lg: "10rem" }}
                display={"flex"}
                backgroundImage={img}
                backgroundSize="contain"
                bgRepeat={"no-repeat"}
                justifyContent={"center"}
                bgPos={"50%"}
            />
            <Box >
                {children}
            </Box>
        </Box>)
}
