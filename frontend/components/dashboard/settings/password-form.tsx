"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function PasswordForm() {
  return (
    <div className="space-y-6 pt-8 border-t mt-8">
      <div>
        <h3 className="text-xl font-bold tracking-tight text-gray-900">Password reset</h3>
      </div>

      <div className="space-y-2">
        <Label htmlFor="currentPassword">Current Password</Label>
        <Input id="currentPassword" type="password" defaultValue="********" className="h-11" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="newPassword">New Password</Label>
          <Input id="newPassword" type="password" className="h-11" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <Input id="confirmPassword" type="password" className="h-11" />
        </div>
      </div>

      <div className="flex justify-end gap-4 pt-6">
        <Button variant="ghost" className="font-medium text-gray-700">Cancel</Button>
        <Button className="bg-[#2c7358] hover:bg-[#37876a] text-white">Save Changes</Button>
      </div>
    </div>
  );
}
