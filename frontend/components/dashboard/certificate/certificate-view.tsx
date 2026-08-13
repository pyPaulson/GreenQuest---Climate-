import { Leaf, ShieldCheck, Medal } from "lucide-react";

export function CertificateView() {
  return (
    <div className="certificate-sheet relative mx-auto w-full max-w-4xl overflow-hidden rounded-xl border border-gray-200 bg-white p-8 shadow-lg sm:p-12 lg:p-16">
      {/* Decorative borders */}
      <div className="absolute top-6 left-6 right-6 bottom-6 border-[0.5px] border-brand-forest/20 rounded pointer-events-none" />
      <div className="absolute top-8 left-8 right-8 bottom-8 border-[0.5px] border-brand-forest/10 rounded pointer-events-none" />

      <div className="flex flex-col items-center text-center relative z-10">
        {/* Logo/Icon */}
        <div className="mb-6 flex size-16 items-center justify-center rounded-full bg-[#0a3f2a] text-white shadow-md">
          <Leaf className="size-8" />
        </div>

        <h4 className="text-xs font-bold tracking-[0.2em] text-brand-forest uppercase mb-2">
          GreenQuest Ghana
        </h4>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-8 sm:mb-12 font-serif">
          Certificate of Verified Impact
        </h1>

        <p className="text-sm text-gray-600 mb-4 tracking-wide uppercase">
          This acknowledges that
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-gray-200 inline-block min-w-[300px]">
          Kwame Mensah
        </h2>

        <p className="max-w-xl text-gray-600 leading-relaxed mb-12 sm:mb-16">
          has actively participated in the GreenQuest sustainability initiative and
          has successfully completed verified challenges contributing to regional
          climate goals.
        </p>

        {/* Stats Block */}
        <div className="bg-[#fcfbf9] border border-gray-200 rounded-xl px-12 py-8 mb-16 sm:mb-24 shadow-sm w-full max-w-md">
          <p className="text-xs font-bold tracking-[0.15em] text-gray-500 uppercase mb-3">
            Total Carbon Dioxide Avoided
          </p>
          <div className="flex items-baseline justify-center gap-2 mb-3">
            <span className="text-5xl font-bold text-brand-forest">1,240</span>
            <span className="text-lg font-semibold text-brand-forest">kg CO₂e</span>
          </div>
          <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-brand-forest">
            <ShieldCheck className="size-3.5" />
            Verified via Climate Town Analytics
          </p>
        </div>

        {/* Footer/Signatures */}
        <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-3xl px-4 gap-8 sm:gap-0">
          <div className="flex flex-col items-center">
            <p className="font-serif italic text-gray-800 text-lg mb-2">Director of Ops</p>
            <div className="w-40 border-t border-gray-300 pt-2 text-center">
              <p className="text-[10px] font-bold tracking-[0.1em] text-gray-500 uppercase">
                Issuance Officer
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="size-24 rounded-full border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center flex-col text-gray-400 relative">
               <div className="absolute inset-0 rounded-full border-[0.5px] border-gray-200 m-1" />
               <Medal className="size-6 text-brand-forest/60 mb-1" />
               <span className="text-[8px] font-bold uppercase tracking-widest text-center leading-tight">Official<br/>Seal</span>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <p className="font-mono text-gray-800 text-sm mb-3">Oct 24, 2024</p>
            <div className="w-40 border-t border-gray-300 pt-2 text-center">
              <p className="text-[10px] font-bold tracking-[0.1em] text-gray-500 uppercase">
                Date of Issue
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
