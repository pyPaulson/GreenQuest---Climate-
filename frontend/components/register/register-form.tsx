"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { z } from "zod";
import { Briefcase, GraduationCap, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const ghanaRegions = [
  "Ahafo",
  "Ashanti",
  "Bono",
  "Bono East",
  "Central",
  "Eastern",
  "Greater Accra",
  "North East",
  "Northern",
  "Oti",
  "Savannah",
  "Upper East",
  "Upper West",
  "Volta",
  "Western",
  "Western North",
] as const;

const roles = [
  { value: "student", label: "Student", description: "Learn and engage with climate action.", icon: GraduationCap },
  { value: "professional", label: "Professional", description: "Contribute expertise and drive policy.", icon: Briefcase },
  { value: "community", label: "Community", description: "Lead local initiatives and grassroots efforts.", icon: Users },
] as const;

const registerSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  role: z.enum(["student", "professional", "community"], "Select your primary role"),
  institution: z.string().optional(),
  region: z.string().min(1, "Select your region"),
  district: z.string().optional(),
});

type RegisterValues = z.infer<typeof registerSchema>;

export function RegisterForm({ defaultRole }: { defaultRole?: string }) {
  const router = useRouter();

  const role =
    defaultRole && roles.some((r) => r.value === defaultRole)
      ? (defaultRole as RegisterValues["role"])
      : undefined;

  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      role,
      institution: "",
      region: "",
      district: "",
    },
  });

  function onSubmit() {
    toast.success("Welcome to GreenQuest! Check your email to verify your account.");
    router.replace("/sign-in");
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="Kofi Mensah" autoComplete="name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="kofi@example.com"
                  autoComplete="email"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="role"
          render={() => (
            <FormItem>
              <FormLabel>Primary Role</FormLabel>
              <Controller
                control={form.control}
                name="role"
                render={({ field }) => (
                  <div className="grid grid-cols-3 gap-3">
                    {roles.map((r) => {
                      const Icon = r.icon;
                      const isSelected = field.value === r.value;
                      return (
                        <button
                          key={r.value}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => field.onChange(r.value)}
                          className={cn(
                            "flex flex-col items-start gap-2 rounded-lg border bg-white p-3 text-left transition-colors",
                            isSelected
                              ? "border-brand-green ring-2 ring-brand-green"
                              : "border-black/10 hover:border-brand-green/50"
                          )}
                        >
                          <Icon className="size-4 text-brand-forest/70" />
                          <span className="text-sm font-medium text-brand-forest">
                            {r.label}
                          </span>
                          <span className="text-xs leading-5 text-brand-forest/50">
                            {r.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="institution"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Institution / Organization</FormLabel>
              <FormControl>
                <Input placeholder="University of Ghana" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="region"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Region</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select Region" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {ghanaRegions.map((region) => (
                      <SelectItem key={region} value={region}>
                        {region}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="district"
            render={({ field }) => (
              <FormItem>
                <FormLabel>District</FormLabel>
                <FormControl>
                  <Input placeholder="E.g. Ayawaso West" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex flex-col-reverse items-center justify-between gap-4 pt-2 sm:flex-row">
          <p className="text-sm text-brand-forest/60">
            Already have an account?{" "}
            <Link href="/sign-in" className="font-medium text-brand-green hover:underline">
              Sign In
            </Link>
          </p>
          <Button
            type="submit"
            className="h-11 w-full rounded-lg bg-brand-forest px-6 text-base text-white hover:bg-brand-green sm:w-auto"
          >
            Join the Quest
          </Button>
        </div>

        <p className="text-xs leading-5 text-brand-forest/50">
          By joining, you agree to our{" "}
          <Link href="/terms" className="underline hover:text-brand-forest">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-brand-forest">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </Form>
  );
}
