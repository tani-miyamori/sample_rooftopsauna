import type { Metadata } from "next";
import { ReservationForm } from "@/components/ReservationForm";

export const metadata: Metadata = {
  title: "オンライン予約｜AOKAZE ルーフトップ・サウナ",
  description:
    "AOKAZE ルーフトップ・サウナのオンライン予約ページ。ご希望の日時・プラン・人数を選んで、空にいちばん近い「ととのい」をご予約ください。",
};

export default function ReservationPage() {
  return <ReservationForm />;
}
