"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Lock, User, Users, Github as GitHub, MessageCircle as Discord } from "lucide-react";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function RegisterPage() {
  const { login } = useSession();
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof registerSchema>) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const user = {
        id: "user_" + Date.now(),
        name: data.name,
        email: data.email,
        role: "CUSTOMER",
        avatar: null,
      };

      const token = "mock_token_" + Date.now();
      login(token, user);

      showToast({
        title: "Account created!",
        description: "Welcome to Fenix Studios.",
        type: "success",
      });

      if (typeof window !== "undefined") {
        window.location.href = "/";
      }
    } catch (error) {
      showToast({
        title: "Registration failed",
        description: "Please try again.",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-6 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent-500 to-primary-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-accent/30">
            <span className="text-white font-bold text-xl tracking-tighter">F</span>
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Create account</h1>
          <p className="text-gray-400">Join thousands of FiveM server owners</p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input
                {...form.register("name")}
                placeholder="John Doe"
                className={cn(
                  "error-border",
                  form.formState.errors.name && "border-red-500"
                )}
              />
              {form.formState.errors.name && (
                <p className="text-sm text-red-400">{form.formState.errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input
                {...form.register("email")}
                type="email"
                placeholder="you@example.com"
                className={cn(
                  "error-border",
                  form.formState.errors.email && "border-red-500"
                )}
              />
              {form.formState.errors.email && (
                <p className="text-sm text-red-400">{form.formState.errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Password</Label>
              <Input
                {...form.register("password")}
                type="password"
                placeholder="••••••••"
                className={cn(
                  "error-border",
                  form.formState.errors.password && "border-red-500"
                )}
              />
              {form.formState.errors.password && (
                <p className="text-sm text-red-400">{form.formState.errors.password.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Confirm Password</Label>
              <Input
                {...form.register("confirmPassword")}
                type="password"
                placeholder="••••••••"
                className={cn(
                  "error-border",
                  form.formState.errors.confirmPassword && "border-red-500"
                )}
              />
              {form.formState.errors.confirmPassword && (
                <p className="text-sm text-red-400">
                  {form.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          <Button
            type="submit"
            className="w-full py-4 text-lg font-semibold premium-gradient shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all"
            disabled={isLoading}
          >
            {isLoading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <div className="mt-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-white/10"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-dark-900 px-4 text-gray-500">Or continue with</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              onClick={() => {
                showToast({ title: "Discord OAuth coming soon", type: "info" });
              }}
              className="w-full"
            >
              <Discord className="h-4 w-4 mr-2" /> Discord
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                showToast({ title: "Cfx.re OAuth coming soon", type: "info" });
              }}
              className="w-full"
            >
              <Users className="h-4 w-4 mr-2" /> Cfx.re
            </Button>
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="text-accent-400 font-medium hover:text-accent-300 transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
