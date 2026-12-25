import Head from "next/head";

import { NextSeo } from "next-seo";

import LandingHero from "@/components/landing-hero";
import SkillsShowcase from "@/components/skills/skills-showcase";
import ProjectShowcase from "@/components/projects/project-showcase";
import { PROJECT_SHOWCASE } from "@/data/projects";
import { SKILLS_DATA } from "@/data/skills";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Home() {
  return (
    <>
      <NextSeo
        title="Junhyun Park | Computer Science @ University of Michigan ('28)"
        description="Portfolio of Junhyun Park (Aiden) — Computer Science student at the University of Michigan ('28) focused on software and gameplay engineering: C/C++, Python, rhythm-game hardware, playtesting, and ML research."
        canonical={siteMetadata.siteUrl}
        openGraph={{
          url: siteMetadata.siteUrl,
          title: "Junhyun Park - Software & Gameplay Engineering",
          description:
            "Explore the portfolio of Junhyun Park (Aiden), a Computer Science student at the University of Michigan ('28) working on software and gameplay engineering.",
          images: [
            {
              url: `${siteMetadata.siteUrl}${siteMetadata.twitterImage}`,
              alt: "Junhyun Park - Portfolio Image",
            },
          ],
          siteName: siteMetadata.siteName,
          type: "website",
        }}
        twitter={{
          cardType: "summary_large_image",
        }}
        additionalMetaTags={[
          {
            property: "keywords",
            content:
              "Junhyun Park, Aiden Park, University of Michigan, Computer Science, Software Engineer, Gameplay Engineer, C++, Python, Verilog, Machine Learning, Riichi Mahjong, Rhythm Game Club, Playtesting, Portfolio",
          },
        ]}
      />
      <Head>
        {siteMetadata.googleSiteVerification && (
          <meta
            name="google-site-verification"
            content={siteMetadata.googleSiteVerification}
          />
        )}
      </Head>
      <LandingHero />
      <SkillsShowcase skills={SKILLS_DATA} />
      <ProjectShowcase projects={PROJECT_SHOWCASE} />
    </>
  );
}
