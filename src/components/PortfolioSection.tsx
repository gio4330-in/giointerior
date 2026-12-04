import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NAVER_BLOG_URL, PORTFOLIO_PROJECTS } from '../data/studioData';
import { PortfolioCategory, PortfolioProject } from '../types/studio';
import { ResilientImage } from './ResilientImage';
import { ProjectModal } from './ProjectModal';

interface PortfolioSectionProps {
  onConsultWithProject: (projectTitle: string) => void;
}

const CATEGORIES: PortfolioCategory[] = ['전체', '주거 공간', '주방 · 욕실', '상업 공간'];

export function PortfolioSection({ onConsultWithProject }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('전체');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    selectedCategory === '전체'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="bg-[#F5F5F7] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.1em] text-[#6E6E73] mb-3">
              GIO INTERIOR PORTFOLIO
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-[#111111] text-balance">
              관악구 · 낙성대 · 인헌동 실제 시공 포트폴리오
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-white rounded-full border border-black/[0.08] self-start md:self-auto overflow-x-auto max-w-full"
            role="tablist"
            aria-label="포트폴리오 카테고리 필터"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-[13px] font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-white'
                      : 'text-[#6E6E73] hover:text-[#111111]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const isWide = selectedCategory === '전체' && (index === 0 || index === 6);
            return (
              <article
                key={project.id}
                className={`group bg-white rounded-2xl overflow-hidden border border-black/[0.06] transition-transform duration-200 hover:-translate-y-0.5 ${
                  isWide ? 'md:col-span-2' : 'col-span-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC]"
                >
                  <div
                    className={`relative overflow-hidden bg-[#EAEAEF] ${
                      isWide ? 'aspect-[16/9] md:aspect-[2/1]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={project.imageUrl}
                      alt={project.title}
                      title={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6 md:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6E6E73] mb-2">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.area}</span>
                    </div>

                    <div className="flex items-start justify-between gap-4 mb-2.5">
                      <h3 className="font-display text-[20px] font-bold tracking-tight text-[#111111] group-hover:text-[#0066CC] transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-[12px] font-medium text-[#6E6E73] tabular-nums shrink-0 pt-1">
                        {project.year}
                      </span>
                    </div>

                    <p className="text-[14px] leading-[1.6] text-[#424245] line-clamp-2">
                      {project.summary}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        <div className="mt-12 pt-8 border-t border-black/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[14px] text-[#424245]">
            지오인테리어 공식 블로그에서 철거·설비 공정 과정과 관악구·서울 시공 후기를 더 자세히 보실 수 있습니다.
          </p>
          <a
            href={NAVER_BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#111111] hover:text-[#0066CC] transition-colors whitespace-nowrap shrink-0"
          >
            <span>blog.naver.com/giolivart 전체 시공 기록 보기</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onConsultWithProject={onConsultWithProject}
      />
    </section>
  );
}
