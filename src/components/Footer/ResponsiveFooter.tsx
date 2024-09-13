
import { Box, Text, Link, ListItem, List } from "@chakra-ui/react"
import { BiLogoFacebookCircle, BiLogoInstagram } from "react-icons/bi"
import { ImLocation } from "react-icons/im";
import { primaryColor } from "../../config";
import { EmailIcon, PhoneIcon } from "@chakra-ui/icons";




export default function ResponsiveFooter() {
    const footerAboutUs = (
        <Box className="footer__aboutus"
            padding={'1rem'}
            >
            <Text as={'b'} fontSize={'large'} > About US</Text>
            <br /><br />
            <Text > Content to beupdated. </Text>
            <br />
            <Text>
                <ImLocation />#1308, 1st cross, 6th main, HMT Layout Bangalore 560073.
                <br /><br />
                <Text><PhoneIcon /> +918050976844 </Text>
                <Text><EmailIcon />  swadharmaspandana@gmail.com </Text>
            </Text>
        </Box>

    )
    const footerExplore = (
        <Box className="footer__explore"
            padding={'1rem'}
        >
            <Text as={'b'} fontSize={'large'}> Explore </Text>
            <br /><br />
            <List>
                <ListItem ><Link href='#' >Inspiration  </Link></ListItem>
                <ListItem ><Link href='#' >Learn *  </Link></ListItem>
                <ListItem ><Link href='#' >People  </Link></ListItem>
                <ListItem ><Link href='#' >Blog  </Link></ListItem>
            </List>
        </Box>
    )
    const footerFindUs = (
        <Box className="footer__find-us"
            padding={'1rem'}>
            <Text as={'b'} fontSize={'large'}>Find Us! Meet Us</Text>
            <br /><br />
            <Text>
                We would love to connect with people like you! </Text>
            <br />
            <Box className="footer__find-us--social_icon"
                display={{ base: 'flex' }}
                flexDirection={{ md: 'row' }}
                height={'auto'}
                fontSize={'x-large'}
                alignItems={'center'}
            >
                <Link href='https://www.facebook.com/' target="_blank"><BiLogoFacebookCircle /></Link>
                <div>|</div>
                <Link href='https://www.instagram.com/' target="_blank"><BiLogoInstagram /></Link>
            </Box>
        </Box>
    )
    const siteCopyRightTerms = (<Box className='site__copyright-terms'
        display={{ sm: 'flex' }}
        padding={'1rem'}
        justifyContent={'space-between'}
        height={'auto'}
        textAlign={'justify'}
        fontSize={{ base: '1rem' }} >
        <Text>2024 &copy; All Rights Reserved | <Link href="#">Terms of Service</Link>
        </Text>
    </Box>

    )

    return (
        <>
            <Box display={{ lg: 'Flex' }}
                flexDirection={{ md: 'row' }}
                backgroundColor={primaryColor}
                justifyContent={'space-around'}
                color={'white'}
                height={'auto'}
                width={{ base: "100vW" }}
                wordBreak={'break-word'}
                textAlign={'justify'}
                padding={'1.5rem'}
                paddingX={{'2xl':'10rem'}}
            >

                {footerAboutUs}
                <hr style={{ color: 'coral' }} />
                {footerExplore}
                <hr style={{ color: 'coral' }} />
                {footerFindUs}
            </Box>
            {siteCopyRightTerms}

        </>
    )
}