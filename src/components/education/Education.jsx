function Education() {
    return (
        <section className="section">
            <div className="container">

                <h2 className="section-title">Education</h2>

                <div className="education-list">

                    {/* 학력 */}
                    <div className="card education-card">
                        <div className="education-left">
                            <p>경원고등학교 졸업</p>
                            <p>부산 외국어대학교 졸업</p>
                            <span>베트남어과 (주전공), 컴퓨터 공학과 (복수 전공)</span>
                        </div>
                        <div className="education-right">
                            <p>2017.03 ~ 2019.12</p>
                            <p>2020.03 ~ 2025.02</p>
                        </div>
                    </div>

                    {/* 학원 */}
                    <div className="card education-card">
                        <div className="education-left">
                            <p>코딩 학원</p>
                            <span>• C · C++ 과정 / JAVA 과정 / Python 과정 수료</span>
                            <span>• 자료구조 및 기초 알고리즘 학습</span>
                        </div>
                        <div className="education-right">
                            <p>2023.01 ~ 2024.07</p>
                        </div>
                    </div>

                    {/* 국비 */}
                    <div className="card education-card">
                        <div className="education-left">
                            <p>부산 IT 교육 센터</p>
                            <span>[K 디지털] 실무 프로젝트 기반 풀스택 개발자 양성</span>
                        </div>
                        <div className="education-right">
                            <p>2025.04 ~ 2025.10</p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default Education;