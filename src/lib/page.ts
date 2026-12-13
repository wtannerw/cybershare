import { useEffect, useState } from "react";

export type PageId = "atelier" | "cut" | "allocation" | "list";

let notedEmail = "";

export function setNotedEmail(email: string) {
  notedEmail = email;
}

export function getNotedEmail() {
  return notedEmail;
}

export function pageFromHash(hash: string): PageId {
  const id = hash.replace(/^#/, "");
  if (id === "cut") return "cut";
  if (id === "allocation" || id === "fleet") return "allocation";
  if (id === "list") return "list";
  return "atelier";
}

export function usePage(): PageId {
  const [page, setPage] = useState<PageId>("atelier");
  useEffect(() => {
    const read = () => setPage(pageFromHash(window.location.hash));
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  return page;
}
