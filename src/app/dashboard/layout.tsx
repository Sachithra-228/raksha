"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    console.log("Dashboard Layout: useEffect triggered", { loading, user: user ? { id: user._id, name: user.name, role: user.role } : null });
    
    if (loading) {
      console.log("Dashboard Layout: Still loading, waiting...");
      return; // Still loading
    }

    if (!user) {
      console.log("Dashboard Layout: No user found, redirecting to sign-in");
      router.push("/auth/signin");
      return;
    }

    console.log("Dashboard Layout: User authenticated:", user.name, user.role);

    // If user is on /dashboard without a role, redirect to their role-specific dashboard
    if (user.role && typeof window !== "undefined" && window.location.pathname === "/dashboard") {
      console.log("Dashboard Layout: Redirecting to role-specific dashboard:", `/dashboard/${user.role}`);
      router.push(`/dashboard/${user.role}`);
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect to sign-in
  }

  return <>{children}</>;
}
