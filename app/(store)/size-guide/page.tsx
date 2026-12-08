import type { Metadata } from "next";
import { ContentPage } from "../content-page";

export const metadata: Metadata = { title: "Size Guide" };
export default function Page() {
  return <ContentPage slug="size-guide" />;
}
