import { IconType } from 'react-icons';
export interface NavigatableIconProps_t {
    icon: IconType,
    color: string,
    href: string,
    label: string,
    onClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void,
    m?: string
    size?: number
}