import { SignInForm } from "@/components/sign-in-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function SignInPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">Golden Roses League Portal</p>
          <h1 className="text-3xl font-bold">Sign in</h1>
          <p className="text-sm text-muted-foreground">
            Use demo credentials or OAuth to access the dashboard and member tools.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <SignInForm />

          <Card>
            <CardHeader>
              <CardTitle>Why sign in?</CardTitle>
              <CardDescription>Get access to member management and stats.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>• Access dashboard, members, and stats</p>
              <p>• Save preferences (theme, profile)</p>
              <p>• Use OAuth (Google or Discord)</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
