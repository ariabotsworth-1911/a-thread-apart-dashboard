# A Thread Apart Dashboard

Central repository for managing A Thread Apart's Shopify store via automated CI/CD workflows.

## Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/rarekut1911/a-thread-apart-dashboard.git
   cd a-thread-apart-dashboard
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Edit products.json or pages.json**
   - Add new products or update page content
   - Keep changes focused and atomic

4. **Validate your JSON**
   ```bash
   node -e "JSON.parse(require('fs').readFileSync('products.json')); console.log('✓ Valid')"
   ```

5. **Commit and push**
   ```bash
   git add products.json
   git commit -m "Brief description of changes"
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request on GitHub**
   - Request review from a team member
   - Wait for approval
   - Merge to main

7. **Workflows sync automatically to Shopify**
   - GitHub Actions runs after merge
   - Products/pages appear in Shopify within 2 minutes
   - Check the Actions tab to verify

---

## File Structure

```
a-thread-apart-dashboard/
├── .github/
│   └── workflows/
│       ├── sync-products.yml      # Syncs products.json to Shopify
│       └── sync-pages.yml         # Syncs pages.json to Shopify
├── products.json                  # Product inventory (edit this)
├── pages.json                     # Store pages (edit this)
├── WORKFLOW.md                    # Complete workflow documentation
├── README.md                      # This file
└── package.json                   # Node.js configuration
```

---

## Key Files

### products.json
Central inventory for all products. Edit this to:
- Add new products
- Update pricing
- Add/remove variants (sizes, colors)
- Modify descriptions or images

### pages.json
Content pages for the Shopify store. Edit to:
- Create new pages
- Update page content
- Modify page descriptions

### .github/workflows/
GitHub Actions workflows that run automatically when you merge to main.

---

## Rules

✅ **DO:**
- Create feature branches for all changes
- Open pull requests for review
- Write clear commit messages
- Validate JSON before pushing
- Test changes locally

❌ **DON'T:**
- Push directly to main
- Commit API keys or tokens
- Leave products incomplete (missing images, descriptions)
- Merge without approval
- Commit large binary files

---

## Getting Help

- **Full workflow guide:** See `WORKFLOW.md`
- **JSON format help:** See example structures in `products.json` and `pages.json`
- **GitHub Actions troubleshooting:** Check the **Actions** tab in GitHub
- **Questions:** Ask your team lead

---

## Shopify Connection

This repository is connected to: **a-thread-apart-2.myshopify.com**

Credentials are stored securely in GitHub Secrets (never visible, never logged).

When you merge to main:
- `sync-products.yml` automatically updates all products in Shopify
- `sync-pages.yml` automatically updates all pages in Shopify

---

## Local Setup (For Developers)

If you need to test the sync scripts locally:

```bash
# Install dependencies
npm install

# Create .env file (never commit this)
echo "SHOPIFY_STORE_URL=a-thread-apart-2.myshopify.com" > .env
echo "SHOPIFY_ADMIN_API_TOKEN=<token-from-bitwarden>" >> .env

# Test the sync
npm run sync:products
npm run sync:pages
```

---

## Branch Protection

- **Direct pushes to main are blocked** — use pull requests only
- **At least 1 review required** before merging
- **Status checks must pass**
- **Branches must be up to date** with main

This is intentional. It ensures quality and prevents accidents.

---

## First-Time Setup Checklist

- [ ] Repository cloned locally
- [ ] Can create feature branches
- [ ] Understand `products.json` structure
- [ ] Understand `pages.json` structure
- [ ] Read through `WORKFLOW.md`
- [ ] Completed first test PR (add/update a product, get approved, merge)
- [ ] Verified changes appeared in Shopify

---

## Version & Status

- **Status:** 🟢 Production Ready
- **Last Updated:** 2026-03-16
- **Team:** A Thread Apart
- **Repository:** [GitHub](https://github.com/rarekut1911/a-thread-apart-dashboard)

---

For more detailed information, see `WORKFLOW.md`.
