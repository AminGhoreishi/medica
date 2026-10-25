import localFont from "next/font/local";

export const danaFont = localFont({
  src: [
    {
      path: "../../public/fonts/woff2/Dana-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/woff2/Dana-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/woff2/Dana-DemiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-dana",
  display: "swap",
});

export const morabbaFont = localFont({
  src: [
    {
      path: "../../public/fonts/woff2/Morabba-UltraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/woff2/Morabba-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/woff2/Morabba-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/woff2/Morabba-Heavy.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-morabba",
  display: "swap",
});
