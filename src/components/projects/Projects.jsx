import { useState, useEffect, useRef } from "react";
import { projects } from "../../data/projects";
import styled from "styled-components";

/* 🔥 유튜브 변환 */
function getYoutubeEmbedUrl(url) {
    if (!url) return "";

    if (url.includes("watch?v=")) {
        return url.replace("watch?v=", "embed/");
    }

    if (url.includes("youtu.be/")) {
        const id = url.split("youtu.be/")[1];
        return `https://www.youtube.com/embed/${id}`;
    }

    return url;
}

/* ================= 스타일 ================= */

/* 전체 */
const Container = styled.section`
    padding: 100px 0;
`;

const Inner = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
`;

const TitleMain = styled.h2`
    font-size: 36px;
    font-weight: 700;
    color: #C8FF7A;
    margin-bottom: 40px;
`;

/* 슬라이더 */
const SliderWrap = styled.div`
    position: relative;
`;

const Slider = styled.div`
    display: flex;
    gap: 24px;
    transition: 0.4s ease;
`;

const SlideItem = styled.div`
    min-width: 240px;
    flex-shrink: 0;
`;

/* 카드 */
const Card = styled.div`
    position: relative;
    border-radius: 20px;
    overflow: hidden;
    cursor: pointer;

    transition: 0.4s ease;

    &:hover {
        transform: translateY(-10px) scale(1.03);
    }

    &:hover div {
        opacity: 1;
    }
`;

const Image = styled.img`
  width: 100%;
  height: 320px;
  object-fit: cover;
`;

/* 오버레이 */
const OverlayInfo = styled.div`
    position: absolute;
    inset: 0; /* ⭐ 이거로 교체 (핵심) */

    padding: 20px;

    background: rgba(0,0,0,0.7); /* ⭐ 가독성 개선 */

    color: white;

    opacity: 0;
    transition: 0.3s;

    display: flex;
    flex-direction: column;
    justify-content: flex-end; /* ⭐ 아래 정렬 */
    
`;

const Title = styled.h3`
    margin-bottom: 6px;
    font-size: 18px;
    font-weight: 700;

    text-shadow: 0 2px 8px rgba(0,0,0,0.8); /* ⭐ 핵심 */
`;

const Desc = styled.p`
  font-size: 13px;
  color: #cbd5f5;
`;

/* 화살표 */
const Arrow = styled.button`
    position: absolute;
    top: 50%;
    transform: translateY(-50%);

    border: none;
    background: rgba(255,255,255,0.1);
    color: white;

    width: 44px;
    height: 44px;
    border-radius: 50%;

    cursor: pointer;
    backdrop-filter: blur(10px);

    &:hover {
        background: rgba(255,255,255,0.2);
    }
`;

const Left = styled(Arrow)`
    left: -50px;
`;

const Right = styled(Arrow)`
    right: -50px;
`;

/* 모달 */
const Overlay = styled.div`
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.7);

    display: flex;
    justify-content: center;
    align-items: center;

    z-index: 999;
`;

const ModalBox = styled.div`
    width: 600px;
    max-height: 80vh;
    overflow-y: auto;

    background: #111827;
    color: white;

    border-radius: 20px;
    padding: 30px;
    position: relative;

    box-shadow: 0 30px 80px rgba(0,0,0,0.6);
`;

const CloseBtn = styled.button`
    position: absolute;
    top: 15px;
    right: 20px;

    border: none;
    background: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
`;

const Section = styled.div`
    margin-top: 20px;
`;

const TechWrap = styled.div`
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
`;

const Tech = styled.span`
    padding: 6px 12px;
    background: rgba(255,255,255,0.1);
    border-radius: 8px;
    font-size: 12px;
`;

const Link = styled.a`
    display: block;       /* ⭐ 핵심 */
    margin-top: 10px;
    color: #C8FF7A;
    text-decoration: none;

    &:hover {
        text-decoration: underline;
    }
`;

/* ================= 컴포넌트 ================= */

function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);
    const [index, setIndex] = useState(0);
    const [visibleCount, setVisibleCount] = useState(3);
    const sliderRef = useRef(null);

    /* 반응형 */
    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;

            if (width < 600) setVisibleCount(1);
            else if (width < 900) setVisibleCount(2);
            else if (width < 1200) setVisibleCount(3);
            else setVisibleCount(4);
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const ITEM_WIDTH = 240 + 24;

    const canSlide = projects.length > visibleCount;

    const isEnd = () => {
        if (!sliderRef.current) return false;

        const slider = sliderRef.current;
        const container = slider.parentElement;

        return (
            slider.scrollWidth - container.clientWidth <=
            index * ITEM_WIDTH + 5
        );
    };

    return (
        <Container>
            <Inner>

                <TitleMain>Project</TitleMain>

                <SliderWrap>

                    {/* 왼쪽 */}
                    {canSlide && index > 0 && (
                        <Left onClick={() => setIndex((prev) => Math.max(prev - 1, 0))}>
                            {"<"}
                        </Left>
                    )}

                    {/* 오른쪽 */}
                    {canSlide && !isEnd() && (
                        <Right onClick={() => setIndex((prev) => prev + 1)}>
                            {">"}
                        </Right>
                    )}

                    <div style={{ overflow: "hidden" }}>
                        <Slider
                            ref={sliderRef}
                            style={{
                                transform: `translateX(-${index * ITEM_WIDTH}px)`
                            }}
                        >
                            {projects.map((project) => (
                                <SlideItem key={project.title}>
                                    <Card onClick={() => setSelectedProject(project)}>
                                        <Image src={project.image} />

                                        <OverlayInfo>
                                            <Title>{project.title}</Title>
                                            <Desc>{project.desc}</Desc>
                                        </OverlayInfo>
                                    </Card>
                                </SlideItem>
                            ))}
                        </Slider>
                    </div>

                </SliderWrap>

            </Inner>

            {/* 🔥 모달 */}
            {selectedProject && (
                <Overlay onClick={() => setSelectedProject(null)}>
                    <ModalBox onClick={(e) => e.stopPropagation()}>
                        <CloseBtn onClick={() => setSelectedProject(null)}>✕</CloseBtn>

                        <h2>{selectedProject.title}</h2>
                        <p>{selectedProject.desc}</p>

                        <Section>
                            <strong>📅 기간:</strong> {selectedProject.period}
                        </Section>

                        <Section>
                            <strong>🛠 기술:</strong>

                            <TechWrap style={{ marginTop: "10px" }}>
                                {selectedProject.tech?.map((t) => (
                                    <Tech key={t}>{t}</Tech>
                                ))}
                            </TechWrap>
                        </Section>

                        <Section>
                            <strong>✨ 주요 기능:</strong>
                            <ul>
                                {selectedProject.features?.map((f) => (
                                    <li key={f}>{f}</li>
                                ))}
                            </ul>
                        </Section>

                        {selectedProject.github && (
                            <Link href={selectedProject.github} target="_blank">
                                🔗 GitHub
                            </Link>
                        )}

                        {selectedProject.live && (
                            <Link href={selectedProject.live} target="_blank">
                                🌐 Live Site
                            </Link>
                        )}

                        {selectedProject.youtube && (
                            <div style={{ marginTop: "15px" }}>
                                <iframe
                                    width="100%"
                                    height="250"
                                    src={getYoutubeEmbedUrl(selectedProject.youtube)}
                                    title="YouTube video"
                                    frameBorder="0"
                                    allowFullScreen
                                />
                            </div>
                        )}
                    </ModalBox>
                </Overlay>
            )}
        </Container>
    );
}

export default Projects;