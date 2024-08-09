import { Box, Card, CardBody } from "@chakra-ui/react";
import { headingPrimaryFont, headingSecondaryFont, primaryFontSize } from "../config";
import { PropsWithChildren } from "react";

export default function IntroductionWithImage({ children }: PropsWithChildren) {
    return (
        <Box 
            ml={headingSecondaryFont}
            mr={{ base: headingSecondaryFont, lg: primaryFontSize }}
            mb={{ base: headingSecondaryFont, lg: headingPrimaryFont }}
            display={"flex"}
            justifyContent={"space-around"}
            alignItems={"center"}
            flexDirection={{ base: "column", lg: "row" }}>

            <Card 
                width={{ base: "100%", lg: "40vw" }}
                height={{ base: "auto", lg: "30rem" }}
                minH={{ base: "25rem", lg: "auto" }}
                minW={{ base: "100%", lg: "10rem" }}>
                <CardBody textAlign={"center"} alignContent={"center"}>Image Place Holder</CardBody>
            </Card>

            <Box>
                {children}
            </Box>
        </Box>)
}
