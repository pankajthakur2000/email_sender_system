import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import axios from "axios";

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background:
      "linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #020617 100%)",
    padding: "24px",
    fontFamily:
      '-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif',
  },
  card: {
    width: "100%",
    maxWidth: "640px",
    backgroundColor: "rgba(15,23,42,0.96)",
    borderRadius: "18px",
    padding: "28px 28px 24px",
    boxShadow:
      "0 24px 60px rgba(15,23,42,0.95), 0 0 0 1px rgba(148,163,184,0.18)",
    color: "#e5e7eb",
  },
  header: {
    marginBottom: "20px",
  },
  title: {
    fontSize: "22px",
    fontWeight: 600,
    color: "#f9fafb",
    margin: 0,
  },
  subtitle: {
    marginTop: "8px",
    fontSize: "13px",
    color: "#9ca3af",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    marginTop: "6px",
  },
  row: {
    display: "flex",
    gap: "10px",
  },
  rowItem: {
    flex: 1,
  },
  label: {
    display: "block",
    fontSize: "12px",
    fontWeight: 500,
    marginBottom: "4px",
    color: "#d1d5db",
  },
  input: {
    width: "100%",
    padding: "8px 10px",
    borderRadius: "8px",
    border: "1px solid rgba(75,85,99,0.9)",
    backgroundColor: "rgba(15,23,42,0.9)",
    color: "#e5e7eb",
    fontSize: "13px",
    outline: "none",
  },
  textarea: {
    width: "100%",
    minHeight: "110px",
    padding: "9px 10px",
    borderRadius: "10px",
    border: "1px solid rgba(75,85,99,0.9)",
    backgroundColor: "rgba(15,23,42,0.9)",
    color: "#e5e7eb",
    fontSize: "13px",
    resize: "vertical",
    outline: "none",
  },
  fileInput: {
    fontSize: "12px",
    color: "#d1d5db",
  },
  hint: {
    marginTop: "2px",
    fontSize: "11px",
    color: "#6b7280",
  },
  buttonRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "4px",
  },
  button: {
    padding: "9px 18px",
    borderRadius: "999px",
    border: "none",
    background:
      "linear-gradient(135deg, #22c55e 0%, #16a34a 40%, #15803d 100%)",
    color: "#f9fafb",
    fontWeight: 600,
    fontSize: "13px",
    cursor: "pointer",
    boxShadow: "0 12px 30px rgba(34,197,94,0.35)",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
  buttonDisabled: {
    opacity: 0.6,
    cursor: "default",
    boxShadow: "none",
  },
  status: {
    fontSize: "11px",
    color: "#9ca3af",
  },
  messageBase: {
    marginTop: "16px",
    padding: "10px 11px",
    borderRadius: "10px",
    fontSize: "12px",
  },
  messageSuccess: {
    backgroundColor: "rgba(22,163,74,0.12)",
    border: "1px solid rgba(34,197,94,0.55)",
    color: "#bbf7d0",
  },
  messageError: {
    backgroundColor: "rgba(239,68,68,0.12)",
    border: "1px solid rgba(248,113,113,0.65)",
    color: "#fecaca",
  },
};

function EmailForm() {
  const [form, setForm] = useState({
    to: "",
    cc: "",
    bcc: "",
    subject: "",
    body: "",
  });

  const [files, setFiles] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsError(false);

    if (!form.to.trim() || !form.subject.trim() || !form.body.trim()) {
      setIsError(true);
      setMessage("To, Subject, and Message are required.");
      return;
    }

    const data = new FormData();

    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    if (files) {
      Array.from(files).forEach((f) => {
        data.append("attachments", f);
      });
    }

    setIsSubmitting(true);

    try {
      const res = await axios.post(
        "http://localhost:3000/api/email/send",
        data
      );

      setIsError(false);
      setMessage(res.data.message || "Email sent successfully.");
    } catch (error) {
      const apiMessage = error.response?.data?.message;
      const validationDetails = error.response?.data?.details;

      setIsError(true);

      if (Array.isArray(validationDetails) && validationDetails.length > 0) {
        setMessage(`${apiMessage}: ${validationDetails.join(", ")}`);
      } else {
        setMessage(apiMessage || "Email failed. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const messageStyle = {
    ...styles.messageBase,
    ...(isError ? styles.messageError : styles.messageSuccess),
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Send an email</h1>
          <p style={styles.subtitle}>
            Enter recipients, add a subject and message, attach files, then
            send.
          </p>
        </div>

        <form style={styles.form} onSubmit={handleSubmit}>
          <div>
            <label style={styles.label} htmlFor="to">
              To (comma separated)
            </label>
            <input
              id="to"
              name="to"
              placeholder="alice@example.com, bob@example.com"
              style={styles.input}
              onChange={handleChange}
            />
          </div>

          <div style={styles.row}>
            <div style={styles.rowItem}>
              <label style={styles.label} htmlFor="cc">
                CC
              </label>
              <input
                id="cc"
                name="cc"
                placeholder="Optional"
                style={styles.input}
                onChange={handleChange}
              />
            </div>
            <div style={styles.rowItem}>
              <label style={styles.label} htmlFor="bcc">
                BCC
              </label>
              <input
                id="bcc"
                name="bcc"
                placeholder="Optional"
                style={styles.input}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label style={styles.label} htmlFor="subject">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              placeholder="Subject"
              style={styles.input}
              onChange={handleChange}
            />
          </div>

          <div>
            <label style={styles.label} htmlFor="body">
              Message
            </label>
            <textarea
              id="body"
              name="body"
              placeholder="Write your message here..."
              style={styles.textarea}
              onChange={handleChange}
            />
          </div>

          <div>
            <label style={styles.label} htmlFor="attachments">
              Attachments
            </label>
            <input
              id="attachments"
              type="file"
              multiple
              style={styles.fileInput}
              onChange={(e) => setFiles(e.target.files)}
            />
            <p style={styles.hint}>
              Up to 5 MB per file. Allowed types: PDF, JPG, PNG.
            </p>
          </div>

          <div style={styles.buttonRow}>
            <span style={styles.status}>
              {isSubmitting ? "Sending..." : "Ready to send"}
            </span>
            <button
              type="submit"
              style={{
                ...styles.button,
                ...(isSubmitting ? styles.buttonDisabled : {}),
              }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send email"}
            </button>
          </div>
        </form>

        {message && <div style={messageStyle}>{message}</div>}
      </div>
    </div>
  );
}

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <EmailForm />
    </React.StrictMode>
  );
}

export default EmailForm;