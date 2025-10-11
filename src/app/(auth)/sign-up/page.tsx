"use client";

import { useUser } from "@/components/context/auth-provider";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Icons } from "@/components/ui/icons";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function SignUpPage() {
  const user = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // input fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    // ✅ simple front-end password match check
    if (password !== confirmPassword) {
      toast("Passwords do not match", {
        description: "Please re-enter the same password in both fields.",
      });
      setLoading(false);
      return;
    }

    const timeout = setTimeout(() => {
      toast("Taking longer than expected...", {
        description: "Please check your internet or try again shortly.",
      });
    }, 8000); // 8 seconds

    try {
      await Promise.race([
        user.register(email, password, name),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Request timed out")), 20000)
        ),
      ]);
      router.push("/dashboard");
    } catch (error) {
      toast("There was an error...", { description: (error as Error).message });
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.current) {
      router.push("/dashboard");
    }
  }, [user, router]);

  return (
    <div className="container grid relative min-h-screen flex-col items-center justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
        <div className="absolute inset-0 bg-zinc-900" />
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">
              &ldquo;Schedule, manage, and chat with your calendar. Boost your
              productivity with AI-powered task management.&rdquo;
            </p>
            <footer className="text-sm">Cal-buddy</footer>
          </blockquote>
        </div>
      </div>

      <div className="lg:p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <Card className="w-full sm:w-96">
            <CardHeader>
              <CardTitle>Create an account</CardTitle>
              <CardDescription>
                Welcome! Please fill in the details to get started.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form className="flex flex-col gap-y-4" onSubmit={handleSubmit}>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input
                  id="confirm-password"
                  name="confirm-password"
                  type="password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <Button
                  type="submit"
                  disabled={
                    loading ||
                    !name ||
                    !email ||
                    !password ||
                    !confirmPassword
                  }
                  className={`w-full mt-4 ${
                    !name || !email || !password || !confirmPassword
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                  variant="outline"
                >
                  {loading && (
                    <Icons.spinner className="h-4 w-4 mr-2 animate-spin" />
                  )}
                  Continue
                </Button>
              </form>

              <p className="flex my-4 items-center gap-x-3 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
                or
              </p>

              <Button
                disabled={loading}
                className="w-full"
                onClick={() => {
                  try {
                    setLoading(true);
                    if (user?.loginWithGoogle) {
                      user.loginWithGoogle();
                    } else {
                      toast("Google Sign-Up coming soon!", {
                        description:
                          "The integration isn’t available yet.",
                      });
                      setLoading(false);
                    }
                  } catch {
                    setLoading(false);
                  }
                }}
              >
                <Icons.google className="mr-2 h-4 w-4" />
                Sign Up with Google
              </Button>
            </CardContent>

            <CardFooter className="flex justify-center">
              <p className="px-8 text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  href="/sign-in"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  Sign In
                </Link>
                .
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
