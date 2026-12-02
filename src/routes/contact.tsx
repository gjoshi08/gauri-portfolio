import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { BureauNav } from "@/Components/bureau-chrome";
import { ArrowLeft, CheckCircle2, Loader2, Mic } from "lucide-react";

const easeApple = [0.22, 1, 0.36, 1] as const;

/** Every intake is emailed here through FormSubmit (https://formsubmit.co). */
const INBOX = "gaurij2302@gmail.com";
const ENDPOINT = `https://formsubmit.co/ajax/${INBOX}`;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Let's Start,The Investigation. — Gauri Joshi" },
      { name: "description", content: "Submit a new UX investigation. The Bureau reviews every intake personally." },
      { property: "og:title", content: "Request Investigation — DIB" },
      { property: "og:description", content: "Whether you'd like to discuss an internship, collaborate on a product,talk about UX research, or simply exchange ideas, I'd love to hear from you." },
    ],
  }),
  component: Contact,
});

type Status = "idle" | "sending" | "sent" | "error";

function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState(`mailto:${INBOX}`);
  const navigate = useNavigate();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return; // bots fill the hidden field
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const name = get("name");
    const email = get("email");

    const body = `Name: ${name}\nOrganization: ${get("org") || "—"}\nEmail: ${email}\nTimeline: ${get("timeline") || "—"}\nOpportunity type: ${get("opportunity") || "—"}\n\n${get("brief")}`;
    setMailto(`mailto:${INBOX}?subject=${encodeURIComponent(`New investigation request from ${name}`)}&body=${encodeURIComponent(body)}`);
    setStatus("sending");

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New investigation request from ${name}`,
          _template: "table",
          _captcha: "false",
          _replyto: email,
          Name: name,
          Organization: get("org") || "—",
          Email: email,
          "Describe the mystery": get("brief"),
          "Ideal timeline": get("timeline") || "—",
          "Opportunity type": get("opportunity") || "—",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (res.ok && String(json.success) === "true") {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="ct-page texture-paper grain-fine">
      <BureauNav current="/contact" />
      <main className="ct-main mx-auto w-full max-w-6xl px-6">
        <section className="ct-grid">
          {/* left: the request */}
          <div className="ct-intro">
            <button
              onClick={() => navigate({ to: "/" })}
              className="group mb-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-paper/80 shadow-paper transition-all duration-300 hover:-translate-x-1 hover:bg-paper"
              aria-label="Back to Investigator Desk"
            >
              <ArrowLeft size={16} className="text-ink-soft transition-colors group-hover:text-wax" />
            </button>
            <div className="type-typewriter text-[11px] uppercase tracking-[0.35em] text-wax">Intake Form · DIB-07</div>
            <h1 className="type-serif mt-3 text-5xl leading-[0.95] lg:text-6xl">
              Request
              <br />
              <span className="italic">Investigation.</span>
            </h1>
            <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
              Need help solving a complex user problem? Submit a new investigation. Every intake is read personally. Every reply comes on the record within two business days.
            </p>

            <div className="mt-7 space-y-4 border-t border-ink/15 pt-6">
              <div>
                <div className="type-typewriter text-[10px] uppercase tracking-widest text-ink-soft">Direct Line</div>
                <a href={`mailto:${INBOX}`} className="type-serif text-xl transition-colors hover:text-wax lg:text-2xl">
                  {INBOX}
                </a>
              </div>
              <div>
                <div className="type-typewriter text-[10px] uppercase tracking-widest text-ink-soft">Field Office</div>
                <div className="type-serif text-lg">Gandhinagar, Gujarat · India · Available for Remote & On-site Opportunities</div>
              </div>
              <div>
                <div className="type-typewriter text-[10px] uppercase tracking-widest text-ink-soft">Voice Recorder</div>
                <div className="type-serif flex items-center gap-3 text-base italic text-ink-soft">
                  <Mic className="h-5 w-5 shrink-0 text-wax" strokeWidth={1.4} /> Happy to connect over Google Meet or Microsoft Teams.
                </div>
              </div>
            </div>
          </div>

          {/* right: the form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeApple }}
            onSubmit={onSubmit}
            className="texture-paper relative rounded-sm p-6 shadow-paper md:p-8"
          >
            <div className="stamp absolute right-4 top-4 text-[9px]">AVAILABLE</div>
            <div className="type-typewriter text-[10px] uppercase tracking-[0.3em] text-ink-soft">Case Intake · New Conversation</div>

            {status === "sent" ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-wax" strokeWidth={1.4} />
                <div className="stamp mt-6">Filed & Received</div>
                <h3 className="type-serif mt-6 text-3xl">Case opened.</h3>
                <p className="type-serif mt-3 italic text-ink-soft">
                  Your intake is stamped and sitting on the investigator's desk.
                  <br />
                  Expect a reply within two business days.
                </p>
                <button type="button" onClick={() => setStatus("idle")} className="type-typewriter mt-6 text-[10px] uppercase tracking-widest text-ink-soft underline-offset-4 hover:text-wax hover:underline">
                  File another case
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" name="name" required />
                  <Field label="Organization" name="org" />
                </div>
                <Field label="Direct Line (email)" name="email" type="email" required />
                <TextArea label="Describe the mystery" name="brief" rows={4} placeholder="Where are users getting lost? What have you already tried?" required />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Ideal timeline" name="timeline" placeholder="e.g. 6 weeks" />
                  <Field label="Opportunity Type" name="opportunity" placeholder="Optional" />
                </div>
                {/* honeypot: hidden from people, filled by bots */}
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="type-typewriter flex w-full items-center justify-center gap-2 bg-ink py-3.5 text-xs uppercase tracking-[0.3em] text-paper shadow-object transition-colors hover:bg-wax disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Filing…
                    </>
                  ) : (
                    "File the Case"
                  )}
                </button>
                {status === "error" ? (
                  <p role="alert" className="type-serif text-center text-sm text-wax">
                    The case could not be filed just now.{" "}
                    <a href={mailto} className="underline underline-offset-2">
                      Send it by email instead
                    </a>
                    .
                  </p>
                ) : (
                  <p className="type-typewriter text-center text-[10px] uppercase tracking-widest text-ink-soft">— All submissions are treated as confidential —</p>
                )}
              </div>
            )}
          </motion.form>
        </section>
      </main>
    </div>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <label className="block">
      <span className="type-typewriter text-[10px] uppercase tracking-widest text-ink-soft">
        {label}
        {required && " *"}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="type-serif mt-1 w-full border-b-2 border-ink/30 bg-transparent py-1.5 text-lg outline-none transition-colors focus:border-wax"
      />
    </label>
  );
}

function TextArea({ label, name, rows, required, placeholder }: { label: string; name: string; rows: number; required?: boolean; placeholder?: string }) {
  return (
    <label className="block">
      <span className="type-typewriter text-[10px] uppercase tracking-widest text-ink-soft">
        {label}
        {required && " *"}
      </span>
      <textarea
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        className="type-serif mt-1 w-full resize-none border-2 border-ink/20 bg-transparent p-3 text-lg outline-none transition-colors focus:border-wax"
      />
    </label>
  );
}
