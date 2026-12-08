import { useRef, useState } from "react";
import { sendForm } from "emailjs-com";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);

  const swal = withReactContent(Swal);
  const form = useRef();

  const validateForm = () => {
    if (username.length === 0 || email.length === 0 || message.length === 0) {
      setError("Please fill in all fields.");
      return false;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return false;
    }

    setError(null);
    return true;
  };

  const resetForm = () => {
    setUsername("");
    setEmail("");
    setMessage("");
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setSubmitted(true);
      sendForm(
        "service_297zu1l",
        "template_2bhvxue",
        form.current,
        "4fMjQYsjvD3C6szxI"
      )
        .then(() => {
          setSubmitted(false);
          resetForm();
          swal.fire({
            title: "Message sent successfully!",
            icon: "success",
            timer: 2000,
            showConfirmButton: false,
          });
        })
        .catch((err) => {
          setSubmitted(false);
          swal.fire({
            title: "Message not sent",
            icon: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          console.log("Error occured", err);
        });
    }
  };

  return (
    <main className="page contact-sect">
      <div className="title-sect reveal">
        <span className="about-line" aria-hidden="true" />
        <h1 className="about-title">Contact Me</h1>
      </div>
      <p className="section-lead reveal delay-1">
        Tell me about a role, a collaboration, or just say hello — I’ll do my
        best to get back to you.
      </p>

      <div className="contact-container reveal delay-2">
        <form className="form-section" ref={form} onSubmit={onSubmit} noValidate>
          {error && <p className="form-error">{error}</p>}

          <div className="field-container">
            <label className="form-label" htmlFor="user_name">
              Name
            </label>
            <input
              id="user_name"
              className="form-inp"
              name="user_name"
              onChange={(e) => setUsername(e.target.value)}
              value={username}
              placeholder="Your name"
              type="text"
              autoComplete="name"
            />
          </div>

          <div className="field-container">
            <label className="form-label" htmlFor="user_email">
              Email
            </label>
            <input
              id="user_email"
              className="form-inp"
              name="user_email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              placeholder="you@example.com"
              type="email"
              autoComplete="email"
            />
          </div>

          <div className="field-container">
            <label className="form-label" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              className="form-inp"
              name="message"
              onChange={(e) => setMessage(e.target.value)}
              value={message}
              placeholder="Drop a message..."
              cols="30"
              rows="8"
            />
          </div>

          <button className="home-btn beige-btn" type="submit" disabled={submitted}>
            {submitted && (
              <span
                className="spinner-border spinner-border-sm"
                role="status"
                aria-hidden="true"
              />
            )}
            <span>{submitted ? "Sending..." : "Send message"}</span>
          </button>
        </form>

        <aside className="extras-section">
          <h3>Lagos, Nigeria</h3>
          <p>
            Open to remote fullstack roles and freelance collaborations with
            thoughtful teams.
          </p>
          <div className="contact-links">
            <a href="tel:+2348099877707" className="tele-text">
              <i className="fa-solid fa-phone" aria-hidden="true" />
              +234 809 987 7707
            </a>
            <a className="email-text" href="mailto:aweoluwabambi@gmail.com">
              <i className="fa-solid fa-envelope" aria-hidden="true" />
              aweoluwabambi@gmail.com
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Contact;
