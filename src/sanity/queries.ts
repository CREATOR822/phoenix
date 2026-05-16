// NOTE: When using sanityFetch with these queries in generateMetadata or static params,
// always pass stega: false to prevent invisible Unicode characters corrupting page titles,
// OG tags, and canonical URLs. (RESEARCH.md Pitfall 3)
import { defineQuery } from 'next-sanity'

export const caseStudiesQuery = defineQuery(`*[_type == "caseStudy"] | order(publishedDate desc) {
  _id,
  title,
  "slug": slug.current,
  industry,
  heroMetric,
  publishedDate,
}`)

export const servicesQuery = defineQuery(`*[_type == "service"] | order(_createdAt asc) {
  _id,
  title,
  "slug": slug.current,
  tagline,
  capabilities,
}`)

export const teamQuery = defineQuery(`*[_type == "teamBio"] | order(name asc) {
  _id,
  name,
  role,
  shortBio,
  photo,
}`)

export const testimonialsQuery = defineQuery(`*[_type == "testimonial"] {
  _id,
  quote,
  attributedRole,
  attributedIndustry,
}`)

// Homepage probe query — used by Phase 1 skeleton page to prove Sanity fetch (D-06)
export const homepageProbeQuery = defineQuery(`*[_type == "caseStudy"][0]{
  _id,
  title,
  "slug": slug.current,
  industry,
  heroMetric,
}`)
