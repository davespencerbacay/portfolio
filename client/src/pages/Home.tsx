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
import Projects from "../sections/home/Projects";
import WorkProcess from "../sections/home/WorkProcess";
import ProjectList from "./Projects";
import Marquee from "react-fast-marquee";
import { useLocation } from "react-router-dom";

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

            <Projects />
            <Divider />

            <Contact />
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
          <ProjectList />
        </Box>
      </Container>
    </React.Fragment>
  );
};

export default Home;
