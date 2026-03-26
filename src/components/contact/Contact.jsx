import styled from "styled-components";
import emailjs from "@emailjs/browser";

/* ===== 전체 ===== */
const Title = styled.h2`
    font-size: 36px;
    font-weight: 700;
    color: #C8FF7A;
    margin-bottom: 40px;
`;

/* ===== 폼 ===== */
const Form = styled.form`
    width: 100%;       /* ⭐ container 기준 꽉 채움 */

    display: flex;
    flex-direction: column;
    gap: 20px;
`;

const InputBase = `
  width: 100%;
  padding: 14px 16px;

  box-sizing: border-box;   /* ⭐⭐⭐ 핵심 */

  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.1);

  background: rgba(255,255,255,0.05);
  color: white;

  font-size: 14px;

  outline: none;
  transition: 0.3s;

  &:focus {
    border-color: #C8FF7A;
    box-shadow: 0 0 0 2px rgba(200,255,122,0.2);
  }
`;

/* ===== input ===== */
const Input = styled.input`
    ${InputBase}
`;

/* ===== textarea ===== */
const TextArea = styled.textarea`
    ${InputBase}
    min-height: 150px;
    resize: none;
`;


const Button = styled.button`
    width: 100%;
    box-sizing: border-box;   /* ⭐ 추가 */

    margin-top: 10px;
    padding: 14px;

    background: #C8FF7A;
    color: #0f172a;

    border: none;
    border-radius: 12px;

    font-size: 16px;
    font-weight: 600;

    cursor: pointer;
    transition: 0.3s;

    &:hover {
        background: #b6e96a;
        transform: translateY(-2px);
    }
`;

function Contact() {
    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            "service_qfhff0v",
            "template_dcgqlzp",
            e.target,
            "QJ_nqboihSNldJ0W2"
        )
            .then(() => {
                alert("메일 전송 완료! 🎉");
                e.target.reset();
            })
            .catch((error) => {
                console.error(error);
                alert("메일 전송 실패 😢");
            });
    };

    return (
        <section className="section">
            <div className="container">

                <Title>Contact</Title>

                <Form onSubmit={sendEmail}>
                    <Input type="text" name="name" placeholder="이름" required/>
                    <Input type="email" name="email" placeholder="이메일" required/>
                    <TextArea name="message" placeholder="메시지" required/>
                    <Button type="submit">보내기</Button>
                </Form>

            </div>
        </section>
    );
}

export default Contact;