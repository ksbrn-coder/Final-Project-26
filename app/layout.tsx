// src/app/layout.tsx
import "@/app/globals.css";
import Header from "../components/Header";
import ChatBot from "../components/ChatBot"; 

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header />
        {children}
        <ChatBot />
      </body>
    </html>
  );
}