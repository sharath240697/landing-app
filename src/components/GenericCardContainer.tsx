import { Button, Card, CardHeader, SimpleGrid, CardBody, CardFooter, Heading, Text } from "@chakra-ui/react";

export interface Card_t {
    name: string;
    description: string;
}
export interface CardProps_t {
    cardList: Card_t[]
}

export default function GenericCardContainer({ cardList }: CardProps_t) {
    return (
        <SimpleGrid spacing={4} templateColumns='repeat(auto-fill, minmax(200px, 1fr))' m="20px">
            {cardList.map((card) => {
                return (<Card key={card.name}>
                    <CardHeader>
                        <Heading size='md'> {card.name}</Heading>
                    </CardHeader>
                    <CardBody>
                        <Text>{card.description}</Text>
                    </CardBody>
                    <CardFooter>
                        <Button as="a"
                            href={"/" + card.name}>View here</Button>
                    </CardFooter>
                </Card>)
            })}

        </SimpleGrid>)
}


