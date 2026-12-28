import React from "react";
import Navbar from "./components/Navbar";
import MainBody from "./components/home/MainBody";
import WorkExperience from "./components/home/jobs";
import Publication from "./components/home/pub";
import Project from "./components/home/Project";
import AboutMe from "./components/home/AboutMe";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a className="skip" href="#workexperience">Skip to experience</a>
      <Navbar />
      <main>
        <MainBody />
        <WorkExperience />
        <Publication />
        <Project />
        <AboutMe />
      </main>
      <Footer />
    </>
  );
}
