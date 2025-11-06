import { redirect } from "next/navigation";

export default function Home() {
  redirect("/login"); // O usa "/dashboard" si prefieres que arranque ahí
}
