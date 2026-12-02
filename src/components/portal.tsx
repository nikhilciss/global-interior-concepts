"use client";
import { useState, useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import Link from "./entity-link";
import { useStore, Field, Modal, Empty, Badge } from "./provider";
import { Logo } from "./layout";
import { DesignCard } from "./cards";
import { Feed } from "./marketplace";
import {
  Store,
  Design,
  Vendor,
  Category,
  Banner,
  Session,
  slugify,
  faqs,
} from "@/data/seed";
import {
  uid,
  publicDesigns,
  visibleEnquiries,
  imageData,
  deleteCategory,
} from "@/lib/model";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import {
  LayoutDashboard,
  Users,
  Images,
  Layers,
  Inbox,
  MessageSquare,
  Star,
  PanelTop,
  FileText,
  ChartNoAxesCombined,
  Settings,
  UserRound,
  Bell,
  LogOut,
  Menu,
  X,
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  Check,
  Upload,
  ExternalLink,
  ArrowUpRight,
  Send,
  Heart,
  Globe2,
} from "lucide-react";
const adminNav = [
  ["dashboard", "Overview", LayoutDashboard],
  ["vendors", "Vendors", Users],
  ["customers", "Customers", UserRound],
  ["designs", "Designs & projects", Images],
  ["categories", "Categories", Layers],
  ["enquiries", "Enquiries", Inbox],
  ["messages", "Messages", MessageSquare],
  ["featured", "Featured designs", Star],
  ["banners", "Homepage banners", PanelTop],
  ["cms", "Content pages", FileText],
  ["analytics", "Analytics", ChartNoAxesCombined],
  ["settings", "Settings", Settings],
] as const;
const vendorNav = [
  ["dashboard", "Overview", LayoutDashboard],
  ["profile", "Studio profile", UserRound],
  ["portfolio", "My portfolio", Images],
  ["enquiries", "Enquiries", Inbox],
  ["messages", "Messages", MessageSquare],
  ["notifications", "Notifications", Bell],
  ["settings", "Settings", Settings],
] as const;
const customerNav = [
  ["dashboard", "Overview", LayoutDashboard],
  ["enquiries", "My enquiries", Inbox],
  ["messages", "Messages", MessageSquare],
  ["saved", "Saved designs", Heart],
  ["profile", "My profile", UserRound],
] as const;
export function Portal({
  role,
  page,
  editId,
}: {
  role: Session["role"];
  page: string;
  editId?: string;
}) {
  const { s, ready, update, login } = useStore();
  const [menu, setMenu] = useState(false);
  const nav =
    role === "admin" ? adminNav : role === "vendor" ? vendorNav : customerNav;
  const label =
    nav.find((n) => n[0] === page)?.[1] ||
    (page === "add" ? "Add a design" : page === "edit" ? "Edit design" : page);
  if (!ready) return <div className="loading">Preparing your workspace…</div>;
  if (s.session?.role !== role)
    return (
      <div className="portal-gate">
        <Logo />
        <span className="eyebrow">{role.toUpperCase()} WORKSPACE</span>
        <h1>Your next chapter starts here.</h1>
        <p>Sign in to your demonstration account to explore this portal.</p>
        <button className="btn" onClick={() => login(role)}>
          Enter {role} demo
        </button>
        <Link
          href={role === "customer" ? "/login" : `/${role}/login`}
          className="text-link"
        >
          Use another account
        </Link>
        <Link href="/">Back to marketplace</Link>
      </div>
    );
  const session = s.session;
  const v = s.vendors.find((v) => v.id === session.id);
  return (
    <div className={`portal ${menu ? "sidebar-open" : ""}`}>
      <aside className="sidebar">
        <div className="sidebar-brand">
          <Logo />
          <button
            className="mobile-menu icon-button"
            onClick={() => setMenu(false)}
            aria-label="Close sidebar"
          >
            <X />
          </button>
        </div>
        <span className="workspace-label">
          {role === "admin"
            ? "MARKETPLACE MANAGEMENT"
            : role === "vendor"
              ? "DESIGNER WORKSPACE"
              : "YOUR DESIGN JOURNEY"}
        </span>
        <nav>
          {nav.map(([path, title, Icon]) => (
            <Link
              className={
                page === path ||
                (path === "portfolio" && ["edit", "add"].includes(page))
                  ? "active"
                  : ""
              }
              key={path}
              href={`/${role}/${path}`}
              onClick={() => setMenu(false)}
            >
              <Icon size={18} />
              {title}
              {path === "enquiries" && (
                <span>
                  {
                    visibleEnquiries(s, role, session.id).filter(
                      (e) => e.status === "Submitted",
                    ).length
                  }
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <Link href="/">
            <Globe2 size={17} />
            Explore marketplace <ExternalLink size={13} />
          </Link>
          <button
            onClick={() => {
              update((x) => ({ ...x, session: null }), "Signed out.");
              window.location.href = "/";
            }}
          >
            <LogOut size={17} />
            Sign out
          </button>
          <div className="sidebar-account">
            <span>{session.name.slice(0, 1)}</span>
            <div>
              <strong>{session.name}</strong>
              <small>{role} demo account</small>
            </div>
          </div>
        </div>
      </aside>
      <main className="portal-main">
        <header className="portal-top">
          <div>
            <button
              className="mobile-menu icon-button"
              onClick={() => setMenu(!menu)}
              aria-label="Open sidebar"
            >
              <Menu />
            </button>
            <span>
              Workspace <i>/</i> {label}
            </span>
          </div>
          <div>
            <span className="local-label">LOCAL DEMO</span>
            <Link
              href={`/${role}/${role === "vendor" ? "notifications" : "messages"}`}
              className="icon-button"
              aria-label="Open notifications and messages"
            >
              <Bell size={19} />
            </Link>
            <span className="account-avatar">{session.name.slice(0, 1)}</span>
          </div>
        </header>
        <div className="portal-content">
          <div className="portal-heading">
            <div>
              <p className="eyebrow">
                {role === "admin"
                  ? "A CONNECTED DESIGN COMMUNITY"
                  : role === "vendor"
                    ? "CREATE. CONNECT. GROW."
                    : "YOUR INSPIRATION, CONSIDERED."}
              </p>
              <h1>
                {page === "dashboard"
                  ? `Welcome back, ${role === "admin" ? "Alex" : session.name.split(" ")[0]}.`
                  : label}
              </h1>
              <p>
                {page === "dashboard"
                  ? "A considered view of everything happening in your world."
                  : `Manage your ${label.toLowerCase()} in one place.`}
              </p>
            </div>
            {role === "vendor" && ["dashboard", "portfolio"].includes(page) && (
              <Link className="btn" href="/vendor/portfolio/add">
                <Plus size={16} />
                Add new design
              </Link>
            )}
            {role === "admin" && page === "dashboard" && (
              <Link className="btn" href="/admin/vendors">
                Review applications
              </Link>
            )}
          </div>
          {v && v.status !== "approved" && (
            <div className="notice-banner">
              Your studio is{" "}
              {v.status === "pending" ? "pending approval" : v.status}. Your
              profile and designs will appear publicly after approval.
            </div>
          )}
          {page === "dashboard" || page === "analytics" ? (
            <Overview role={role} analytics={page === "analytics"} />
          ) : page === "messages" || page === "enquiries" ? (
            <Enquiries role={role} messages={page === "messages"} />
          ) : page === "profile" ? (
            <Profile role={role} />
          ) : page === "saved" ? (
            <Feed savedOnly />
          ) : page === "portfolio" ||
            page === "designs" ||
            page === "featured" ? (
            <DesignManager role={role} featured={page === "featured"} />
          ) : page === "add" || page === "edit" ? (
            <DesignEditor id={editId} />
          ) : page === "vendors" ? (
            <VendorManager />
          ) : page === "customers" ? (
            <CustomerManager />
          ) : page === "categories" ? (
            <CategoryManager />
          ) : page === "banners" ? (
            <BannerManager />
          ) : page === "cms" ? (
            <CMSManager />
          ) : page === "notifications" ? (
            <Notifications />
          ) : (
            <SettingsPanel role={role} />
          )}
        </div>
      </main>
    </div>
  );
}
function Overview({
  role,
  analytics = false,
}: {
  role: Session["role"];
  analytics?: boolean;
}) {
  const { s } = useStore();
  const reducedMotion = useReducedMotion();
  const id = s.session!.id;
  const ds = s.designs.filter((d) => role !== "vendor" || d.vendorId === id);
  const es = visibleEnquiries(s, role, id);
  const stats =
    role === "admin"
      ? [
          [
            "Total vendors",
            s.vendors.length,
            "Studios across 10 global cities",
          ],
          [
            "Approved vendors",
            s.vendors.filter((v) => v.status === "approved").length,
            "Creative partners live",
          ],
          [
            "Pending vendors",
            s.vendors.filter((v) => v.status === "pending").length,
            "Applications to review",
          ],
          ["Customers", s.customers.length, "Growing design community"],
          ["Total designs", ds.length, "Across every category"],
          [
            "Published designs",
            publicDesigns(s).length,
            "Discoverable in marketplace",
          ],
          [
            "Awaiting approval",
            ds.filter((d) => d.status === "pending").length,
            "Designs ready for review",
          ],
          ["Total enquiries", es.length, "Meaningful connections"],
          [
            "New enquiries",
            es.filter((e) => e.status === "Submitted").length,
            "Conversations to begin",
          ],
        ]
      : role === "vendor"
        ? [
            [
              "Published designs",
              ds.filter((d) => d.status === "approved").length,
              "Your creative portfolio",
            ],
            [
              "Pending approvals",
              ds.filter((d) => d.status === "pending").length,
              "In the review queue",
            ],
            ["Total enquiries", es.length, "Connections through your work"],
            [
              "New enquiries",
              es.filter((e) => e.status === "Submitted").length,
              "Ready for your response",
            ],
            [
              "Portfolio views",
              ds.reduce((a, d) => a + d.views, 0).toLocaleString(),
              "Sample analytics",
            ],
            [
              "Conversations",
              es.filter((e) => e.messages.length).length,
              "Active client discussions",
            ],
          ]
        : [
            ["My enquiries", es.length, "Your creative connections"],
            [
              "In discussion",
              es.filter((e) => e.status === "In Discussion").length,
              "Ideas taking shape",
            ],
            ["Saved designs", s.saved.length, "Your personal inspiration"],
            [
              "Studio responses",
              es.filter((e) => e.messages.some((m) => m.sender === "vendor"))
                .length,
              "New perspectives to explore",
            ],
          ];
  const chartData = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(
    (name, i) => ({
      name,
      enquiries: [18, 28, 22, 41, 37, es.length + 28][i],
      vendors: [3, 5, 4, 8, 7, s.vendors.length][i],
    }),
  );
  return (
    <>
      <div className="kpi-grid">
        {stats.map(([title, value, sub]) => (
          <div className="kpi" key={title}>
            <div>
              <span>{title}</span>
              <span className="kpi-icon">
                <ArrowUpRight size={17} />
              </span>
            </div>
            <strong>{value}</strong>
            <small>{sub}</small>
          </div>
        ))}
      </div>
      {role === "customer" ? (
        <>
          <div className="panel">
            <div className="panel-heading">
              <h2>Your recent conversations</h2>
              <Link href="/customer/messages">View inbox</Link>
            </div>
            <RecentEnquiries role={role} />
          </div>
          <h2 className="subsection-title">Your next inspiration</h2>
          <div className="design-grid">
            {publicDesigns(s)
              .filter((d) => d.featured)
              .slice(0, 3)
              .map((d, i) => (
                <DesignCard key={d.id} d={d} index={i} />
              ))}
          </div>
        </>
      ) : (
        <>
          <div className="chart-grid">
            <div className="panel chart-panel">
              <div className="panel-heading">
                <div>
                  <h2>Enquiry activity</h2>
                  <p>Meaningful connections, month by month</p>
                </div>
                <span className="sample-label">SAMPLE HISTORY</span>
              </div>
              <ResponsiveContainer width="100%" height={235}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="#a79577"
                        stopOpacity={0.25}
                      />
                      <stop offset="100%" stopColor="#a79577" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 5"
                    vertical={false}
                    stroke="#eeeae3"
                  />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "#8b857e" }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "#8b857e" }}
                    width={30}
                  />
                  <Tooltip />
                  <Area
                    isAnimationActive={!reducedMotion}
                    type="monotone"
                    dataKey="enquiries"
                    stroke="#a08c69"
                    fill="url(#area)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="panel chart-panel">
              <div className="panel-heading">
                <div>
                  <h2>{analytics ? "Vendor growth" : "Designs by category"}</h2>
                  <p>
                    {analytics
                      ? "Fictional historical registrations"
                      : "Current portfolio distribution"}
                  </p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={235}>
                <BarChart
                  data={
                    analytics
                      ? chartData
                      : s.categories.slice(0, 7).map((c) => ({
                          name: c.name,
                          enquiries: ds.filter((d) => d.categoryId === c.id)
                            .length,
                        }))
                  }
                >
                  <CartesianGrid strokeDasharray="3 5" vertical={false} />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10 }}
                  />
                  <YAxis axisLine={false} tickLine={false} width={25} />
                  <Tooltip />
                  <Bar
                    isAnimationActive={!reducedMotion}
                    dataKey={analytics ? "vendors" : "enquiries"}
                    fill="#b5a58d"
                    radius={[3, 3, 0, 0]}
                    maxBarSize={30}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="panel">
            <div className="panel-heading">
              <div>
                <h2>Recent enquiries</h2>
                <p>
                  A conversation is the beginning of something extraordinary.
                </p>
              </div>
              <Link href={`/${role}/enquiries`}>View all enquiries</Link>
            </div>
            <RecentEnquiries role={role} />
          </div>
          <div className="overview-bottom">
            <div className="panel">
              <div className="panel-heading">
                <h2>Latest portfolio activity</h2>
                <Link
                  href={
                    role === "admin" ? "/admin/designs" : "/vendor/portfolio"
                  }
                >
                  Manage designs
                </Link>
              </div>
              {ds
                .slice(-4)
                .reverse()
                .map((d) => (
                  <div className="activity-item" key={d.id}>
                    <img src={d.image} alt={d.title} />
                    <div>
                      <strong>{d.title}</strong>
                      <small>
                        {s.vendors.find((v) => v.id === d.vendorId)?.name}
                      </small>
                    </div>
                    <Badge status={d.status} />
                  </div>
                ))}
            </div>
            <div className="panel">
              <div className="panel-heading">
                <h2>At a glance</h2>
              </div>
              {["approved", "pending", "rejected", "draft", "inactive"].map(
                (status) => (
                  <div className="stat-row" key={status}>
                    <span>
                      {status.charAt(0).toUpperCase() + status.slice(1)} designs
                    </span>
                    <strong>
                      {ds.filter((d) => d.status === status).length}
                    </strong>
                  </div>
                ),
              )}
              <p className="muted small-text">
                Counts reflect local records. Historical chart activity is
                fictional demonstration data.
              </p>
            </div>
          </div>
          {analytics && (
            <div className="panel">
              <h2>Studio performance</h2>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Studio</th>
                      <th>Designs</th>
                      <th>Portfolio views (sample)</th>
                      <th>Enquiries</th>
                    </tr>
                  </thead>
                  <tbody>
                    {s.vendors.map((v) => (
                      <tr key={v.id}>
                        <td>{v.name}</td>
                        <td>
                          {s.designs.filter((d) => d.vendorId === v.id).length}
                        </td>
                        <td>
                          {s.designs
                            .filter((d) => d.vendorId === v.id)
                            .reduce((a, d) => a + d.views, 0)}
                        </td>
                        <td>
                          {
                            s.enquiries.filter((e) => e.vendorId === v.id)
                              .length
                          }
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
function RecentEnquiries({ role }: { role: string }) {
  const { s } = useStore();
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>{role === "customer" ? "Studio" : "Customer"}</th>
            <th>Design</th>
            <th>Date</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {visibleEnquiries(s, role, s.session!.id)
            .slice(0, 5)
            .map((e) => (
              <tr key={e.id}>
                <td>
                  <strong>
                    {role === "customer"
                      ? s.vendors.find((v) => v.id === e.vendorId)?.name
                      : e.name}
                  </strong>
                  <small>{e.email}</small>
                </td>
                <td>
                  {s.designs.find((d) => d.id === e.designId)?.title ||
                    "General enquiry"}
                </td>
                <td>
                  {new Date(e.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                  })}
                </td>
                <td>
                  <Badge status={e.status} />
                </td>
                <td>
                  <Link
                    href={`/${role}/messages/?enquiry=${e.id}`}
                    className="text-link"
                  >
                    Open
                  </Link>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      {!visibleEnquiries(s, role, s.session!.id).length && (
        <Empty
          title="Your conversations start here."
          text="New enquiries will appear as customers discover your work."
        />
      )}
    </div>
  );
}
function Enquiries({
  role,
  messages,
}: {
  role: Session["role"];
  messages: boolean;
}) {
  const { s, update, toast } = useStore();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState("");
  const [body, setBody] = useState("");
  useEffect(
    () =>
      setSelected(
        new URLSearchParams(window.location.search).get("enquiry") || "",
      ),
    [],
  );
  const all = visibleEnquiries(s, role, s.session!.id);
  const data = all.filter(
    (e) =>
      [
        e.name,
        e.message,
        s.vendors.find((v) => v.id === e.vendorId)?.name,
        s.designs.find((d) => d.id === e.designId)?.title,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()) &&
      (!status || e.status === status),
  );
  const e = all.find((e) => e.id === selected);
  const open = (id: string) => {
    setSelected(id);
    const item = all.find((e) => e.id === id);
    if (role === "vendor" && item?.status === "Submitted")
      update((x) => ({
        ...x,
        enquiries: x.enquiries.map((e) =>
          e.id === id ? { ...e, status: "Viewed" } : e,
        ),
      }));
  };
  return (
    <>
      <div className="manager-toolbar">
        <label className="search-field">
          <Search size={17} />
          <input
            placeholder="Search conversations…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search conversations"
          />
        </label>
        <select
          aria-label="Enquiry status filter"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All statuses</option>
          {["Submitted", "Viewed", "Responded", "In Discussion", "Closed"].map(
            (t) => (
              <option key={t}>{t}</option>
            ),
          )}
        </select>
      </div>
      <div className={`inbox ${e ? "has-selection" : ""}`}>
        <aside className="conversation-list">
          {data.map((item) => (
            <button
              key={item.id}
              className={selected === item.id ? "active" : ""}
              onClick={() => open(item.id)}
            >
              <span className="account-avatar">
                {(role === "customer"
                  ? s.vendors.find((v) => v.id === item.vendorId)?.name
                  : item.name
                )?.slice(0, 1)}
              </span>
              <div>
                <strong>
                  {role === "customer"
                    ? s.vendors.find((v) => v.id === item.vendorId)?.name
                    : item.name}
                </strong>
                <small>
                  {s.designs.find((d) => d.id === item.designId)?.title ||
                    "Marketplace support"}
                </small>
                <p>{item.messages.at(-1)?.body || item.message}</p>
                <Badge status={item.status} />
              </div>
            </button>
          ))}
          {!data.length && (
            <Empty
              title="No conversations found."
              text="New connections will appear here."
            />
          )}
        </aside>
        {e ? (
          <div className="conversation">
            <div className="conversation-header">
              <button className="mobile-menu" onClick={() => setSelected("")}>
                Back
              </button>
              <div>
                <h3>
                  {role === "customer"
                    ? s.vendors.find((v) => v.id === e.vendorId)?.name
                    : e.name}
                </h3>
                <span>
                  {e.email} · {e.phone}
                </span>
              </div>
              {role !== "customer" ? (
                <select
                  aria-label="Update enquiry status"
                  value={e.status}
                  onChange={(event) =>
                    update(
                      (x) => ({
                        ...x,
                        enquiries: x.enquiries.map((item) =>
                          item.id === e.id
                            ? { ...item, status: event.target.value }
                            : item,
                        ),
                      }),
                      "Enquiry status updated.",
                    )
                  }
                >
                  {[
                    "Submitted",
                    "Viewed",
                    "Responded",
                    "In Discussion",
                    "Closed",
                  ].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              ) : (
                <Badge status={e.status} />
              )}
            </div>
            {e.designId && (
              <Link
                href={`/design/${s.designs.find((d) => d.id === e.designId)?.slug || "view"}?id=${e.designId}`}
                className="conversation-design"
              >
                <img
                  src={s.designs.find((d) => d.id === e.designId)?.image}
                  alt="Enquired design"
                />
                <div>
                  <small>YOUR SHARED INSPIRATION</small>
                  <strong>
                    {s.designs.find((d) => d.id === e.designId)?.title}
                  </strong>
                </div>
                <ExternalLink size={16} />
              </Link>
            )}
            <div className="message-history">
              <div className="enquiry-summary">
                <strong>Project brief</strong>
                <p>{e.message}</p>
                <p>{e.requirements}</p>
                <small>{new Date(e.date).toLocaleString()}</small>
              </div>
              {e.messages.map((m) => (
                <div
                  key={m.id}
                  className={`message ${m.sender === role ? "own" : ""}`}
                >
                  <small>
                    {m.sender === "vendor"
                      ? s.vendors.find((v) => v.id === e.vendorId)?.name
                      : m.sender === "admin"
                        ? "Marketplace support"
                        : e.name}
                  </small>
                  <p>{m.body}</p>
                  <time>
                    {new Date(m.date).toLocaleString("en-GB", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </time>
                </div>
              ))}
            </div>
            <form
              className="message-compose"
              onSubmit={(event) => {
                event.preventDefault();
                if (!body.trim()) return;
                update(
                  (x) => ({
                    ...x,
                    enquiries: x.enquiries.map((item) =>
                      item.id === e.id
                        ? {
                            ...item,
                            status:
                              role === "vendor"
                                ? "Responded"
                                : role === "customer"
                                  ? "In Discussion"
                                  : item.status,
                            messages: [
                              ...item.messages,
                              {
                                id: uid("m"),
                                sender: role,
                                body: body.trim(),
                                date: new Date().toISOString(),
                              },
                            ],
                          }
                        : item,
                    ),
                  }),
                  "Message saved to the conversation.",
                );
                setBody("");
              }}
            >
              <input
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Share your thoughts…"
                aria-label="Message"
                required
              />
              <button className="btn" aria-label="Send message">
                <Send size={18} />
                <span>Send</span>
              </button>
            </form>
            <p className="inbox-note">
              Simulated messaging · Shared through this browser’s local data
            </p>
          </div>
        ) : (
          <div className="conversation-placeholder">
            <MessageSquare size={38} strokeWidth={1} />
            <h2>
              Every space begins
              <br />
              with a conversation.
            </h2>
            <p>Select an enquiry to view the brief and respond.</p>
          </div>
        )}
      </div>
    </>
  );
}
function DesignManager({
  role,
  featured,
}: {
  role: Session["role"];
  featured: boolean;
}) {
  const { s, update, confirm } = useStore();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [limit, setLimit] = useState(12);
  const [edit, setEdit] = useState<Design | null>(null);
  const [reason, setReason] = useState<Design | null>(null);
  const ds = s.designs.filter(
    (d) =>
      (role === "admin" || d.vendorId === s.session!.id) &&
      (!featured || d.featured) &&
      (!status || d.status === status) &&
      [d.title, s.vendors.find((v) => v.id === d.vendorId)?.name]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  const change = (d: Design, values: Partial<Design>, notice: string) =>
    update(
      (x) => ({
        ...x,
        designs: x.designs.map((item) =>
          item.id === d.id ? { ...item, ...values } : item,
        ),
      }),
      notice,
    );
  return (
    <>
      <div className="manager-toolbar">
        <label className="search-field">
          <Search size={17} />
          <input
            aria-label="Search listings"
            placeholder="Search your designs…"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setLimit(12);
            }}
          />
        </label>
        <select
          aria-label="Listing status filter"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setLimit(12);
          }}
        >
          <option value="">All statuses</option>
          {["approved", "pending", "rejected", "draft", "inactive"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <span>{ds.length} designs</span>
        {featured && (
          <Link className="btn outline" href="/admin/designs">
            Choose designs to feature
          </Link>
        )}
      </div>
      <div className="panel table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Design / project</th>
                <th>{role === "admin" ? "Studio" : "Category"}</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {ds.slice(0, limit).map((d) => (
                <tr key={d.id}>
                  <td>
                    <div className="table-design">
                      <img src={d.image} alt={d.title} />
                      <div>
                        <strong>{d.title}</strong>
                        <small>
                          {
                            s.categories.find((c) => c.id === d.categoryId)
                              ?.name
                          }
                          {d.featured ? " · Featured" : ""}
                        </small>
                        {d.reason && (
                          <small className="error-text">{d.reason}</small>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    {role === "admin"
                      ? s.vendors.find((v) => v.id === d.vendorId)?.name
                      : d.style}
                  </td>
                  <td>
                    {new Date(d.created).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                    })}
                  </td>
                  <td>
                    <Badge status={d.status} />
                  </td>
                  <td>
                    <div className="row-actions">
                      <Link
                        aria-label={`Preview ${d.title}`}
                        href={`/design/${d.slug.startsWith("new-") ? "view" : d.slug}?id=${d.id}`}
                      >
                        <Eye size={16} />
                      </Link>
                      <button
                        aria-label={`Edit ${d.title}`}
                        onClick={() => setEdit(d)}
                      >
                        <Pencil size={16} />
                      </button>
                      {role === "admin" ? (
                        <>
                          {d.status !== "approved" && (
                            <button
                              className="action-text"
                              onClick={() =>
                                confirm(
                                  `Approve “${d.title}” for the public marketplace?`,
                                  () =>
                                    change(
                                      d,
                                      { status: "approved", reason: "" },
                                      "Design approved and published.",
                                    ),
                                )
                              }
                            >
                              Approve
                            </button>
                          )}
                          <button
                            className="action-text"
                            onClick={() => setReason(d)}
                          >
                            Reject
                          </button>
                          <button
                            className={d.featured ? "gold" : ""}
                            aria-label={
                              d.featured ? "Unfeature design" : "Feature design"
                            }
                            onClick={() =>
                              change(
                                d,
                                { featured: !d.featured },
                                d.featured
                                  ? "Design removed from featured."
                                  : "Design featured on the marketplace.",
                              )
                            }
                          >
                            <Star
                              size={16}
                              fill={d.featured ? "currentColor" : "none"}
                            />
                          </button>
                          {featured && (
                            <>
                              <button
                                aria-label="Move featured design up"
                                onClick={() =>
                                  update((x) => {
                                    const list = [...x.designs];
                                    const from = list.findIndex(
                                      (item) => item.id === d.id,
                                    );
                                    const prev = list
                                      .slice(0, from)
                                      .map((item, i) => ({ item, i }))
                                      .filter((z) => z.item.featured)
                                      .at(-1)?.i;
                                    if (prev !== undefined)
                                      [list[from], list[prev]] = [
                                        list[prev],
                                        list[from],
                                      ];
                                    return { ...x, designs: list };
                                  }, "Featured order updated.")
                                }
                              >
                                ↑
                              </button>
                              <button
                                aria-label="Move featured design down"
                                onClick={() =>
                                  update((x) => {
                                    const list = [...x.designs];
                                    const from = list.findIndex(
                                      (item) => item.id === d.id,
                                    );
                                    const to = list.findIndex(
                                      (item, i) => i > from && item.featured,
                                    );
                                    if (to >= 0)
                                      [list[from], list[to]] = [
                                        list[to],
                                        list[from],
                                      ];
                                    return { ...x, designs: list };
                                  }, "Featured order updated.")
                                }
                              >
                                ↓
                              </button>
                            </>
                          )}
                        </>
                      ) : (
                        d.status !== "approved" &&
                        d.status !== "pending" && (
                          <button
                            className="action-text"
                            onClick={() =>
                              change(
                                d,
                                { status: "pending" },
                                "Design submitted for admin approval.",
                              )
                            }
                          >
                            Submit
                          </button>
                        )
                      )}
                      {d.status === "approved" && (
                        <button
                          className="action-text"
                          onClick={() =>
                            change(
                              d,
                              { status: "inactive" },
                              "Design deactivated.",
                            )
                          }
                        >
                          Deactivate
                        </button>
                      )}
                      <button
                        aria-label={`Delete ${d.title}`}
                        onClick={() =>
                          confirm(
                            `Permanently remove “${d.title}” from this demo?`,
                            () =>
                              update(
                                (x) => ({
                                  ...x,
                                  designs: x.designs.filter(
                                    (item) => item.id !== d.id,
                                  ),
                                }),
                                "Design removed.",
                              ),
                          )
                        }
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!ds.length && (
          <Empty
            title="A blank canvas awaits."
            text="Add a new design or adjust your filters."
          />
        )}
        {ds.length > limit && (
          <div className="load-more">
            <button
              className="btn outline"
              onClick={() => setLimit(limit + 12)}
            >
              Load more designs
            </button>
          </div>
        )}
      </div>
      {edit && (
        <Modal wide title="Edit design" onClose={() => setEdit(null)}>
          <DesignEditor id={edit.id} onDone={() => setEdit(null)} />
        </Modal>
      )}
      {reason && (
        <Modal title="Review this submission" onClose={() => setReason(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              change(
                reason,
                {
                  status: "rejected",
                  reason: String(new FormData(e.currentTarget).get("reason")),
                },
                "Design rejected. Feedback is visible to the vendor.",
              );
              setReason(null);
            }}
          >
            <label>
              Reason for rejection
              <textarea
                name="reason"
                required
                placeholder="Help the studio improve their submission"
              />
            </label>
            <button className="btn">Reject with feedback</button>
          </form>
        </Modal>
      )}
    </>
  );
}
export function DesignEditor({
  id,
  onDone,
}: {
  id?: string;
  onDone?: () => void;
}) {
  const { s, update, toast } = useStore();
  const [queryId, setQueryId] = useState("");
  useEffect(
    () =>
      setQueryId(new URLSearchParams(window.location.search).get("id") || ""),
    [],
  );
  const d = s.designs.find((d) => d.id === (queryId || id));
  const [main, setMain] = useState(d?.image || "/images/hero/living.webp");
  const [gallery, setGallery] = useState<string[]>(d?.gallery || []);
  useEffect(() => {
    if (d) {
      setMain(d.image);
      setGallery(d.gallery);
    }
  }, [d?.id]);
  const isAdmin = s.session?.role === "admin";
  const own = !d || isAdmin || d.vendorId === s.session?.id;
  if (!own) return <Empty title="This design belongs to another studio." />;
  return (
    <form
      className="editor-form panel"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const title = String(f.get("title"));
        const action = (e.nativeEvent as SubmitEvent).submitter?.getAttribute(
          "value",
        );
        const newId = d?.id || uid("d");
        const values: Design = {
          id: newId,
          slug: d?.slug || `new-${slugify(title)}-${newId}`,
          title,
          vendorId: String(f.get("vendor") || d?.vendorId || s.session?.id),
          categoryId: String(f.get("category")),
          subcategory: String(f.get("subcategory")),
          image: main,
          gallery: gallery.length ? gallery : [main],
          location: String(f.get("location")),
          style: String(f.get("style")),
          type: String(f.get("type")),
          materials: String(f.get("materials")),
          finishes: String(f.get("finishes")),
          specifications: String(f.get("specifications")),
          dimensions: String(f.get("dimensions")),
          description: String(f.get("description")),
          status:
            action === "draft"
              ? "draft"
              : isAdmin
                ? d?.status || "approved"
                : "pending",
          featured: d?.featured || false,
          views: d?.views || 0,
          created: d?.created || new Date().toISOString(),
          reason: "",
        };
        if (
          update(
            (x) => ({
              ...x,
              designs: d
                ? x.designs.map((item) => (item.id === d.id ? values : item))
                : [values, ...x.designs],
            }),
            action === "draft"
              ? "Draft saved."
              : "Design saved" +
                  (isAdmin ? "." : " and submitted for approval."),
          )
        ) {
          if (onDone) onDone();
          else window.location.href = "/vendor/portfolio/";
        }
      }}
    >
      <div className="form-grid">
        <Field
          label="Design / project title"
          name="title"
          required
          defaultValue={d?.title}
        />
        <label>
          Category
          <select name="category" required defaultValue={d?.categoryId}>
            {s.categories
              .filter((c) => c.active)
              .map((c) => (
                <option value={c.id} key={c.id}>
                  {c.name}
                </option>
              ))}
          </select>
        </label>
        <Field
          label="Subcategory"
          name="subcategory"
          defaultValue={d?.subcategory}
        />
        <label>
          Design type
          <select name="type" defaultValue={d?.type}>
            <option>Interior project</option>
            <option>Furniture collection</option>
          </select>
        </label>
        <Field
          label="Location"
          name="location"
          required
          defaultValue={
            d?.location ||
            s.vendors.find((v) => v.id === s.session?.id)?.location
          }
        />
        <label>
          Interior style
          <select name="style" defaultValue={d?.style}>
            {[
              "Contemporary",
              "Minimalist",
              "Scandinavian",
              "Modern Luxury",
              "Japandi",
            ].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      {isAdmin && (
        <label>
          Vendor
          <select name="vendor" defaultValue={d?.vendorId}>
            {s.vendors.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <label>
        Project description
        <textarea
          name="description"
          required
          minLength={30}
          defaultValue={d?.description}
        />
      </label>
      <div className="form-grid">
        <Field
          label="Materials"
          name="materials"
          required
          defaultValue={d?.materials}
        />
        <Field label="Finishes" name="finishes" defaultValue={d?.finishes} />
        <Field
          label="Specifications"
          name="specifications"
          defaultValue={d?.specifications}
        />
        <Field
          label="Dimensions"
          name="dimensions"
          defaultValue={d?.dimensions}
        />
      </div>
      <label>Main image</label>
      <img className="upload-preview" src={main} alt="Main design preview" />
      <label className="upload-label">
        <Upload size={18} />
        Choose main image
        <input
          type="file"
          accept="image/*"
          onChange={async (e) => {
            if (e.target.files?.[0])
              try {
                setMain(await imageData(e.target.files[0]));
              } catch (err) {
                toast((err as Error).message);
              }
          }}
        />
      </label>
      <label className="upload-label">
        <Upload size={18} />
        Add collection gallery images
        <input
          multiple
          type="file"
          accept="image/*"
          onChange={async (e) => {
            try {
              const files = Array.from(e.target.files || []);
              if (files.length + gallery.length > 6)
                throw Error("Choose up to 6 gallery images.");
              setGallery([
                ...gallery,
                ...(await Promise.all(files.map(imageData))),
              ]);
            } catch (err) {
              toast((err as Error).message);
            }
          }}
        />
      </label>
      <div className="gallery-previews">
        {gallery.map((src, i) => (
          <div key={i}>
            <img src={src} alt={`Gallery preview ${i + 1}`} />
            <button
              type="button"
              aria-label={`Remove gallery image ${i + 1}`}
              onClick={() => setGallery(gallery.filter((_, j) => j !== i))}
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
      <p className="muted small-text">
        Images are compressed to WebP and stored locally. Large uploads may
        exceed browser storage.
      </p>
      <div className="button-row">
        <button name="action" value="draft" className="btn outline">
          Save as draft
        </button>
        <button name="action" value="submit" className="btn">
          {isAdmin ? "Save design" : "Submit for approval"}
        </button>
      </div>
    </form>
  );
}
function VendorManager() {
  const { s, update, confirm } = useStore();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [edit, setEdit] = useState<Vendor | null>(null);
  const data = s.vendors.filter(
    (v) =>
      (!status || v.status === status) &&
      [v.name, v.email, v.location]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  const change = (v: Vendor, status: Vendor["status"]) =>
    confirm(
      `${status === "approved" ? "Approve / reactivate" : status === "suspended" ? "Suspend" : "Reject"} ${v.name}? ${status === "suspended" ? "Their profile and designs will be hidden from the public marketplace." : ""}`,
      () =>
        update(
          (x) => ({
            ...x,
            vendors: x.vendors.map((item) =>
              item.id === v.id ? { ...item, status } : item,
            ),
          }),
          "Vendor status updated.",
        ),
    );
  return (
    <>
      <div className="manager-toolbar">
        <label className="search-field">
          <Search size={17} />
          <input
            aria-label="Search vendors"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search studios, locations or email…"
          />
        </label>
        <select
          aria-label="Vendor status filter"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All statuses</option>
          {["approved", "pending", "rejected", "suspended", "inactive"].map(
            (t) => (
              <option key={t}>{t}</option>
            ),
          )}
        </select>
        <span>{data.length} studios</span>
      </div>
      <div className="panel table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Studio</th>
                <th>Location & category</th>
                <th>Designs</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((v) => (
                <tr key={v.id}>
                  <td>
                    <div className="table-design">
                      <img className="logo-thumb" src={v.logo} alt="" />
                      <div>
                        <strong>{v.name}</strong>
                        <small>{v.email}</small>
                        <small>{v.phone}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    {v.location}
                    <small>
                      {v.categories
                        .map(
                          (id) => s.categories.find((c) => c.id === id)?.name,
                        )
                        .filter(Boolean)
                        .join(", ")}
                    </small>
                  </td>
                  <td>{s.designs.filter((d) => d.vendorId === v.id).length}</td>
                  <td>
                    {new Date(v.created).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                    })}
                  </td>
                  <td>
                    <Badge status={v.status} />
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        aria-label={`View or edit ${v.name}`}
                        onClick={() => setEdit(v)}
                      >
                        <Pencil size={16} />
                      </button>
                      {v.status !== "approved" ? (
                        <button
                          className="action-text"
                          onClick={() => change(v, "approved")}
                        >
                          {v.status === "suspended" ? "Activate" : "Approve"}
                        </button>
                      ) : (
                        <button
                          className="action-text"
                          onClick={() => change(v, "suspended")}
                        >
                          Suspend
                        </button>
                      )}
                      {v.status === "pending" && (
                        <button
                          className="action-text"
                          onClick={() => change(v, "rejected")}
                        >
                          Reject
                        </button>
                      )}
                      <Link
                        href={`/designer/view?id=${v.id}`}
                        aria-label={`View public profile of ${v.name}`}
                      >
                        <Eye size={16} />
                      </Link>
                      <button
                        aria-label={`Remove ${v.name}`}
                        onClick={() =>
                          confirm(
                            `Remove ${v.name} and all associated listings? Existing conversations will remain as demo records.`,
                            () =>
                              update(
                                (x) => ({
                                  ...x,
                                  vendors: x.vendors.filter(
                                    (item) => item.id !== v.id,
                                  ),
                                  designs: x.designs.filter(
                                    (d) => d.vendorId !== v.id,
                                  ),
                                }),
                                "Vendor removed.",
                              ),
                          )
                        }
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!data.length && <Empty />}
      </div>
      {edit && (
        <Modal title="Studio details" wide onClose={() => setEdit(null)}>
          <VendorProfile v={edit} onDone={() => setEdit(null)} />
        </Modal>
      )}
    </>
  );
}
function CustomerManager() {
  const { s, update, confirm } = useStore();
  const [q, setQ] = useState("");
  const [active, setActive] = useState("");
  const [details, setDetails] = useState("");
  const data = s.customers.filter(
    (c) =>
      [c.name, c.email].join(" ").toLowerCase().includes(q.toLowerCase()) &&
      (!active || (active === "active" ? c.active : !c.active)),
  );
  const c = s.customers.find((c) => c.id === details);
  return (
    <>
      <div className="manager-toolbar">
        <label className="search-field">
          <Search size={17} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search customers"
            placeholder="Search customers…"
          />
        </label>
        <select
          value={active}
          onChange={(e) => setActive(e.target.value)}
          aria-label="Customer status"
        >
          <option value="">All customers</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      <div className="panel table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Registered</th>
                <th>Enquiries</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((c) => (
                <tr key={c.id}>
                  <td>
                    <strong>{c.name}</strong>
                    <small>{c.email}</small>
                  </td>
                  <td>{c.phone || "Not supplied"}</td>
                  <td>{new Date(c.created).toLocaleDateString()}</td>
                  <td>
                    {s.enquiries.filter((e) => e.customerId === c.id).length}
                  </td>
                  <td>
                    <Badge status={c.active ? "active" : "inactive"} />
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        aria-label={`View ${c.name}`}
                        onClick={() => setDetails(c.id)}
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="action-text"
                        onClick={() =>
                          confirm(
                            `${c.active ? "Deactivate" : "Activate"} ${c.name}?`,
                            () =>
                              update(
                                (x) => ({
                                  ...x,
                                  customers: x.customers.map((item) =>
                                    item.id === c.id
                                      ? { ...item, active: !c.active }
                                      : item,
                                  ),
                                }),
                                "Customer account updated.",
                              ),
                          )
                        }
                      >
                        {c.active ? "Deactivate" : "Activate"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!data.length && <Empty />}
      </div>
      {c && (
        <Modal title={c.name} onClose={() => setDetails("")}>
          <p>
            {c.email}
            <br />
            {c.phone}
          </p>
          <p>Registered {new Date(c.created).toLocaleDateString()}</p>
          <h3>Customer enquiries</h3>
          {s.enquiries
            .filter((e) => e.customerId === c.id)
            .map((e) => (
              <Link
                className="detail-enquiry"
                key={e.id}
                href={`/admin/enquiries/?enquiry=${e.id}`}
              >
                {s.designs.find((d) => d.id === e.designId)?.title ||
                  "General enquiry"}
                <Badge status={e.status} />
              </Link>
            ))}
        </Modal>
      )}
    </>
  );
}
function CategoryManager() {
  const { s, update, confirm, toast } = useStore();
  const [editing, setEditing] = useState<Category | null | undefined>(
    undefined,
  );
  const [image, setImage] = useState("/images/kitchens/01.webp");
  const [q, setQ] = useState("");
  const open = (c: Category | null) => {
    setEditing(c);
    setImage(c?.image || "/images/kitchens/01.webp");
  };
  return (
    <>
      <div className="manager-toolbar">
        <label className="search-field">
          <Search size={17} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search categories…"
            aria-label="Search categories"
          />
        </label>
        <button className="btn" onClick={() => open(null)}>
          <Plus size={17} />
          Add category
        </button>
      </div>
      <div className="panel table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Parent</th>
                <th>Designs</th>
                <th>Order</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {s.categories
                .filter((c) => c.name.toLowerCase().includes(q.toLowerCase()))
                .sort((a, b) => a.order - b.order)
                .map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div className="table-design">
                        <img src={c.image} alt={c.name} />
                        <strong>{c.name}</strong>
                      </div>
                    </td>
                    <td>
                      {s.categories.find((cat) => cat.id === c.parent)?.name ||
                        "Top level"}
                    </td>
                    <td>
                      {s.designs.filter((d) => d.categoryId === c.id).length}
                    </td>
                    <td>{c.order + 1}</td>
                    <td>
                      <Badge status={c.active ? "active" : "inactive"} />
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          aria-label={`Edit ${c.name}`}
                          onClick={() => open(c)}
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          className="action-text"
                          onClick={() =>
                            update(
                              (x) => ({
                                ...x,
                                categories: x.categories.map((item) =>
                                  item.id === c.id
                                    ? { ...item, active: !c.active }
                                    : item,
                                ),
                              }),
                              "Category visibility updated.",
                            )
                          }
                        >
                          {c.active ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          aria-label={`Remove ${c.name}`}
                          onClick={() => {
                            if (s.designs.some((d) => d.categoryId === c.id)) {
                              toast(
                                "Reassign associated designs before removing this category.",
                              );
                              return;
                            }
                            confirm(`Remove unused category ${c.name}?`, () =>
                              update(
                                (x) => deleteCategory(x, c.id),
                                "Category removed.",
                              ),
                            );
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
      {editing !== undefined && (
        <Modal
          title={editing ? "Edit category" : "Create category"}
          onClose={() => setEditing(undefined)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const name = String(f.get("name"));
              const id = editing?.id || slugify(name);
              if (!editing && s.categories.some((c) => c.id === id)) {
                toast("A category with this name already exists.");
                return;
              }
              const values: Category = {
                id,
                name,
                description: String(f.get("description")),
                image,
                active: f.get("active") === "on",
                order: Number(f.get("order")),
                parent: String(f.get("parent")) || undefined,
              };
              if (
                update(
                  (x) => ({
                    ...x,
                    categories: editing
                      ? x.categories.map((c) =>
                          c.id === editing.id ? values : c,
                        )
                      : [...x.categories, values],
                  }),
                  "Category saved. Public navigation is updated.",
                )
              )
                setEditing(undefined);
            }}
          >
            <Field
              label="Category name"
              name="name"
              defaultValue={editing?.name}
              required
            />
            <label>
              Description
              <textarea
                name="description"
                defaultValue={editing?.description}
                required
              />
            </label>
            <label>
              Parent category
              <select name="parent" defaultValue={editing?.parent || ""}>
                <option value="">Top level</option>
                {s.categories
                  .filter((c) => c.id !== editing?.id)
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
              </select>
            </label>
            <Field
              label="Display order (starts at 0)"
              type="number"
              name="order"
              min={0}
              defaultValue={editing?.order ?? s.categories.length}
              required
            />
            <ImageUpload
              label="Category image"
              value={image}
              onChange={setImage}
            />
            <label className="checkbox">
              <input
                type="checkbox"
                name="active"
                defaultChecked={editing?.active ?? true}
              />
              Visible in marketplace
            </label>
            <button className="btn">Save category</button>
          </form>
        </Modal>
      )}
    </>
  );
}
function Profile({ role }: { role: Session["role"] }) {
  const { s, update, toast } = useStore();
  if (role === "vendor") {
    const v = s.vendors.find((v) => v.id === s.session!.id);
    return v ? <VendorProfile v={v} /> : <Empty />;
  }
  const c = s.customers.find((c) => c.id === s.session!.id);
  return (
    <form
      className="panel profile-form"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const email = String(f.get("email")).toLowerCase();
        if (
          s.customers.some(
            (item) => item.id !== c?.id && item.email.toLowerCase() === email,
          )
        ) {
          toast("This customer email is already in use.");
          return;
        }
        update(
          (x) => ({
            ...x,
            customers: x.customers.map((item) =>
              item.id === c?.id
                ? {
                    ...item,
                    name: String(f.get("name")),
                    email,
                    phone: String(f.get("phone")),
                  }
                : item,
            ),
            session: x.session
              ? { ...x.session, name: String(f.get("name")), email }
              : null,
          }),
          "Your profile has been updated.",
        );
      }}
    >
      <h2>Your personal details</h2>
      <p className="muted">A little about you, for better connections.</p>
      <Field label="Full name" name="name" defaultValue={c?.name} required />
      <Field
        label="Email address"
        name="email"
        defaultValue={c?.email}
        type="email"
        required
      />
      <Field
        label="Phone number"
        name="phone"
        defaultValue={c?.phone}
        type="tel"
        required
      />
      <button className="btn">Save profile</button>
    </form>
  );
}
function VendorProfile({ v, onDone }: { v: Vendor; onDone?: () => void }) {
  const { s, update, toast } = useStore();
  const [logo, setLogo] = useState(v.logo);
  const [cover, setCover] = useState(v.cover);
  const [cats, setCats] = useState(v.categories);
  return (
    <form
      className="panel profile-form"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const email = String(f.get("email")).toLowerCase();
        if (
          s.vendors.some(
            (item) => item.id !== v.id && item.email.toLowerCase() === email,
          )
        ) {
          toast("This vendor email is already in use.");
          return;
        }
        const values = {
          name: String(f.get("name")),
          contact: String(f.get("contact")),
          email,
          phone: String(f.get("phone")),
          description: String(f.get("description")),
          location: String(f.get("location")),
          areas: String(f.get("areas")),
          website: String(f.get("website")),
          logo,
          cover,
          categories: cats,
        };
        if (
          update(
            (x) => ({
              ...x,
              vendors: x.vendors.map((item) =>
                item.id === v.id ? { ...item, ...values } : item,
              ),
              session:
                x.session?.id === v.id
                  ? { ...x.session, name: values.name, email }
                  : x.session,
            }),
            "Studio profile saved. Your public profile is updated.",
          )
        )
          onDone?.();
      }}
    >
      <div className="form-grid">
        <Field label="Studio name" name="name" defaultValue={v.name} required />
        <Field
          label="Contact person"
          name="contact"
          defaultValue={v.contact}
          required
        />
        <Field
          label="Email address"
          name="email"
          type="email"
          defaultValue={v.email}
          required
        />
        <Field label="Phone" name="phone" defaultValue={v.phone} required />
        <Field
          label="Location"
          name="location"
          defaultValue={v.location}
          required
        />
        <Field
          label="Service areas"
          name="areas"
          defaultValue={v.areas}
          required
        />
      </div>
      <Field
        label="Website"
        name="website"
        type="url"
        defaultValue={v.website}
      />
      <label>
        Studio description
        <textarea
          name="description"
          minLength={30}
          defaultValue={v.description}
          required
        />
      </label>
      <div className="form-grid">
        <ImageUpload label="Company logo" value={logo} onChange={setLogo} />
        <ImageUpload
          label="Portfolio cover"
          value={cover}
          onChange={setCover}
        />
      </div>
      <label>Specializations</label>
      <div className="check-grid">
        {s.categories
          .filter((c) => c.active)
          .map((c) => (
            <label className="checkbox" key={c.id}>
              <input
                type="checkbox"
                checked={cats.includes(c.id)}
                onChange={() =>
                  setCats(
                    cats.includes(c.id)
                      ? cats.filter((id) => id !== c.id)
                      : [...cats, c.id],
                  )
                }
              />
              {c.name}
            </label>
          ))}
      </div>
      <div className="button-row">
        <button className="btn">Save studio profile</button>
        <Link className="btn outline" href={`/designer/view?id=${v.id}`}>
          View public profile
        </Link>
      </div>
      <p className="muted small-text">
        Account status: {v.status} · Joined{" "}
        {new Date(v.created).toLocaleDateString()}
      </p>
    </form>
  );
}
function ImageUpload({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (s: string) => void;
}) {
  const { toast } = useStore();
  return (
    <div className="image-upload">
      <label>{label}</label>
      <img className="upload-preview" src={value} alt={`${label} preview`} />
      <label className="upload-label">
        <Upload size={16} />
        Choose image
        <input
          type="file"
          accept="image/*"
          onChange={async (e) => {
            if (e.target.files?.[0])
              try {
                onChange(await imageData(e.target.files[0]));
              } catch (err) {
                toast((err as Error).message);
              }
          }}
        />
      </label>
    </div>
  );
}
function BannerManager() {
  const { s, update, confirm } = useStore();
  const [edit, setEdit] = useState<Banner | null | undefined>(undefined);
  const [image, setImage] = useState("/images/hero/living.webp");
  return (
    <>
      <div className="manager-toolbar">
        <p>Shape the first impression of the marketplace.</p>
        <button
          className="btn"
          onClick={() => {
            setEdit(null);
            setImage("/images/hero/living.webp");
          }}
        >
          <Plus size={17} />
          Add banner
        </button>
        <Link href="/" className="btn outline">
          Homepage preview
        </Link>
      </div>
      <div className="banner-list">
        {[...s.banners]
          .sort((a, b) => a.order - b.order)
          .map((b) => (
            <div key={b.id} className="panel banner-item">
              <img src={b.image} alt={b.heading} />
              <div>
                <Badge status={b.active ? "active" : "inactive"} />
                <h3>{b.heading}</h3>
                <p>{b.description}</p>
                <small>
                  Position {b.order + 1} · {b.cta} → {b.link}
                </small>
                <div className="row-actions">
                  <button
                    className="action-text"
                    onClick={() => {
                      setEdit(b);
                      setImage(b.image);
                    }}
                  >
                    Edit banner
                  </button>
                  <button
                    className="action-text"
                    onClick={() =>
                      update(
                        (x) => ({
                          ...x,
                          banners: x.banners.map((item) =>
                            item.id === b.id
                              ? { ...item, active: !b.active }
                              : item,
                          ),
                        }),
                        "Banner visibility updated.",
                      )
                    }
                  >
                    {b.active ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    aria-label="Remove banner"
                    onClick={() =>
                      confirm("Remove this homepage banner?", () =>
                        update(
                          (x) => ({
                            ...x,
                            banners: x.banners.filter(
                              (item) => item.id !== b.id,
                            ),
                          }),
                          "Banner removed.",
                        ),
                      )
                    }
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>
      {edit !== undefined && (
        <Modal
          title={edit ? "Edit homepage banner" : "Create homepage banner"}
          onClose={() => setEdit(undefined)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const link = String(f.get("link"));
              if (!link.startsWith("/") || link.startsWith("//")) return;
              const values: Banner = {
                id: edit?.id || uid("b"),
                heading: String(f.get("heading")),
                description: String(f.get("description")),
                cta: String(f.get("cta")),
                link,
                image,
                active: f.get("active") === "on",
                order: Number(f.get("order")),
              };
              if (
                update(
                  (x) => ({
                    ...x,
                    banners: edit
                      ? x.banners.map((item) =>
                          item.id === edit.id ? values : item,
                        )
                      : [...x.banners, values],
                  }),
                  "Homepage banner saved.",
                )
              )
                setEdit(undefined);
            }}
          >
            <label>
              Heading
              <textarea name="heading" defaultValue={edit?.heading} required />
            </label>
            <label>
              Description
              <textarea
                name="description"
                defaultValue={edit?.description}
                required
              />
            </label>
            <Field
              label="CTA text"
              name="cta"
              defaultValue={edit?.cta || "Explore designs"}
              required
            />
            <label>
              CTA destination
              <select name="link" defaultValue={edit?.link || "/explore"}>
                <option value="/explore">Explore designs</option>
                <option value="/designers">Find designers</option>
                <option value="/become-a-vendor">Vendor registration</option>
                {s.categories
                  .filter((c) => c.active)
                  .map((c) => (
                    <option key={c.id} value={`/category/${c.id}`}>
                      {c.name}
                    </option>
                  ))}
              </select>
            </label>
            <Field
              label="Display order (starts at 0)"
              type="number"
              min={0}
              name="order"
              defaultValue={edit?.order ?? s.banners.length}
              required
            />
            <ImageUpload
              label="Banner image"
              value={image}
              onChange={setImage}
            />
            <label className="checkbox">
              <input
                type="checkbox"
                name="active"
                defaultChecked={edit?.active ?? true}
              />
              Active
            </label>
            <button className="btn">Save banner</button>
          </form>
        </Modal>
      )}
    </>
  );
}
function CMSManager() {
  const { s, update, toast } = useStore();
  const [page, setPage] = useState("about");
  const [value, setValue] = useState(s.cms.about);
  const opts = [
    "about",
    "contact",
    "how-it-works",
    "faq",
    "privacy-policy",
    "terms-and-conditions",
    "help",
    "testimonials",
  ];
  return (
    <div className="panel cms-editor">
      <div className="manager-toolbar">
        <select
          aria-label="CMS page"
          value={page}
          onChange={(e) => {
            setPage(e.target.value);
            setValue(
              e.target.value === "faq"
                ? s.cms.faq || JSON.stringify(faqs, null, 2)
                : s.cms[e.target.value],
            );
          }}
        >
          {opts.map((p) => (
            <option key={p} value={p}>
              {p.replaceAll("-", " ")}
            </option>
          ))}
        </select>
        <Link
          className="text-link"
          href={page === "testimonials" ? "/about" : `/${page}`}
        >
          Preview page
        </Link>
      </div>
      <h2>Edit {page.replaceAll("-", " ")}</h2>
      <p className="muted">
        {page === "faq"
          ? "Edit the FAQ as an array of [question, answer] pairs."
          : "The first paragraph is the page heading. Separate paragraphs with a blank line."}
      </p>
      <textarea
        aria-label="Page content"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={18}
      />
      <button
        className="btn"
        onClick={() => {
          if (page === "faq")
            try {
              const items = JSON.parse(value);
              if (
                !Array.isArray(items) ||
                !items.length ||
                items.some(
                  (i: unknown) =>
                    !Array.isArray(i) ||
                    i.length !== 2 ||
                    i.some((x) => typeof x !== "string"),
                )
              )
                throw Error();
            } catch {
              toast(
                "Use valid JSON: an array of [question, answer] text pairs.",
              );
              return;
            }
          update(
            (x) => ({ ...x, cms: { ...x.cms, [page]: value } }),
            "Page content published locally.",
          );
        }}
      >
        Save page content
      </button>
    </div>
  );
}
function Notifications() {
  const { s, update } = useStore();
  const notices = [
    ...s.enquiries
      .filter((e) => e.vendorId === s.session!.id)
      .map((e) => ({
        id: e.id,
        title:
          e.messages.at(-1)?.sender === "customer"
            ? "Customer response"
            : "New enquiry",
        text: `${e.name} · ${s.designs.find((d) => d.id === e.designId)?.title || "General consultation"}`,
        link: `/vendor/messages/?enquiry=${e.id}`,
      })),
    ...s.designs
      .filter(
        (d) =>
          d.vendorId === s.session!.id &&
          ["approved", "rejected"].includes(d.status),
      )
      .map((d) => ({
        id: `notice-${d.id}`,
        title: `Design ${d.status}`,
        text: d.title + (d.reason ? ` · ${d.reason}` : ""),
        link: "/vendor/portfolio",
      })),
    {
      id: "account-notice",
      title: "Studio account update",
      text: `Your account is ${s.vendors.find((v) => v.id === s.session!.id)?.status}.`,
      link: "/vendor/profile",
    },
  ];
  return (
    <div className="panel">
      <div className="panel-heading">
        <h2>Your studio updates</h2>
        <button
          className="text-link"
          onClick={() =>
            update(
              (x) => ({
                ...x,
                readNotifications: Array.from(
                  new Set([
                    ...x.readNotifications,
                    ...notices.map((n) => n.id),
                  ]),
                ),
              }),
              "All notifications marked as read.",
            )
          }
        >
          Mark all as read
        </button>
      </div>
      {notices.map((n) => (
        <div
          key={n.id}
          className={`notification-item ${s.readNotifications.includes(n.id) ? "read" : ""}`}
        >
          <Bell size={18} />
          <Link href={n.link}>
            <strong>{n.title}</strong>
            <p>{n.text}</p>
          </Link>
          {!s.readNotifications.includes(n.id) && (
            <button
              className="text-link"
              onClick={() =>
                update((x) => ({
                  ...x,
                  readNotifications: [...x.readNotifications, n.id],
                }))
              }
            >
              Mark read
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
import { createSeed } from "@/data/seed";
function SettingsPanel({ role }: { role: Session["role"] }) {
  const { s, update, confirm, toast } = useStore();
  return (
    <div className="settings-grid">
      {role === "admin" && (
        <form
          className="panel"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            update(
              (x) => ({
                ...x,
                settings: {
                  name: String(f.get("name")),
                  email: String(f.get("email")),
                },
              }),
              "Marketplace settings saved.",
            );
          }}
        >
          <h2>Marketplace details</h2>
          <Field
            label="Marketplace name"
            name="name"
            defaultValue={s.settings.name}
            required
          />
          <Field
            label="Support email"
            name="email"
            type="email"
            defaultValue={s.settings.email}
            required
          />
          <button className="btn">Save settings</button>
        </form>
      )}
      <form
        className="panel"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          if (f.get("password") !== f.get("confirm")) {
            toast("Passwords do not match.");
            return;
          }
          if (role === "admin") {
            toast(
              "The fixed admin demonstration credentials cannot be changed.",
            );
            return;
          }
          update(
            (x) => ({
              ...x,
              vendors: x.vendors.map((v) =>
                v.id === s.session!.id
                  ? { ...v, password: String(f.get("password")) }
                  : v,
              ),
            }),
            "Demo password changed.",
          );
          e.currentTarget.reset();
        }}
      >
        <h2>Account preferences</h2>
        <p className="muted">Local demo account · {s.session?.email}</p>
        {role !== "admin" && (
          <>
            <Field
              label="New password"
              name="password"
              type="password"
              minLength={8}
              required
            />
            <Field
              label="Confirm new password"
              name="confirm"
              type="password"
              minLength={8}
              required
            />
            <button className="btn outline">Update password</button>
          </>
        )}
        <p className="muted">
          This demonstration uses browser storage for sessions and data.
          Production authentication is outside the demo.
        </p>
      </form>
      {role === "admin" && (
        <div className="panel danger-panel">
          <h2>Start with a fresh canvas.</h2>
          <p>
            Restore the original studios, designs and sample conversations. This
            removes all new registrations, uploads and edits from this browser.
          </p>
          <button
            className="btn danger"
            onClick={() =>
              confirm(
                "Reset all demo data? This will remove every locally created record and upload.",
                () =>
                  update(
                    () => ({ ...createSeed(), session: s.session }),
                    "Demo data restored.",
                  ),
              )
            }
          >
            Reset Demo Data
          </button>
        </div>
      )}
    </div>
  );
}
