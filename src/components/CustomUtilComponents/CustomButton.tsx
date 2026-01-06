import { Button, ButtonProps } from "@chakra-ui/react";
import { primaryColor, secondaryColorTwo } from "../../config";
import { PropsWithChildren } from "react";


export function CustomButton({ children, ...props }: PropsWithChildren<ButtonProps>) {
    return (<Button bg={primaryColor} color={"white"} {...props} minW={"4rem"}
        _hover={{
            backgroundColor: secondaryColorTwo,
        }}
    >{children}</Button>)
}   