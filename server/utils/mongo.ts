import { MongoClient } from 'mongodb'

let client: MongoClient | null = null

export async function getMongoClient(): Promise<MongoClient> {
  const config = useRuntimeConfig()
  const uri = config.mongoUri as string
  if (!client) {
    client = new MongoClient(uri)
    await client.connect()
  }
  return client
}

export async function getDb() {
  const c = await getMongoClient()
  return c.db('zhifeng_site')
}

export async function closeMongo(): Promise<void> {
  if (client) {
    await client.close()
    client = null
  }
}
