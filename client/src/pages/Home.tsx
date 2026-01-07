import { Box, Container, Grid } from "@mui/material";

import React, { useEffect } from "react";

// components
import Divider from "../components/Divider";

// sections
import AboutMe from "../sections/home/AboutMe";
import Services from "../sections/home/Services";
import Connect from "../sections/home/Connect";
import Tools from "../sections/home/Tools";
import Contact from "../sections/home/Contact";
import WorkProcess from "../sections/home/WorkProcess";
import Marquee from "react-fast-marquee";
import { useLocation } from "react-router-dom";
import TitleTag from "../components/TitleTag";
import ContentCard from "../components/ContentCard";
import projects from "../data/projects.json";

const stripMarkdown = (md: string): string => {
  // Remove HTML tags
  let text = md.replace(/<[^>]+>/g, "");
  // Remove Markdown headings, emphasis, code, links, lists
  text = text
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*|__/g, "")
    .replace(/\*|_/g, "")
    .replace(/`{1,3}[^`]*`{1,3}/g, "")
    .replace(/!\[[^\]]*\]\([^\)]*\)/g, "")
    .replace(/\[[^\]]*\]\([^\)]*\)/g, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "");
  return text.trim();
};

const Projects: React.FC = () => {
  const resolveImage = (src: string | undefined): string => {
    if (!src) return "";
    if (/^(https?:|data:|blob:)/i.test(src)) return src;
    let p = src;
    if (!/\.(png|jpe?g|gif|webp|svg)$/i.test(p)) p += ".png";
    // JSON paths are relative to data folder; adjust for this file location (pages/)
    p = p.replace("../../assets/", "../assets/");
    try {
      return new URL(p, import.meta.url).href;
    } catch {
      return "";
    }
  };
  return (
    <Container>
      <TitleTag
        variant="center"
        title="Projects"
        description="Showcase of my recent work and creations"
      />

      <Grid container spacing={2} columns={12}>
        {projects.map((proj, index) => {
          const rawThumb =
            proj.images?.[0]?.thumbnail || proj.images?.[0]?.original || "";
          const thumb = resolveImage(rawThumb);
          const preview = stripMarkdown(proj.description);
          const badge = (proj as { badge?: string }).badge;
          return (
            <Grid key={proj.title} size={{ sm: 12, md: 4 }}>
              <ContentCard
                title={proj.title}
                description={preview}
                link={`/projects/${index + 1}`}
                thumbnail={thumb}
                badge={badge}
              />
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
};

const Home: React.FC = () => {
  const location = useLocation();
  const isHashLink = location.hash === "#projects";

  useEffect(() => {
    if (isHashLink) {
      const target = document.getElementById("projects");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [isHashLink]);

  return (
    <React.Fragment>
      <Container>
        <Grid container spacing={2} columns={12}>
          <Grid size={{ xs: 12, md: 4 }}>
            <AboutMe />
            <Divider />

            <Services />
            <Divider />

            {/* <Projects /> */}
            {/* <Divider /> */}

            {/* <Contact /> */}
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Tools />
            <Divider />
            <Connect />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <WorkProcess />
          </Grid>
        </Grid>
      </Container>

      <Box marginBlock={10} sx={{ ml: "calc(50% - 50vw)" }}>
        <Marquee pauseOnHover gradient gradientWidth={60} speed={40} autoFill>
          {(() => {
            const items = [
              "Information Technology",
              "Certified Full Stack Web Developer",
              "STI College Dasmarinas",
            ];
            const classes = [
              "marquee-text marquee-text--blue",
              "marquee-text marquee-text--green",
              "marquee-text marquee-text--purple",
              "marquee-text marquee-text--yellow",
              "marquee-text marquee-text--red",
            ];
            return items.map((text, idx) => (
              <span
                key={idx}
                className={classes[idx % classes.length]}
                style={{ marginInline: 24 }}
              >
                {text}
              </span>
            ));
          })()}
        </Marquee>
      </Box>

      <Container>
        <Box marginBlock={10} id="projects">
          <Projects />
        </Box>
      </Container>
    </React.Fragment>
  );
};

export default Home;
