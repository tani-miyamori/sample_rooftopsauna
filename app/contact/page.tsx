import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "お問い合わせ｜AOKAZE ルーフトップ・サウナ",
  description:
    "AOKAZE ルーフトップ・サウナへのお問い合わせページ。ご予約・施設・団体利用など、お気軽にお問い合わせください。",
};

export default function ContactPage() {
  return <ContactForm />;
}
