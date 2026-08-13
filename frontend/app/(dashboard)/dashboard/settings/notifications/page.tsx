import type { Metadata } from "next";
import { NotificationsForm } from "@/components/dashboard/settings/notifications-form";

export const metadata: Metadata = { title: "Notifications — GreenQuest" };

export default function NotificationsPage() {
  return <NotificationsForm />;
}
