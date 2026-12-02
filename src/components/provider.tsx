"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  ReactNode,
} from "react";
import { createSeed, Store, Session, Design, Vendor } from "@/data/seed";
import { STORAGE_KEY, storeSafely, uid } from "@/lib/model";
import { X, Check, Send } from "lucide-react";
interface API {
  s: Store;
  ready: boolean;
  update: (fn: (s: Store) => Store, notice?: string) => boolean;
  toast: (message: string) => void;
  login: (role: Session["role"], id?: string, remember?: boolean) => void;
  enquire: (d?: Design, v?: Vendor) => void;
  confirm: (message: string, action: () => void) => void;
}
const Context = createContext<API>(null!);
export const useStore = () => useContext(Context);
export function Provider({ children }: { children: ReactNode }) {
  const [s, set] = useState<Store>(createSeed);
  const current = useRef(s);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  const [target, setTarget] = useState<{ d?: Design; v: Vendor } | null>(null);
  const [confirmation, setConfirmation] = useState<{
    message: string;
    action: () => void;
  } | null>(null);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.version === 1) {
          if (
            localStorage.getItem("gic-remember") === "false" &&
            !sessionStorage.getItem("gic-active-session")
          )
            parsed.session = null;
          current.current = parsed;
          set(parsed);
        }
      }
    } catch {
      setNotice(
        "Stored demo data could not be read. Original sample data has been loaded.",
      );
    }
    setReady(true);
    const sync = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const next = JSON.parse(e.newValue);
          current.current = next;
          set(next);
        } catch {}
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => setNotice(""), 5000);
      return () => clearTimeout(t);
    }
  }, [notice]);
  function update(fn: (s: Store) => Store, msg?: string) {
    try {
      const next = fn(current.current);
      storeSafely(next);
      current.current = next;
      set(next);
      if (msg) setNotice(msg);
      return true;
    } catch (e) {
      setNotice((e as Error).message);
      return false;
    }
  }
  function login(role: Session["role"], id?: string, remember = true) {
    localStorage.setItem("gic-remember", String(remember));
    sessionStorage.setItem("gic-active-session", "true");
    const latest = current.current;
    const person =
      role === "vendor"
        ? latest.vendors.find((v) => v.id === (id || "v2"))
        : role === "customer"
          ? latest.customers.find((c) => c.id === (id || "c1"))
          : null;
    if (role !== "admin" && !person) {
      setNotice("This demonstration account is unavailable.");
      return;
    }
    if (
      role === "vendor" &&
      person &&
      "status" in person &&
      ["rejected", "suspended", "inactive"].includes(person.status)
    ) {
      setNotice(
        "This studio account is " +
          person.status +
          ". Contact marketplace support.",
      );
      return;
    }
    if (role === "customer" && person && "active" in person && !person.active) {
      setNotice("This customer account is inactive.");
      return;
    }
    if (
      update((x) => ({
        ...x,
        session: {
          role,
          id: person?.id || "admin",
          name: person?.name || "Marketplace Admin",
          email: person?.email || "admin@demo.example",
        },
      }))
    )
      window.location.href = `/${role}/dashboard/`;
  }
  return (
    <Context.Provider
      value={{
        s,
        ready,
        update,
        toast: setNotice,
        login,
        enquire: (d, v) => {
          const vendor =
            v || s.vendors.find((v) => v.id === d?.vendorId) || s.vendors[0];
          setTarget({ d, v: vendor });
        },
        confirm: (message, action) => setConfirmation({ message, action }),
      }}
    >
      {children}
      {notice && (
        <div className="toast" role="status">
          <Check size={18} />
          {notice}
          <button
            aria-label="Dismiss notification"
            onClick={() => setNotice("")}
          >
            <X size={16} />
          </button>
        </div>
      )}
      {target && (
        <Modal
          title="Let’s create something extraordinary."
          onClose={() => setTarget(null)}
        >
          <p className="muted">
            Send an enquiry to {target.v.name}. This conversation stays in your
            demo browser.
          </p>
          {target.d && (
            <div className="enquiry-design">
              <img src={target.d.image} alt={target.d.title} />
              <div>
                <small>
                  {
                    s.categories.find((c) => c.id === target.d?.categoryId)
                      ?.name
                  }
                </small>
                <h3>{target.d.title}</h3>
              </div>
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const email = String(f.get("email")).trim().toLowerCase();
              const existing = s.customers.find(
                (c) => c.email.toLowerCase() === email,
              );
              const customerId = existing?.id || uid("c");
              const ok = update(
                (x) => ({
                  ...x,
                  customers: existing
                    ? x.customers
                    : [
                        ...x.customers,
                        {
                          id: customerId,
                          name: String(f.get("name")),
                          email,
                          phone: String(f.get("phone")),
                          password: "",
                          active: true,
                          created: new Date().toISOString(),
                        },
                      ],
                  enquiries: [
                    {
                      id: uid("e"),
                      designId: target.d?.id || "",
                      vendorId: target.v.id,
                      customerId,
                      name: String(f.get("name")),
                      email,
                      phone: String(f.get("phone")),
                      message: String(f.get("message")),
                      requirements: String(f.get("requirements")),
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
                "Enquiry sent. The studio can now view it in their portal.",
              );
              if (ok) setTarget(null);
            }}
          >
            <div className="form-grid">
              <Field
                label="Full name"
                name="name"
                required
                defaultValue={
                  s.session?.role === "customer" ? s.session.name : ""
                }
              />
              <Field
                label="Email address"
                name="email"
                type="email"
                required
                defaultValue={
                  s.session?.role === "customer" ? s.session.email : ""
                }
              />
            </div>
            <Field label="Phone number" name="phone" type="tel" required />
            <label>
              Message
              <textarea
                name="message"
                required
                minLength={10}
                placeholder="Tell the studio what caught your eye…"
              />
            </label>
            <label>
              Project requirements
              <textarea
                name="requirements"
                placeholder="Location, approximate size, budget and timeline"
              />
            </label>
            <button className="btn full" type="submit">
              <Send size={16} />
              Send enquiry
            </button>
          </form>
        </Modal>
      )}
      {confirmation && (
        <Modal title="Please confirm" onClose={() => setConfirmation(null)}>
          <p>{confirmation.message}</p>
          <div className="button-row">
            <button
              className="btn outline"
              onClick={() => setConfirmation(null)}
            >
              Cancel
            </button>
            <button
              className="btn"
              onClick={() => {
                confirmation.action();
                setConfirmation(null);
              }}
            >
              Confirm
            </button>
          </div>
        </Modal>
      )}
    </Context.Provider>
  );
}
export function Modal({
  title,
  children,
  onClose,
  wide = false,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  wide?: boolean;
}) {
  useEffect(() => {
    const prior = document.activeElement as HTMLElement;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const el = document.querySelector<HTMLElement>("[data-dialog]");
    el?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && el) {
        const els = Array.from(
          el.querySelectorAll<HTMLElement>(
            'button,a,input,select,textarea,[tabindex="0"]',
          ),
        );
        const first = els[0],
          last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", key);
      prior?.focus();
    };
  }, [onClose]);
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        data-dialog
        className={`modal ${wide ? "wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
      >
        <button
          className="modal-close icon-button"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <X />
        </button>
        <h2>{title}</h2>
        {children}
      </section>
    </div>
  );
}
export function Field({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label>
      {label}
      <input {...props} />
    </label>
  );
}
export function Empty({
  title = "Nothing here yet.",
  text = "Try another filter, or begin exploring something new.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
export function Badge({ status }: { status: string }) {
  return (
    <span className={`badge ${status.toLowerCase().replaceAll(" ", "-")}`}>
      {status}
    </span>
  );
}
