
export interface NavItem {
    label: string
    subLabel?: string
    children?: Array<NavItem>
    href?: string
    target?: string
}

export interface NavProps_t {
    navItems: NavItem[]
    sticky?: boolean;
}