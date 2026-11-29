import {
  HeroPortrait,
  HomeCategory,
  ProjectsShowcase,
  StructuredData,
} from "@/app/(site)/components";
import { PortableText } from "@portabletext/react";
import { groq } from "next-sanity";
import Link from "next/link";
import { Fragment } from "react";
import { ProfileType, ProjectType } from "../types";
import { myPortableTextComponents } from "../utils/portableText";
import { client, missingDocument } from "../utils/sanity.client";
import SocialLinkItem from "./components/SocialLinkItem";

/** Newest first, the same order as /projects. */
const getProjects = async (): Promise<ProjectType[]> => {
  return client.fetch(
    groq`*[_type == "project"] | order(date desc, _createdAt desc) {
        title,
        slug,
        overview,
        _id,
        link,
        "imageUrl": image.asset->url
      }`,
  );
};

const getProfile = async (): Promise<ProfileType | null> => {
  return client.fetch(
    groq`*[_type == "profile"][0]{
      _id,
      fullname,
        headline,
        fullBio,
        image {alt, "src":asset->url},
        email,
        socialLinks
    }`,
  );
};

export const revalidate = 10;

const HomePage = async () => {
  const [data, projects] = await Promise.all([getProfile(), getProjects()]);
  if (!data) throw missingDocument("profile");

  return (
    <div className="space-y-16 animate-fade-in">
      <StructuredData profile={data} />

      {/* Hero Section */}
      <section className="relative isolate py-12 lg:py-20">
        {/* Slowly drifting colour behind the hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          {/* Radial gradients fade out inside their own box, so the clip at
              the section's edge never shows as a hard line. */}
          <div className="absolute left-0 top-0 h-[28rem] w-[28rem] bg-[radial-gradient(circle,theme(colors.primary.500/15%),transparent_65%)] motion-safe:animate-drift" />
          <div
            className="absolute right-0 top-[15%] h-[32rem] w-[32rem] bg-[radial-gradient(circle,theme(colors.accent.500/15%),transparent_65%)] motion-safe:animate-drift"
            style={{ animationDelay: "-8s" }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 space-y-6">
            <Link
              href="/projects"
              className="inline-block motion-safe:animate-blur-in"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-medium border border-primary-100 dark:border-primary-800 transition-colors hover:border-primary-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                </span>
                Available for projects
              </div>
            </Link>

            {/* Each word rises out of its own mask */}
            <h1 className="text-5xl lg:text-7xl font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              {data.fullname.split(" ").map((word, i) => (
                <Fragment key={i}>
                  {i > 0 && " "}
                  <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
                    <span
                      className="inline-block motion-safe:animate-reveal-up"
                      style={{ animationDelay: `${150 + i * 120}ms` }}
                    >
                      {word}
                    </span>
                  </span>
                </Fragment>
              ))}
            </h1>

            <p
              className="text-xl text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed motion-safe:animate-blur-in"
              style={{ animationDelay: "450ms" }}
            >
              {data.headline}
            </p>

            <div
              className="flex flex-wrap gap-4 motion-safe:animate-blur-in"
              style={{ animationDelay: "600ms" }}
            >
              <div className="flex items-center gap-3 p-2 bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-slate-200 dark:border-white/10 rounded-2xl shadow-sm">
                {[
                  {
                    alt: "Github",
                    src: "/images/socials/github.svg",
                    url: data.socialLinks.github,
                  },
                  {
                    alt: "LinkedIn",
                    src: "/images/socials/linkedin-in.svg",
                    url: data.socialLinks.linkedin,
                  },
                  {
                    alt: "X",
                    src: "/images/socials/x-twitter.svg",
                    url: data.socialLinks.twitter,
                  },
                ].map((social, i) => (
                  <span
                    key={social.alt}
                    className="inline-flex motion-safe:animate-pop-in"
                    style={{ animationDelay: `${750 + i * 90}ms` }}
                  >
                    <SocialLinkItem
                      imgAlt={social.alt}
                      imgSrc={social.src}
                      url={social.url}
                    />
                  </span>
                ))}
                <div className="w-px h-6 bg-slate-200 dark:bg-white/10" />
                <a
                  href={`mailto:${data.email}`}
                  className="group/hire relative overflow-hidden px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl transition-all duration-300 font-medium text-sm shadow-lg shadow-primary-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary-500/40 motion-safe:animate-pop-in"
                  style={{ animationDelay: "1020ms" }}
                >
                  <span className="relative z-10">Hire Me</span>
                  {/* A streak of light sweeps across on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover/hire:opacity-100 motion-safe:group-hover/hire:animate-shine"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <HeroPortrait src={data.image?.src} alt={data.image?.alt} />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div
            className="prose prose-lg dark:prose-invert prose-slate dark:prose-slate max-w-none 
            prose-headings:font-display prose-headings:font-bold prose-p:leading-relaxed prose-a:text-primary-500"
          >
            <PortableText
              value={data.fullBio}
              components={myPortableTextComponents}
            />
          </div>
        </div>
      </section>

      <ProjectsShowcase projects={projects} />

      <HomeCategory />
    </div>
  );
};

export default HomePage;
