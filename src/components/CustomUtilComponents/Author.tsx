import { Text, TextProps } from "@chakra-ui/react";
import { secondaryColorTwo } from "../../config";
import { PropsWithChildren } from "react";


export function Author({ children, ...props }: PropsWithChildren<TextProps>) {
    return (<Text {...props} color={secondaryColorTwo} textAlign={"right"}>~~~ {children}</Text>)
}