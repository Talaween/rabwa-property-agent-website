import type { CollectionConfig } from 'payload'
import { authenticated } from '../access/authenticated'

export const Properties: CollectionConfig = {
  slug: 'properties',
  access: {
    admin: authenticated,
    create: authenticated,
    delete: authenticated,
    read: () => true,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['titleAr', 'type', 'price', 'propertyType', 'images', 'status', 'featured'],
    useAsTitle: 'titleAr',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'titleAr',
          type: 'text',
          required: true,
        },
        {
          name: 'titleEn',
          type: 'text',
        },
        {
          name: 'status',
          type: 'select',
          options: ['draft', 'published', 'expired'],
          defaultValue: 'draft',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'propertyType',
          type: 'select',
          options: ['apartment', 'villa', 'land', 'commercial'],
        },
        {
          name: 'type',
          type: 'select',
          options: ['sale', 'rent'],
        },
        {
          name: 'category',
          type: 'relationship',
          relationTo: 'categories',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'price',
          type: 'number',
        },
        {
          name: 'currency',
          type: 'select',
          options: ['JOD', 'USD', 'EUR', 'GBP'],
          defaultValue: 'JOD',
        },
        {
          name: 'featured',
          type: 'checkbox',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'locationAr',
          type: 'text',
        },
        {
          name: 'locationEn',
          type: 'text',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'bedrooms',
          type: 'number',
        },
        {
          name: 'bathrooms',
          type: 'number',
        },
        {
          name: 'area',
          type: 'number',
        },
      ],
    },

    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'descriptionAr',
      type: 'richText',
    },
    {
      name: 'descriptionEn',
      type: 'richText',
    },
    {
      name: 'agentNotes',
      label: 'ملاحظات',
      type: 'textarea',
      access: {
        read: ({ req: { user } }) => !!user,
        update: ({ req: { user } }) => !!user,
        create: ({ req: { user } }) => !!user,
      },
    },
    {
      name: 'attachments',
      label: 'المرفقات',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      access: {
        read: ({ req: { user } }) => !!user,
        update: ({ req: { user } }) => !!user,
        create: ({ req: { user } }) => !!user,
      },
    },
  ],
  timestamps: true,
  folders: true,
  trash: true,
}
