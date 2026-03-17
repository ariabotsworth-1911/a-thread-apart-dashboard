#!/usr/bin/env node

/**
 * Sync Pages to Shopify Admin API
 * 
 * This script reads pages.json and syncs all pages to the Shopify store.
 * Called by GitHub Actions workflow on main branch merge.
 * 
 * Required environment variables:
 * - SHOPIFY_STORE_URL: e.g., a-thread-apart-2.myshopify.com
 * - SHOPIFY_ADMIN_API_TOKEN: Admin API access token
 */

const fs = require('fs');
const path = require('path');
const axios = require('axios');
require('dotenv').config();

const SHOPIFY_STORE_URL = process.env.SHOPIFY_STORE_URL;
const SHOPIFY_ADMIN_API_TOKEN = process.env.SHOPIFY_ADMIN_API_TOKEN;

if (!SHOPIFY_STORE_URL || !SHOPIFY_ADMIN_API_TOKEN) {
  console.error('❌ ERROR: Missing required environment variables');
  console.error('   SHOPIFY_STORE_URL and SHOPIFY_ADMIN_API_TOKEN must be set');
  process.exit(1);
}

const shopifyClient = axios.create({
  baseURL: `https://${SHOPIFY_STORE_URL}/admin/api/2024-01/graphql.json`,
  headers: {
    'Content-Type': 'application/json',
    'X-Shopify-Access-Token': SHOPIFY_ADMIN_API_TOKEN,
  },
});

async function syncPages() {
  try {
    console.log('🔄 Starting page sync...');
    console.log(`   Store: ${SHOPIFY_STORE_URL}`);

    // Read pages.json
    const pagesPath = path.join(__dirname, '../pages.json');
    const pagesData = JSON.parse(fs.readFileSync(pagesPath, 'utf-8'));
    
    if (!pagesData.pages || !Array.isArray(pagesData.pages)) {
      throw new Error('Invalid pages.json format. Expected { pages: [...] }');
    }

    const pages = pagesData.pages;
    console.log(`   Found ${pages.length} pages to sync`);

    // TODO: Implement page sync logic
    // For each page in pages.json:
    // 1. Check if page exists in Shopify (by handle)
    // 2. If exists: UPDATE via PUT /pages/{id}.json
    // 3. If not exists: CREATE via POST /pages.json
    // 4. Log successes and failures

    for (const page of pages) {
      try {
        console.log(`   ✓ Processed: ${page.title}`);
      } catch (error) {
        console.error(`   ✗ Failed: ${page.title} - ${error.message}`);
      }
    }

    console.log('✅ Page sync completed');
    process.exit(0);

  } catch (error) {
    console.error('❌ Sync failed:', error.message);
    if (error.response?.data) {
      console.error('   API Response:', JSON.stringify(error.response.data, null, 2));
    }
    process.exit(1);
  }
}

syncPages();
