import { ReactNode, useRef } from 'react';
import { Box, Flex, Grid } from '@chakra-ui/react';
import { AboutUsFooter } from './AboutUsFooter';
import { BendCard } from './BendCard';
import { DawnPanorama } from './DawnPanorama';
import { HeritageQuiz } from './HeritageQuiz';
import { DISCUSSION_CARDS, HERO_FACTS, HISTORICAL_BENDS, NAV_ITEMS } from './nandiData';
import { useClimbingRoad } from './useClimbingRoad';
import './nandiHills.css';

export interface NandiHillsPageProps {
  /** Optional custom footer slot (e.g. landing-app's <ResponsiveFooter />). Defaults to <AboutUsFooter />. */
  footerSlot?: ReactNode;
  /** Set false if wrapped inside landing-app's layout that already renders its own footer. */
  showFooter?: boolean;
  /** Base URL for landing-app links in AboutUsFooter. Defaults to live site; pass "" for relative routing inside landing-app. */
  landingBaseUrl?: string;
}

export function NandiHillsPage({
  footerSlot,
  showFooter = true,
  landingBaseUrl,
}: NandiHillsPageProps) {
  const climbRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const peakRef = useRef<HTMLDivElement>(null);
  const donePathRef = useRef<SVGPathElement>(null);

  const { geometry, recalculateRoad } = useClimbingRoad(
    climbRef,
    footRef,
    peakRef,
    donePathRef,
  );

  return (
    <Box className="nandi-page">
      {/* Hero */}
      <Box as="header" className="hero">
        <Box className="wrap">
          <Flex className="brand">
            <span className="np">A not-for-profit initiative</span>
          </Flex>

          <Grid className="head">
            <h1>
              Nandi Hills: <span>a bigger beginning</span>
            </h1>
            <Box>
              <p className="lede">
                Rivers are born on this hill. Its temples have stood for over a thousand years. Walk
                up through its story, oldest layer first, then test what you learned.
              </p>
              <Flex className="cta">
                <a className="b1" href="#story">
                  Climb the timeline
                </a>
                <a className="b2" href="#quiz">
                  Take the quiz
                </a>
              </Flex>
            </Box>
          </Grid>

          <DawnPanorama />

          <dl className="facts">
            {HERO_FACTS.map((fact) => (
              <div key={fact.value}>
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </Box>
      </Box>

      {/* Section Navigation */}
      <nav className="scroll" aria-label="Sections">
        {NAV_ITEMS.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>

      <main>
        {/* Historical Timeline + Animated Climbing Road */}
        <Box as="section" className="band" id="story">
          <Box className="wrap">
            <h2>The hairpin bends of time</h2>
            <p className="intro">
              The road up Nandi Hills climbs through hairpin bends. Here, each bend is a chapter of
              the hill&apos;s story, starting at the foot with its oldest known past and reaching
              the summit with today. At each milestone, guess before you open the answer.
            </p>

            <Box className="climb" id="climb" ref={climbRef}>
              <svg className="road" id="road" aria-hidden="true" viewBox={geometry.viewBox}>
                <path className="edge" d={geometry.pathD} />
                <path className="base" d={geometry.pathD} />
                <path className="dash" d={geometry.pathD} />
                <path ref={donePathRef} className="done" d={geometry.pathD} />
              </svg>

              <Box className="post top" id="foot" ref={footRef}>
                <span>Foothills: the climb begins</span>
              </Box>

              <ol className="eras" id="eras">
                {HISTORICAL_BENDS.map((bend) => (
                  <BendCard key={bend.id} bend={bend} onLayoutChange={recalculateRoad} />
                ))}
              </ol>

              <Box className="post bottom" id="peak" ref={peakRef}>
                <span>Summit, 1,478 m: the view ahead is ours</span>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Heritage Quiz */}
        <HeritageQuiz />

        {/* Discussion */}
        <Box as="section" className="band" id="discuss">
          <Box className="wrap">
            <h2>The Forgotten Civilisations of Nandi Hills</h2>
            <Grid className="two">
              {DISCUSSION_CARDS.map((card) => (
                <Box key={card.id} className="box">
                  <h3>{card.title}</h3>
                  <p>
                    <b>{card.prompt}</b>
                  </p>
                  {card.bulletPoints ? (
                    <ul>
                      {card.bulletPoints.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                  {card.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <p className="take">{card.takeaway}</p>
                </Box>
              ))}
            </Grid>
          </Box>
        </Box>

        {/* Join Us */}
        <Box as="section" className="band join" id="join">
          <Box className="wrap">
            <h2>This is only the beginning</h2>
            <p>
              Nandi Hills is becoming a regular part of our life together. Just 20 minutes from its
              foothills, our farm is taking root. What starts on this hill will reach the soil, the
              village, our children and the way we live.
            </p>
            <p>
              Ask us to add you to the <b>Nandi Hills – Bigger Beginning</b> community to hear about
              the next gathering.
            </p>
            <p className="motto">Not to teach, not to preach, to reach out to Life as a Life.</p>
          </Box>
        </Box>
      </main>

      {showFooter ? (footerSlot ?? <AboutUsFooter landingBaseUrl={landingBaseUrl} />) : null}
    </Box>
  );
}

export default NandiHillsPage;
