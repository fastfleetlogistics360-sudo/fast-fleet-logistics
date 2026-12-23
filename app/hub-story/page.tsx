import { redirect } from "next/navigation";

/** The experimental preview is not shipped; retain this URL as a safe redirect. */
export default function HubStoryPage() {
  redirect("/hub");
}
