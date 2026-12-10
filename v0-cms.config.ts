import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    site: defineCollection({
      label: 'Portfolio details',
      schema: defaultSchema.extend({
        location: fields.text(),
        role: fields.text(),
        email: fields.email(),
        heroHeading: fields.textarea(),
        heroAccent: fields.text(),
        heroIntro: fields.textarea(),
        aboutLead: fields.textarea(),
        aboutBody: fields.markdown(),
        currentlyLearning: fields.textarea(),
        currentlyBuilding: fields.textarea(),
        lookingFor: fields.textarea(),
        linkedIn: fields.url().optional(),
        github: fields.url().optional(),
        principles: z.array(z.object({
          headline: z.string().min(1),
          description: z.string().min(1),
        })).default([]),
      }),
    }),
    projects: defineCollection({
      label: 'Portfolio projects',
      schema: defaultSchema.extend({
        category: z.string().min(1),
        problem: fields.textarea(),
        role: fields.textarea(),
        tools: fields.tags(),
        liveUrl: fields.url().optional(),
        order: z.number().int().default(0),
        featured: z.boolean().default(false),
        nextStep: fields.textarea().optional(),
      }),
    }),
    skills: defineCollection({
      label: 'Skills',
      schema: defaultSchema.extend({
        project: fields.reference('projects'),
        order: z.number().int().default(0),
        proof: fields.textarea(),
      }),
    }),
    history: defineCollection({
      label: 'Experience',
      schema: defaultSchema.extend({
        dateRange: fields.text(),
        organisation: fields.text(),
        role: fields.text(),
        order: z.number().int().default(0),
      }),
    }),
    certifications: defineCollection({
      label: 'Certificates',
      schema: defaultSchema.extend({
        issuer: fields.text().optional(),
        area: z.enum(['Cloud and data', 'Security and AI', 'Development', 'Business']),
        issued: fields.text().optional(),
        whyItMatters: fields.textarea(),
        certificateUrl: z.string().optional(),
        order: z.number().int().default(0),
      }),
    }),
  },
})
