import Link from "next/link";
import { notFound } from "next/navigation";
import SitePage from "@/components/site-page";
import JsonLd from "@/components/json-ld";
import { projects, type Project } from "@/lib/projects";
import { projectGraph } from "@/lib/seo";
import { IMAGE_DIMENSIONS, pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}
async function getProject({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) notFound();
  return project;
}
function dims(src: string) {
  const pair = IMAGE_DIMENSIONS[src];
  return pair ? { width: pair[0], height: pair[1] } : {};
}
export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  const title = project.title + " | Haseeb Maqsood";
  const imageSrc = asset(project);
  const [width, height] = IMAGE_DIMENSIONS[imageSrc] ?? [1260, 1260];
  return pageMetadata({
    title,
    description: project.intro,
    path: `/works/${project.id}`,
    image: { url: imageSrc, width, height, alt: `${project.title} project preview` },
  });
}

function asset(project: Project, suffix = "") {
  return "/assets/work/" + project.id + suffix + (project.artwork ? ".svg" : ".webp");
}
function titleSize(title: string) {
  return title.length > 22 ? "long" : title.length > 13 ? "medium" : "short";
}
function Phone({ item, detail = false, alt }: { item: Project; detail?: boolean; alt?: string }) {
  const src =
    (item.mobile === "service" ? "/assets/services/" : "/assets/work/") +
    item.id +
    (detail ? "-mobile-detail.jpg" : "-mobile.jpg");
  return (
    <span className="study-phone">
      <img
        loading="lazy"
        decoding="async"
        src={src}
        alt={alt || item.title + " mobile view"}
        {...dims(src)}
      />
    </span>
  );
}
function Scene({ item, kind }: { item: Project; kind: "hero" | "photo" | "next-scene" }) {
  const place = item.repo ? 4 + projects.filter((p) => p.repo).indexOf(item) : projects.indexOf(item);
  const src = asset(item);
  return (
    <span className={"tile-cover study-" + kind}>
      <span
        className={"tile-scene scene-" + (Math.floor(place / 4) + 1) + " frame-" + ((place % 4) + 1)}
      >
        <img
          loading={kind === "hero" ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={kind === "hero" ? "high" : "auto"}
          src={src}
          alt={item.title + " project preview"}
          {...dims(src)}
        />
        {kind !== "photo" && item.mobile && <Phone item={item} />}
      </span>
    </span>
  );
}
function Browser({
  src,
  position,
  alt,
  host,
}: {
  src: string;
  position: number;
  alt: string;
  host: string;
}) {
  return (
    <a
      className="study-browser"
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={"Open full image · " + alt}
    >
      <span className="study-bar" aria-hidden="true">
        <span>{host}</span>
      </span>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        {...dims(src)}
        style={{ objectPosition: "50% " + position + "%" }}
      />
    </a>
  );
}
function Showcase({ project: p, host }: { project: Project; host: string }) {
  const cover = asset(p);
  if (p.video)
    return (
      <video
        className="study-video"
        controls
        playsInline
        preload="metadata"
        poster={cover}
        aria-label="Store walkthrough"
      >
        <source src={p.video} type='video/mp4; codecs="avc1.64001e, mp4a.40.2"' />
        <source src={p.video.replace(".mp4", ".webm")} type='video/webm; codecs="vp9, opus"' />
        <a href={p.video}>Open the demo</a>
      </video>
    );
  if (p.flow)
    return (
      <ol className="study-flow">
        {p.flow.map(([step, description], i) => (
          <li key={step}>
            <small>0{i + 1}</small>
            <h3>{step}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    );
  const sections = p.sections ?? [];
  return (
    <div className="study-devices">
      <div className="study-row">
        <Browser
          src={p.second ? asset(p, "-detail-2") : cover}
          position={0}
          host={host}
          alt={p.title + " overview"}
        />
        {p.mobile && <Phone item={p} alt={p.title + " on mobile"} />}
      </div>
      {(sections.length > 2 || p.second || p.mobile === "pair") && (
        <div className="study-row">
          <Browser
            src={p.id === "wombat-post" ? cover : asset(p, "-detail-1")}
            position={sections[1]}
            host={host}
            alt={p.title + " details"}
          />
          {p.mobile === "pair" && <Phone item={p} detail alt={p.title + " on mobile"} />}
        </div>
      )}
    </div>
  );
}
export default async function ProjectPage(props: Props) {
  const p = await getProject(props);
  const sequence = projects.filter((item) => !!item.repo === !!p.repo);
  const next = sequence[(sequence.indexOf(p) + 1) % sequence.length];
  const number = (item: Project) =>
    [sequence.indexOf(item) + 1, sequence.length].map((n) => String(n).padStart(2, "0")).join(" / ");
  const detail = asset(p, p.sections ? "-detail-1" : "");
  const host = p.url ? new URL(p.url).hostname.replace(/^www\./, "") : p.title;
  const destination = p.url
    ? p.repo
      ? "GitHub"
      : p.demo
        ? "Live demo"
        : "Live site"
    : p.status || (p.video ? "Video demo" : "Project preview");
  const sections = p.sections?.slice(2) ?? [];
  return (
    <SitePage className="work-page study-page">
      <JsonLd data={projectGraph(p, asset(p))} />
      <main
        id="main"
        className="inner-page section-wrap study"
        style={{ "--tint": p.tint } as React.CSSProperties}
      >
        <article>
          <div className="study-nav">
            <Link className="study-back text-link" href={p.repo ? "/works?tech=python" : "/works"}>
              {p.repo ? "Python projects" : "All work"}
            </Link>
            <small>{number(p)}</small>
          </div>
          <header className="study-intro">
            <h1 className={titleSize(p.title)}>{p.title}</h1>
            <p>{p.intro}</p>
            <small>
              {p.category}
              <br />
              <span>
                {p.stack[0]} · {destination}
              </span>
            </small>
          </header>
          <Scene item={p} kind="hero" />
          <dl className="study-meta">
            <div>
              <dt>Project</dt>
              <dd>
                {p.title}
                <span>{p.category}</span>
              </dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>{p.stack[0]}</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>
                {p.metric} {p.measure}
              </dd>
            </div>
            <div>
              <dt>{destination}</dt>
              <dd>
                <a
                  className="text-link"
                  href={p.url || p.video || asset(p)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.url ? (p.repo ? "View repository" : host) : p.video ? "Open video" : "Open image"}
                </a>
              </dd>
            </div>
          </dl>
          <section className="study-block">
            <div className="study-story">
              <h2>The brief</h2>
              <p>{p.brief}</p>
            </div>
            <Scene item={p} kind="photo" />
          </section>
          <section className="study-block">
            <div className="study-story">
              <h2>My approach</h2>
              <p>{p.approach}</p>
            </div>
            <div className="study-design">
              <div>
                <Browser
                  src={detail}
                  position={p.sections?.[0] || 0}
                  alt={p.title + " preview"}
                  host={host}
                />
              </div>
              <ul aria-label="Project tools and features">
                {p.stack.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </section>
          <section className="study-block">
            <div className="study-heading">
              <h2>
                {p.flow
                  ? "How it works"
                  : p.video
                    ? "The walkthrough"
                    : p.demo
                      ? "The demo"
                      : "The live site"}
              </h2>
              <div>
                {p.mobile && <p>Desktop and phone views from the project.</p>}
                {p.url && (
                  <a className="text-link" href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.repo ? "View source on GitHub" : "Visit " + host}
                  </a>
                )}
              </div>
            </div>
            <Showcase project={p} host={host} />
          </section>
          <section className="study-result study-block">
            <div>
              <strong>{p.metric}</strong>
              <small>{p.measure}</small>
            </div>
            <div>
              <h2>The result</h2>
              <p>{p.result}</p>
            </div>
          </section>
          {sections.length > 0 && (
            <section className="study-block">
              <div className="study-heading">
                <h2>More of the site</h2>
                <p>{sections.length} more sections. Select any view to see the full page.</p>
              </div>
              <div className="study-gallery">
                {sections.map((offset, i) => (
                  <Browser
                    key={i}
                    src={detail}
                    position={offset}
                    host={host}
                    alt={p.title + " section " + (i + 1)}
                  />
                ))}
              </div>
            </section>
          )}
        </article>
        <Link className="study-next study-block" href={"/works/" + next.id}>
          <Scene item={next} kind="next-scene" />
          <span className="next-info">
            <small>Next project</small>
            <small>{number(next)}</small>
            <strong className={titleSize(next.title)}>{next.title}</strong>
            <span>
              {next.category} · {next.stack[0]}
            </span>
            <span className="nav-arrow" aria-hidden="true">
              →
            </span>
          </span>
        </Link>
      </main>
    </SitePage>
  );
}
