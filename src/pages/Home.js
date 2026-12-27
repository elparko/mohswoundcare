import { Link } from 'react-router-dom';
import { Cite, Cited, Box, useTitle } from '../components/Page';
import {
  AlertIcon,
  ArrowRightIcon,
  BookIcon,
  DailyLifeIcon,
  InfoIcon,
  OpenWoundDiagram,
  PhoneIcon,
  PillIcon,
  SkinGraftDiagram,
  StaplesDiagram,
  StitchesDiagram,
  SunIcon,
  TapeStripsDiagram,
} from '../components/Art';

const CLOSURES = [
  {
    to: '/stitches',
    name: 'Stitches',
    aka: 'Also called sutures (includes skin flaps)',
    desc: 'Thread holds the edges of the wound together. You may see small knots of blue or black thread.',
    Diagram: StitchesDiagram,
  },
  {
    to: '/tape-strips',
    name: 'Tape strips',
    aka: 'Also called Steri-Strips',
    desc: 'Thin strips of white paper tape lie across the wound. There may be stitches under the skin too.',
    Diagram: TapeStripsDiagram,
  },
  {
    to: '/staples',
    name: 'Staples',
    aka: 'Small metal clips',
    desc: 'Small metal staples hold the wound closed until your follow-up visit.',
    Diagram: StaplesDiagram,
  },
  {
    to: '/skin-graft',
    name: 'Skin graft',
    aka: 'Skin moved from another spot',
    desc: 'A patch of skin from another part of your body covers the wound. A padded dressing is often stitched on top.',
    Diagram: SkinGraftDiagram,
  },
  {
    to: '/open-wound',
    name: 'Left open to heal',
    aka: 'Also called second intention healing',
    desc: 'No stitches. The wound fills in and closes on its own over several weeks.',
    Diagram: OpenWoundDiagram,
  },
];

const TOPICS = [
  {
    to: '/warning-signs',
    name: 'Warning signs',
    desc: 'Infection, what is normal, and when to call.',
    Icon: AlertIcon,
    urgent: true,
  },
  {
    to: '/pain',
    name: 'Pain',
    desc: 'Which pain medicine to take, and how much is safe.',
    Icon: PillIcon,
  },
  {
    to: '/scars-and-sun',
    name: 'Scars and sun',
    desc: 'How scars change, and protecting your skin.',
    Icon: SunIcon,
  },
  {
    to: '/daily-life',
    name: 'Daily life',
    desc: 'Showering, exercise, sleep, eating, and smoking.',
    Icon: DailyLifeIcon,
  },
  {
    to: '/resources',
    name: 'Resources',
    desc: 'Trusted links from medical societies and U.S. agencies.',
    Icon: BookIcon,
  },
  {
    to: '/about',
    name: 'About this site',
    desc: 'Who wrote it, how sources are chosen, and privacy.',
    Icon: InfoIcon,
  },
];

export default function Home() {
  useTitle();
  return (
    <Cited>
      <div className="home-stack">
        <section className="hero-card" aria-labelledby="home-heading">
          <span className="hero-kicker">Plain-language Mohs aftercare</span>
          <h1 id="home-heading">Caring for your wound at home</h1>
          <p className="hero-lede">
            Calm, step-by-step instructions for patients and caregivers after Mohs surgery, with a cited medical source
            for every statement. If your surgeon told you something different, always follow your surgeon.
          </p>
          <div className="hero-actions">
            <Link to="/first-48-hours" className="action-card primary">
              <span className="action-body">
                <span className="action-eyebrow">Just had surgery? Start here</span>
                <span className="action-title">The first 48 hours &amp; bleeding steps</span>
                <span className="action-sub">First bandage, 20-minute pressure timer, medicines, and swelling.</span>
              </span>
              <ArrowRightIcon className="action-arrow" />
            </Link>
            <Link to="/warning-signs" className="action-card urgent">
              <span className="action-body">
                <span className="action-eyebrow">Worried about your wound?</span>
                <span className="action-title">Warning signs &amp; when to call</span>
                <span className="action-sub">What is normal, when to call your surgeon, and when to call 911.</span>
              </span>
              <ArrowRightIcon className="action-arrow" />
            </Link>
          </div>
        </section>

        <section aria-labelledby="wound-type" className="home-section">
          <h2 id="wound-type">How was your wound closed?</h2>
          <p className="section-intro">
            Choose the picture and description that match your wound. Not sure? Check the papers you got after surgery,
            or call your surgeon's office and ask.
          </p>
          <ul className="closure-grid">
            {CLOSURES.map(({ to, name, aka, desc, Diagram }) => (
              <li key={to}>
                <Link to={to} className="closure-card">
                  <span className="closure-art">
                    <Diagram />
                  </span>
                  <span className="name">{name}</span>
                  <span className="aka">{aka}</span>
                  <span className="desc">{desc}</span>
                  <span className="go">
                    <span>Read guide</span>
                    <ArrowRightIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="when-to-call" className="home-section">
          <h2 id="when-to-call">When to get help</h2>
          <div className="home-alerts">
            <Box kind="danger" title="Call 911 if" icon={<AlertIcon />} headingLevel={3}>
              <ul>
                <li>
                  Bleeding is heavy and firm pressure is not slowing it. Keep pressing while you call.
                  <Cite id="mp-bleeding" />
                </li>
                <li>
                  You feel dizzy or faint while bleeding.
                  <Cite id="mp-shock" />
                </li>
                <li>
                  Bleeding will not stop after two rounds of firm pressure for 20 minutes each, and you cannot reach
                  your surgeon.
                  <Cite id={['mp-bleeding', 'ummc-mohs', 'roswell-mohs']} />
                </li>
                <li>
                  You have trouble breathing, or you feel confused.
                  <Cite id={['mp-fever', 'cdc-sepsis-about']} />
                </li>
              </ul>
            </Box>
            <Box kind="warn" title="Call your surgeon's office today if" icon={<PhoneIcon />} headingLevel={3}>
              <ul>
                <li>
                  You have a fever of 100.4°F (38°C) or higher, or chills.
                  <Cite id={['dartmouth-mohs-handbook', 'mp-ssi']} />
                </li>
                <li>
                  Redness, swelling, or pain is spreading or getting worse after the first 2 days.
                  <Cite id={['mp-ssi', 'mp-wound-closed', 'firoz-2010', 'nebraska-mohs-aftercare']} />
                </li>
                <li>
                  Red streaks spread out from the wound.
                  <Cite id="mp-lymphangitis" />
                </li>
                <li>
                  Thick yellow, green, or tan fluid comes from the wound, or it smells bad.
                  <Cite id="mp-wound-closed" />
                </li>
              </ul>
            </Box>
          </div>
          <p>
            <Link to="/warning-signs" className="section-more-link">
              <span>All warning signs, and what is normal</span>
              <ArrowRightIcon />
            </Link>
          </p>
        </section>

        <section aria-labelledby="topics" className="home-section">
          <h2 id="topics">More recovery guides</h2>
          <ul className="topic-grid">
            {TOPICS.map(({ to, name, desc, Icon, urgent }) => (
              <li key={to}>
                <Link to={to} className="topic-card">
                  <span className="topic-head">
                    <span className={`topic-icon${urgent ? ' urgent' : ''}`}>
                      <Icon />
                    </span>
                    <span className="name">{name}</span>
                  </span>
                  <span className="desc">{desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Cited>
  );
}
