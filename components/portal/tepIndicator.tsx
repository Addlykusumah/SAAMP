import { cx } from "@/lib/cx";

const STEPS = ["Tujuan Pengaduan", "Kategori Pengaduan", "Uraian dan Lampiran", "Tinjau dan Kirim"];
const PROGRESS = ["w-0", "w-1/3", "w-2/3", "w-full"];

export default function StepIndicator({ current }: { current: 1 | 2 | 3 | 4 }) {
  return (
    <div className="mb-10">
      <div className="relative max-w-3xl mx-auto">
        {/* Garis penghubung */}
        <div className="hidden sm:block absolute top-5 left-[12.5%] right-[12.5%] h-0.5 bg-outline-variant/50">
          <div className={cx("h-full bg-primary", PROGRESS[current - 1])} />
        </div>

        <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4 text-center">
          {STEPS.map((title, i) => {
            const step = i + 1;
            const done = step < current;
            const active = step === current;

            return (
              <div key={title} className="flex flex-col items-center">
                <div
                  className={cx(
                    "w-10 h-10 rounded-full flex items-center justify-center font-label-lg text-label-lg mb-2.5",
                    done || active
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container-highest text-on-surface-variant",
                    active && "ring-4 ring-primary-fixed",
                  )}
                >
                  {done ? <span className="material-symbols-outlined text-[20px]">check</span> : step}
                </div>
                <p className={cx("font-label-sm text-label-sm", done || active ? "text-primary" : "text-on-surface-variant")}>
                  Langkah {step}
                </p>
                <p
                  className={cx(
                    "font-title-md text-title-md mt-0.5",
                    active ? "text-primary" : done ? "text-on-surface" : "text-on-surface-variant",
                  )}
                >
                  {title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}