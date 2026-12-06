import type { Metadata } from "next";
import { Inter, Montserrat, Geist } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/hooks/AuthProvider";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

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
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={`${inter.variable} ${montserrat.variable} font-sans`}>
        <Toaster
          position="top-center"
          toastOptions={{
            classNames: {
              toast: "!w-[290px]",
              title: "!font-semibold !text-[16px]",
              success: '!text-primary',
              loading: '!text-primary',
              error: '!text-red-500'
            }
          }}
        />
        <AuthProvider>
          <Navbar />
          <main className="pt-16 print:pt-0">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
