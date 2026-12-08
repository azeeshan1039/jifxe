import type { Metadata } from "next";
import { ContentPage } from "../content-page";

export const metadata: Metadata = { title: "Contact" };
export default function Page() {
  return <ContentPage slug="contact" />;
}
