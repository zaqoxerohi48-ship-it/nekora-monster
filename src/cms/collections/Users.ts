import { type CollectionConfig, Forbidden } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: { useAsTitle: 'email' },
  access: {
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
