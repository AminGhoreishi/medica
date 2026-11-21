import type { Metadata } from "next";
import { ContactContainer } from "@/features/contact";

export const metadata: Metadata = {
  title: "تماس با ما | سامانه نوبت‌دهی پزشک‌یاب",
  description:
    "راه‌های ارتباطی، تلفن پشتیبانی ۲۴ ساعته، آدرس دفتر مرکزی و فرم تماس با پشتیبانی پزشک‌یاب",
};

export default function ContactPage() {
  return <ContactContainer />;
}
