import {
    Table,
    Thead,
    Tbody,
    // Tfoot,
    Tr,
    Th,
    Td,
    // TableCaption,
    TableContainer,
} from "@chakra-ui/react";
import { DataTableProps_t } from "./GenericTableContainerTypes";


export const GenericTableContainer = ({
    dataHeader,
    dataBody,
    formatRow,
    highlightRow,
    ...rest
}: DataTableProps_t) => {
    return (
        <TableContainer width="98%" >
            <Table {...rest} size="md" >
                <Thead>
                    <Tr cursor="pointer" key={0}>
                        {dataHeader.map((cell, idx) =>
                            <Th textAlign={"center"} key={idx}>{cell}</Th>
                        )}
                    </Tr>
                </Thead>
                <Tbody>
                    {dataBody.map((row: any, idx: number) => {
                        const key = idx + 1
                        const background = key == highlightRow ? "#ff5f00" : "";
                        return <Tr key={key} background={background} >
                            {
                                formatRow(row, key).map((cell: string, idx: number) => {
                                    const breakWhiteSpace = (cell && cell.length > 150) ? "break-spaces" : "";
                                    return <Td key={idx} whiteSpace={breakWhiteSpace}>
                                        {cell || "Null"}
                                    </Td>
                                }
                                )}
                        </Tr>
                    })}
                </Tbody>
            </Table>
        </TableContainer>
    );
};
