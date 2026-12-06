
import { PropsWithChildren } from 'react'
import { Box } from "@chakra-ui/react";
import { maxWidth} from "../../config";
import ResponsiveFooter from '../../components/Footer/ResponsiveFooter';
import { NAV_ITEMS } from '../../data/data';
import { NavBar } from '../../components/NavBar';



interface NonStickyNavAndFooterProps extends PropsWithChildren {
    fullBleed?: boolean;
}

export default function NonStickyNavAndFooter({ children, fullBleed = false }: NonStickyNavAndFooterProps) {
    if (fullBleed) {
        return (
            <Box position="relative" zIndex={1} overflowX="clip">
                <Box position="relative" w="100%" zIndex={99999}>
                    <Box className="nav-bar" position={"absolute"} inset={0} w="100%" />
                    <Box maxW={maxWidth} margin={"auto"} position={"relative"}>
                        <NavBar navItems={NAV_ITEMS} sticky={false}
                            maxWidth={maxWidth} logoUrl="https://s3.ap-south-1.amazonaws.com/swadharmaspandana.org/logov3.png" />
                    </Box>
                </Box>
                <Box maxW="100%" w="100%" margin={"auto"}>
                    {children}
                </Box>
                <Box
                    w="100%"
                    h="3px"
                    bg="#c89e5a"
                    bgGradient="linear(to-r, #8b6834, #d9b26f 20%, #e8c78a 50%, #d9b26f 80%, #8b6834)"
                />
                <ResponsiveFooter/>
            </Box>
        )
    }

    return (
        <Box position="relative" zIndex={1}>
            <Box className="nav-bar" position={"absolute"} minHeight={"5rem"}
                height={"10vh"} w="100vw" />
            <Box maxW={maxWidth}
                position={"absolute"}
                margin={"auto"}
                left={0}
                right={0}
                zIndex={99999}>
                <NavBar navItems={NAV_ITEMS} sticky={false}
                    maxWidth={maxWidth} logoUrl="https://s3.ap-south-1.amazonaws.com/swadharmaspandana.org/logov4_ovel.png" />
            </Box>
            <Box maxW={maxWidth}
                margin={"auto"}
                pt={{ base: "5rem", md: "6rem" }}>
                {children}
                <br />
                <br />
            </Box>
            <ResponsiveFooter/>
        </Box>
    )
}