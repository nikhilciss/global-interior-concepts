"use client";
import { Header, Footer, DemoMenu } from "./layout";
import {
  Home,
  Explore,
  Categories,
  Designers,
  DesignDetail,
  DesignerDetail,
} from "./marketplace";
import { Auth, ContentPage } from "./auth-content";
import dynamic from "next/dynamic";
const Portal = dynamic(() => import("./portal").then((m) => m.Portal), {
  ssr: false,
  loading: () => <div className="loading">Preparing your workspace…</div>,
});
import { useStore } from "./provider";
import { useEffect, useState } from "react";
export function Application({ path }: { path: string[] }) {
  const { s } = useStore();
  const route = path.join("/");
  const [queryCategory, setQueryCategory] = useState("");
  useEffect(() => {
    setQueryCategory(
      new URLSearchParams(window.location.search).get("id") || "",
    );
  }, []);
  const role = path[0];
  const portal =
    ["vendor", "admin", "customer"].includes(role) &&
    !["login", "register"].includes(path[1]);
  let body;
  if (portal) {
    const page = path[1] === "portfolio" && path[2] ? path[2] : path[1];
    body = (
      <Portal
        role={role as "vendor" | "admin" | "customer"}
        page={page || "dashboard"}
        editId={path[3]}
      />
    );
  } else if (route === "") body = <Home />;
  else if (route === "explore" || route === "search")
    body = <Explore search={route === "search"} />;
  else if (role === "category")
    body = <Explore category={path[1] === "view" ? queryCategory : path[1]} />;
  else if (route === "categories") body = <Categories />;
  else if (route === "designers") body = <Designers />;
  else if (role === "design") body = <DesignDetail slug={path[1]} />;
  else if (role === "designer") body = <DesignerDetail slug={path[1]} />;
  else if (
    ["login", "register", "become-a-vendor"].includes(route) ||
    ["login", "register"].includes(path[1])
  )
    body = (
      <Auth
        role={
          role === "vendor" || route === "become-a-vendor"
            ? "vendor"
            : role === "admin"
              ? "admin"
              : "customer"
        }
        register={
          route === "register" ||
          route === "become-a-vendor" ||
          path[1] === "register"
        }
      />
    );
  else body = <ContentPage page={route} />;
  return (
    <>
      {!portal && <Header home={!route} />}
      {portal ? (
        <div id="main-content" key={route}>
          {body}
        </div>
      ) : (
        <main id="main-content" key={route}>
          {body}
        </main>
      )}
      {!portal && <Footer />}
      <DemoMenu />
    </>
  );
}
