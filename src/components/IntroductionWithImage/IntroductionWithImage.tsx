import { Box } from "@chakra-ui/react";
import { headingPrimaryFont, headingSecondaryFont, primaryFontSize } from "../../config";
import { PropsWithChildren } from "react";
import { IntroductionWithImage_t } from "./IntroductionWithImageTypes";


export default function IntroductionWithImage({ img, children, id,
    invert = false,
    className = "" }: PropsWithChildren<IntroductionWithImage_t>) {
    const Content = (
        <Box className="childrent">
            {children}
        </Box>
    );

    const ImageBox = (
        <Box
            width={{ base: "100%", lg: "40vw" }}
            height={{ base: "20rem", md: "30rem" }}
            minH={{ base: "25rem", lg: "auto" }}
            minW={{ base: "100%", lg: "10rem" }}
            display="flex"
            backgroundImage={img}
            backgroundSize="contain"
            backgroundRepeat="no-repeat"
            justifyContent="center"
            backgroundPosition="50%"
            className="bg-container"
        />
    );

    return (
        <Box
            id={id}
            mt={{ base: 0, lg: primaryFontSize }}
            ml={headingSecondaryFont}
            mr={{ base: headingSecondaryFont, lg: primaryFontSize }}
            mb={{ base: headingSecondaryFont, lg: headingPrimaryFont }}
            display={"flex"}
            justifyContent={"space-around"}
            alignItems={"center"}
            flexDirection={{ base: "column", lg: "row" }}
            className={className + "_intro-with-image-container"}
            alignContent={"space-evenly"}
        >
            {invert ?
                <>
                    {Content}
                    {ImageBox}
                </> :
                <>
                    {ImageBox}
                    {Content}
                </>}

        </Box>





    )
}
