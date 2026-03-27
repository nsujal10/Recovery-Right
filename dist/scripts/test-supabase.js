"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const supabase_js_1 = require("@supabase/supabase-js");
const dotenv = __importStar(require("dotenv"));
const path = __importStar(require("path"));
dotenv.config({ path: path.join(__dirname, '../.env') });
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const databaseUrl = process.env.DATABASE_URL;
async function testConnections() {
    console.log('--- Supabase Connection Test ---');
    console.log('\n1. Testing Prisma Database Connection...');
    const prisma = new client_1.PrismaClient();
    try {
        await prisma.$connect();
        const profileCount = await prisma.profile.count();
        console.log('✅ Prisma connected successfully!');
        console.log(`📊 Number of profiles in database: ${profileCount}`);
    }
    catch (error) {
        console.error('❌ Prisma connection failed:');
        console.error(error.message);
    }
    finally {
        await prisma.$disconnect();
    }
    console.log('\n2. Testing Supabase API Connection...');
    if (!supabaseUrl || !supabaseKey) {
        console.error('❌ Supabase credentials missing in .env');
    }
    else {
        const supabase = (0, supabase_js_1.createClient)(supabaseUrl, supabaseKey);
        try {
            const { data, error } = await supabase.from('profiles').select('id').limit(1);
            if (error) {
                throw error;
            }
            console.log('✅ Supabase API connected successfully!');
            console.log('🔍 Fetched data snippet:', data);
        }
        catch (error) {
            console.error('❌ Supabase API connection failed:');
            console.error(error.message);
        }
    }
    console.log('\n--- Test Completed ---');
}
testConnections();
//# sourceMappingURL=test-supabase.js.map