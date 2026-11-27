import Link from "next/link";
import { LuPhoneCall, LuMail, LuMapPin, LuClock } from "react-icons/lu";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui";
import { CONTACT_INFO_ITEMS } from "../../constants/contact.constants";
import type { ContactInfoCardsProps, ContactInfoIconType } from "@/types";

const ICON_MAP: Record<ContactInfoIconType, React.ComponentType<{ className?: string }>> = {
  phone: LuPhoneCall,
  mail: LuMail,
  "map-pin": LuMapPin,
  clock: LuClock,
};

export const ContactInfoCards = ({
  items = CONTACT_INFO_ITEMS,
  className,
}: ContactInfoCardsProps) => {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${className ?? ""}`}
      dir="rtl"
    >
      {items.map((item) => {
        const IconComponent = ICON_MAP[item.iconType] ?? LuPhoneCall;

        const content = (
          <Card
            key={item.id}
            className="h-full border border-slate-100 shadow-xs hover:border-cyan-200 hover:shadow-sm transition-all duration-300 group bg-white"
          >
            <CardHeader className="pb-3">
              <div className="size-11 rounded-2xl bg-cyan-50 border border-cyan-100/80 text-[#0096a6] flex items-center justify-center mb-3 group-hover:bg-[#0096a6] group-hover:text-white transition-colors duration-300">
                <IconComponent className="size-5" />
              </div>
              <CardTitle className="text-base text-slate-800">{item.title}</CardTitle>
              <CardDescription className="text-xs text-slate-400 leading-relaxed">
                {item.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-xs sm:text-sm font-bold text-slate-700 font-dana ss02 group-hover:text-[#0096a6] transition-colors">
                {item.value}
              </p>
            </CardContent>
          </Card>
        );

        if (item.href) {
          return (
            <Link key={item.id} href={item.href} className="block h-full">
              {content}
            </Link>
          );
        }

        return <div key={item.id}>{content}</div>;
      })}
    </div>
  );
};
