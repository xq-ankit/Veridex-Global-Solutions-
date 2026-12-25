import { useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle, LoaderCircle } from "lucide-react";

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY 

// Accepts 10-digit Indian mobile numbers starting 6–9, optionally prefixed by +91 or 0.
// Spaces and hyphens are allowed as visual separators, then removed before validation.
function isValidIndianPhone(value) {
  const normalized = value.replace(/[\s-]/g, "");
  return /^(?:\+91|0)?[6-9]\d{9}$/.test(normalized);
}

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [feedback, setFeedback] = useState("");

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    if (status !== "idle") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Enter a valid email address.";
    if (!isValidIndianPhone(values.phone)) next.phone = "Enter a valid 10-digit Indian mobile number (optionally +91 or 0).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    if (!ACCESS_KEY) {
      setStatus("error");
      setFeedback("The contact form is not configured yet. Please contact the website administrator.");
      return;
    }

    setStatus("loading");
    setFeedback("");
    const formData = new FormData();
    formData.append("access_key", ACCESS_KEY);
    formData.append("name", values.name.trim());
    formData.append("email", values.email.trim());
    formData.append("phone", values.phone.trim());
    formData.append("subject", "New enquiry — Veridex Global Solutions");
    formData.append("from_name", "Veridex Global Solutions Website");
    formData.append("botcheck", "");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Unable to submit your enquiry.");
      setStatus("success");
      setFeedback("Thank you. Your details have been submitted successfully.");
      setValues({ name: "", email: "", phone: "" });
      setErrors({});
    } catch (error) {
      setStatus("error");
      setFeedback(error.message || "Something went wrong. Please try again.");
    }
  };

  if (status === "success") return <div className="form-success" role="status" aria-live="polite"><CheckCircle2 size={34} /><span className="eyebrow">Message received</span><h3>Thank you.</h3><p>Your message has been submitted. The Veridex team will be in touch.</p></div>;

  return (
    <>
      <div className="form-heading"><span>START A CONVERSATION</span><span className="form-dot" /></div>
      <h3>Send an enquiry</h3><p className="form-intro">Share your contact details and our team can get in touch.</p>
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-grid">
        <label className="field">
          <span>Name <b>*</b></span>
          <input name="name" value={values.name} onChange={update} placeholder="Your full name" autoComplete="name" aria-invalid={!!errors.name} />
          {errors.name && <small className="field-error">{errors.name}</small>}
        </label>
        <label className="field">
          <span>Email ID <b>*</b></span>
          <input name="email" type="email" value={values.email} onChange={update} placeholder="you@company.com" autoComplete="email" aria-invalid={!!errors.email} />
          {errors.email && <small className="field-error">{errors.email}</small>}
        </label>
        <label className="field field-wide">
          <span>Phone Number <b>*</b></span>
          <input name="phone" type="tel" inputMode="tel" value={values.phone} onChange={update} placeholder="+91 98765 43210" autoComplete="tel" aria-invalid={!!errors.phone} />
          <small className={errors.phone ? "field-error" : "field-hint"}>{errors.phone || "Indian mobile number · 10 digits, with optional +91 or 0 prefix"}</small>
        </label>
      </div>

      {/* EDIT HERE: The hidden botcheck field is a honeypot for basic spam filtering. */}
      <input className="honeypot" type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <button className="button button-primary submit-button" type="submit" disabled={status === "loading"}>
        {status === "loading" ? <><LoaderCircle size={17} className="spin" /> Sending…</> : <>Submit enquiry <ArrowUpRight size={17} /></>}
      </button>
      {feedback && (
        <p className={`form-feedback ${status}`} role="status">
          {status === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          {feedback}
        </p>
      )}
      <p className="form-privacy">Your details will only be used to respond to your enquiry.</p>
    </form>
    </>
  );
}
