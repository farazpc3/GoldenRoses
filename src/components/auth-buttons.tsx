"use client";

import { Button } from "@/components/ui/button";
import { useSession, signIn, signOut } from "next-auth/react";

export function AuthButtons() {
  const { status } = useSession();

  if (status === "loading") {
    return <div className="h-9 w-20 rounded-md bg-muted/50" />;
  }

  if (status === "authenticated") {
    return (
      <Button variant="ghost" size="sm" onClick={() => signOut({ callbackUrl: "/" })}>
        Sign out
      </Button>
    );
  }

  return (
    <Button variant="outline" size="sm" onClick={() => signIn()}>
      Sign in
    </Button>
  );
}
