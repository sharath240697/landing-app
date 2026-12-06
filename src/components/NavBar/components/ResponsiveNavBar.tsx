import {
    Box,
    Flex,
    IconButton,
    Collapse,
    useColorModeValue,
    useDisclosure,
    Image,
    Text,
} from '@chakra-ui/react'
import {
    HamburgerIcon,
    CloseIcon,
} from '@chakra-ui/icons'
import DesktopNavBar from './Desktop/DesktopNavBar';
import MobileNavBar from './Mobile/MobileNavBar';
import styles from "../NavBar.module.scss"
import { NavProps_t } from '../NavBarTypes/NavItem';


function ResponsiveNavBar({ navItems, logoUrl }: NavProps_t) {
    const { isOpen, onToggle } = useDisclosure()
    return (
        <Box className={styles['responsive__nav-bar__container']} zIndex={10000} position="relative">
            <Flex className={styles['responsive__nav-bar__flex-container']}
                minH={'5rem'}
                h='10vh'
                py={{ base: 2 }}
                px={{ base: 4, md: 6, lg: 10 }}
                borderColor={useColorModeValue('gray.200', 'gray.900')}
                align={'center'}>

                <Flex className={styles['nav-bar__base-flex']}
                    flex={{ base: 1 }} align={"center"} justifyContent={'space-between'} gap={{ base: 3, md: 4 }}>

                    <Flex className={styles['nav-bar__logo-container']}
                        cursor={"pointer"} as="a" href='/'
                        alignItems="center"
                        gap={{ base: 2.5, md: 3 }}
                        flexShrink={0}
                        _hover={{ textDecoration: 'none' }}>
                        <Image
                            src={logoUrl} alt="SwaDharma Spandana logo" h="3rem" w="3rem" flexShrink={0}
                            sx={{
                                '@media (min-width: 768px)': {
                                    h: '5.5rem',
                                    w: '4.5rem'
                                }
                            }} />
                        <Box lineHeight="1.25">
                            <Text
                                as="span"
                                display="block"
                                fontWeight={700}
                                fontSize={{ base: '0.95rem', md: '1.05rem', lg: '1.1rem' }}
                                color="white"
                                whiteSpace="nowrap"
                            >
                                SwaDharma Spandana
                            </Text>
                            <Text
                                as="span"
                                display="block"
                                fontSize={{ base: '0.75rem', md: '0.85rem', lg: '0.875rem' }}
                                color="whiteAlpha.900"
                                whiteSpace="nowrap"
                            >
                                The Resonance of Self
                            </Text>
                        </Box>
                    </Flex>
                    <Flex className={styles['desktop__nav-bar__flex-container']}
                        display={{ base: 'none', lg: 'flex' }} m={0}>
                        <DesktopNavBar navItems={navItems} />
                    </Flex>
                </Flex>


                <Flex
                    display={{ base: 'flex', lg: 'none' }}
                    flex={{ base: 0, lg: 'auto' }}
                    ml={2}

                    justify={{ base: 'right' }}>
                    <IconButton
                        _hover={{
                            backgroundColor: "black",
                        }}
                        onClick={onToggle}
                        icon={isOpen ? <CloseIcon w={3} h={3} color={"white"}
                        /> : <HamburgerIcon
                            w={5} h={5} color={"white"}
                        />}
                        variant={'ghost'}
                        aria-label={'Toggle Navigation'}
                    />
                </Flex>


            </Flex>

            <Collapse in={isOpen} animateOpacity style={{ zIndex: 9999, position: 'relative' }}>
                <MobileNavBar navItems={navItems} />
            </Collapse>
        </Box>
    )
}

export default ResponsiveNavBar;