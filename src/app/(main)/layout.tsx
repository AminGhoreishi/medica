import { Footer, Header } from "@/components";
import type { WithChildrenProps } from "@/types";

export default function MainLayout({ children }: WithChildrenProps) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
