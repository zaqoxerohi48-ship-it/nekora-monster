import { type CollectionConfig, Forbidden } from 'payload'
import { isAdmin } from '../access.ts'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  labels: { singular: 'Администратор', plural: 'Администраторы' },
  admin: { group: false, hideAPIURL: true, useAsTitle: 'email' },
  access: {
    read: isAdmin,
    update: isAdmin,
    create: () => false,
    delete: () => false
  },
  hooks: {
    beforeChange: [
      ({ operation, data }) => {
        // Payload's first-user endpoint bypasses create access.
        if (operation === 'create' && (process.env.NODE_ENV !== 'development' || process.env.PAYLOAD_SETUP !== 'true')) {
          throw new Forbidden()
        }

        return { ...data, role: 'admin' }
      }
    ]
  },
  fields: [
    {
      name: 'role',
      type: 'text',
      hidden: true,
      required: true,
      unique: true,
      defaultValue: 'admin'
    }
  ]
}
