import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { PortfolioProject } from '../types/studio';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onConsultWithProject: (projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onConsultWithProject }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-[1060px] max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-black/[0.08] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 backdrop-blur text-[#111111] border border-black/[0.08] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
          aria-label="상세 보기 닫기"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 bg-[#F5F5F7] min-h-[300px] lg:min-h-[560px]">
            <ResilientImage
              src={project.imageUrl}
              alt={project.title}
              title={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 p-6 md:p-9 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#6E6E73] mb-3">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.location}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.area}</span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-[26px] md:text-[30px] font-bold tracking-tight text-[#111111] leading-tight mb-2"
              >
                {project.title}
              </h3>
              <p className="text-[13px] text-[#6E6E73] mb-6">
                {project.englishTitle} · {project.year}
              </p>

              <p className="text-[15px] leading-[1.7] text-[#1D1D1F] mb-6">
                {project.concept}
              </p>

              <div className="pt-5 border-t border-black/[0.08] space-y-4 mb-6">
                <h4 className="text-[13px] font-semibold text-[#111111]">
                  주요 적용 마감재
                </h4>
                <ul className="space-y-2 text-[13px] text-[#424245]">
                  {project.materials.map((mat) => (
                    <li key={mat} className="flex items-start gap-2.5">
                      <span className="text-[#6E6E73] select-none">—</span>
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-black/[0.08] space-y-2.5 mb-8">
                {project.highlights.map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-4 text-[13px]">
                    <span className="text-[#6E6E73]">{item.label}</span>
                    <span className="font-medium text-[#111111] text-right tabular-nums">{item.value}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4 text-[13px] pt-2 border-t border-black/[0.05]">
                  <span className="text-[#6E6E73]">참고 시공 단가</span>
                  <span className="font-semibold text-[#0066CC] tabular-nums">{project.costGuide}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onConsultWithProject(project.title);
                onClose();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-semibold text-white bg-[#111111] rounded-full hover:bg-[#2C2C2E] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>이 스타일로 견적 상담 예약하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
