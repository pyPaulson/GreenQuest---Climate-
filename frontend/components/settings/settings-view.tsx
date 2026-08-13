"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const settingsSections = [
  "Profile Settings",
  "Language",
  "Notifications",
  "Privacy & Security",
] as const;

export function SettingsView() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatar, setAvatar] = useState("/avatars/avatar-a.jpg");

  function updateAvatar(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 800 * 1024) {
      toast.error("Choose an image smaller than 800KB.");
      return;
    }

    setAvatar(URL.createObjectURL(file));
  }

  function saveChanges(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.success("Profile settings saved.");
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      <header className="border-b border-brand-forest/10 pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-brand-forest">
          Settings
        </h1>
      </header>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[11.5rem_minmax(0,1fr)] lg:gap-5">
        <nav
          aria-label="Settings sections"
          className="grid self-start gap-1 lg:sticky lg:top-0"
        >
          {settingsSections.map((section, index) => (
            <button
              key={section}
              type="button"
              className={`flex min-h-10 items-center justify-between rounded-lg px-3 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green ${
                index === 0
                  ? "bg-brand-forest/8 font-medium text-brand-forest"
                  : "text-brand-forest/70 hover:bg-brand-forest/5 hover:text-brand-forest"
              }`}
            >
              {section}
              {index === 0 ? <ChevronRight className="size-4" /> : null}
            </button>
          ))}
        </nav>

        <form
          onSubmit={saveChanges}
          className="rounded-xl bg-[#e8ece5] p-6 shadow-[0_12px_36px_rgba(22,51,42,0.08)] ring-1 ring-brand-forest/10 sm:p-7"
        >
          <section>
            <h2 className="text-lg font-semibold text-brand-forest">
              Profile Information
            </h2>
            <p className="mt-1 text-sm text-brand-forest/60">
              Update your account details and institutional affiliation.
            </p>

            <div className="mt-6 border-t border-brand-forest/10 pt-6">
              <div className="flex items-center gap-5">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-brand-mint-soft ring-2 ring-brand-cream shadow-md">
                  <Image
                    src={avatar}
                    alt="Profile avatar"
                    fill
                    unoptimized
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/gif"
                    onChange={updateAvatar}
                    className="sr-only"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    className="h-9 bg-brand-forest/8 px-4 text-brand-forest hover:bg-brand-forest/12"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Change Avatar
                  </Button>
                  <p className="mt-2 text-xs text-brand-forest/55">
                    JPG, GIF or PNG. Max size of 800K
                  </p>
                </div>
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <Field label="First Name">
                  <Input name="firstName" defaultValue="Kwame" className="h-11 px-3" />
                </Field>
                <Field label="Last Name">
                  <Input name="lastName" defaultValue="Mensah" className="h-11 px-3" />
                </Field>
                <Field label="Email Address" className="sm:col-span-2">
                  <Input
                    name="email"
                    type="email"
                    defaultValue="k.mensah@university.edu.gh"
                    className="h-11 px-3"
                  />
                </Field>
                <Field label="Institution / Organization" className="sm:col-span-2">
                  <Select defaultValue="University of Ghana" name="institution">
                    <SelectTrigger className="h-11 w-full px-3">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="University of Ghana">University of Ghana</SelectItem>
                      <SelectItem value="knust">KNUST</SelectItem>
                      <SelectItem value="community-group">Community Organization</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
            </div>
          </section>

          <section className="mt-7 border-t border-brand-forest/10 pt-6">
            <h2 className="text-lg font-semibold text-brand-forest">Password reset</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Current Password" className="sm:col-span-2">
                <Input name="currentPassword" type="password" defaultValue="password" className="h-11 px-3" />
              </Field>
              <Field label="New Password">
                <Input name="newPassword" type="password" className="h-11 px-3" />
              </Field>
              <Field label="Confirm Password">
                <Input name="confirmPassword" type="password" className="h-11 px-3" />
              </Field>
            </div>
          </section>

          <div className="mt-10 flex justify-end gap-3">
            <Button type="reset" variant="ghost" className="h-10 px-5 text-brand-forest">
              Cancel
            </Button>
            <Button type="submit" className="h-10 bg-brand-green px-5 text-white hover:bg-brand-forest">
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={className}>
      <span className="mb-2 block text-xs font-medium text-brand-forest">{label}</span>
      {children}
    </label>
  );
}
