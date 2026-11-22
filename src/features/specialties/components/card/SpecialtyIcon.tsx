import { LuBaby, LuBrain, LuEye, LuHeartPulse, LuSparkles, LuStethoscope, LuActivity } from "react-icons/lu";
import { FaHeartPulse, FaBone, FaLungs, FaTooth, FaUserDoctor, FaEarListen } from "react-icons/fa6";
import { GiStomach, GiKidneys, GiPill } from "react-icons/gi";
import { MdPregnantWoman } from "react-icons/md";
import type { SpecialtyIconProps } from "@/types";

export const SpecialtyIcon = ({ iconName, className = "w-6 h-6" }: SpecialtyIconProps) => {
  switch (iconName) {
    case "cardiology":
      return <FaHeartPulse className={className} />;
    case "neurology":
      return <LuBrain className={className} />;
    case "psychology":
      return <LuBrain className={className} />;
    case "pediatrics":
      return <LuBaby className={className} />;
    case "internal":
      return <LuStethoscope className={className} />;
    case "dermatology":
      return <LuSparkles className={className} />;
    case "orthopedics":
      return <FaBone className={className} />;
    case "gastroenterology":
      return <GiStomach className={className} />;
    case "pulmonology":
      return <FaLungs className={className} />;
    case "gynecology":
      return <MdPregnantWoman className={className} />;
    case "dentistry":
      return <FaTooth className={className} />;
    case "ophthalmology":
      return <LuEye className={className} />;
    case "ent":
      return <FaEarListen className={className} />;
    case "urology":
      return <GiKidneys className={className} />;
    case "general-surgery":
      return <FaUserDoctor className={className} />;
    case "physiotherapy":
      return <LuActivity className={className} />;
    case "nutrition":
      return <GiPill className={className} />;
    default:
      return <LuHeartPulse className={className} />;
  }
};
