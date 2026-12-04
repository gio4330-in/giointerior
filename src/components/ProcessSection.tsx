import { PROCESS_STEPS } from '../data/studioData';

export function ProcessSection() {
  return (
    <section id="process" className="bg-[#F5F5F7] py-20 md:py-28 border-b border-black/[0.06]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-[12px] font-semibold tracking-[0.1em] text-[#6E6E73] mb-3">
            GIO INTERIOR PROCESS
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-[#111111] text-balance">
            무료 방문 실측부터 책임 사후관리까지,
            <br />
            투명하고 꼼꼼한 4단계 시공 절차
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-2xl p-7 border border-black/[0.06] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[13px] mb-5">
                  <span className="font-display font-bold text-[#111111] tabular-nums">
                    {step.number}
                  </span>
                  <span className="text-[#6E6E73] font-medium tabular-nums">{step.duration}</span>
                </div>

                <h3 className="text-[17px] font-bold tracking-tight text-[#111111] mb-3 leading-snug">
                  {step.title}
                </h3>

                <p className="text-[14px] leading-[1.65] text-[#424245] mb-6">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 border-t border-black/[0.06]">
                <p className="text-[11px] font-semibold text-[#6E6E73] mb-1">핵심 산출물</p>
                <p className="text-[13px] font-medium text-[#111111]">{step.deliverable}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
