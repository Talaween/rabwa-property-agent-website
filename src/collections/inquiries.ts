import type { CollectionConfig } from 'payload'

import { authenticated } from '../access/authenticated'

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  access: {
    admin: authenticated,
    create: () => true,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['fullName', 'email', 'phone', 'message', 'status', 'receivedAt', 'answeredAt'],
    useAsTitle: 'fullName',
  },
  fields: [
    {
      name: 'fullName',
      type: 'text',
    },
    {
      name: 'email',
      type: 'email',
    },
    {
      name: 'phone',
      type: 'text',
    },
    {
      name: 'message',
      type: 'text',
    },
    {
      name: 'property',
      type: 'relationship',
      relationTo: 'properties',
    },
    {
      name: 'status',
      type: 'select',
      options: ['pending', 'answered', 'closed'],
    },
    {
      name: 'receivedAt',
      type: 'date',
    },
    {
      name: 'answeredAt',
      type: 'date',
    },
  ],
  timestamps: true,
  folders: true,
  trash: true,
}
