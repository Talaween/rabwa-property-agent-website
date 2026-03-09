import { getPayload } from 'payload'
import config from '@/payload.config'
import HomePageClient from './page.client'

export async function HomePage() {
  const payload = await getPayload({ config })

  const featuredProperties = await payload.find({
    collection: 'properties',
    where: {
      and: [
        {
          featured: {
            equals: true,
          },
        },
        {
          status: {
            equals: 'published',
          },
        },
      ],
    },
    limit: 8,
  })
  return (
    <>
      <HomePageClient featuredProperties={featuredProperties.docs} />
    </>
  )
}

export default HomePage
