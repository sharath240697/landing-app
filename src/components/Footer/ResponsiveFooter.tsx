
import { Box,  Text, Link, ListItem, List  } from "@chakra-ui/react"
import { BiLogoFacebookCircle, BiLogoInstagram } from "react-icons/bi"
import {  primaryColor } from "../../config";
import '../../../src/styles.css';


export default function ResponsiveFooter() {
    return (
        <footer >

            <Box className='footer-layout'
                display={"flex"}               
                backgroundColor={primaryColor}
                justifyContent={'space-around'}
                alignContent={'center'}
                color={'white'}
                height={"100%"}
                width={{ base: "100vW" }}
                padding={'1rem'}
                word-wrap={'break-word'}
                text-align= {'justify'}
            >

                <Box className="footer__aboutus"
                    padding={'inherit'}
                    width={'100%'}>

                        <Text fontSize='2xl'> About US</Text>
                        <br />
                        <Text > Content to beupdated.</Text>
                        <br />
                        <Text>

                        Visit us at:
                        Address to be added
                        <br /><br />
                        +91Phno to be added

                        </Text>
                </Box>
                <Box className="footer__explore"
                    padding={'inherit'}
                    w={'70%'} >
                        <Text fontSize='2xl'> Explore </Text>
                        <br />
                        <List fontSize={'large'}>
                        <ListItem ><Link href='#' >Inspiration  </Link></ListItem>
                        <ListItem ><Link href='#' >Learn *  </Link></ListItem>
                        <ListItem ><Link href='#' >People  </Link></ListItem>
                        <ListItem ><Link href='#' >Blog  </Link></ListItem>
                        </List>       
                </Box>


                <Box className="footer__find-us"
                    padding={'inherit'} 
                    width={'100%'}
                    >

                    <Text fontSize='2xl'>Find Us! Meet Us</Text>
                    <br />
                    <Text >
                        We would love to connect with people like you! Please find us in the below platforms. Always Happy to meet you.
                    </Text>
                    <br />
                    <br />
                    <Box className="footer__find-us--social_icon"
                        display={'flex'}
                        fontSize={'xx-large'} >

                        <Link href='https://www.facebook.com/' target="_blank"><BiLogoFacebookCircle /></Link>  &nbsp; &nbsp;
                        <Link href='https://www.instagram.com/'target="_blank"><BiLogoInstagram /></Link>

                    </Box>
                </Box>
            </Box>
            <Box className='site__copyright-terms'
                display={'flex'}
                padding={'1vW'}
                paddingLeft={'2vW'}
                justifyContent={'space-between'}>
                <Text>2024 &copy; All Rights Reserved </Text>
                <br />
                <Link href="#">Terms of Service</Link>
            </Box>

        
            </footer>
    )
}