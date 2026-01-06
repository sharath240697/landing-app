import { Box, Tooltip } from '@chakra-ui/react'
import { NavigatableIconProps_t } from './NavigatableIconTypes';

export default function NavigatableIcon({ icon: Icon, color, href, label,
    m = '0.5rem', size = 30, onClick
}: NavigatableIconProps_t) {
    return (
        <Tooltip label={label}>
            <Box m={m}
                as='a'
                target="_blank"
                href={href}
                onClick={onClick}
            >
                <Icon size={size} style={{ color }} />
            </Box>
        </Tooltip>
    )
}