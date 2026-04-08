import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ReboundProvider } from "@/components/rebound-provider";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-app",
});

export const metadata = {
  title: "Rebound Prototype",
  description:
    "A mobile-first recovery companion prototype for injured athletes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={plusJakartaSans.variable}>
        <ReboundProvider>{children}</ReboundProvider>
      </body>
    </html>
  );
}
