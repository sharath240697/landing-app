import { Box, ButtonProps, Text, TextProps } from "@chakra-ui/react";
import { PropsWithChildren } from "react";


export function ItalicText({ children, ...props }: PropsWithChildren<ButtonProps>) {
    return (<Box as='i' {...props}>
        {children}
    </Box>)
}