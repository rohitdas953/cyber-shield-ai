import { type User, type InsertUser, type DigitalSign, type InsertDigitalSign } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Digital Signs methods
  getAllDigitalSigns(): Promise<DigitalSign[]>;
  getDigitalSign(id: string): Promise<DigitalSign | undefined>;
  createDigitalSign(sign: InsertDigitalSign): Promise<DigitalSign>;
  updateDigitalSignStatus(id: string, status: string, content?: string): Promise<DigitalSign | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private digitalSigns: Map<string, DigitalSign>;

  constructor() {
    this.users = new Map();
    this.digitalSigns = new Map();
    
    // Initialize some default digital signs
    this.initializeDigitalSigns();
  }
  
  private initializeDigitalSigns() {
    const defaultSigns = [
      { name: 'Main Street Billboard', location: 'Main St & 1st Ave', status: 'normal', content: 'Welcome to Smart City - Your Safety is Our Priority' },
      { name: 'City Hall Display', location: 'City Hall Entrance', status: 'normal', content: 'Public Services Available 24/7' },
      { name: 'Transit Hub Screen', location: 'Central Transit Hub', status: 'normal', content: 'Next Bus: Line 42 - 5 minutes' },
      { name: 'Emergency Alert Board', location: 'Emergency Center', status: 'normal', content: 'Current Threat Level: LOW' },
      { name: 'Traffic Information Panel', location: 'Highway Entrance', status: 'normal', content: 'Traffic Conditions: Normal Flow' }
    ];
    
    defaultSigns.forEach(sign => {
      const id = randomUUID();
      const digitalSign: DigitalSign = {
        id,
        name: sign.name,
        location: sign.location,
        status: sign.status,
        content: sign.content,
        lastUpdate: new Date().toISOString()
      };
      this.digitalSigns.set(id, digitalSign);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  async getAllDigitalSigns(): Promise<DigitalSign[]> {
    return Array.from(this.digitalSigns.values());
  }
  
  async getDigitalSign(id: string): Promise<DigitalSign | undefined> {
    return this.digitalSigns.get(id);
  }
  
  async createDigitalSign(insertSign: InsertDigitalSign): Promise<DigitalSign> {
    const id = randomUUID();
    const sign: DigitalSign = { 
      id,
      name: insertSign.name,
      location: insertSign.location,
      status: insertSign.status || 'normal',
      content: insertSign.content || 'Default Content',
      lastUpdate: new Date().toISOString()
    };
    this.digitalSigns.set(id, sign);
    return sign;
  }
  
  async updateDigitalSignStatus(id: string, status: string, content?: string): Promise<DigitalSign | undefined> {
    const sign = this.digitalSigns.get(id);
    if (!sign) return undefined;
    
    const updatedSign: DigitalSign = {
      ...sign,
      status,
      content: content || sign.content,
      lastUpdate: new Date().toISOString()
    };
    
    this.digitalSigns.set(id, updatedSign);
    return updatedSign;
  }
}

export const storage = new MemStorage();
