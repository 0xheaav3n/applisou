import { redirect } from "next/navigation";

/** The app no longer asks for an access code: old links to the unlock page go straight home. */
export default function UnlockPage() {
  redirect("/");
}
