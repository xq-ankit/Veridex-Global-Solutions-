import { useState } from "react";
import { ArrowUpRight, AlertCircle, CheckCircle2, LoaderCircle } from "lucide-react";

// EDIT HERE: Set VITE_WEB3FORMS_CAREERS_ACCESS_KEY in .env.local when a separate
// Web3Forms key is available. This must remain distinct from the Contact form key.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_CAREERS_ACCESS_KEY;

const initialValues = { name: "", email: "", phone: "", education: "", speed: "", accuracy: "", experience: "", coverNote: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^(?:\+91|0)?[6-9]\d{9}$/;

export default function CareersForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const update = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    if (status === "error") { setStatus("idle"); setFeedback(""); }
  };
  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!emailPattern.test(values.email.trim())) next.email = "Enter a valid email address.";
    if (!phonePattern.test(values.phone.replace(/[\s-]/g, ""))) next.phone = "Enter a valid Indian mobile number.";
    if (!values.education.trim()) next.education = "Please enter your highest education.";
    if (!Number.isFinite(Number(values.speed)) || Number(values.speed) < 30) next.speed = "Minimum typing speed is 30 WPM.";
    if (!Number.isFinite(Number(values.accuracy)) || Number(values.accuracy) < 85 || Number(values.accuracy) > 100) next.accuracy = "Accuracy must be between 85% and 100%.";
    if (!values.experience.trim()) next.experience = "Please describe your relevant experience.";
    if (!values.coverNote.trim()) next.coverNote = "Please add a short cover note.";
    setErrors(next);
    if (Object.keys(next).length) return;
    if (!ACCESS_KEY) { setStatus("error"); setFeedback("Applications are not configured yet. Please try again later."); return; }
    setStatus("loading"); setFeedback("");
    const data = new FormData();
    data.append("access_key", ACCESS_KEY);
    Object.entries(values).forEach(([key, value]) => data.append(key, value.trim()));
    data.append("subject", "Career application — Veridex Global Solutions");
    data.append("from_name", "Veridex Global Solutions Careers");
    data.append("botcheck", "");
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data, headers: { Accept: "application/json" } });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Unable to submit your application.");
      setStatus("success");
    } catch (error) { setStatus("error"); setFeedback(error.message || "Something went wrong. Please try again."); }
  };

  if (status === "success") return <div className="form-success" role="status" aria-live="polite"><CheckCircle2 size={34} /><span className="eyebrow">Application received</span><h3>Thank you.</h3><p>Your application has been submitted successfully. We appreciate your interest in Veridex.</p></div>;
  const textField = (name, label, placeholder, type = "text", hint = "") => <label className="field"><span>{label} <b>*</b></span><input name={name} type={type} value={values[name]} onChange={update} placeholder={placeholder} aria-invalid={!!errors[name]} />{(errors[name] || hint) && <small className={errors[name] ? "field-error" : "field-hint"}>{errors[name] || hint}</small>}</label>;
  return <><div className="form-heading"><span>APPLICATION FORM</span><span className="form-dot" /></div><h3>Apply to Veridex</h3><p className="form-intro">Complete the fields below to submit your application.</p><form className="contact-form career-form" onSubmit={submit} noValidate>
    <div className="form-grid">
      {textField("name", "Full name", "Your full name", "text")}
      {textField("email", "Email address", "you@example.com", "email")}
      {textField("phone", "Phone number", "+91 98765 43210", "tel")}
      {textField("education", "Highest education", "e.g. 12th pass")}
      {textField("speed", "Typing speed (WPM)", "At least 30", "number", "Minimum 30 WPM")}
      {textField("accuracy", "Typing accuracy (%)", "At least 85", "number", "Minimum 85%")}
      {textField("experience", "Relevant experience", "Briefly describe your experience")}
      <label className="field field-wide"><span>Short cover note <b>*</b></span><textarea name="coverNote" value={values.coverNote} onChange={update} rows="4" placeholder="Tell us briefly why you are interested in this role." aria-invalid={!!errors.coverNote} />{errors.coverNote && <small className="field-error">{errors.coverNote}</small>}</label>
    </div>
    <input className="honeypot" type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" aria-hidden="true" />
    <button className="button button-primary submit-button" type="submit" disabled={status === "loading"}>{status === "loading" ? <><LoaderCircle size={17} className="spin" /> Submitting…</> : <>Submit application <ArrowUpRight size={17} /></>}</button>
    {feedback && <p className="form-feedback error" role="alert"><AlertCircle size={18} />{feedback}</p>}
    <p className="form-privacy">Your application details will be used for recruitment purposes.</p>
  </form></>;
}
