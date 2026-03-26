import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";

function Hero() {
    return (
        <section id="home" className="section">   {/* ⭐ 변경 */}
            <div className="container"> {/* ⭐ 추가 */}

                <h2 className="section-title">Home</h2> {/* ⭐ 추가 */}

                <div className="hero-container">

                    <div className="hero-left">
                        <img src="/images/id_photo.jpg" alt="profile" />
                    </div>

                    <div className="hero-right">
                        <h1>진가연</h1>
                        <h2>Fullstack Developer</h2>
                        <p>
                            프론트엔드와 백엔드를 모두 경험하며
                            서비스의 전체 흐름을 이해하는 개발자입니다.
                        </p>

                        <div className="hero-info">
                            <div>
                                <FontAwesomeIcon icon={faPhone} className="icon" />
                                010 - 5570 - 3246
                            </div>
                        </div>

                        <div className="hero-info">
                            <div>
                                <FontAwesomeIcon icon={faEnvelope} className="icon" />
                                jingayeon6162@gmail.com
                            </div>
                        </div>

                        <div className="hero-info">
                            <div>
                                <FontAwesomeIcon icon={faGithub} className="icon" />
                                <a href="https://github.com/yeon059" target="_blank">
                                    github.com/yeon059
                                </a>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default Hero;