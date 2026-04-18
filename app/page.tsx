import { redirect } from "next/navigation";

// `/` → `/apply` for now (no landing page yet).
export default function Home() {
  redirect("/apply");
}
