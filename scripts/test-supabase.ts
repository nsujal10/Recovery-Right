import { PrismaClient } from '@prisma/client';
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env file
dotenv.config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const databaseUrl = process.env.DATABASE_URL;

async function testConnections() {
  console.log('--- Supabase Connection Test ---');

  // 1. Test Prisma / Database Connection
  console.log('\n1. Testing Prisma Database Connection...');
  const prisma = new PrismaClient();
  try {
    // Attempt to connect and run a simple query
    await prisma.$connect();
    const profileCount = await prisma.profile.count();
    console.log('✅ Prisma connected successfully!');
    console.log(`📊 Number of profiles in database: ${profileCount}`);
  } catch (error) {
    console.error('❌ Prisma connection failed:');
    console.error(error.message);
  } finally {
    await prisma.$disconnect();
  }

  // 2. Test Supabase Client / API Connection
  console.log('\n2. Testing Supabase API Connection...');
  if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Supabase credentials missing in .env');
  } else {
    const supabase = createClient(supabaseUrl, supabaseKey);
    try {
      const { data, error } = await supabase.from('profiles').select('id').limit(1);
      if (error) {
        throw error;
      }
      console.log('✅ Supabase API connected successfully!');
      console.log('🔍 Fetched data snippet:', data);
    } catch (error) {
      console.error('❌ Supabase API connection failed:');
      console.error(error.message);
    }
  }

  console.log('\n--- Test Completed ---');
}

testConnections();
