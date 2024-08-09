
import { PropsWithChildren } from 'react'
import { Box } from "@chakra-ui/react";
import { maxWidth, primaryColor } from "../../config";
import ResponsiveNavBarContainer from '../../components/NavBar/ResponsiveNavBarContainer';

export default function NonStickyNavAndFooter({ children }: PropsWithChildren) {
    return (
        <>
            <Box className="nav-bar" position={"absolute"} minHeight={"5rem"}
                height={"10vh"} w="100vw" />
            <Box maxW={maxWidth}
                position={"relative"}
                margin={"auto"} >
                <ResponsiveNavBarContainer sticky={false} />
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