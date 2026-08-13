"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ProfileForm() {
  const [institution, setInstitution] = useState("ug");
  const institutionLabels: Record<string, string> = {
    ug: "University of Ghana",
    knust: "KNUST",
    ucc: "University of Cape Coast",
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-bold tracking-tight text-gray-900">Profile Information</h3>
        <p className="text-sm text-muted-foreground mt-1 mb-4 border-b pb-6">
          Update your account details and institutional affiliation.
        </p>
      </div>

      <div className="flex items-center gap-6">
        <div className="size-20 overflow-hidden rounded-full shadow-sm">
          <Image
            src="/avatars/avatar-a.jpg"
            alt="Avatar"
            width={80}
            height={80}
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <Button variant="secondary" className="bg-[#e8e4d8] text-gray-800 hover:bg-[#e8e4d8]/80 h-9 px-4">
            Change Avatar
          </Button>
          <p className="mt-2 text-xs text-gray-500">JPG, GIF or PNG. Max size of 800K</p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input id="firstName" defaultValue="Kwame" className="h-11" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input id="lastName" defaultValue="Mensah" className="h-11" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <Input id="email" type="email" defaultValue="k.mensah@university.edu.gh" className="h-11" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="institution">Institution / Organization</Label>
        <Select value={institution} onValueChange={(value) => setInstitution(value ?? "ug")}>
          <SelectTrigger id="institution" className="h-11 w-full bg-brand-cream px-3">
            <SelectValue>{institutionLabels[institution]}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ug">University of Ghana</SelectItem>
            <SelectItem value="knust">KNUST</SelectItem>
            <SelectItem value="ucc">University of Cape Coast</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
