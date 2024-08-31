
import { Box, Center, Text } from "@chakra-ui/react"
import { BiLogoFacebookCircle, BiLogoInstagram } from "react-icons/bi"
import {  primaryColor } from "../../config";
import '/home/hema/Desktop/learning-folder/landing-app/src/styles.css';


export default function ResponsiveFooter() {
    return (
        <>

            <Box className='footer_box'
                display={"flex"}
                backgroundColor={primaryColor}
                justifyContent={'space-around'}
               // alignItems={'center'}
               alignContent={'center'}
                color={'white'}
                height={"100%"}
                width={{ base: "100vW" }}
                padding={'2rem'}
                wordBreak={"break-word"}
                text-align= {'justify'}
            >

                <Box className="aboutus"
                    padding={'inherit'}
                    width={'100%'}>
                    <Text fontSize='2xl'>About US</Text>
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
                <Box className="explore"
                    padding={'inherit'}
                    w={'60%'} >
                    <Text fontSize='2xl'>Explore</Text>
                    <br />
                    <ul style={{ listStyleType: 'none' }} >
                        <li><a href="#" id="popover-trigger-:r4:" aria-haspopup="dialog" aria-expanded="false" aria-controls="popover-content-:r4:">Inspiration</a></li>
                        <li><a href="#" id="popover-trigger-:r6:" aria-haspopup="dialog" aria-expanded="false" aria-controls="popover-content-:r6:">Learn *</a></li>
                        <li><a href="#" id="popover-trigger-:r8:" aria-haspopup="dialog" aria-expanded="false" aria-controls="popover-content-:r8:">Join Us</a></li>
                        <li><a href="#" id="popover-trigger-:ra:" aria-haspopup="dialog" aria-expanded="false" aria-controls="popover-content-:ra:">Give Back</a></li>
                        <li><a href="#" id="popover-trigger-:rc:" aria-haspopup="dialog" aria-expanded="false" aria-controls="popover-content-:rc:">People</a></li>
                        <li><a href="#" id="popover-trigger-:re:" aria-haspopup="dialog" aria-expanded="false" aria-controls="popover-content-:re:">Blog</a></li>
                    </ul>
        
                </Box>


                    <Box className="find_us"
                    padding={'inherit'} 
                    width={'100%'}
                    >

                    <Text fontSize='2xl'>Find Us! Meet Us</Text>
                    <br />
                    <Text >
                        We would love to connect with people like you! Please find us in the below platforms. Always Happy to meet you.
                     
                    </Text>
                    <br /><br />
                    <Box className="social_icon"
                        display={'flex'}
                        fontSize={'xx-large'} >
                        <a href='https://www.facebook.com/' target="_blank"><BiLogoFacebookCircle /></a>  &nbsp; &nbsp;
                        <a href='https://www.instagram.com/'target="_blank"><BiLogoInstagram /></a>

                    </Box>
                </Box>
            </Box>
            <Box className='copyright'
                display={'flex'}
                padding={'1vW'}
                paddingLeft={'2vW'}
                justifyContent={'space-between'}>
                <Text>2024 &copy; All Rights Reserved </Text>
                <br /><hr />
                <a href="#">Terms of Service</a>
            </Box>

        
            </>
    )
}