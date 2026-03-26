function About() {
    return (
        <section className="section">
            <div className="container">

                <h2 className="section-title">About Me</h2>

                <div className="about-box">

                    <p className="about-title">
                        “소통하는 개발자”
                    </p>

                    <p className="about-desc">
                        단순히 코드를 작성하는 것을 넘어,
                        <span className="highlight"> 소통과 협업</span>을 통해 함께 성장하는 개발자를 지향합니다.
                        <br /><br />
                        팀 프로젝트 경험을 통해 의견 조율과 협력의 가치를 배웠고,
                        <span className="highlight"> 성실함과 책임감</span>으로 맡은 일을 끝까지 완수하는 태도를 길렀습니다.
                        <br /><br />
                        앞으로도 <span className="highlight"> 새로운 기술을 배우고</span> 팀과 함께 성장하며,
                        조직의 목표 달성에 기여하는 개발자로 성장하고 싶습니다.
                    </p>

                    <div className="about-buttons">
                        <a href="/resume.pdf" download>
                            <button className="btn-outline">이력서 다운로드</button>
                        </a>

                        <a href="/jgy_portfolio.pdf" download>
                            <button className="btn-fill">포트폴리오 다운로드</button>
                        </a>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default About;