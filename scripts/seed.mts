import { MongoClient } from 'mongodb'
import {
  getMockAbout,
  getMockNews,
  getMockProducts,
  getMockResources,
  getMockSite,
  getMockSolutions,
} from '../server/utils/mock-data.ts'

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017'

async function main() {
  const client = new MongoClient(uri)
  await client.connect()
  const db = client.db('zhifeng_site')

  const locales = ['zh-CN', 'en', 'kk'] as const

  for (const locale of locales) {
    await db.collection('site_settings').updateOne(
      { locale },
      {
        $set: { ...getMockSite(locale), updatedAt: new Date() },
      },
      { upsert: true },
    )

    await db.collection('solutions').deleteMany({ locale })
    for (const doc of getMockSolutions(locale)) {
      await db.collection('solutions').insertOne({ ...doc, updatedAt: new Date() })
    }

    await db.collection('products').deleteMany({ locale })
    for (const doc of getMockProducts(locale)) {
      await db.collection('products').insertOne({ ...doc, updatedAt: new Date() })
    }

    await db.collection('resources').deleteMany({ locale })
    for (const doc of getMockResources(locale)) {
      await db.collection('resources').insertOne({ ...doc, updatedAt: new Date() })
    }

    await db.collection('news').deleteMany({ locale })
    for (const doc of getMockNews(locale)) {
      await db.collection('news').insertOne({ ...doc, updatedAt: new Date() })
    }

    await db.collection('pages').updateOne(
      { locale, slug: 'about' },
      { $set: { ...getMockAbout(locale), updatedAt: new Date() } },
      { upsert: true },
    )
  }

  await db.collection('indexes_meta').updateOne(
    { _id: 'seed' },
    { $set: { at: new Date() } },
    { upsert: true },
  )

  await client.close()
  console.log('Seed completed for locales:', locales.join(', '))
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
