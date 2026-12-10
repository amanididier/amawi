import { useState, type FormEvent } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { EMAIL } from "./Reveal";

const TOPICS = ["Business collaboration", "Software development", "Product partnership", "General inquiry", "Something else"];
type Status = "idle" | "sending" | "sent" | "error";

export function validateContact(v: { name: string; email: string; topic: string; message: string }) {
  const e: Record<string, string> = {};
  if (v.name.trim().length < 2) e["name"] = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e["email"] = "Please enter a valid email address.";
  if (!v.topic) e["topic"] = "Please choose a topic.";
  if (v.message.trim().length < 10) e["message"] = "Your message should be at least 10 characters.";
  return e;
}

const field = "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errMsg, setErrMsg] = useState("");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const v = { name: String(fd.get("name") ?? ""), email: String(fd.get("email") ?? ""), organization: String(fd.get("organization") ?? ""), topic: String(fd.get("topic") ?? ""), message: String(fd.get("message") ?? "") };
    if (fd.get("_honey")) return;
    const e = validateContact(v);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...v, _subject: `Amawi website: ${v.topic} — ${v.name}`, _replyto: v.email, _template: "table" }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || "The message could not be delivered.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent")
    return (
      <div role="status" className="flex h-full flex-col items-start justify-center rounded-3xl bg-sun-soft p-10">
        <CheckCircle2 className="h-10 w-10 text-primary" />
        <h3 className="mt-4 font-serif text-4xl">Message received.</h3>
        <p className="mt-2 text-muted-foreground">Thank you for reaching out. Our team will reply to you by email soon.</p>
        <button onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-primary underline-offset-4 hover:underline">Send another message</button>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-border bg-background p-6 sm:p-10">
      <h3 className="font-serif text-4xl">Start a conversation.</h3>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <F label="Your name" err={errors["name"]}><input name="name" autoComplete="name" className={field} /></F>
        <F label="Your email" err={errors["email"]}><input name="email" type="email" autoComplete="email" className={field} /></F>
        <F label="Organization (optional)"><input name="organization" autoComplete="organization" className={field} /></F>
        <F label="What would you like to discuss?" err={errors["topic"]}>
          <select name="topic" defaultValue="" className={field}>
            <option value="" disabled>Choose a topic</option>
            {TOPICS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </F>
        <F label="Your message" err={errors["message"]} wide><textarea name="message" rows={5} className={field} /></F>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-5 rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
          Your message was not sent: {errMsg} Please try again, or email us directly at <a className="font-semibold underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      )}
      <button disabled={status === "sending"} className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition hover:bg-deep disabled:opacity-70">
        {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" />Sending…</> : "Send your message ↗"}
      </button>
    </form>
  );
}

function F({ label, err, children, wide }: { label: string; err?: string | undefined; children: React.ReactNode; wide?: boolean }) {
  return (
    <label className={`block text-sm font-medium ${wide ? "sm:col-span-2" : ""}`}>
      {label}
      {children}
      {err && <span className="mt-1 block text-xs text-destructive">{err}</span>}
    </label>
  );
}
