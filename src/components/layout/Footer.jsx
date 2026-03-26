import styled from "styled-components";

const Foot = styled.footer`
    margin-top: 80px;
    padding: 40px 0;

    text-align: center;

    border-top: 1px solid rgba(255,255,255,0.08);

    color: #94a3b8;
    font-size: 14px;
`;

const Text = styled.div`
    margin-bottom: 10px;
`;

const Links = styled.div`
    display: flex;
    justify-content: center;
    gap: 20px;

    a {
        color: #94a3b8;
        text-decoration: none;
        transition: 0.2s;
    }

    a:hover {
        color: #C8FF7A;
    }
`;

function Footer() {
    return (
        <Foot>
            <Text>
                © 2026 진가연 | Fullstack Developer
            </Text>

            <Links>
                <a href="mailto:jingayeon6162@gmail.com">Email</a>
                <a href="https://github.com/yeon059" target="_blank">
                    GitHub
                </a>
            </Links>
        </Foot>
    );
}

export default Footer;