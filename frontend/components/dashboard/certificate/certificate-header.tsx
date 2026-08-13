import Link from "next/link";
import { ArrowLeft, Printer, Share2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CertificateHeader() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
      <div>
        <Link
          href="/dashboard/profile"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-brand-green hover:text-brand-forest"
        >
          <ArrowLeft className="size-4" /> Back to Profile
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Impact Certificate</h1>
        <p className="text-sm text-gray-500 mt-1">
          Official verification of your environmental contributions.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" className="h-9 px-4 text-gray-700 bg-white hover:bg-gray-50">
          <Printer className="size-4 mr-2" />
          Print
        </Button>
        <Button variant="outline" className="h-9 px-4 text-gray-700 bg-white hover:bg-gray-50">
          <Share2 className="size-4 mr-2" />
          Share to LinkedIn
        </Button>
        <Button className="h-9 px-4 bg-[#0a3f2a] text-white hover:bg-[#083321]">
          <Download className="size-4 mr-2" />
          Download PDF
        </Button>
      </div>
    </div>
  );
}
