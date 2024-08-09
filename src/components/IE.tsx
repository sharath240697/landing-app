import { Box, Image, useBreakpointValue } from "@chakra-ui/react";
import ie from '../resources/images/ie.png'
import ieMobile from '../resources/images/ie_mobile.png'

export default function IEngg() {
    return (<Box>
        <Image src={useBreakpointValue({base: ieMobile, md: ie})} objectFit="contain" height={"100%"} />
    </Box>)
}