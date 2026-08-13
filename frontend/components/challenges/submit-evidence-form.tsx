"use client";

import { useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { z } from "zod";
import { CameraIcon, Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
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
import { cn } from "@/lib/utils";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/svg+xml", "image/png", "image/jpeg", "image/gif"];

const actionCategories = [
  "Tree Planting",
  "Community Cleanup",
  "Recycling & Waste Sorting",
  "Water Conservation",
  "Solar Panel Installation",
  "Sustainable Transport",
  "Energy Efficiency Upgrade",
  "Composting",
];

const submitEvidenceSchema = z.object({
  category: z.string().min(1, "Select the type of action you completed"),
  description: z
    .string()
    .min(1, "Describe what you did")
    .max(500, "Keep your description under 500 characters"),
  photo: z
    .instanceof(File, { message: "Upload photographic evidence" })
    .refine((file) => file.size <= MAX_FILE_SIZE, "File must be under 10MB")
    .refine(
      (file) => ACCEPTED_TYPES.includes(file.type),
      "Use SVG, PNG, JPG or GIF"
    ),
});

type SubmitEvidenceValues = z.infer<typeof submitEvidenceSchema>;

export function SubmitEvidenceForm() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<SubmitEvidenceValues>({
    resolver: zodResolver(submitEvidenceSchema),
    defaultValues: { category: "", description: "" },
  });

  const description = useWatch({ control: form.control, name: "description" }) ?? "";

  function onSubmit() {
    toast.success("Quest submitted for review!");
    form.reset({ category: "", description: "", photo: undefined });
  }

  function onSaveDraft() {
    toast("Draft saved.");
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="rounded-xl border border-brand-forest/10 bg-[#f9f8f4] p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-col gap-6">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Action Category <span className="text-destructive">*</span>
                </FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="h-11 w-full bg-brand-cream">
                      <SelectValue placeholder="Select the type of action you completed..." />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {actionCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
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
            name="description"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-baseline justify-between">
                  <FormLabel>
                    Description of Action{" "}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <span className="text-xs text-brand-forest/40">
                    {description.length}/500
                  </span>
                </div>
                <FormControl>
                  <Textarea
                    placeholder="Briefly describe what you did, who was involved, and the immediate outcome..."
                    className="min-h-32 bg-brand-cream p-4"
                    maxLength={500}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="photo"
            render={({ field: { value, onChange, ...field } }) => (
              <FormItem>
                <FormLabel>
                  Photographic Evidence{" "}
                  <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <div>
                    <input
                      {...field}
                      ref={fileInputRef}
                      type="file"
                      accept={ACCEPTED_TYPES.join(",")}
                      className="hidden"
                      onChange={(e) => onChange(e.target.files?.[0])}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className={cn(
                        "flex min-h-64 w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-brand-forest/25 bg-brand-cream/60 px-6 py-10 text-center transition-colors hover:border-brand-green/60 hover:bg-brand-mint-soft/20"
                      )}
                    >
                      <span className="flex size-12 items-center justify-center rounded-full bg-brand-mint-soft text-brand-green">
                        <CameraIcon className="size-5" />
                      </span>
                      {value ? (
                        <p className="text-sm font-medium text-brand-forest">
                          {value.name}
                        </p>
                      ) : (
                        <>
                          <p className="text-sm font-medium text-brand-forest">
                            Click to upload or drag and drop
                          </p>
                          <p className="text-xs text-brand-forest/50">
                            SVG, PNG, JPG or GIF (max. 10MB)
                          </p>
                        </>
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
                <p className="flex items-start gap-1.5 text-xs text-brand-forest/50">
                  <Info className="mt-0.5 size-3.5 shrink-0" />
                  Ensure GPS metadata is enabled on your camera for automatic
                  verification.
                </p>
              </FormItem>
            )}
          />
        </div>

        <Separator className="my-8" />

        <div className="flex items-center justify-end gap-6">
          <button
            type="button"
            onClick={onSaveDraft}
            className="text-sm font-medium text-brand-forest/60 hover:text-brand-forest"
          >
            Save Draft
          </button>
          <Button
            type="submit"
            className="h-11 gap-1.5 rounded-lg bg-brand-green px-6 text-white hover:bg-brand-forest"
          >
            Submit Quest
            <span aria-hidden="true">▷</span>
          </Button>
        </div>
      </form>
    </Form>
  );
}
