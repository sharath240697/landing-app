import { Box, Flex, Grid, Heading, Link, Text, Tooltip } from '@chakra-ui/react';
import { PhoneIcon } from '@chakra-ui/icons';
import { BiLogoGmail, BiLogoInstagram, BiLogoLinkedin } from 'react-icons/bi';
import { ImLocation } from 'react-icons/im';

export const DEFAULT_LANDING_BASE_URL = 'https://swadharmaspandana-f3017.web.app';

const EXTERNAL_LINKS = {
  maps: 'https://maps.app.goo.gl/zP2EjdVD1PYP3NEq8',
  instagram: 'https://www.instagram.com/swadharmaspandana/',
  linkedin: 'https://linkedin.com/company/swadharma-spandana/',
};

export interface AboutUsFooterProps {
  /** Base URL for landing-app routes. Defaults to live site; pass "" inside landing-app for relative routing. */
  landingBaseUrl?: string;
}

export function AboutUsFooter({ landingBaseUrl = DEFAULT_LANDING_BASE_URL }: AboutUsFooterProps) {
  const base = landingBaseUrl.replace(/\/$/, '');
  const routes = {
    root: `${base}/`,
    blog: `${base}/blog`,
    vision: `${base}/#vision`,
    mission: `${base}/#mission`,
    learn: `${base}/learn`,
    library: `${base}/learn/library`,
  };

  return (
    <Box as="footer" className="nandi-footer">
      <Box className="wrap">
        <Grid
          templateColumns={{ base: '1fr', md: '1.15fr 0.85fr 1fr' }}
          gap={{ base: 6, md: 10 }}
          alignItems="start"
        >
          {/* About US */}
          <Box>
            <Heading
              as="a"
              href={routes.root}
              className="nandi-footer-heading"
              fontSize={{ base: '24px', md: '26px' }}
              color="#ffffff"
              display="inline-block"
              mb={2}
            >
              About US
            </Heading>
            <Text fontSize="15px" color="#e6ede2" mb={5}>
              A Community prioritizing human wellbeing in its truest essence.
            </Text>

            <Box
              as="a"
              href={routes.blog}
              className="nandi-footer-heading"
              fontSize="20px"
              color="#ffffff"
              display="inline-block"
              mb={1}
            >
              Blog
            </Box>
            <Text fontSize="15px" color="#e6ede2" maxW="30rem" mb={2}>
              We realise the power of words when directed with the intent,{' '}
              <Link href={routes.blog} color="#8fc46f" fontWeight="700">
                read about us!
              </Link>
            </Text>

            <Flex alignItems="center" gap={2} fontSize="22px" color="#ffffff" pt={1}>
              <Link
                href={EXTERNAL_LINKS.linkedin}
                isExternal
                className="nandi-social-link"
                aria-label="SwaDharma Spandana on LinkedIn"
                color="#ffffff"
              >
                <BiLogoLinkedin />
              </Link>
              <Text as="span" color="rgba(255, 255, 255, 0.7)" fontSize="18px" mb={0}>
                |
              </Text>
              <Link
                href={EXTERNAL_LINKS.instagram}
                isExternal
                className="nandi-social-link"
                aria-label="SwaDharma Spandana on Instagram"
                color="#ffffff"
              >
                <BiLogoInstagram />
              </Link>
            </Flex>
          </Box>

          {/* Explore Our */}
          <Box>
            <Heading
              as="h3"
              className="nandi-footer-heading"
              fontSize={{ base: '24px', md: '26px' }}
              color="#ffffff"
              mb={4}
            >
              Explore Our
            </Heading>
            <Grid templateColumns="repeat(2, minmax(0, 1fr))" rowGap={2} columnGap={6} fontSize="15px">
              <Link href={routes.vision} color="#8fc46f" fontWeight="600">
                Vision
              </Link>
              <Link href={routes.mission} color="#8fc46f" fontWeight="600">
                Mission
              </Link>
              <Link href={routes.learn} color="#8fc46f" fontWeight="600" lineHeight="1.35">
                Learning
                <br />
                Opportunities
              </Link>
              <Link href={routes.library} color="#8fc46f" fontWeight="600">
                Library
              </Link>
            </Grid>
          </Box>

          {/* Let's Meet & Mingle */}
          <Box id="contactUs">
            <Heading
              as="h3"
              className="nandi-footer-heading"
              fontSize={{ base: '24px', md: '26px' }}
              color="#ffffff"
              mb={4}
            >
              Let&apos;s Meet &amp; Mingle
            </Heading>

            <Flex alignItems="flex-start" gap={2} mb={3} fontSize="15px">
              <Box pt="3px" color="#ffffff" flexShrink={0}>
                <ImLocation />
              </Box>
              <Tooltip
                hasArrow
                label="near Karnataka bank HMT Layout Bengaluru 560073, Karnataka"
              >
                <Link
                  href={EXTERNAL_LINKS.maps}
                  isExternal
                  color="#8fc46f"
                  fontWeight="600"
                >
                  #92 Spandanalayam 6th A cross Suvarna nagar,
                  <Box as="span" display={{ base: 'inline', md: 'none' }}>
                    <br />
                    near Karnataka bank HMT Layout
                    <br />
                    Bengaluru 560073, Karnataka
                  </Box>
                </Link>
              </Tooltip>
            </Flex>

            <Flex alignItems="center" gap={2} mb={1} fontSize="15px" color="#eef3ea">
              <PhoneIcon boxSize="14px" />
              <Text as="span" mb={0}>
                +91 9986216387
              </Text>
            </Flex>

            <Flex alignItems="center" gap={2} fontSize="15px" color="#eef3ea">
              <BiLogoGmail />
              <Text as="span" mb={0}>
                swadharmaspandana@gmail.com
              </Text>
            </Flex>
          </Box>
        </Grid>

        <hr />

        <p className="nandi-footer-note">
          SwaDharma Spandana Foundation. We are not here because we want to seek, we are here
          because we want to share our fulfillment.
        </p>
      </Box>
    </Box>
  );
}
