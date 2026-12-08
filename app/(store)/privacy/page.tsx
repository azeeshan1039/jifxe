import type { Metadata } from "next";
import { ContentPage } from "../content-page";

export const metadata: Metadata = { title: "Privacy" };
export default function Page() {
  return <ContentPage slug="privacy" />;
}
