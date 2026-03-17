# GitHub Setup Instructions

This document explains how to set up the repository on GitHub with proper branch protection, secrets, and workflows.

## Step 1: Create Repository on GitHub

1. Go to [GitHub](https://github.com) and log in
2. Click **+** → **New repository**
3. Enter:
   - **Repository name:** `a-thread-apart-dashboard`
   - **Description:** Automated Shopify store management via GitHub Actions
   - **Visibility:** Private (for now)
4. Click **Create repository**

## Step 2: Push Local Code to GitHub

From the repository root:

```bash
git remote add origin https://github.com/rarekut1911/a-thread-apart-dashboard.git
git branch -M main
git push -u origin main
```

## Step 3: Configure GitHub Secrets

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**

### Secret 1: SHOPIFY_STORE_URL
- **Name:** `SHOPIFY_STORE_URL`
- **Value:** `a-thread-apart-2.myshopify.com`
- Click **Add secret**

### Secret 2: SHOPIFY_ADMIN_API_TOKEN
- **Name:** `SHOPIFY_ADMIN_API_TOKEN`
- **Value:** [Retrieve from Bitwarden]
- Click **Add secret**

**Note:** The API token is stored securely and never displayed in logs.

## Step 4: Enable Branch Protection

1. Go to **Settings** → **Branches**
2. Click **Add rule** under "Branch protection rules"
3. Set the following:

### Basic Settings
- **Branch name pattern:** `main`
- **Enforce all rules above for administrators:** ✅ Checked

### Protection Rules

#### Require a pull request before merging
- ✅ **Require pull request reviews before merging**
- **Number of approvals:** 1
- ✅ **Dismiss stale pull request approvals when new commits are pushed**
- ✅ **Require review from code owners** (optional)

#### Require status checks to pass
- ✅ **Require status checks to pass before merging**
- Add checks for the workflows:
  - `sync-products` (if you want to enforce it)
  - `sync-pages` (if you want to enforce it)

#### Require branches to be up to date
- ✅ **Require branches to be up to date before merging**

#### Restrict who can push to matching branches
- Leave unchecked (allows all users with write access)

#### Require signed commits
- Leave unchecked (optional enhancement)

4. Click **Create** or **Save changes**

## Step 5: Verify Workflows Are Enabled

1. Go to **Actions** tab
2. You should see two workflows:
   - `Sync Products to Shopify`
   - `Sync Pages to Shopify`
3. If not visible, workflows are in `.github/workflows/` and will be enabled automatically on first push

## Step 6: Test the Workflow

1. Create a test branch:
   ```bash
   git checkout -b test/workflow-verification
   ```

2. Make a small change to `products.json` (e.g., update a product description)

3. Commit and push:
   ```bash
   git add products.json
   git commit -m "Test: Verify workflow setup"
   git push origin test/workflow-verification
   ```

4. Open a **Pull Request** on GitHub:
   - Compare: `test/workflow-verification` → `main`
   - Title: "Test: Verify workflow setup"
   - Description: "Testing branch protection and workflow triggers"

5. Once the PR is open:
   - ✅ Verify branch protection message appears ("Cannot merge until approved")
   - Request a review from another team member

6. Once approved, **Merge the PR**

7. Go to **Actions** tab and verify:
   - `sync-products` workflow runs
   - It completes successfully (or with expected log output)

8. Check Shopify Admin to verify products were updated

## Step 7: Invite Team Members

1. Go to **Settings** → **Collaborators and teams**
2. Click **Add people**
3. Enter their GitHub username
4. Assign role:
   - **Maintain** (recommended) — allows merging PRs, creating branches
   - **Write** — standard contributor
   - **Admin** — full access
5. Send invitation

## Step 8: Create Team Access Rules (Optional)

For larger teams, create code owners:

1. Create `.github/CODEOWNERS` file:
   ```
   # Default owner for all files
   * @username1 @username2
   
   # Product changes need product lead approval
   products.json @product-lead
   
   # Pages need content lead approval
   pages.json @content-lead
   ```

2. Go to **Settings** → **Branches** → Edit main branch rule
3. ✅ Enable **Require review from code owners**

## Environment Variables

The workflows use these secrets (configured above):
- `SHOPIFY_STORE_URL` — Store domain
- `SHOPIFY_ADMIN_API_TOKEN` — API access token

These are **NOT** stored in `.env` files and **NEVER** visible in logs.

## Troubleshooting

### "Workflow not triggering"
- Verify `.github/workflows/` files exist in the repository
- Check that you pushed to the `main` branch or opened a PR
- Review **Actions** tab for any warnings

### "Cannot merge without approval"
- This is expected. Branch protection is working correctly.
- Have another team member approve the PR.

### "Secrets not found by workflow"
- Go to **Settings** → **Secrets and variables** → **Actions**
- Verify `SHOPIFY_STORE_URL` and `SHOPIFY_ADMIN_API_TOKEN` exist
- Delete and recreate if unsure about values

### "API token is invalid"
- Get a fresh API token from Shopify Admin
- Update the `SHOPIFY_ADMIN_API_TOKEN` secret
- Re-run the workflow

---

## Next Steps

Once setup is complete:

1. ✅ All team members have repository access
2. ✅ Branch protection is enforced on main
3. ✅ GitHub Secrets are configured
4. ✅ Workflows are tested and working
5. ✅ Team has read the `WORKFLOW.md` and `README.md`

Ready to start syncing products and pages to Shopify!

---

**Repository:** a-thread-apart-dashboard  
**Setup Version:** 1.0  
**Date:** 2026-03-16
