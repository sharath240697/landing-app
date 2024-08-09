
import { PropsWithChildren } from 'react'
import { Box } from "@chakra-ui/react";
import { maxWidth, primaryColor } from "../../config";

export default function StickyNavAndFooter({children}: PropsWithChildren) {
    return (
        <>
        <Box className="nav-bar" position={"absolute"} minHeight={"5rem"}
            height={"10vh"} w="100vw" />
        <Box maxW={maxWidth}
            position={"relative"}
            margin={"auto"} >
            {children}
            <br />
            <br />
        </Box>
        <Box
            display={"flex"}
            backgroundColor={primaryColor}
            height={"30rem"}
            width={{ base: "100vW" }}
        >
            <footer></footer>
        </Box>
    </>
    )
}