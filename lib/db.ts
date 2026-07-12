import fs from 'fs';
import path from 'path';
import { CardDesign, Order, CardTemplate } from '../src/types'; // Tạm thời giữ đường dẫn tương đối, sau này di chuyển types ra ngoài

const DB_FILE = path.join(process.cwd(), 'db.json');

export interface LocalDB {
  designs: CardDesign[];
  orders: Order[];
  customTemplates: CardTemplate[];
  stats: {
    aiGenerations: number;
  };
}

let cachedDB: LocalDB | null = null;

export function getDB(): LocalDB {
  if (cachedDB) return cachedDB;
  
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      cachedDB = JSON.parse(data);
    } else {
      cachedDB = {
        designs: [],
        orders: [],
        customTemplates: [],
        stats: { aiGenerations: 0 }
      };
      saveDB(cachedDB);
    }
  } catch (error) {
    console.error('Failed to load local DB, using in-memory state', error);
    cachedDB = {
      designs: [],
      orders: [],
      customTemplates: [],
      stats: { aiGenerations: 0 }
    };
  }
  return cachedDB!;
}

export function saveDB(data: LocalDB) {
  try {
    cachedDB = data;
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Failed to save local DB', error);
  }
}
