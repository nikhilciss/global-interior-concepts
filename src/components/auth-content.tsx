"use client";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Check, Upload } from "lucide-react";
import { useStore, Field, Modal } from "./provider";
import { uid, imageData } from "@/lib/model";
import { slugify, Vendor } from "@/data/seed";
import { HowSteps } from "./marketplace";
export function Auth({
  role = "customer",
  register = false,
}: {
  role?: "customer" | "vendor" | "admin";
  register?: boolean;
}) {
  const { s, ready, update, toast, login } = useStore();
  const [show, setShow] = useState(false);
  const [logo, setLogo] = useState("/images/vendors/logo-1.svg");
  const [forgot, setForgot] = useState(false);
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState<string[]>(["living-room"]);
  const email = `${role}@demo.example`;
  const password = role === "admin" ? "Admin@123" : "Demo@123";
  if (success)
    return (
      <section className="auth-success section">
        <Check size={42} />
        <span className="eyebrow">WELCOME TO THE COMMUNITY</span>
        <h1>Your application is in.</h1>
        <p>
          Your studio is pending approval. The administrator can review your
          application in Admin → Vendors.
        </p>
        <Link href="/vendor/login" className="btn">
          Continue to vendor sign in
        </Link>
        <Link className="text-link" href="/">
          Explore the marketplace
        </Link>
      </section>
    );
  return (
    <div className={`auth-layout ${register ? "registration" : ""}`}>
      <aside className="auth-image">
        <img
          src="/images/hero/bedroom.webp"
          alt="Quiet luxury bedroom with warm natural materials"
        />
        <div>
          <span className="eyebrow light">GLOBAL INTERIOR CONCEPTS</span>
          <h2>
            {register
              ? "A new perspective\nstarts with you."
              : "Welcome to\nyour next chapter."}
          </h2>
          <p>
            Discover extraordinary spaces.
            <br />
            Connect with exceptional people.
          </p>
        </div>
      </aside>
      <section className="auth-form">
        <span className="eyebrow">
          {register
            ? "JOIN THE COMMUNITY"
            : `${role.toUpperCase()} PORTAL · LOCAL DEMO`}
        </span>
        <h1>
          {register
            ? role === "vendor"
              ? "Your creativity.\nA global stage."
              : "Make room for inspiration."
            : "Good to see you."}
        </h1>
        <p>
          {register
            ? "Tell us a little about yourself to begin."
            : "Sign in to continue your design journey."}
        </p>
        {!register && (
          <div className="demo-credentials">
            <strong>Demonstration account</strong>
            <span>
              {email} · {password}
            </span>
            <button
              disabled={!ready}
              onClick={() => login(role)}
              className="text-link"
            >
              Enter {role} demo in one click
            </button>
          </div>
        )}
        <form
          method="post"
          onSubmit={async (e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            setBusy(true);
            try {
              const mail = String(f.get("email")).trim().toLowerCase();
              const pass = String(f.get("password"));
              if (!register) {
                if (role === "admin") {
                  if (mail !== email || pass !== password)
                    throw Error(
                      "Please use the admin demonstration credentials.",
                    );
                  login("admin", undefined, f.get("remember") === "on");
                } else if (role === "vendor") {
                  const v = s.vendors.find(
                    (v) =>
                      v.email.toLowerCase() === mail && v.password === pass,
                  );
                  if (!v)
                    throw Error(
                      "Email or password does not match a vendor account.",
                    );
                  if (
                    v.status === "suspended" ||
                    v.status === "rejected" ||
                    v.status === "inactive"
                  )
                    throw Error(
                      `This vendor account is ${v.status}. Contact marketplace support.`,
                    );
                  login("vendor", v.id, f.get("remember") === "on");
                } else {
                  const c = s.customers.find(
                    (c) =>
                      c.email.toLowerCase() === mail && c.password === pass,
                  );
                  if (!c || !c.active)
                    throw Error(
                      "Email or password does not match an active customer account.",
                    );
                  login("customer", c.id, f.get("remember") === "on");
                }
              } else {
                if (pass !== String(f.get("confirm")))
                  throw Error("Passwords do not match.");
                if (role === "vendor") {
                  if (s.vendors.some((v) => v.email.toLowerCase() === mail))
                    throw Error("A studio with this email already exists.");
                  const id = uid("v");
                  const name = String(f.get("name"));
                  const v: Vendor = {
                    id,
                    name,
                    slug: slugify(name) + "-" + id,
                    email: mail,
                    password: pass,
                    contact: String(f.get("contact")),
                    phone: String(f.get("phone")),
                    description: String(f.get("description")),
                    location: String(f.get("location")),
                    areas: String(f.get("areas")),
                    website: String(f.get("website")),
                    categories: selected,
                    status: "pending",
                    logo,
                    cover: "/images/hero/living.webp",
                    created: new Date().toISOString(),
                  };
                  if (!selected.length)
                    throw Error("Choose at least one service category.");
                  if (
                    update(
                      (x) => ({ ...x, vendors: [...x.vendors, v] }),
                      "Vendor application received.",
                    )
                  )
                    setSuccess(true);
                } else {
                  if (s.customers.some((c) => c.email.toLowerCase() === mail))
                    throw Error("An account with this email already exists.");
                  const id = uid("c");
                  if (
                    update((x) => ({
                      ...x,
                      customers: [
                        ...x.customers,
                        {
                          id,
                          name: String(f.get("name")),
                          email: mail,
                          phone: String(f.get("phone")),
                          password: pass,
                          active: true,
                          created: new Date().toISOString(),
                        },
                      ],
                    }))
                  )
                    login("customer", id);
                }
              }
            } catch (err) {
              toast((err as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          {register && (
            <>
              <Field
                label={
                  role === "vendor" ? "Business / designer name" : "Full name"
                }
                name="name"
                required
              />
              {role === "vendor" && (
                <Field label="Contact person" name="contact" required />
              )}
            </>
          )}
          <Field
            label="Email address"
            name="email"
            type="email"
            required
            defaultValue={register ? "" : email}
          />
          {register && (
            <Field label="Phone number" name="phone" type="tel" required />
          )}
          <label>
            Password
            <div className="password-field">
              <input
                name="password"
                type={show ? "text" : "password"}
                required
                minLength={8}
                defaultValue={register ? "" : password}
              />
              <button
                type="button"
                aria-label={show ? "Hide password" : "Show password"}
                onClick={() => setShow(!show)}
              >
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>
          {register && (
            <Field
              label="Confirm password"
              name="confirm"
              type={show ? "text" : "password"}
              required
              minLength={8}
            />
          )}
          {register && role === "vendor" && (
            <>
              <label>
                About your studio
                <textarea
                  name="description"
                  required
                  minLength={30}
                  placeholder="Your perspective, expertise and approach"
                />
              </label>
              <div className="form-grid">
                <Field label="Location" name="location" required />
                <Field label="Service areas" name="areas" required />
              </div>
              <Field
                label="Business website (optional)"
                name="website"
                type="url"
              />
              <label className="upload-label">
                <Upload size={18} /> Upload company logo
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    if (e.target.files?.[0])
                      try {
                        setLogo(await imageData(e.target.files[0]));
                      } catch (err) {
                        toast((err as Error).message);
                      }
                  }}
                />
              </label>
              <img
                className="upload-preview small"
                src={logo}
                alt="Company logo preview"
              />
              <label>Service categories</label>
              <div className="check-grid">
                {s.categories
                  .filter((c) => c.active)
                  .map((c) => (
                    <label className="checkbox" key={c.id}>
                      <input
                        type="checkbox"
                        checked={selected.includes(c.id)}
                        onChange={() =>
                          setSelected((x) =>
                            x.includes(c.id)
                              ? x.filter((id) => id !== c.id)
                              : [...x, c.id],
                          )
                        }
                      />
                      {c.name}
                    </label>
                  ))}
              </div>
            </>
          )}
          {register ? (
            <label className="checkbox">
              <input type="checkbox" required />I agree to the{" "}
              <Link href="/terms-and-conditions">Terms</Link> and{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>.
            </label>
          ) : (
            <div className="form-between">
              <label className="checkbox">
                <input type="checkbox" name="remember" defaultChecked />
                Remember me
              </label>
              <button
                type="button"
                className="text-link"
                onClick={() => setForgot(true)}
              >
                Forgot password?
              </button>
            </div>
          )}
          <button className="btn full" disabled={busy || !ready}>
            {busy
              ? "Please wait…"
              : register
                ? role === "vendor"
                  ? "Submit studio application"
                  : "Create account"
                : "Sign in"}
          </button>
        </form>
        <p className="auth-switch">
          {register
            ? "Already part of the community?"
            : "New to Global Interior Concepts?"}{" "}
          <Link
            href={
              register
                ? role === "vendor"
                  ? "/vendor/login"
                  : "/login"
                : role === "vendor"
                  ? "/vendor/register"
                  : "/register"
            }
          >
            {register ? "Sign in" : "Join us"}
          </Link>
        </p>
        <p className="auth-note">
          Frontend demonstration. Sessions and account details are stored in
          this browser only. Use fictional credentials.
        </p>
      </section>
      {forgot && (
        <Modal
          title="Reset your demo password"
          onClose={() => setForgot(false)}
        >
          <p>
            Enter the account email. This local demonstration resets its
            password to <strong>Demo@123</strong>; no email is sent.
          </p>
          <form
            method="post"
            onSubmit={(e) => {
              e.preventDefault();
              const mail = String(new FormData(e.currentTarget).get("email"));
              const records = role === "vendor" ? s.vendors : s.customers;
              if (!records.some((c) => c.email === mail)) {
                toast("No matching demo account found.");
                return;
              }
              update(
                (x) =>
                  role === "vendor"
                    ? {
                        ...x,
                        vendors: x.vendors.map((v) =>
                          v.email === mail ? { ...v, password: "Demo@123" } : v,
                        ),
                      }
                    : {
                        ...x,
                        customers: x.customers.map((c) =>
                          c.email === mail ? { ...c, password: "Demo@123" } : c,
                        ),
                      },
                "Demo password reset to Demo@123.",
              );
              setForgot(false);
            }}
          >
            <Field label="Account email" name="email" type="email" required />
            <button className="btn">Reset demo password</button>
          </form>
        </Modal>
      )}
    </div>
  );
}
export function ContentPage({ page }: { page: string }) {
  const { s, enquire, update } = useStore();
  const [open, setOpen] = useState<number | null>(0);
  const raw = s.cms[page] || "";
  const paragraphs = raw.split("\n\n");
  return (
    <>
      <section className="content-hero">
        <img
          src="/images/hero/hospitality.webp"
          alt="Elegant architectural interior"
        />
        <div>
          <span className="eyebrow light">GLOBAL INTERIOR CONCEPTS</span>
          <h1>
            {page === "faq"
              ? "A little clarity."
              : paragraphs[0] || "How can we help?"}
          </h1>
        </div>
      </section>
      <section className="section content-body">
        {page === "faq" ? (
          <FAQ />
        ) : (
          <>
            <span className="eyebrow">
              {page.replaceAll("-", " ").toUpperCase()}
            </span>
            {paragraphs.slice(1).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </>
        )}
        {page === "about" && (
          <>
            <h2>A world of independent perspectives.</h2>
            <p>
              Our marketplace brings together designers, furniture
              manufacturers, artisans and creative businesses. Every studio has
              its own voice. Together, they offer an extraordinary world of
              possibility.
            </p>
            <Link className="btn" href="/designers">
              Meet the design community
            </Link>
            <div className="testimonial-list">
              {s.cms.testimonials.split("\n\n").map((t) => (
                <blockquote key={t}>{t}</blockquote>
              ))}
            </div>
          </>
        )}
        {["contact", "help"].includes(page) && (
          <div className="contact-form">
            <h2>We’re here to help.</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                const name = String(f.get("name")),
                  email = String(f.get("email"));
                const existing = s.customers.find((c) => c.email === email);
                const customerId = existing?.id || uid("c");
                update(
                  (x) => ({
                    ...x,
                    customers: existing
                      ? x.customers
                      : [
                          ...x.customers,
                          {
                            id: customerId,
                            name,
                            email,
                            phone: "",
                            password: "",
                            active: true,
                            created: new Date().toISOString(),
                          },
                        ],
                    enquiries: [
                      {
                        id: uid("e"),
                        customerId,
                        designId: "",
                        vendorId: "v1",
                        name,
                        email,
                        phone: "",
                        message: String(f.get("message")),
                        requirements: "Marketplace support",
                        status: "Submitted",
                        date: new Date().toISOString(),
                        messages: [
                          {
                            id: uid("m"),
                            sender: "customer",
                            body: String(f.get("message")),
                            date: new Date().toISOString(),
                          },
                        ],
                      },
                      ...x.enquiries,
                    ],
                  }),
                  "Your support enquiry is saved in the GIC demo inbox.",
                );
                e.currentTarget.reset();
              }}
            >
              <div className="form-grid">
                <Field label="Your name" name="name" required />
                <Field
                  label="Email address"
                  name="email"
                  type="email"
                  required
                />
              </div>
              <label>
                Your message
                <textarea name="message" required minLength={10} />
              </label>
              <button className="btn">Send message</button>
            </form>
            <Link href="/faq" className="text-link">
              Browse frequently asked questions
            </Link>
          </div>
        )}
      </section>
      {page === "how-it-works" && <HowSteps />}
    </>
  );
}
import { faqs as defaultFaqs } from "@/data/seed";
function FAQ() {
  const { s } = useStore();
  const [open, setOpen] = useState<number | null>(0);
  let items = defaultFaqs;
  try {
    if (s.cms.faq) items = JSON.parse(s.cms.faq);
  } catch {}
  return (
    <div className="faq-list">
      {items.map(([q, a], i) => (
        <div key={i}>
          <button
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
          >
            {q}
            <span>{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p>{a}</p>}
        </div>
      ))}
    </div>
  );
}
