import { TableProps } from "@chakra-ui/react";

export interface DataTableProps_t extends TableProps {
    dataHeader: string[];
    dataBody: any;
    formatRow: Function;
    highlightRow: number;
}
