import { Box, Center, Image, Text, useBreakpointValue } from "@chakra-ui/react";
import ie from '../resources/images/ie.jpeg'
import { headingPrimaryFont, headingSecondaryFont, primaryColor, primaryFontSize, secondaryColorOne } from "../config";
import { mainPageIntroduction } from "../data/data";

export default function IEngg() {
    return (
        <Box>
            <Text fontSize={headingPrimaryFont} textAlign={"center"} color={"#2c43f5"}>Inner Engineering</Text>
            <Box cursor={"pointer"} ml={headingSecondaryFont}
                mr={{ base: headingSecondaryFont, lg: primaryFontSize }}
                mb={{ base: headingSecondaryFont, lg: headingPrimaryFont }}
                display={"flex"}
                justifyContent={"space-around"}
                alignItems={"center"}
                flexDirection={{ base: "column", lg: "row" }}>
                <Box display={"flex"} flexDirection={"column"}>
                    <Box width={{ base: "100%", lg: "40vw" }}
                        height={{ base: "auto", lg: "30rem" }}
                        minH={{ base: "25rem", lg: "auto" }}
                        minW={{ base: "100%", lg: "10rem" }}>
                        <Image src={ie} objectFit="contain" height={"100%"} />
                    </Box>
                    <Box> something</Box>
                </Box>
                <Box>
                    {/* {mainPageIntroduction} */}
                </Box>


            </Box>
        </Box>)
}