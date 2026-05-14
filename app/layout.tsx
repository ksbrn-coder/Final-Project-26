// src/app/layout.tsx
import "@/app/globals.css";
import Header from "../components/Header";
import ChatBot from "../components/ChatBot"; 
import NextAuthProvider from "../components/NextAuthProvider"; 


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <NextAuthProvider>
          <Header />
          {children}
          <ChatBot />
        </NextAuthProvider>
      </body>
    </html>
  );
}