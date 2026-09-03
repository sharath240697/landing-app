import { Box, Text, useDisclosure, Modal, ModalHeader, ModalOverlay, ModalContent, ModalCloseButton, ModalBody, ModalFooter, Button, Flex } from "@chakra-ui/react";
import { headingPrimaryFont, headingSecondaryFont, headingTertiaryFont, primaryColor, primaryFontSize, secondaryColorThree, secondaryColorTwo, secondaryFontSize, white } from "../../config";


export interface ElevatedSideImageCardProps_t {
    img: any;
    imgAlt: string;
    title: string;
    titleIcon?: React.ReactNode;
    subtitle: string;
    shortContent: React.ReactNode;
    hoverTitle?: string;
    className?: string;
    modelContent?: React.ReactNode
    modelHeader?: string
    onClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void | undefined
    href?: string;
}

export default function ElevatedSideImageCard({ img, title, titleIcon, subtitle, shortContent, hoverTitle, className, onClick,
    modelContent, modelHeader, href
}: ElevatedSideImageCardProps_t) {
    const { isOpen, onToggle } = useDisclosure()

    return (
        <Box maxW={"70rem"} pb={0} >
            <Box alignSelf={"center"} >
                <Box
                    maxH={{ base: "auto", lg: "25rem" }}
                    w={{ base: "auto", lg: "40rem" }}
                    maxW={{ base: "auto", lg: "50rem" }}
                    h={{ base: "auto", lg: "25rem" }}
                    minW={{ base: "auto", lg: "40rem" }}
                >
                    <Box
                        h={{ base: "12rem", md: "15rem", lg: "18rem" }}
                        w={{ base: "12rem", md: "15rem", lg: "18rem" }}
                        ml={{ base: "1rem", md: "6rem", lg: "1rem" }}
                        position={"absolute"}
                        zIndex={1}
                        backgroundImage={img}
                        backgroundSize={{ base: "8rem", md: "10rem", lg: "12rem" }}
                        backgroundRepeat={"no-repeat"}
                        mt={{ base: "1rem", md: "4rem" }}
                    />

                    <Box
                        m={headingPrimaryFont}
                        mt={0}
                        display={{ base: "block", md: "flex" }}
                        maxW={{ base: "auto", lg: "35rem" }}
                        justifyContent={"center"}
                        cursor={modelContent || onClick || href ? "pointer" : "default"}
                        title={modelContent || onClick ? hoverTitle : undefined}
                        as={href ? 'a' : 'div'}
                        {...(href && {
                            href,
                            target: href.includes('http') ? "_blank" : "_self"
                        })}
                    >
                        <Flex
                            width={{ base: "60vw", md: "50vw", lg: "40rem" }}
                            minW={{ base: "65vw", md: "25rem" }}
                            minH={{ base: "60vh", md: "25rem" }}
                            paddingTop={{ base: headingSecondaryFont, mg: "0" }}
                            color={secondaryColorTwo}
                            bg={white}
                            pr={{ base: primaryFontSize }}
                            pb={{ base: "2rem" }}
                            position={"relative"}
                            
                            zIndex={0}
                            borderRadius={"2rem"}
                            flexDir={"column"}
                            className={className + "_main-paper"}
                        >
                            <Box pt={{ base: "16rem", sm: "8rem" }}
                                ml={{ base: "1rem", sm: "10rem" }}
                                textAlign={{ base: "center" }}
                            >
                                <Text
                                    fontSize={headingTertiaryFont}
                                    color={"#6D6358"}

                                >{title}</Text>
                                <Box
                                    fontSize={primaryFontSize}
                                    color={"#6D6358"}
                                    as="a"

                                    cursor={"pointer"}
                                >{subtitle}</Box>
                            </Box>
                            <Box
                                className="short-content"
                                mt={{ base: "6rem", md: "2rem" }}
                                ml={{ base: "1rem", md: "8rem", lg: "12rem" }}
                                maxH={{ base: "10rem", lg: "14rem" }}
                                overflow={"scroll"}
                                css={{
                                    '&::-webkit-scrollbar': {
                                        width: '0',
                                    }
                                }}
                            >
                                <Box textAlign={"justify"} color={"#6D6358"}>
                                    {shortContent}
                                </Box>
                                <br />
                            </Box>
                        </Flex>
                    </Box>
                </Box>
                <br />

            </Box>
            {(modelContent && isOpen) &&
                <Modal scrollBehavior="outside" isOpen={isOpen} onClose={() => onToggle()} >
                    <ModalOverlay />
                    <ModalContent
                        maxW={{ base: "auto", lg: "32rem" }}
                        maxH={{ base: "auto", lg: "115rem" }}
                        w={{ base: "auto" }}
                        h={{ base: "auto" }}
                        minW={{ base: "auto", lg: "45rem" }}
                        overflow="scroll" bg={white}
                        color={secondaryColorThree}
                        fontSize={secondaryFontSize}
                        css={{
                            '&::-webkit-scrollbar': {
                                width: '0',
                            }
                        }}
                    >
                        <ModalHeader fontWeight={"0"} pb={0}>
                            {modelHeader && <Box>
                                <Text fontSize={headingSecondaryFont} color={"#2c43f5"} textAlign={"center"}>{modelHeader}</Text>
                            </Box>}
                        </ModalHeader>
                        <ModalCloseButton />
                        <ModalBody m={0} p={0}>


                            <Box maxW={"70rem"} >
                                <br />
                                <Box
                                    maxW={{ base: "auto", lg: "32rem" }}
                                    maxH={{ base: "auto", lg: "115rem" }}
                                    w={{ base: "auto", lg: "45rem" }}
                                    // h={{ base: "auto", lg: "35rem" }}
                                    minW={{ base: "auto", lg: "45rem" }}
                                >
                                    <Box
                                        display={"flex"}
                                        alignItems={"center"}
                                        alignContent={"space-around"}
                                        justifyContent={"space-evenly"}
                                    >

                                        <Box
                                            h={{ base: "14rem", md: "12rem", lg: "18rem" }}
                                            w={{ base: "14rem", md: "12rem", lg: "18rem" }}
                                            backgroundImage={img}
                                            backgroundSize={{ base: "8rem", lg: "12rem" }}
                                            backgroundRepeat={"no-repeat"}
                                            backgroundPosition={{ base: "50%" }}
                                            mb={{ base: "1rem", lg: "1rem" }}
                                            mr={{ base: 0, lg: "2rem" }}
                                            ml={{ base: 0, lg: "2rem" }}

                                        />

                                        <Box pt={{ base: 0 }}
                                            pb={{ base: "2rem" }}
                                            textAlign={{ base: "center" }}
                                        >
                                            <Flex alignItems={"center"} justifyContent={"space-between"}>
                                                <Text
                                                    fontSize={headingTertiaryFont}
                                                    color={"#6D6358"}

                                                >{title}</Text>
                                                {titleIcon && <Box>{titleIcon}</Box>}
                                            </Flex>
                                            <Box
                                                fontSize={primaryFontSize}
                                                color={"#6D6358"}
                                            >{subtitle}</Box>
                                        </Box>
                                    </Box>
                                </Box>
                                <br />
                            </Box>
                            <Box
                                m={headingPrimaryFont}
                                mt={0}
                                // display={{ base: "block", md: "flex" }}
                                maxW={{ base: "auto", lg: "35rem" }}
                                justifyContent={"center"}>
                                <Box
                                    width={{ base: "80vw", md: "40rem" }}
                                    minW={{ base: "65vw", md: "25rem" }}
                                    paddingTop={{ base: headingSecondaryFont, mg: "0" }}
                                    color={secondaryColorTwo}
                                    bg={white}
                                    pr={{ base: primaryFontSize }}
                                >
                                    {modelContent}
                                </Box>
                            </Box>
                            <ModalFooter justifyContent={"center"}>
                                <Button bg={primaryColor} color={"white"}
                                    onClick={() => onToggle()}
                                    _hover={{
                                        backgroundColor: "#2c43f5",
                                    }}>Close</Button>
                            </ModalFooter>
                        </ModalBody>
                    </ModalContent>

                </Modal>}
        </Box>)
}