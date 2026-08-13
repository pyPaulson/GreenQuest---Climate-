"use client";

import { useRouter } from "next/navigation";
import { useForm, useWatch, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { z } from "zod";
import { ArrowRight, Briefcase, GraduationCap, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Form, FormField, FormItem, FormMessage } from "@/components/ui/form";

const roles = [
  {
    value: "student",
    label: "Student",
    description:
      "Join campus initiatives, compete with other universities, and track your educational carbon footprint.",
    icon: GraduationCap,
    badgeClassName: "bg-brand-sand text-[#8a6a2a]",
  },
  {
    value: "professional",
    label: "Professional",
    description:
      "Engage in corporate sustainability challenges, manage workplace emissions, and network with industry leaders.",
    icon: Briefcase,
    badgeClassName: "bg-brand-mint-soft text-brand-green",
  },
  {
    value: "community",
    label: "Community Leader",
    description:
      "Organize local environmental projects, mobilize neighborhoods, and track collective community impact.",
    icon: Users,
    badgeClassName: "bg-black/5 text-brand-forest/70",
  },
] as const;

const roleSchema = z.object({
  role: z.enum(
    ["student", "professional", "community"],
    "Select a role to continue"
  ),
});

type RoleValues = z.infer<typeof roleSchema>;

export function RoleSelectionForm() {
  const router = useRouter();

  const form = useForm<RoleValues>({
    resolver: zodResolver(roleSchema),
  });

  function onSubmit(values: RoleValues) {
    const label = roles.find((role) => role.value === values.role)?.label;
    toast.success(`Role saved: ${label}`);
    router.push(`/register?role=${values.role}`);
  }

  const selected = useWatch({ control: form.control, name: "role" });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col items-center">
        <FormField
          control={form.control}
          name="role"
          render={() => (
            <FormItem className="w-full">
              <Controller
                control={form.control}
                name="role"
                render={({ field }) => (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    {roles.map((role) => {
                      const Icon = role.icon;
                      const isSelected = field.value === role.value;
                      return (
                        <button
                          key={role.value}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => field.onChange(role.value)}
                          className={cn(
                            "flex flex-col items-start rounded-xl border bg-white p-5 text-left shadow-sm transition-colors",
                            isSelected
                              ? "border-brand-green ring-2 ring-brand-green"
                              : "border-black/10 hover:border-brand-green/50"
                          )}
                        >
                          <span
                            className={cn(
                              "flex size-11 items-center justify-center rounded-full",
                              role.badgeClassName
                            )}
                          >
                            <Icon className="size-5" />
                          </span>
                          <p className="mt-4 text-base font-semibold text-brand-forest">
                            {role.label}
                          </p>
                          <p className="mt-1.5 text-sm leading-6 text-brand-forest/60">
                            {role.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              />
              <div className="flex justify-center pt-1">
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={!selected}
          className="mt-10 h-11 gap-2 rounded-lg bg-brand-forest px-6 text-base text-white hover:bg-brand-green disabled:opacity-40"
        >
          Continue
          <ArrowRight className="size-4" />
        </Button>
      </form>
    </Form>
  );
}
