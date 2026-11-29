import { PortableTextBlockComponent } from "next-sanity";
import { PortableTextBlock } from "sanity";

export type RelatedType = {
  title: string;
  slug: {
    current: string;
  };
};

export type GalleryImageType = {
  url: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
};

export type ProjectType = {
  title: string;
  slug: {
    current: string;
  };
  overview?: string;
  description?: any[];
  link?: string;
  _id: string;
  imageUrl?: string;
  imageAlt?: string;
  gallery?: GalleryImageType[];
  categories: CategoryType[];
  related: RelatedType[];
};

export type ProfileType = {
  _id: string;
  fullname: string;
  headline: string;
  image: {
    alt: string;
    src: string;
  };
  fullBio: PortableTextBlock[];
  email: string;
  phone?: string;
  location?: string;
  socialLinks: {
    github: string;
    twitter: string;
    linkedin: string;
  };
};

export type CategoryType = {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  imageUrl: string;
  parent: {
    _ref: string;
  };
  projectCount?: number;
};
