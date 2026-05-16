import { defineType, defineField } from 'sanity'

export const testimonialSchema = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({
      name: 'quote',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'attributedRole',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'attributedIndustry',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
  ],
})
