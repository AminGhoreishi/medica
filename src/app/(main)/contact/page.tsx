import type { Metadata } from "next";
import { ContactContainer } from "@/features/contact";

export const metadata: Metadata = {
  title: "تماس با ما | سامانه نوبت‌دهی مدیکا",
  description:
    "راه‌های ارتباطی، تلفن پشتیبانی ۲۴ ساعته، آدرس دفتر مرکزی و فرم تماس با پشتیبانی مدیکا",
};

export default function ContactPage() {
  return <ContactContainer />;
}
