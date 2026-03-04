"use client";

import { useEffect } from "react";
import { useClerk } from "@clerk/nextjs";

export default function LogoutPage() {
  const { signOut } = useClerk();

  useEffect(() => {
    signOut({ redirectUrl: "/" });
  }, [signOut]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center space-y-3">
        <h1 className="text-2xl font-semibold">Signing you out...</h1>
        <p className="text-muted-foreground">Please wait a moment</p>
      </div>
    </div>
  );
        }
