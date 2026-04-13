"use client";

import { HeroUIProvider } from "@heroui/react";
import { SessionProvider } from "next-auth/react";

export default function Provider({ children }) {
  return (
    <SessionProvider refetchOnWindowFocus={true}>
      {children}
    </SessionProvider>
  )
}
