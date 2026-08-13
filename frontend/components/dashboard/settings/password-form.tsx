"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";

function PasswordInput({ id, defaultValue }: { id: string; defaultValue?: string }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <Input
        id={id}
        type={showPassword ? "text" : "password"}
        defaultValue={defaultValue}
        className="h-11 pr-10"
      />
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint rounded-sm"
      >
        {showPassword ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
      </button>
    </div>
  );
}

export function PasswordForm() {
  return (
    <div className="space-y-6 pt-8 border-t mt-8">
      <div>
        <h3 className="text-xl font-bold tracking-tight text-gray-900">Password reset</h3>
      </div>

      <div className="space-y-2">
        <Label htmlFor="currentPassword">Current Password</Label>
        <PasswordInput id="currentPassword" defaultValue="********" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="newPassword">New Password</Label>
          <PasswordInput id="newPassword" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <PasswordInput id="confirmPassword" />
        </div>
      </div>

      <div className="flex justify-end gap-4 pt-6">
        <Button variant="ghost" className="font-medium text-gray-700">Cancel</Button>
        <Button className="bg-[#2c7358] hover:bg-[#37876a] text-white">Save Changes</Button>
      </div>
    </div>
  );
}
