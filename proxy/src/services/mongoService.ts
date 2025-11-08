import { MongoClient, Db } from 'mongodb';
import { MongoCredentials, IDatabaseService } from '../types';

export class MongoService implements IDatabaseService {
  private client: MongoClient;
  private connectionString: string;

  constructor(credentials: MongoCredentials) {
    this.connectionString = credentials.connectionString;
    this.client = new MongoClient(this.connectionString);
  }

  async testConnection(): Promise<boolean> {
    try {
      await this.client.connect();
      await this.client.db('admin').command({ ping: 1 });
      return true;
    } catch (error) {
      console.error('MongoDB connection test failed:', error);
      return false;
    } finally {
      await this.client.close();
    }
  }

  async getSchemas(): Promise<{ name: string }[]> {
    try {
      await this.client.connect();
      const db = this.client.db();
      const collections = await db.listCollections().toArray();
      return collections.map(col => ({ name: col.name }));
    } catch (error) {
      console.error('Error fetching MongoDB schemas:', error);
      throw error;
    } finally {
      await this.client.close();
    }
  }

  async getData(schemaName: string, page: number, limit: number): Promise<{ data: any[], total: number }> {
    try {
      await this.client.connect();
      const db = this.client.db();
      const collection = db.collection(schemaName);
      
      const skip = (page - 1) * limit;
      const data = await collection.find({}).skip(skip).limit(limit).toArray();
      const total = await collection.countDocuments();

      return { data, total };
    } catch (error) {
      console.error('Error fetching MongoDB data:', error);
      throw error;
    } finally {
      await this.client.close();
    }
  }
}
