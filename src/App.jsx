import { useState, useEffect } from "react";
import { ThemeProvider } from "styled-components";
import styled from "styled-components";
import { theme } from "./styles/theme";

import Navbar from "./components/layout/Navbar";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import Contact from "./components/contact/Contact";
import ProjectsPage from "./pages/ProjectsPage";
import Hero from "./components/hero/Hero";
import Education from "./components/education/Education";
import Footer from "./components/layout/Footer";

function App() {
    const [page, setPage] = useState("home");
    const [activeSection, setActiveSection] = useState("home"); // ⭐ 추가

    useEffect(() => {
        const sections = ["home", "about", "education", "projects", "skills", "contact"];

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                threshold: 0.4,
            }
        );

        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <ThemeProvider theme={theme}>
            <Navbar setPage={setPage} activeSection={activeSection} /> {/* ⭐ 전달 */}

            <Wrapper>
                {page === "home" && (
                    <>
                        <div id="home"> {/* ⭐ 추가 */}
                            <Hero />
                        </div>

                        <div id="about">
                            <About />
                        </div>

                        <div id="education">
                            <Education />
                        </div>

                        <div id="projects">
                            <Projects />
                        </div>

                        <div id="skills">
                            <Skills />
                        </div>

                        <div id="contact">
                            <Contact />
                            <Footer />
                        </div>
                    </>
                )}

                {page === "projects" && <ProjectsPage />}
            </Wrapper>
        </ThemeProvider>
    );
}

export default App;

/* 🔥 유지 */
const Wrapper = styled.div`
    width: 100%;
    padding: 0 160px;
    box-sizing: border-box;

    @media (max-width: 1200px) {
        padding: 0 80px;
    }

    @media (max-width: 768px) {
        padding: 0 20px;
    }
`;