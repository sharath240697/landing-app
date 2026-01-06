
export default interface ElevatedSideImageCardProps_t {
    img: any;
    imgAlt: string;
    title: string;
    subtitle: string;
    shortContent: React.ReactNode;
    content?: string;
    hoverTitle?: string;
    className?: string;
    modelContent?: React.ReactNode
    onClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void | undefined
}

