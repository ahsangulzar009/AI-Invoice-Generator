import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/hooks/AuthProvider";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ['500', '600', '700', '800'],
  variable: '--font-montserrat'
});


export const metadata: Metadata = {
  title: {
    default: "InvoiceFlow | AI Invoice Generator with PDF Download",
    template: "%s | InvoiceFlow",
  },
  description:
    "Create professional invoices in minutes. Fill in the details yourself or describe your invoice to AI, preview it live, and download it as a PDF.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable} font-sans`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
