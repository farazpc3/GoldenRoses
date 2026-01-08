"use client";

import { Bell, UserRound } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export type UserProfile = {
  username: string;
  level: number;
  rank: string;
  avatarUrl?: string;
   notifications?: number;
};

export function ProfileCard({ user }: { user: UserProfile | null }) {
  const isLoggedIn = Boolean(user);
  const displayName = user?.username ?? "Guest";
  const displayLevel = user ? `Level ${user.level}` : "Not logged in";
  const displayRank = user?.rank ?? "—";
  const notifications = user?.notifications ?? 0;
  const hasNotifications = notifications > 0;

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card/70 px-3 py-2 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="relative h-10 w-10 overflow-hidden rounded-full bg-muted text-muted-foreground">
          {user?.avatarUrl ? (
            <Image
              src={user.avatarUrl}
              alt={`${displayName} avatar`}
              fill
              className="object-cover"
              sizes="40px"
              priority
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <UserRound className="h-5 w-5" />
            </div>
          )}
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold">{displayName}</p>
          <p className="text-xs text-muted-foreground">
            {displayLevel}
            {isLoggedIn ? ` • Rank ${displayRank}` : ""}
          </p>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground" aria-live="polite">
        <Bell className={`h-4 w-4 ${hasNotifications ? "text-amber-500" : "text-muted-foreground"}`} />
        <Badge variant={hasNotifications ? "default" : "outline"} className="px-2 py-0 text-[11px] font-medium">
          {hasNotifications ? `${notifications} new` : "No alerts"}
        </Badge>
      </div>
    </div>
  );
}
