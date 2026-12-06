import { useEffect, useState } from 'react';
import { Box, IconButton, Link, Tooltip } from '@chakra-ui/react';
import { CloseIcon } from '@chakra-ui/icons';
import { BiLogoWhatsapp } from 'react-icons/bi';
import { routes } from '../data/path';

export interface WhatsAppCommunityPopupProps {
  /** Invite URL for the WhatsApp community. */
  href?: string;
  /** Vertical scroll offset (in px) after which the floating icon pops up. */
  scrollThreshold?: number;
  /** Accessible label and tooltip text. */
  label?: string;
}

/**
 * Scroll-triggered, dismissible WhatsApp community icon docked on the bottom-right.
 * Hidden while at the top of the page, reveals once scrolled past `scrollThreshold`,
 * and stays dismissed once the user clicks the close button.
 */
export function WhatsAppCommunityPopup({
  href = routes.whatsappCommunity,
  scrollThreshold = 260,
  label = 'Join SwaDharma Spandana WhatsApp Community',
}: WhatsAppCommunityPopupProps) {
  const [isPastThreshold, setIsPastThreshold] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isDismissed || typeof window === 'undefined') return;

    let frameId: number | null = null;

    const syncScrollVisibility = () => {
      const nextVisible = window.scrollY >= scrollThreshold;
      setIsPastThreshold((prev) => (prev === nextVisible ? prev : nextVisible));
    };

    const handleScroll = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        syncScrollVisibility();
      });
    };

    syncScrollVisibility();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [isDismissed, scrollThreshold]);

  if (isDismissed) {
    return null;
  }

  const isVisible = isPastThreshold;

  return (
    <Box
      position="fixed"
      right={{ base: '16px', md: '24px' }}
      bottom={{ base: '20px', md: '28px' }}
      zIndex={40}
      opacity={isVisible ? 1 : 0}
      visibility={isVisible ? 'visible' : 'hidden'}
      transform={
        isVisible ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(0, 14px, 0) scale(0.92)'
      }
      pointerEvents={isVisible ? 'auto' : 'none'}
      transition="opacity 0.25s ease, transform 0.25s ease, visibility 0.25s ease"
      aria-hidden={!isVisible}
      sx={{
        '@media (prefers-reduced-motion: reduce)': {
          transition: 'none',
          transform: 'none',
        },
      }}
    >
      <Box position="relative" display="inline-flex">
        <Tooltip hasArrow placement="left" label={label} isDisabled={!isVisible}>
          <Link
            href={href}
            isExternal
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            tabIndex={isVisible ? 0 : -1}
            display="inline-flex"
            alignItems="center"
            justifyContent="center"
            w={{ base: '48px', md: '52px' }}
            h={{ base: '48px', md: '52px' }}
            borderRadius="full"
            bg="#25D366"
            border="2px solid #ffffff"
            boxShadow="0 10px 24px -6px rgba(12, 36, 22, 0.42)"
            transition="background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease"
            sx={{
              '&&': { color: '#ffffff' },
              '&&:hover': {
                color: '#ffffff',
                textDecoration: 'none',
              },
              '@media (prefers-reduced-motion: reduce)': {
                transition: 'none',
                transform: 'none',
              },
            }}
            _hover={{
              bg: '#1ebe5d',
              transform: 'scale(1.06)',
              boxShadow: '0 14px 28px -6px rgba(12, 36, 22, 0.5)',
            }}
            _focusVisible={{
              outline: '3px solid #f6a23c',
              outlineOffset: '2px',
            }}
          >
            <BiLogoWhatsapp size={28} color="#ffffff" aria-hidden="true" />
          </Link>
        </Tooltip>

        <IconButton
          type="button"
          aria-label="Close WhatsApp community prompt"
          icon={<CloseIcon boxSize="8px" />}
          tabIndex={isVisible ? 0 : -1}
          onClick={() => setIsDismissed(true)}
          position="absolute"
          top="-6px"
          right="-6px"
          w="22px"
          h="22px"
          minW="22px"
          borderRadius="full"
          bg="#14200f"
          color="#ffffff"
          border="1.5px solid #ffffff"
          boxShadow="0 2px 6px rgba(0, 0, 0, 0.28)"
          sx={{
            '@media (prefers-reduced-motion: reduce)': {
              transition: 'none',
              transform: 'none',
            },
          }}
          _hover={{
            bg: '#6a0b0b',
            transform: 'scale(1.1)',
          }}
          _active={{
            bg: '#6a0b0b',
          }}
          _focusVisible={{
            outline: '3px solid #f6a23c',
            outlineOffset: '2px',
          }}
        />
      </Box>
    </Box>
  );
}
export default WhatsAppCommunityPopup;
