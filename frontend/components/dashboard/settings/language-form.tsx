"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function LanguageForm() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-bold tracking-tight text-gray-900">Language & Region</h3>
        <p className="text-sm text-muted-foreground mt-1 mb-4 border-b pb-6">
          Manage your language preferences and timezone settings.
        </p>
      </div>

      <div className="max-w-xl space-y-6">
        <div className="space-y-2">
          <Label htmlFor="language">Platform Language</Label>
          <Select defaultValue="en">
            <SelectTrigger id="language" className="h-11 w-full bg-brand-cream px-3 sm:max-w-md">
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English (US)</SelectItem>
              <SelectItem value="fr">Français</SelectItem>
              <SelectItem value="es">Español</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground mt-1">
            This is the language that will be used across the GreenQuest platform.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="timezone">Timezone</Label>
          <Select defaultValue="gmt">
            <SelectTrigger id="timezone" className="h-11 w-full bg-brand-cream px-3 sm:max-w-md">
              <SelectValue placeholder="Select timezone" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="gmt">Greenwich Mean Time (GMT)</SelectItem>
              <SelectItem value="cet">Central European Time (CET)</SelectItem>
              <SelectItem value="est">Eastern Standard Time (EST)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="pt-6">
          <Button className="bg-brand-forest hover:bg-brand-forest-dark text-white">
            Update preferences
          </Button>
        </div>
      </div>
    </div>
  );
}
