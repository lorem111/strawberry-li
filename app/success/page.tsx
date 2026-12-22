import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Download Strawberry",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SuccessPage() {
  redirect("/download");
}
