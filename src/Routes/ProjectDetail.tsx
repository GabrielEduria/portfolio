import { useEffect, useState, type CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Motion,
  NavBar,
  Tag,
  Button,
  Footer,
  ImageSpinner,
  PageBackground,
} from "../components";
import { projectCards, projectCategories, getProjectBySlug } from "../constants/projectData";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Fullscreen photo viewer. Arrow keys / buttons to move, Esc or click outside to close.
const Lightbox = ({ images, index, title, onClose, onChange }) => {
  const hasMany = images.length > 1;
  const prev = () => onChange((index - 1 + images.length) % images.length);
  const next = () => onChange((index + 1) % images.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (hasMany && e.key === "ArrowLeft") prev();
      if (hasMany && e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const navButton = "absolute top-1/2 -translate-y-1/2 text-white text-xl p-4 cursor-pointer hover:scale-110 transition";

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button type="button" aria-label="Close" className="absolute top-4 right-4 text-white text-xl p-2 cursor-pointer" onClick={onClose}>
        <i className="fa-solid fa-xmark" />
      </button>
      {hasMany && (
        <button type="button" aria-label="Previous photo" className={`${navButton} left-2`} onClick={(e) => { e.stopPropagation(); prev(); }}>
          <i className="fa-solid fa-chevron-left" />
        </button>
      )}
      <img
        src={images[index]}
        alt={`${title} screenshot ${index + 1}`}
        className="max-h-[90vh] max-w-full rounded-lg object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      {hasMany && (
        <button type="button" aria-label="Next photo" className={`${navButton} right-2`} onClick={(e) => { e.stopPropagation(); next(); }}>
          <i className="fa-solid fa-chevron-right" />
        </button>
      )}
      {hasMany && (
        <span className="absolute bottom-4 text-xs text-white/70">
          {index + 1} / {images.length}
        </span>
      )}
    </div>
  );
};

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Close the viewer when moving to another project via prev/next
  useEffect(() => setOpenIndex(null), [slug]);

  useEffect(() => {
    if (project) document.title = `${project.title} | Gabriel Eduria`;
    return () => { document.title = "Gabriel Eduria | Developer"; };
  }, [project]);

  if (!project) {
    return (
      <div className="relative w-full min-h-screen">
        <PageBackground />
        <NavBar />
        <div className="max-w-[880px] mx-auto p-6 text-center pt-20">
          <h2 className="text-2xl font-bold mb-3">Project not found</h2>
          <p className="text-gray-500 mb-6">The project you're looking for doesn't exist or has moved.</p>
          <Link to="/projects" className="font-semibold underline">Back to all projects</Link>
        </div>
      </div>
    );
  }

  const images = project.gallery?.length ? project.gallery : [project.image];
  const hasMany = images.length > 1;
  const category = projectCategories.find((c) => c.id === project.category);

  const position = projectCards.findIndex((p) => p.slug === project.slug);
  const prevProject = projectCards[(position - 1 + projectCards.length) % projectCards.length];
  const nextProject = projectCards[(position + 1) % projectCards.length];

  return (
    <div className="relative w-full min-h-screen">
      <PageBackground />
      <Motion>
        <NavBar />
        <article className="w-full max-w-[880px] mx-auto p-6">
          <Link
            to={category ? `/projects?category=${category.id}` : "/projects"}
            className="inline-flex items-center text-xs text-gray-500 hover:text-current transition mb-6"
          >
            <i className="fa-solid fa-arrow-left mr-2" />
            {category ? category.label : "All projects"}
          </Link>

          <header className="mb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl sm:text-4xl font-bold">{project.title}</h2>
              <span className="text-base font-semibold text-gray-500">{project.year}</span>
            </div>
            {category && (
              <span className="inline-flex items-center gap-2 mt-2 text-[11px] uppercase tracking-wide text-gray-500">
                <i className={category.icon} /> {category.label}
              </span>
            )}
            <p className="mt-3 text-base text-gray-700 dark:text-gray-300">{project.shortDescription}</p>

            {(project.live || project.url) && (
              <div className="flex gap-3 mt-4">
                {project.live && (
                  <Button href={project.live}>
                    <i className="fa-solid fa-arrow-right -rotate-50 mr-2" />
                    Visit Live Site
                  </Button>
                )}
                {project.url && (
                  <Button href={project.url}>
                    <i className="fa-solid fa-folder mr-2" />
                    View Repo
                  </Button>
                )}
              </div>
            )}
          </header>

          {/* A project with a video shows the video; otherwise the photo carousel */}
          {project.video ? (
          <div className="mb-8 rounded-2xl overflow-hidden shadow-xl bg-neutral-900">
            <video
              key={project.slug}
              src={project.video}
              poster={project.image}
              controls
              playsInline
              preload="metadata"
              className="block w-full aspect-video"
            />
          </div>
          ) : (
          /* Photo carousel: slides by itself every 4s, pauses on hover, click a photo to open it fullscreen */
          <div className="mb-8 rounded-2xl overflow-hidden shadow-xl bg-neutral-900">
            <Swiper
              key={project.slug}
              modules={[Autoplay, Navigation, Pagination]}
              loop={hasMany}
              navigation={hasMany}
              pagination={hasMany ? { clickable: true } : false}
              autoplay={hasMany ? { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
              style={{
                "--swiper-navigation-color": "#fff",
                "--swiper-pagination-color": "#fff",
                "--swiper-pagination-bullet-inactive-color": "#fff",
                "--swiper-navigation-size": "28px",
              } as CSSProperties}
              className="w-full"
            >
              {images.map((src, i) => (
                <SwiperSlide key={src}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(i)}
                    className="block w-full aspect-video cursor-zoom-in"
                    aria-label={`Open photo ${i + 1} fullscreen`}
                  >
                    <ImageSpinner
                      src={src}
                      alt={`${project.title} screenshot ${i + 1}`}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-contain"
                    />
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            <section className="md:col-span-2">
              <h3 className="text-lg font-bold mb-2">About the project</h3>
              <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{project.fullDescription}</p>
            </section>
            <section>
              <h3 className="text-lg font-bold mb-2">Tech stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </section>
          </div>

          <nav className="flex justify-between gap-4 border-t border-gray-300 dark:border-gray-700 pt-6 text-xs">
            <Link to={`/projects/${prevProject.slug}`} className="flex flex-col hover:opacity-70 transition min-w-0">
              <span className="text-gray-500"><i className="fa-solid fa-arrow-left mr-2" />Previous</span>
              <span className="font-semibold truncate">{prevProject.title}</span>
            </Link>
            <Link to={`/projects/${nextProject.slug}`} className="flex flex-col items-end text-right hover:opacity-70 transition min-w-0">
              <span className="text-gray-500">Next<i className="fa-solid fa-arrow-right ml-2" /></span>
              <span className="font-semibold truncate">{nextProject.title}</span>
            </Link>
          </nav>
        </article>
        <Footer />
      </Motion>

      {openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          title={project.title}
          onClose={() => setOpenIndex(null)}
          onChange={setOpenIndex}
        />
      )}
    </div>
  );
};

export default ProjectDetail;
