import { useMemo } from "react";
import styles from "../styles/Home.module.css";

const features = [
  {
    title: "Metaverse-native experiences",
    description:
      "Craft living, breathing environments that react to wallet activity, quest completions, and community achievements in real time.",
  },
  {
    title: "Immersive token visualisation",
    description:
      "Display NFTs, POAPs, and dynamic assets as volumetric sculptures that visitors can orbit, inspect, and unlock with their on-chain identity.",
  },
  {
    title: "Modular world-building",
    description:
      "Snap together pre-built scenes, physics-enabled components, and responsive UI overlays to tell your project story in full 3D depth.",
  },
];

const experiences = [
  {
    label: "Spatial audio lounges",
    detail:
      "Host token-gated conversations that feel like stepping inside your community's imagination, complete with reactive lighting and subtle ambience.",
  },
  {
    label: "On-chain data nebula",
    detail:
      "Watch live contract events swirl through the cosmos as color-coded particles that pulse with each transaction and contribution.",
  },
  {
    label: "Collectible launch pads",
    detail:
      "Drop limited series artifacts that unfold from the hero cube and invite collectors to explore unlockable lore in three dimensions.",
  },
];

export default function Home() {
  const starField = useMemo(
    () =>
      Array.from({ length: 54 }, (_, index) => {
        const x = (index * 37) % 100;
        const y = (index * 73) % 100;
        const size = ((index * 19) % 4) + 2;
        const duration = ((index * 13) % 14) + 12;
        const delay = -(((index * 17) % 90) / 10);
        const blur = ((index * 11) % 4) * 0.6;
        return { x, y, size, duration, delay, blur };
      }),
    []
  );

  return (
    <div className={styles.page}>
      <div className={styles.starfield} aria-hidden="true">
        {starField.map((star, index) => (
          <span
            key={`star-${index}`}
            className={styles.star}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
              filter: `blur(${star.blur}px)`,
            }}
          />
        ))}
      </div>

      <nav className={styles.navbar}>
        <div className={styles.brand}>Orbit Labs</div>
        <div className={styles.navLinks}>
          <a href="#vision">Vision</a>
          <a href="#features">Features</a>
          <a href="#experiences">Experiences</a>
        </div>
        <a className={styles.ctaNav} href="#launch">
          Launch a world
        </a>
      </nav>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.preamble}>The future of immersive web3</p>
            <h1>
              Build cinematic 3D destinations for your community, powered by
              on-chain magic.
            </h1>
            <p className={styles.lead}>
              Orbit Labs blends spatial storytelling with decentralized
              ownership. Deploy responsive environments, token-gated adventures,
              and data-driven art installations in minutes.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryAction} href="#launch">
                Start crafting
              </a>
              <a className={styles.secondaryAction} href="#vision">
                Explore the vision
              </a>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.scene}>
              <div className={styles.cube}>
                <div className={`${styles.face} ${styles.front}`}>Create</div>
                <div className={`${styles.face} ${styles.back}`}>Launch</div>
                <div className={`${styles.face} ${styles.left}`}>Engage</div>
                <div className={`${styles.face} ${styles.right}`}>Evolve</div>
                <div className={`${styles.face} ${styles.top}`}>Connect</div>
                <div className={`${styles.face} ${styles.bottom}`}>Scale</div>
              </div>
              <div className={styles.orbits}>
                <span className={`${styles.ring} ${styles.ringOne}`} />
                <span className={`${styles.ring} ${styles.ringTwo}`} />
                <span className={`${styles.ring} ${styles.ringThree}`} />
              </div>
              <div className={styles.pulse} />
            </div>
          </div>
        </section>

        <section id="vision" className={styles.vision}>
          <h2>Design with depth and intention</h2>
          <p>
            Every interaction inside Orbit Worlds lives in three dimensions.
            Blend collectible reveals with narrative-driven pathways and craft a
            destination your holders never want to leave.
          </p>
        </section>

        <section id="features" className={styles.features}>
          {features.map((feature) => (
            <article key={feature.title} className={styles.featureCard}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </section>

        <section id="experiences" className={styles.experiences}>
          <div className={styles.experiencesCopy}>
            <h2>Experiences that orbit your brand</h2>
            <p>
              Curate immersive flows that respond to your community&apos;s energy.
              Our layered rendering engine keeps performance smooth across
              devices while preserving the drama of a full 3D scene.
            </p>
          </div>
          <div className={styles.experiencesList}>
            {experiences.map((experience) => (
              <div key={experience.label} className={styles.experienceItem}>
                <h3>{experience.label}</h3>
                <p>{experience.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="launch" className={styles.launch}>
          <div className={styles.launchInner}>
            <h2>Launch your immersive world today</h2>
            <p>
              Drop us into your roadmap and we&apos;ll help translate your smart
              contracts into unforgettable destinations. Bring art, lore, and
              community rituals together in one spatial hub.
            </p>
            <div className={styles.launchActions}>
              <a className={styles.primaryAction} href="mailto:hello@orbitlabs.xyz">
                Book a holographic demo
              </a>
              <a className={styles.secondaryAction} href="#experiences">
                View case studies
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>
          Crafted in the metaverse • Built with love for explorers, storytellers,
          and dreamers.
        </p>
        <div className={styles.footerLinks}>
          <a href="#vision">Vision</a>
          <a href="#features">Features</a>
          <a href="#launch">Launch</a>
        </div>
      </footer>
    </div>
  );
}
