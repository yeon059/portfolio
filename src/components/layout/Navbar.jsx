import styled from "styled-components";

const Nav = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 999;

    display: flex;
    gap: 40px;
    align-items: center;

    padding: 18px 60px;

    /* ⭐ 핵심 디자인 */
    background: rgba(15, 23, 42, 0.85);
    backdrop-filter: blur(12px);

    border-bottom: 1px solid rgba(255,255,255,0.06);

    box-shadow: 0 8px 30px rgba(0,0,0,0.3);

    transition: 0.3s;
`;

const Menu = styled.button`
    background: none;
    border: none;
    font-size: 16px;
    cursor: pointer;

    color: ${({ $active }) =>
            $active ? "#C8FF7A" : "#94a3b8"};

    font-weight: 500;
    position: relative;

    transition: 0.3s;

    &:hover {
        color: #C8FF7A;
    }

    /* ⭐ 밑줄 애니메이션 */
    &::after {
        content: "";
        position: absolute;
        bottom: -6px;
        left: 0;
        width: ${({ $active }) => ($active ? "100%" : "0%")};
        height: 2px;
        background: #C8FF7A;
        transition: 0.3s;
    }

    &:hover::after {
        width: 100%;
    }
`;

function Navbar({ setPage, activeSection }) {

    const moveTo = (id) => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <Nav>
            <Menu $active={activeSection === "home"} onClick={() => moveTo("home")}>
                Home
            </Menu>

            <Menu $active={activeSection === "about"} onClick={() => moveTo("about")}>
                About Me
            </Menu>

            <Menu $active={activeSection === "education"} onClick={() => moveTo("education")}>
                Education
            </Menu>

            <Menu $active={activeSection === "projects"} onClick={() => moveTo("projects")}>
                Project
            </Menu>

            <Menu $active={activeSection === "skills"} onClick={() => moveTo("skills")}>
                Skills
            </Menu>

            <Menu $active={activeSection === "contact"} onClick={() => moveTo("contact")}>
                Contact
            </Menu>
        </Nav>
    );
}
export default Navbar;