"use client";

import dynamic from "next/dynamic";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
const TopBar = dynamic(() => import("@/components/TopBar"), { ssr: false });
const Navbar = dynamic(() => import("@/components/Navbar"), { ssr: false });
const Gallery = dynamic(() => import("@/components/Gallery"), { ssr: false });
const Portfolio = dynamic(() => import("@/components/Portfolio"), { ssr: false });
const Testimonials = dynamic(() => import("@/components/Testimonials"), { ssr: false });
const PartnerTestimonials = dynamic(() => import("@/components/PartnerTestimonials"), { ssr: false });
const CTA = dynamic(() => import("@/components/CTA"), { ssr: false });
const Contact = dynamic(() => import("@/components/Contact"), { ssr: false });
const ProjectVideos = dynamic(() => import("@/components/ProjectVideos"), { ssr: false });
const WhatsAppButton = dynamic(() => import("@/components/WhatsAppButton"), { ssr: false });

export { CustomCursor, TopBar, Navbar, Gallery, Portfolio, Testimonials, PartnerTestimonials, CTA, Contact, ProjectVideos, WhatsAppButton };
