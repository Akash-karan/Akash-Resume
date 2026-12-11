import Link from "next/link";
import About from "@/components/About";
import Nav from "@/components/Nav";
import WorkShowcaseCard from "@/components/WorkShowcaseCard";
import { getAdjacentProjects, type DetailSection, type Project } from "@/lib/projects";

const pagerButtonClass =
  "inline-flex items-center justify-center gap-[4px] rounded-full border border-[#d0d5dd] bg-white px-[14px] py-[10px] text-[14px] font-black leading-[20px] text-[#344054] shadow-[0px_1px_2px_0px_#1018280d] transition-[transform,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[3px] hover:bg-neutral-50 hover:shadow-[0px_6px_0px_0px_#000] active:translate-y-0 active:bg-neutral-100 active:shadow-none";

function Section({ section }: { section: DetailSection }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-sans text-[20px] font-bold leading-[30px] text-black">{section.title}</h2>
      <div className={`flex flex-col ${section.compact ? "" : "gap-3"}`}>
        {section.paragraphs.map((text) => (
          <p key={text} className="font-sans text-[16px] font-medium leading-[24px] text-ink-soft">
            {text}
          </p>
        ))}
      </div>
    </section>
  );
}

export default function WorkDetail({ project }: { project: Project }) {
  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <>
      <Nav />
      <main className={`relative w-full pt-[80px] sm:pt-[100px] lg:pt-[125px] ${project.aboutLabel ? "" : "pb-20"}`}>
        <div className="relative mx-auto w-full max-w-[1136px] px-6 md:max-w-[722px] lg:max-w-[1136px]">
          <article className="relative flex flex-col gap-6 overflow-hidden rounded-[12px] border border-[#eaecf0] bg-white px-6 py-6 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.1),0px_1px_2px_0px_rgba(16,24,40,0.06)] sm:gap-8 sm:px-10 sm:py-8">
            <div className="absolute right-[-71.56px] top-[-33.32px] z-10 hidden w-[600.56px] origin-top-left -rotate-6 lg:block">
              <WorkShowcaseCard project={project} />
            </div>

            <Link
              href="/#works"
              className="-ml-[4px] inline-flex w-fit items-center gap-[2px] font-sans text-[16px] font-bold leading-[24px] text-[#344054] transition-colors hover:text-brand"
            >
              <img src="/images/work/detail/chevron-left.svg" alt="" aria-hidden="true" width={18} height={18} />
              Back
            </Link>

            <div className="mx-auto mt-2 w-full max-w-[600px] -rotate-3 px-1 lg:hidden">
              <WorkShowcaseCard project={project} />
            </div>

            <header className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h1 className="font-sans text-[28px] font-black leading-[36px] tracking-[-0.72px] text-black sm:text-[36px] sm:leading-[44px]">
                  {project.title}
                </h1>
                <span className="rounded-full bg-[#47cd89] px-[8px] py-[2px] font-sans text-[14px] font-medium leading-[20px] text-white">
                  {project.status}
                </span>
              </div>
              <div className="flex flex-wrap gap-[8px]">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#f2f4f7] px-[8px] py-[2px] font-sans text-[14px] font-medium leading-[20px] text-[#667085]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </header>

            <div className="h-px w-full bg-[#eaecf0]" />

            <div className="flex flex-col gap-8">
              {project.sections.map((section) => (
                <Section key={section.title} section={section} />
              ))}
            </div>
          </article>

          <nav aria-label="More projects" className="mt-10 flex items-center justify-center gap-6">
            {previous && (
              <Link href={`/work/${previous.slug}`} className={pagerButtonClass} aria-label={`Previous project: ${previous.title}`}>
                <img src="/images/work/detail/chevron-left.svg" alt="" aria-hidden="true" width={20} height={20} />
                <span className="px-[2px]">Previous</span>
              </Link>
            )}
            {next && (
              <Link href={`/work/${next.slug}`} className={pagerButtonClass} aria-label={`Next project: ${next.title}`}>
                <span className="px-[2px]">Next</span>
                <img src="/images/work/detail/chevron-right.svg" alt="" aria-hidden="true" width={20} height={20} />
              </Link>
            )}
          </nav>
        </div>

        {project.aboutLabel && <About label={project.aboutLabel} id="about-me" />}
      </main>
    </>
  );
}
