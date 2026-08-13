"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function NotificationsForm() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-bold tracking-tight text-gray-900">Notifications</h3>
        <p className="text-sm text-muted-foreground mt-1 mb-4 border-b pb-6">
          Configure how you receive alerts and updates from GreenQuest.
        </p>
      </div>

      <div className="space-y-6 max-w-xl">
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-gray-900">Email Notifications</h4>
          
          <div className="flex items-start space-x-3">
            <Checkbox id="email-quests" defaultChecked />
            <div className="space-y-1 leading-none mt-0.5">
              <Label htmlFor="email-quests" className="font-medium text-gray-900">Quest Updates</Label>
              <p className="text-sm text-muted-foreground mt-1.5">Receive updates on your active challenges and new quests.</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <Checkbox id="email-community" defaultChecked />
            <div className="space-y-1 leading-none mt-0.5">
              <Label htmlFor="email-community" className="font-medium text-gray-900">Community Announcements</Label>
              <p className="text-sm text-muted-foreground mt-1.5">News and updates from the GreenQuest team.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox id="email-leaderboard" />
            <div className="space-y-1 leading-none mt-0.5">
              <Label htmlFor="email-leaderboard" className="font-medium text-gray-900">Leaderboard Alerts</Label>
              <p className="text-sm text-muted-foreground mt-1.5">Get notified when your regional rank changes.</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t space-y-4">
          <h4 className="text-sm font-semibold text-gray-900">Push Notifications</h4>
          
          <div className="flex items-start space-x-3">
            <Checkbox id="push-mentions" defaultChecked />
            <div className="space-y-1 leading-none mt-0.5">
              <Label htmlFor="push-mentions" className="font-medium text-gray-900">Direct Messages & Mentions</Label>
              <p className="text-sm text-muted-foreground mt-1.5">Alerts for messages from other citizens.</p>
            </div>
          </div>
        </div>

        <div className="pt-6">
          <Button className="bg-brand-forest hover:bg-brand-forest-dark text-white">
            Save Preferences
          </Button>
        </div>
      </div>
    </div>
  );
}
