import type { Metadata } from "next";
import { ContentPage } from "../content-page";

export const metadata: Metadata = { title: "Shipping & Returns" };
export default function Page() {
  return <ContentPage slug="shipping" />;
}
