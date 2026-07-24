"use client";





import { useState, useRef } from "react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";


const FARM_SCALES = [
  { value: "smallholder", label: "Smallholder (< 5 acres)" },
  { value: "midsize", label: "Mid-size (5–50 acres)" },
  { value: "large", label: "Large-scale (50+ acres)" },
  { value: "export", label: "Export / commercial operation" },
];

const CONCERNS = [
  { value: "pest", label: "Pest damage" },
  { value: "disease", label: "Disease / pathogen" },
  { value: "seed", label: "Seed authenticity" },
  { value: "mrl", label: "Export & MRL compliance" },
  { value: "soil", label: "Soil health" },
  { value: "other", label: "Other" },
];

type Status = "idle" | "submitting" | "done" | "error";

export default function DiagnosticHubPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [caseNo, setCaseNo] = useState<string>("");
  const [files, setFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function addFiles(list: FileList | null) {
    if (!list) return;
    setFiles((prev) => [...prev, ...Array.from(list)].slice(0, 6));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      // ---- TODO: wire to Supabase ----
      // import { supabase } from "@/lib/supabase";
      //
      // 1. Upload each file in `files` to a `diagnostic-uploads` storage bucket:
      //      const path = `${crypto.randomUUID()}-${file.name}`;
      //      await supabase.storage.from("diagnostic-uploads").upload(path, file);
      //
      // 2. Insert the case record into a `diagnostic_cases` table:
      //      const { data: row } = await supabase.from("diagnostic_cases").insert({
      //        name: data.get("name"),
      //        phone: data.get("phone"),
      //        county: data.get("county"),
      //        farm_scale: data.get("farmScale"),
      //        crop: data.get("crop"),
      //        concern: data.get("concern"),
      //        urgency: data.get("urgency"),
      //        description: data.get("description"),
      //        photo_paths: uploadedPaths,
      //      }).select().single();
      //
      // 3. Optionally trigger a WhatsApp/webhook notification here.

      await new Promise((r) => setTimeout(r, 900)); // simulated latency
      const generated = `SD-${new Date().getFullYear()}-${Math.floor(
        1000 + Math.random() * 9000
      )}`;
      setCaseNo(generated);
      setStatus("done");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "done") {
    return (

        
      <main className="min-h-screen bg-[#14120F] text-[#F0EBE0] flex items-center justify-center px-6">
        <div className="max-w-lg w-full border border-[#3A362E] p-8">
          <p className="font-mono text-xs tracking-widest text-[#C98A3B] mb-4">
            CASE FILED · {caseNo}
          </p>
          <h1 className="text-2xl font-semibold mb-4">
            Your specimen file is open.
          </h1>
          <p className="text-[#B8B2A4] leading-relaxed mb-6">
            You'll get advisory feedback grounded in lab diagnostic method
            within 24 hours — sooner if you flagged it as priority. We'll
            reach you by phone or WhatsApp with your case number above.
          </p>
          <a
            href="/"
            className="inline-block border border-[#C98A3B] text-[#C98A3B] px-5 py-2 text-sm tracking-wide hover:bg-[#C98A3B] hover:text-[#14120F] transition-colors"
          >
            ← Back to Shamba Doc
          </a>
        </div>
      </main>
      
    );
  }

  return (
    <main className="min-h-screen bg-[#14120F] text-[#F0EBE0]">
      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-[1.3fr_1fr] gap-12">
        {/* Intake form */}
        <div>
          <p className="font-mono text-xs tracking-widest text-[#C98A3B] mb-3">
            REPORT NO. 0417-D · SPECIMEN INTAKE
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold leading-tight mb-3">
            Open a diagnostic case.
          </h1>
          <p className="text-[#B8B2A4] mb-10 max-w-md">
            Send photos and details of the affected crop. You'll get
            advisory feedback grounded in the same method used in KEPHIS
            field inspections — not a guess from a single image.
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="Full name">
                <input name="name" required className={inputCls} />
              </Field>
              <Field label="Phone / WhatsApp">
                <input
                  name="phone"
                  required
                  type="tel"
                  placeholder="07XX XXX XXX"
                  className={inputCls}
                />
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="County / location">
                <input name="county" required className={inputCls} />
              </Field>
              <Field label="Farm scale">
                <select name="farmScale" required className={inputCls} defaultValue="">
                  <option value="" disabled>
                    Select one
                  </option>
                  {FARM_SCALES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="Crop type">
                <input
                  name="crop"
                  required
                  placeholder="e.g. Avocado, Maize, Tomato"
                  className={inputCls}
                />
              </Field>
              <Field label="Primary concern">
                <select name="concern" required className={inputCls} defaultValue="">
                  <option value="" disabled>
                    Select one
                  </option>
                  {CONCERNS.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="What are you seeing?">
              <textarea
                name="description"
                required
                rows={4}
                placeholder="Symptoms, when they started, what's affected, any treatments already tried..."
                className={inputCls}
              />
            </Field>

            {/* Photo dropzone */}
            <Field label="Photos of the affected crop (up to 6)">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  addFiles(e.dataTransfer.files);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`border border-dashed px-5 py-8 text-center cursor-pointer transition-colors ${
                  dragActive
                    ? "border-[#C98A3B] bg-[#C98A3B]/5"
                    : "border-[#3A362E] hover:border-[#5A5546]"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => addFiles(e.target.files)}
                />
                <p className="text-sm text-[#B8B2A4]">
                  Drag photos here, or{" "}
                  <span className="text-[#C98A3B]">browse files</span>
                </p>
                {files.length > 0 && (
                  <p className="mt-2 text-xs font-mono text-[#8A8574]">
                    {files.length} file{files.length > 1 ? "s" : ""} attached
                  </p>
                )}
              </div>
            </Field>

            <Field label="Urgency">
              <div className="flex gap-6 text-sm">
                <label className="flex items-center gap-2">
                  <input type="radio" name="urgency" value="standard" defaultChecked />
                  Standard (24–48 hrs)
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="urgency" value="priority" />
                  Priority — crop at active risk
                </label>
              </div>
            </Field>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full sm:w-auto bg-[#C98A3B] text-[#14120F] font-medium px-8 py-3 tracking-wide hover:bg-[#DBA059] transition-colors disabled:opacity-60"
            >
              {status === "submitting" ? "Filing case…" : "Submit for diagnosis →"}
            </button>
            {status === "error" && (
              <p className="text-sm text-red-400">
                Something went wrong filing your case — try again, or reach
                us directly on WhatsApp.
              </p>
            )}
          </form>
        </div>

        {/* Side panel: process + sample report + credibility for high-value farmers */}
        <aside className="space-y-10">
          <div className="border border-[#3A362E] p-6">
            <p className="font-mono text-xs tracking-widest text-[#C98A3B] mb-4">
              WHAT HAPPENS NEXT
            </p>
            <ol className="space-y-4 text-sm text-[#B8B2A4]">
              <li>
                <span className="text-[#F0EBE0] font-medium">1. Case filed.</span>{" "}
                You get a case number immediately.
              </li>
              <li>
                <span className="text-[#F0EBE0] font-medium">2. Review.</span>{" "}
                Photos and symptoms assessed against lab diagnostic method.
              </li>
              <li>
                <span className="text-[#F0EBE0] font-medium">3. Advisory delivered.</span>{" "}
                Feedback sent by WhatsApp or phone within your urgency window.
              </li>
              <li>
                <span className="text-[#F0EBE0] font-medium">4. Follow-up.</span>{" "}
                Lab referral or a farm visit if the case needs it.
              </li>
            </ol>
          </div>

          <div className="border border-[#3A362E] p-6">
            <p className="font-mono text-xs tracking-widest text-[#C98A3B] mb-3">
              FOR LARGE-SCALE & EXPORT OPERATIONS
            </p>
            <p className="text-sm text-[#B8B2A4] leading-relaxed mb-4">
              Managing pre-export MRL risk, a seed authenticity dispute, or
              an outbreak across multiple blocks? Flag it as priority above,
              or reach out directly for a paid consultation and farm visit.
            </p>
            <a
              href="https://wa.me/254700000000"
              className="text-sm text-[#C98A3B] hover:underline"
            >
              Message on WhatsApp →
            </a>
          </div>

          <div className="border border-[#3A362E] p-6">
            <p className="font-mono text-xs tracking-widest text-[#C98A3B] mb-3">
              SEE A SAMPLE REPORT
            </p>
            <p className="text-sm text-[#B8B2A4] leading-relaxed mb-4">
              Not sure what you'll get back? See a real annotated diagnosis
              first.
            </p>
            <a href="/credentials" className="text-sm text-[#C98A3B] hover:underline">
              View credentials & method →
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}

const inputCls =
  "w-full bg-transparent border border-[#3A362E] px-4 py-2.5 text-sm text-[#F0EBE0] placeholder:text-[#5A5546] focus:outline-none focus:border-[#C98A3B] transition-colors";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
    <Header/>
    <label className="block">
      <span className="block text-xs font-mono tracking-wide text-[#8A8574] mb-2">
        {label}
      </span>
      {children}
    </label>
    <Footer/>
    </>
  );
}