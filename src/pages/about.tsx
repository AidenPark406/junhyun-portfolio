import { NextSeo } from "next-seo";

import AboutHero from "@/components/about-hero";
import ExperienceShowcaseList from "@/components/experience/experience-showcase-list";
import { EXPERIENCE } from "@/data/experience";
import { EDUCATION } from "@/data/education";
import { HONORS } from "@/data/honors";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function About() {
  return (
    <>
      <NextSeo
        title="About Junhyun Park | CS Student @ University of Michigan ('28)"
        description="Learn more about Junhyun Park (Aiden) — University of Michigan B.S.E. Computer Science student ('28), AWS Certified Cloud Practitioner, researcher, rhythm-game hardware lead, and playtester."
        canonical={`${siteMetadata.siteUrl}/about`}
        openGraph={{
          url: `${siteMetadata.siteUrl}/about`,
          title: "About Junhyun Park - Software, AI & Gameplay Engineering",
          description:
            "University of Michigan Computer Science student ('28) with experience in ML research, rhythm-game hardware, web development, and playtesting.",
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
              "Junhyun Park portfolio, University of Michigan Computer Science, Software Engineer, Gameplay Engineer, C++, Python, AWS Certified Cloud Practitioner, CyberPatriot, Pioneer Research Program",
          },
        ]}
      />
      <AboutHero />
      <ExperienceShowcaseList title="Experience" details={EXPERIENCE} />
      <ExperienceShowcaseList title="Education" details={EDUCATION} />
      <ExperienceShowcaseList title="Honors & Patents" details={HONORS} />
    </>
  );
}
