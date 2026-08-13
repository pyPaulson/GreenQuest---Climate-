"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function PrivacyForm() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-bold tracking-tight text-gray-900">Privacy & Security</h3>
        <p className="text-sm text-muted-foreground mt-1 mb-4 border-b pb-6">
          Manage your account security and data sharing preferences.
        </p>
      </div>

      <div className="space-y-8 max-w-xl">
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-gray-900">Profile Visibility</h4>
          <div className="space-y-2">
            <Label htmlFor="visibility">Who can see your profile and impact stats?</Label>
            <Select defaultValue="public">
              <SelectTrigger id="visibility">
                <SelectValue placeholder="Select visibility" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">Public (Everyone)</SelectItem>
                <SelectItem value="friends">Friends & Connections</SelectItem>
                <SelectItem value="private">Private (Only Me)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4 border-t pt-6">
          <h4 className="text-sm font-semibold text-gray-900">Data Sharing</h4>
          
          <div className="flex items-start space-x-3">
            <Checkbox id="share-analytics" defaultChecked />
            <div className="space-y-1 leading-none mt-0.5">
              <Label htmlFor="share-analytics" className="font-medium text-gray-900">Share Anonymous Analytics</Label>
              <p className="text-sm text-muted-foreground mt-1.5">
                Allow GreenQuest to use your anonymized impact data for regional sustainability reports.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t">
          <Button className="bg-brand-forest hover:bg-brand-forest-dark text-white">
            Save Preferences
          </Button>
        </div>
      </div>
    </div>
  );
}
