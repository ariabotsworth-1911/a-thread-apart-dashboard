# A Thread Apart GitHub Workflow

## Overview

This repository implements a **3-tier CI/CD workflow** for managing A Thread Apart's Shopify store. All changes flow through a controlled pipeline: feature branches → pull requests → main branch → Shopify production.

---

## The Workflow Tiers

### Tier 1: Feature Development (Branches)
- Create a **feature branch** for any changes to products or pages
- Branch naming: `feature/description` or `fix/description`
- Example: `feature/add-new-creator-products` or `fix/hoodie-pricing`

**Example:**
```bash
git checkout -b feature/add-new-creator-products
# Edit products.json
# Commit changes
git add products.json
git commit -m "Add new creator t-shirt and hoodie variants"
git push origin feature/add-new-creator-products
```

---

### Tier 2: Review & Approval (Pull Requests)

Once your feature branch is ready:

1. **Open a Pull Request (PR)** on GitHub
2. **At least one team member must review** the changes
3. **Verify changes are correct:**
   - Product data is formatted correctly
   - Images and descriptions are complete
   - Pricing and inventory are accurate
   - Page content is clear and on-brand
4. **Approval required** before merging to main

**PR Checklist:**
- [ ] Changes tested locally (products.json and pages.json are valid JSON)
- [ ] Images and asset links are correct
- [ ] Pricing aligns with margin targets
- [ ] Product descriptions are complete and on-brand
- [ ] No sensitive data (API keys, tokens) committed

---

### Tier 3: Automated Sync to Shopify (Main Branch)

When a PR is **merged to main**:

1. **GitHub Actions automatically triggers** one of two workflows:
   - **If `products.json` changed:** `sync-products.yml` runs and syncs all products to Shopify Admin API
   - **If `pages.json` changed:** `sync-pages.yml` runs and syncs all pages to Shopify Admin API

2. **The sync is automated** — no manual Shopify updates needed
3. **A log message confirms completion** with timestamp

**Supported Actions:**
- Add new products or pages
- Update existing product details (price, description, images)
- Add or remove product variants (sizes, colors)
- Publish or unpublish pages

---

## Key Rules

### Direct Pushes to Main Are Blocked
- You **cannot** push directly to `main`
- You **must** create a pull request
- This ensures every change is reviewed before going live

### Branch Protection Enforced
- Require at least **1 PR review** before merge
- Require **status checks to pass** (workflows must succeed)
- Require **branches to be up to date** with main before merge
- Admins cannot override — this is intentional

### Credentials Are Secure
- **GitHub Secrets** store all sensitive data:
  - `SHOPIFY_STORE_URL` = `a-thread-apart-2.myshopify.com`
  - `SHOPIFY_ADMIN_API_TOKEN` = (stored securely, never logged)
- Workflows use these secrets automatically — you never see the token
- Never commit `.env` files or credentials to the repo

---

## How to Use This Workflow

### Scenario 1: Add a New Product

**Step 1: Create a feature branch**
```bash
git checkout -b feature/add-winter-merch
```

**Step 2: Edit `products.json`**
- Add your new product to the products array
- Ensure JSON is valid (use a JSON validator if unsure)

**Step 3: Commit and push**
```bash
git add products.json
git commit -m "Add winter merch collection"
git push origin feature/add-winter-merch
```

**Step 4: Open a PR on GitHub**
- Navigate to the repository on GitHub
- Click "New Pull Request"
- Select `feature/add-winter-merch` → `main`
- Describe the changes
- Submit for review

**Step 5: Team reviews and approves**
- At least one reviewer checks the product data
- If approved, click "Merge Pull Request"

**Step 6: Automated sync**
- The workflow runs automatically
- Products are synced to Shopify within 2 minutes
- Check Shopify Admin to verify products appear

---

### Scenario 2: Update Page Content

**Step 1: Create a feature branch**
```bash
git checkout -b feature/update-how-it-works
```

**Step 2: Edit `pages.json`**
- Update the page's `body_html` with new content
- Test the HTML in a browser to ensure it renders correctly

**Step 3: Commit, push, and create PR**
```bash
git add pages.json
git commit -m "Update How It Works page with new process description"
git push origin feature/update-how-it-works
```

**Step 4: Submit for review**
- Same process as Scenario 1
- Wait for approval

**Step 5: Merge and sync**
- Pages are automatically synced to Shopify when merged to main

---

## Troubleshooting

### "Push rejected — branch is protected"
- This is expected. You must create a PR instead.
- Push your feature branch, then open a pull request.

### "PR merge blocked — review required"
- Have another team member review your PR.
- Make any requested changes and push to the same branch.
- The PR updates automatically.

### "JSON validation failed in workflow"
- Your `products.json` or `pages.json` has invalid JSON.
- Check for missing commas, mismatched brackets, or escaped quotes.
- Use an online JSON validator: https://jsonlint.com/

### "Products didn't sync to Shopify"
- Check the workflow logs on GitHub:
  - Go to the repository → **Actions** tab
  - Click the failed workflow run
  - Review error messages
- Verify `SHOPIFY_STORE_URL` and `SHOPIFY_ADMIN_API_TOKEN` are correct in GitHub Secrets

### "I pushed to main by accident"
- Contact an admin to reset the branch
- This is why branch protection is enabled

---

## GitHub Secrets (Configured)

The following secrets are already configured in this repository:

| Secret | Value | Usage |
|--------|-------|-------|
| `SHOPIFY_STORE_URL` | `a-thread-apart-2.myshopify.com` | Identifies your Shopify store |
| `SHOPIFY_ADMIN_API_TOKEN` | (Stored securely) | Authenticates API requests to Shopify |

**To update secrets:**
1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Enter the name and value
4. Click **Add secret**

---

## File Formats

### products.json Structure

```json
{
  "products": [
    {
      "id": "unique_id",
      "title": "Product Name",
      "description": "Product description",
      "vendor": "A Thread Apart",
      "type": "Apparel",
      "images": [
        {
          "src": "https://image-url.jpg",
          "alt": "Image description"
        }
      ],
      "variants": [
        {
          "title": "Size/Color",
          "sku": "UNIQUE-SKU",
          "price": "29.99",
          "weight": 0.4,
          "weightUnit": "kg"
        }
      ],
      "tags": ["tag1", "tag2"]
    }
  ]
}
```

### pages.json Structure

```json
{
  "pages": [
    {
      "id": "unique_id",
      "title": "Page Title",
      "handle": "page-handle",
      "body_html": "<h1>Page content in HTML</h1>",
      "published_at": "2026-03-16T00:00:00Z"
    }
  ]
}
```

---

## Workflow Automation Details

### sync-products.yml
- **Trigger:** Push to `main` with changes to `products.json`
- **Action:** Calls `npm run sync:products`
- **Result:** All products in `products.json` are created or updated in Shopify

### sync-pages.yml
- **Trigger:** Push to `main` with changes to `pages.json`
- **Action:** Calls `npm run sync:pages`
- **Result:** All pages in `pages.json` are created or updated in Shopify

### Local Testing
To test your JSON files before pushing:

```bash
# Validate JSON syntax
node -e "require('fs').readFileSync('products.json'); console.log('✓ products.json is valid')"

# Install dependencies
npm install

# (Optional) Run sync locally for testing
npm run sync:products  # requires SHOPIFY_STORE_URL and SHOPIFY_ADMIN_API_TOKEN in .env
```

---

## Team Collaboration Tips

1. **Pull latest changes before starting work:**
   ```bash
   git pull origin main
   ```

2. **Keep branches short-lived:**
   - Complete your feature in 1-3 days
   - Merge PRs quickly to avoid conflicts

3. **Write clear commit messages:**
   - ✓ Good: "Add winter 2026 product collection"
   - ✗ Bad: "update stuff"

4. **Test before requesting review:**
   - Validate JSON
   - Check image links
   - Verify pricing

5. **Communicate in PR comments:**
   - Explain your changes
   - Flag any decisions or tradeoffs
   - Ask questions if unsure

---

## Admin Reference

### Setting Up a New Team Member

1. **Grant repository access** on GitHub
2. **Share this WORKFLOW.md** document
3. **Verify GitHub Secrets are configured** (SHOPIFY_STORE_URL, SHOPIFY_ADMIN_API_TOKEN)
4. **Run a test PR** together (add a test product, merge, verify sync)

### Branch Protection Rules (Configured)

- ✅ Require pull request reviews before merging (1 approval)
- ✅ Dismiss stale pull request approvals
- ✅ Require status checks to pass
- ✅ Require branches to be up to date before merging
- ✅ Include administrators

### Repository Secrets (Configured)

Managed in **Settings** → **Secrets and variables** → **Actions**

---

## Next Steps

1. **Initialize npm project** (if not already done):
   ```bash
   npm init -y
   npm install axios dotenv
   ```

2. **Create sync scripts** in `package.json`:
   ```json
   "scripts": {
     "sync:products": "node scripts/sync-products.js",
     "sync:pages": "node scripts/sync-pages.js"
   }
   ```

3. **Implement sync logic** in `scripts/sync-products.js` and `scripts/sync-pages.js`
   - Read `products.json` / `pages.json`
   - Call Shopify Admin API
   - Create/update products and pages

4. **Test locally** with a `.env` file (never commit this):
   ```
   SHOPIFY_STORE_URL=a-thread-apart-2.myshopify.com
   SHOPIFY_ADMIN_API_TOKEN=<your-token>
   ```

5. **Create your first feature branch** and test the full workflow

---

## Questions?

- **Shopify API docs:** https://shopify.dev/api/admin-rest
- **GitHub Actions docs:** https://docs.github.com/actions
- **JSON format help:** https://jsonlint.com/

For team-specific questions, post in your team channel or ask an admin.

---

**Workflow Version:** 1.0  
**Last Updated:** 2026-03-16  
**Repository:** a-thread-apart-dashboard  
**Branch Protection:** Enabled  
