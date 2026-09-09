export interface NavItem_t {
    label: string
    subLabel?: string
    children?: Array<NavItem_t>
    href?: string
    target?: string
}

export interface NavItems_t {
    navItems: Array<NavItem_t>
}

export interface NavProps_t extends NavItems_t{
    sticky?: boolean;
    maxWidth: string
    logoUrl: string
    classes?: cssClasses
}

export interface cssClasses {
    name: string
}