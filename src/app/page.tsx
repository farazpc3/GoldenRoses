import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rounded-lg border bg-card p-8">
        <h1 className="text-4xl font-bold font-heading tracking-wide mb-2">Golden Roses</h1>
        <p className="text-muted-foreground text-lg">
          A powerful league management tool for Stormfall: Age of War
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Total Members" value="0" icon="👥" />
        <StatCard label="Total Power" value="0" icon="⚡" />
        <StatCard label="Avg Level" value="0" icon="📊" />
        <StatCard label="Active Castles" value="0" icon="🏰" />
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading">Quick Actions</CardTitle>
          <CardDescription>Manage your league members and view statistics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/members">
              <Button variant="default" className="w-full justify-center gap-2">
                <span>👥</span>
                <span>View Members</span>
              </Button>
            </Link>
            <Link href="/members/new">
              <Button variant="outline" className="w-full justify-center gap-2">
                <span>➕</span>
                <span>Add Member</span>
              </Button>
            </Link>
            <Link href="/stats">
              <Button variant="outline" className="w-full justify-center gap-2">
                <span>📊</span>
                <span>View Stats</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading">Recent Members</CardTitle>
          <CardDescription>Latest additions to the Golden Roses league</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            No members added yet. Start building your league!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="text-center">
          <div className="text-3xl mb-2">{icon}</div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-3xl font-bold font-mono tracking-tight mt-1">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
