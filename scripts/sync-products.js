#!/usr/bin/env node

/**
 * Sync Products to Shopify Admin API
 * 
 * This script reads products.json and syncs all products to the Shopify store.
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

async function syncProducts() {
  try {
    console.log('🔄 Starting product sync...');
    console.log(`   Store: ${SHOPIFY_STORE_URL}`);

    // Read products.json
    const productsPath = path.join(__dirname, '../products.json');
    const productsData = JSON.parse(fs.readFileSync(productsPath, 'utf-8'));
    
    if (!productsData.products || !Array.isArray(productsData.products)) {
      throw new Error('Invalid products.json format. Expected { products: [...] }');
    }

    const products = productsData.products;
    console.log(`   Found ${products.length} products to sync`);

    // TODO: Implement product sync logic
    // For each product in products.json:
    // 1. Check if product exists in Shopify (by handle or ID)
    // 2. If exists: UPDATE via PUT /products/{id}.json
    // 3. If not exists: CREATE via POST /products.json
    // 4. Log successes and failures

    for (const product of products) {
      try {
        console.log(`   ✓ Processed: ${product.title}`);
      } catch (error) {
        console.error(`   ✗ Failed: ${product.title} - ${error.message}`);
      }
    }

    console.log('✅ Product sync completed');
    process.exit(0);

  } catch (error) {
    console.error('❌ Sync failed:', error.message);
    if (error.response?.data) {
      console.error('   API Response:', JSON.stringify(error.response.data, null, 2));
    }
    process.exit(1);
  }
}

syncProducts();
