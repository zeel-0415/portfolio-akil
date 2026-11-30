import { useEffect, useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import styles from "./Contact.module.css";

const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined,
};

const isConfigured = Boolean(emailConfig.serviceId && emailConfig.templateId && emailConfig.publicKey);

if (emailConfig.publicKey) {
  emailjs.init({
    publicKey: emailConfig.publicKey,
    blockHeadless: true,
    limitRate: { id: "portfolio-contact", throttle: 10_000 },
  });
}

type FormFields = {
  from_name: string;
  email: string;
  subject: string;
  message: string;
};

type SubmitStatus = { kind: "idle" | "success" | "error"; message: string };

const emptyFields: FormFields = { from_name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [fields, setFields] = useState<FormFields>(emptyFields);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>({ kind: "idle", message: "" });

  useEffect(() => {
    const applyBrief = (message: string) => {
      setFields((current) => ({
        ...current,
        subject: "Architecture discussion",
        message,
      }));
    };

    try {
      const storedBrief = window.sessionStorage.getItem("architectureBrief");
      if (storedBrief) {
        applyBrief(storedBrief);
        window.sessionStorage.removeItem("architectureBrief");
      }
    } catch {
      // The live custom event below still works when session storage is unavailable.
    }

    const handleArchitectureBrief = (event: Event) => {
      const detail = (event as CustomEvent<{ message?: string }>).detail;
      if (detail?.message) applyBrief(detail.message);
    };

    window.addEventListener("architecture:discuss", handleArchitectureBrief);
    return () => window.removeEventListener("architecture:discuss", handleArchitectureBrief);
  }, []);

  const updateField = (field: keyof FormFields, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
    if (status.kind !== "idle") setStatus({ kind: "idle", message: "" });
  };

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form || loading) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    if (String(formData.get("website") ?? "").trim()) {
      setStatus({ kind: "success", message: "Thanks—your message has been received." });
      return;
    }

    if (!isConfigured) {
      setStatus({
        kind: "error",
        message: "The form is temporarily unavailable. Please email me directly instead.",
      });
      return;
    }

    const normalized = {
      from_name: fields.from_name.trim(),
      email: fields.email.trim(),
      subject: fields.subject.trim(),
      message: fields.message.trim(),
    };

    if (Object.values(normalized).some((value) => !value)) {
      setStatus({ kind: "error", message: "Please complete every field before sending." });
      return;
    }

    setFields(normalized);
    setLoading(true);
    setStatus({ kind: "idle", message: "" });

    try {
      await emailjs.sendForm(emailConfig.serviceId!, emailConfig.templateId!, form, {
        publicKey: emailConfig.publicKey!,
        blockHeadless: true,
        limitRate: { id: "portfolio-contact", throttle: 10_000 },
      });
      setFields(emptyFields);
      form.reset();
      setStatus({ kind: "success", message: "Message sent. I’ll reply as soon as I can." });
    } catch {
      setStatus({
        kind: "error",
        message: "I couldn’t send that message. Please wait a moment or email me directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Start a conversation</p>
          <h2 id="contact-title">Have a product or role in mind?</h2>
          <p>
            I&apos;m open to full-stack opportunities and thoughtful product work involving Laravel, React,
            integrations, and production problem-solving.
          </p>
          <div className={styles.directLinks}>
            <a href="mailto:mulaniakil154@gmail.com">
              <span>Email</span>
              mulaniakil154@gmail.com
            </a>
            <a href="tel:+919920292530">
              <span>Phone</span>
              +91 99202 92530
            </a>
            <span className={styles.location}>
              <small>Location</small>
              Mumbai, India
            </span>
          </div>
        </div>

        <form ref={formRef} onSubmit={sendEmail} className={styles.form}>
          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                name="from_name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={80}
                value={fields.from_name}
                onChange={(event) => updateField("from_name", event.target.value)}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                required
                maxLength={254}
                value={fields.email}
                onChange={(event) => updateField("email", event.target.value)}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              required
              minLength={3}
              maxLength={120}
              value={fields.subject}
              onChange={(event) => updateField("subject", event.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={7}
              required
              minLength={10}
              maxLength={2000}
              value={fields.message}
              onChange={(event) => updateField("message", event.target.value)}
            />
            <small>{fields.message.length}/2000</small>
          </div>

          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          <div className={styles.submitRow}>
            <button type="submit" disabled={loading}>
              {loading ? "Sending…" : "Send message"} <span aria-hidden="true">↗</span>
            </button>
            <p className={styles.privacy}>Your details are used only to reply. Delivery is handled by EmailJS.</p>
          </div>

          <p
            className={`${styles.status} ${status.kind === "error" ? styles.error : styles.success}`}
            role="status"
            aria-live="polite"
          >
            {status.message}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
