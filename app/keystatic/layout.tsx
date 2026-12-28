import type { Metadata } from "next";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = { title: "Keystatic", robots: { index: false } };

export default function KeystaticLayout() {
  return <KeystaticApp />;
}
