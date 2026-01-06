import { Box, Heading, Text } from "@chakra-ui/react";
import { headingPrimaryFont, headingSecondaryFont, primaryColor, secondaryColorTwo, secondaryFontSize } from "../../config";
import { Author } from "../../components/CustomUtilComponents/Author";
import { ItalicText } from "../CustomUtilComponents/ItalicText";


export const mainPageIntroduction = (<Box
    width={{ base: "100%", lg: "40vw" }}
    maxW={{ base: "100%", lg: "50rem" }}
>
    <Text fontSize={headingPrimaryFont} color={primaryColor}>Introduction</Text>
    <Box textAlign={"justify"} color={secondaryColorTwo} >
        <Text>
            Two generations ago a picture of a family would be that of a honeycomb;
            today it’s a struggle to trust anyone! and consequences are innumerable
            but one that needs imminent attention is mental health crisis individuals
            are struggling through in various levels.
        </Text>

        <Text>
            &nbsp; &nbsp; &nbsp; &nbsp; From joint family to suicide due to loneliness, stress
            and fear of failures; From caring community based society to capitalist, competitive,
            jealousy; Are we progressing or regressing?
        </Text>

        <Text>
            <br />
            Our Vision and Missions are outlined in a way to create a conducive environment
            for individuals, and mainly our future generations to explore their potential
            without being held back by fear and propagate tools in supporting them.
            In a nutshell this is an attempt to re evaluate modern problems in the light
            of timeless wisdom of Inclusiveness and perception of life beyond limitation
            of ego and, understand self in the moment without the frame of past, present and future.
        </Text>
    </Box>
</Box>)



export const schoolPageIntroduction = (<Box
    width={{ base: "100%", lg: "35vw" }}
    maxW={{ base: "100%", lg: "40rem" }}
    pr={"3rem"}
    paddingTop={{ base: headingSecondaryFont, lg: "0" }}>
    <Text fontSize={headingPrimaryFont} textAlign={"center"} color={primaryColor}>Home School</Text>
    <Box textAlign={"justify"} color={secondaryColorTwo}>
        <Box textAlign={"center"} >
            <Box as='i'>
                Our Syllabus?
                <br />
                Quite simple Really
                <br />
                Just a line. <br />
                "Who am I?"
            </Box>
        </Box>

        <Text>
            <br />
            Our relation lasts only till we graduate, and beyond that? <br />
            Now, Who knows?
            <br /> <br />
            The world is becoming dangerously polarized, fragmentary in nature, with unsustainable practices.
            <a href="https://consciousplanet.org/en/save-soil" target="_blank" >
                <Box textAlign="center" color={primaryColor}> Our soil health is prime example of this. </Box>
            </a> <br />
            <Box textAlign={"center"}> As the saying goes "Reach & touch the sky while being firmly rooted." </Box>
            As showcased in our history, what is education if not understanding, carefully witnessing the
            inclusive nature of the existence and our being?
            <Author />
        </Text>

        <Text>
            <br />

        </Text>
    </Box>
</Box>)


export const professionDevelopmentPageIntroduction = (<>
    <Box
        width={{ base: "100%", lg: "35vw" }}
        maxW={{ base: "100%", lg: "40rem" }}
        pr={"3rem"}
        paddingTop={{ base: headingSecondaryFont, lg: "0" }}>

        <Text fontSize={headingPrimaryFont} textAlign={"center"} color={primaryColor}>
            PROFESSION
        </Text>
        <Box textAlign={"justify"} color={secondaryColorTwo}>
            <br />
            <Text>
                The root words of the profession, &quot;professio&quot;
                which originally meant a public declaration or commitment and &quot;Fateri&quot;, this root is
                important because it underscores the idea of a conscious commitment or acknowledgment of
                one&apos;s chosen path or calling.
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                Professionalism is the abstraction or a word representating the state of deep involvment
                begot by the unwavering commitment to the process in a direction, by exercising one&apos;s
                will to the highest level possible.
            </Text>
            <br />
            <Author />
        </Box>
    </Box>
</>)


export const professionLevel1 = (<Box
    width={{ base: "100%", lg: "40vw" }}
    maxW={{ base: "100%", lg: "50rem" }}
    h={{ base: "16rem", lg: "20rem" }}
>
    <Box className="heading" mt="1rem">
        <Heading color={primaryColor} textAlign={"center"} pb={"1rem"}>Finding a Start Line!</Heading>
    </Box>

    <Box textAlign={"justify"} color={secondaryColorTwo} h={{ base: "10rem" }} alignContent="center" overflow={"scroll"} >
        <Text as='a' href='/blog?id=vision_three'>
            We organise a interactive and fun learning sessions for school children and adults to explore the idea
            of Profession and Professionalism.
        </Text>
        <br />

        <Text>
            &nbsp; &nbsp; &nbsp; &nbsp; In our mission to establish a community to nurture life in existentiality,
            we engage with both children and adults. we aim to be part of the story of the children on
            the cusp of choosing career as a profession and, adults who wants to lead a impactful life with
            a profound experience of life
        </Text>
    </Box>
</Box>)

export const professionLevel2 = (<Box
    width={{ base: "100%", lg: "40vw" }}
    maxW={{ base: "100%", lg: "50rem" }}
    h={{ base: "16rem", lg: "20rem" }}
>
    <Box className="heading" mt="1rem">
        <Heading color={primaryColor} textAlign={"center"} pb={"1rem"}>Mid Career Professional Career Support</Heading>
    </Box>

    <Box textAlign={"justify"} color={secondaryColorTwo} h={{ base: "10rem" }} alignContent="center" overflow={"scroll"} >
        <Text>
            While we always encourage deeper contemplation on the idea of profession we also understand the
            importance of work in the fabric of society.
        </Text>

        <Text>
            &nbsp; &nbsp; &nbsp; &nbsp; We try to organise our work in such a way that when done, it
            becomes a work experience with tangiable  crediblity in the industry for graduates and students
            who are looking for a real world work experience.
            We also actively engage with the like minded industrial organisations in order to create various
            sorts of openings for learners.
        </Text>
    </Box>
</Box>)

export const professionLevel3 = (<Box
    width={{ base: "100%", lg: "40vw" }}
    maxW={{ base: "100%", lg: "50rem" }}
    h={{ base: "16rem", lg: "20rem" }}
>
    <Box className="heading" mt="1rem">
        <Heading color={primaryColor} textAlign={"center"} pb={"1rem"}>
            Graduating From the Idea of Profession.
        </Heading>
    </Box>

    <Box textAlign={"justify"} color={secondaryColorTwo} h={{ base: "15rem" }} alignContent="center" overflow={"scroll"} >
        <Text>
            Profession is a transition from labour to volunterring, from work to play, from earning to giving;
            it&apos;s the blossming of the &quot;will&quot; of commitment to something beyond the compulsions,
            and the idea of self one holds.
            <br />
        </Text>
        <Text color={primaryColor} textAlign={'center'}
        >This is what our ansecstors, our culture ascribed as &quot;Dharma&quot;.</Text>

        <Text>
            Are you ready to find something beyond the image you hold as yourself? We are dedicated to evolve tools for the purpose!
            <Text as={'a'} href='/blog?id=mission_three' color={"#2c43f5"}> Read More...</Text>
        </Text>
        <Text>
            &nbsp; &nbsp; Or do you think you have already found it? Then we are sure we will have a story
            to share together inline with our mission!
            <Text as={'a'} href='/blog?id=mission_three' color={"#2c43f5"}> Write to us...</Text>
        </Text>
        <br />
    </Box>
</Box>)



export const libraryPageIntroduction = (<>
    <Box
        width={{ base: "100%", lg: "35vw" }}
        maxW={{ base: "100%", lg: "40rem" }}
        pr={"3rem"}
        paddingTop={{ base: headingSecondaryFont, lg: "0" }}>

        <Text fontSize={headingPrimaryFont} textAlign={"center"} color={primaryColor}>Life Is Beautiful in Reality And Realizing Yourself</Text>
        <Box textAlign={"justify"} color={secondaryColorTwo}>
            <Box textAlign={"right"} >
                <ItalicText> ~~~ LIBRARY</ItalicText>
            </Box>
            <br />
            <Text color={primaryColor} fontSize={secondaryFontSize}>Why Read?</Text>
            <Text>
                The Books are Kalpataru of the material world, mirror of the inner dimension, the bridge and the platform for the life to dance and find expression.
            </Text>
            <Author />
        </Box>
    </Box>
</>)

export const genericLearningPageIntroduction = (<>
    <Box
        width={{ base: "100%", lg: "35vw" }}
        maxW={{ base: "100%", lg: "40rem" }}
        pr={"3rem"}
        paddingTop={{ base: headingSecondaryFont, lg: "0" }}>

        <Text fontSize={headingPrimaryFont} textAlign={"center"} color={primaryColor}>
            To Learn one must have Humility;
        </Text>
        <Box textAlign={"justify"} color={secondaryColorTwo}>
            <br />
            <Text>
                To Learn Mind must be in a state of not knowing. Not knowing is the essence of Humility.
                A Mind which has accumulated knowledge which knows, has no Humility. It is only the Mind
                that has Humility that Learns, and therefore the Humility never accumulates.
            </Text>
            <Author > J. Krishnamurti </Author>
        </Box>
    </Box>
</>)

export const libraryWeHaveBooks = (<Box
    width={{ base: "100%", lg: "40vw" }}
    maxW={{ base: "100%", lg: "50rem" }}
    h={{ base: "16rem", lg: "20rem" }}
>
    <Box className="heading" mt="1rem">
        <Heading color={primaryColor} textAlign={"center"} pb={"1rem"}>We Have Books!</Heading>
    </Box>

    <Box textAlign={"justify"} color={secondaryColorTwo} h={{ base: "10rem" }} alignContent="center" overflow={"scroll"} >
        <Text>
            yeah, Of All sorts. Children stroy books, Novels, a few Professional Academic one's, Self Help and of course Spiritual books.
        </Text>

        <Text>
            &nbsp; &nbsp; &nbsp; &nbsp; we have a small, quite reading space for you to pick any of the book and immerse yourself into it.
            It's also allowed to take books with you on individual basis after checking with the admin
            <br />
            <br />
            We organise reading sessions as well, please contact admin for more details.
        </Text>
    </Box>
</Box>)

export const libraryWeAcceptBooks = (<Box
    width={{ base: "100%", lg: "40vw" }}
    maxW={{ base: "100%", lg: "50rem" }}
    h={{ base: "16rem", lg: "20rem" }}
>
    <Box className="heading" mt="1rem">
        <Heading color={primaryColor} textAlign={"center"} pb={"1rem"}>Still We Collect Books!</Heading>
    </Box>

    <Box textAlign={"justify"} color={secondaryColorTwo} h={{ base: "10rem" }} alignContent="center" overflow={"scroll"} >
        <Text>
            As the saying goes "Half knowledge is dangerous" and the cure for it is not ignorance but more knowledge!
        </Text>

        <Text>
            &nbsp; &nbsp; &nbsp; &nbsp; We take in any books that you think is worthy of attention and spreads good will
            in society; of course it has to be in a readable condition.
        </Text>
        <br />
        <Text >
            Please drop the books to us personally or mail it to our
            <Box as='a' href='/library#contactUs' color={primaryColor}> location.</Box>
        </Text>
    </Box>
</Box>)

