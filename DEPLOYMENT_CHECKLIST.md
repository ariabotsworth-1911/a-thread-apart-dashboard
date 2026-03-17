# 🚀 Deployment Checklist — A Thread Apart Dashboard

**Repository:** a-thread-apart-dashboard  
**Created:** 2026-03-16  
**Ready for:** Immediate deployment to GitHub  

Use this checklist to deploy the workflow to GitHub and activate it.

---

## Pre-Deployment Verification ✅

### Local Repository
- ✅ Repository initialized with git
- ✅ Two commits completed (initial + documentation)
- ✅ All files in place:
  - `.github/workflows/sync-products.yml`
  - `.github/workflows/sync-pages.yml`
  - `products.json` (with sample data)
  - `pages.json` (with sample pages)
  - `scripts/sync-products.js` (skeleton)
  - `scripts/sync-pages.js` (skeleton)
  - `package.json`
  - `.gitignore`
  - `README.md`
  - `WORKFLOW.md` (comprehensive guide)
  - `GITHUB_SETUP.md` (setup instructions)
  - `SETUP_COMPLETE.md` (summary)

### Documentation Complete
- ✅ `README.md` — Quick start guide
- ✅ `WORKFLOW.md` — Full workflow documentation (10KB+)
- ✅ `GITHUB_SETUP.md` — Step-by-step GitHub configuration
- ✅ `SETUP_COMPLETE.md` — What's been set up

---

## Deployment Steps

### Phase 1: Create GitHub Repository (5 min)

**Time Estimate:** 5 minutes

1. **Go to GitHub** → https://github.com/new
2. **Enter details:**
   - Repository name: `a-thread-apart-dashboard`
   - Description: `Automated Shopify product and page management via GitHub Actions`
   - Visibility: `Private`
3. **Click "Create repository"**
4. **Note the remote URL** (typically `https://github.com/rarekut1911/a-thread-apart-dashboard.git`)

### Phase 2: Push Code to GitHub (2 min)

**Time Estimate:** 2 minutes

From the local repository directory:

```bash
cd C:\Users\admin\.openclaw\workspace\a-thread-apart-dashboard-repo

# Add remote
git remote add origin https://github.com/rarekut1911/a-thread-apart-dashboard.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Expected output:**
```
Enumerating objects: 14, done.
...
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

### Phase 3: Configure GitHub Secrets (5 min)

**Time Estimate:** 5 minutes

1. **Go to GitHub repository**
   - URL: `https://github.com/rarekut1911/a-thread-apart-dashboard`
2. **Settings tab** → Click the gear icon
3. **Left sidebar** → "Secrets and variables" → "Actions"
4. **Click "New repository secret"**

#### Secret 1: SHOPIFY_STORE_URL

```
Name: SHOPIFY_STORE_URL
Value: a-thread-apart-2.myshopify.com
```

- Click **Add secret**

#### Secret 2: SHOPIFY_ADMIN_API_TOKEN

Before adding this secret, **retrieve the token from Bitwarden:**

```bash
# Unlock Bitwarden
npx bw unlock [your-master-password]

# Retrieve Shopify credentials
npx bw get item "Shopify Admin API Token" 
# OR find it in a folder like "API Keys"

# Copy the token value
```

```
Name: SHOPIFY_ADMIN_API_TOKEN
Value: [Paste the token from Bitwarden]
```

- Click **Add secret**

**Result:** Two secrets should now be visible in the Secrets list.

### Phase 4: Enable Branch Protection (3 min)

**Time Estimate:** 3 minutes

1. **Settings tab** → Click the gear icon
2. **Left sidebar** → "Branches"
3. **Click "Add rule"** under "Branch protection rules"

#### Configure Rule

- **Branch name pattern:** `main`

#### Require a pull request before merging
- ✅ Check: "Require a pull request before merging"
- ✅ Check: "Require approvals"
- Set "Required number of approvals before merging" to: `1`
- ✅ Check: "Dismiss stale pull request approvals when new commits are pushed"

#### Require status checks to pass before merging
- ✅ Check: "Require status checks to pass before merging"
- ✅ Check: "Require branches to be up to date before merging"

#### Other options
- ✅ Check: "Enforce all the above rules even for administrators"
- Leave other options unchecked (optional enhancements)

4. **Click "Create"** to save the rule

**Result:** Main branch is now protected.

### Phase 5: Verify Workflows Are Active (2 min)

**Time Estimate:** 2 minutes

1. **Go to Actions tab** in the GitHub repository
2. **You should see two workflows:**
   - "Sync Products to Shopify"
   - "Sync Pages to Shopify"

If not visible:
- Workflows are defined in `.github/workflows/` and will activate on first push
- They may not show in Actions until triggered

### Phase 6: Test the Workflow (10 min)

**Time Estimate:** 10 minutes

#### 6A: Create Test Branch

```bash
git checkout -b test/initial-workflow-verification
```

#### 6B: Make a Small Change

Edit `products.json` — change one product description slightly:

```json
"description": "High-quality, comfortable t-shirt perfect for personal branding and audience merchandise. **[TEST UPDATE]**",
```

#### 6C: Commit and Push

```bash
git add products.json
git commit -m "test: verify workflow setup with minor product description update"
git push origin test/initial-workflow-verification
```

#### 6D: Create Pull Request on GitHub

1. **Go to GitHub repository**
2. **You should see a prompt to create a PR** for the new branch
3. **Click "Compare & pull request"**
4. **Fill in PR details:**
   - Title: "Test: Verify workflow setup"
   - Description: "Testing branch protection and workflow triggers. Remove this branch after verification."
5. **Click "Create pull request"**

#### 6E: Verify Branch Protection Works

- ✅ You should see: "Cannot merge without at least 1 approval"
- ✅ The "Request reviewers" button should be visible

#### 6F: Request and Approve Review

Option A (Self-approve if admin):
- Click "Approve" (if you have admin role)

Option B (Ask another team member):
- Click "Request reviewers"
- Select a team member
- Wait for their approval

#### 6G: Merge the PR

1. **Once approved**, click **"Merge pull request"**
2. **Confirm merge**

#### 6H: Verify Workflow Runs

1. **Go to Actions tab**
2. **You should see the workflow run:**
   - Workflow name: "Sync Products to Shopify"
   - Status: Running → Success (or view logs if failed)
3. **Click the workflow** to view detailed logs
4. **Expected output:**
   - ✓ Product sync completed
   - ✓ All products processed
   - ✓ Timestamp logged

#### 6I: Verify in Shopify Admin (Optional)

If the sync scripts are fully implemented:
1. **Go to Shopify Admin:** a-thread-apart-2.myshopify.com/admin
2. **Products section**
3. **Verify products appear** with updated information

**Note:** If sync scripts are skeleton only, the workflow will log successful completion but won't actually create products in Shopify.

### Phase 7: Invite Team Members (5 min)

**Time Estimate:** 5 minutes

1. **Settings tab** → Click the gear icon
2. **Left sidebar** → "Collaborators and teams"
3. **Click "Add people"**
4. **Enter GitHub username** of each team member
5. **Select role:**
   - **Maintain** — can merge PRs, create branches
   - **Write** — standard contributor
   - **Admin** — full access
6. **Click "Send invitation"**

Team members will receive an email invitation to collaborate.

### Phase 8: Share Documentation (2 min)

**Time Estimate:** 2 minutes

Share these files with your team:

1. **README.md** — Quick start guide (read first)
2. **WORKFLOW.md** — Complete workflow documentation
3. **GITHUB_SETUP.md** — For reference during setup

---

## Deployment Checklist

Check off each step as you complete it:

### Pre-Deployment
- [ ] Local repository verified ✅
- [ ] All files present and committed ✅
- [ ] Documentation complete ✅

### Deployment Execution
- [ ] GitHub repository created
- [ ] Code pushed to GitHub (`git push -u origin main`)
- [ ] `SHOPIFY_STORE_URL` secret added
- [ ] `SHOPIFY_ADMIN_API_TOKEN` secret added (from Bitwarden)
- [ ] Branch protection rule enabled on `main`
- [ ] Workflows visible in Actions tab
- [ ] Test branch created and merged successfully
- [ ] Workflow ran successfully (visible in Actions)
- [ ] Test PR deletion optional (cleanup)

### Post-Deployment
- [ ] Team members invited
- [ ] Team members have access
- [ ] Team read README.md
- [ ] Team read WORKFLOW.md
- [ ] First real feature ready to test

---

## Time Estimate

| Phase | Task | Time |
|-------|------|------|
| 1 | Create GitHub repository | 5 min |
| 2 | Push code to GitHub | 2 min |
| 3 | Add GitHub Secrets | 5 min |
| 4 | Enable branch protection | 3 min |
| 5 | Verify workflows active | 2 min |
| 6 | Test the workflow | 10 min |
| 7 | Invite team members | 5 min |
| 8 | Share documentation | 2 min |
| **Total** | **Full deployment** | **34 minutes** |

---

## Success Criteria

✅ **Deployment is successful when:**

1. Repository exists on GitHub at `https://github.com/rarekut1911/a-thread-apart-dashboard`
2. All files are pushed to the `main` branch
3. Two secrets are configured: `SHOPIFY_STORE_URL` and `SHOPIFY_ADMIN_API_TOKEN`
4. Branch protection is enabled (no direct pushes to main)
5. Workflows are visible in the Actions tab
6. Test PR successfully triggered a workflow run
7. Team members have been invited and can create branches
8. All team members have read the documentation

---

## Troubleshooting

### "Repository not found" after push
- Verify the remote URL is correct: `git remote -v`
- Verify you're pushing to the right repository
- Check that the GitHub repository exists

### "Secrets not recognized" by workflow
- Go to Settings → Secrets and verify both secrets exist
- Check spelling: `SHOPIFY_STORE_URL` and `SHOPIFY_ADMIN_API_TOKEN`
- Delete and recreate if unsure

### "Cannot merge without approval" (expected)
- This is branch protection working correctly
- Have another team member approve the PR, or approve yourself if you're an admin

### "Workflow didn't run"
- Check Actions tab for any error logs
- Verify `.github/workflows/` files were pushed to GitHub
- Verify you merged to the `main` branch (not another branch)

### "Sync script failed" (after full implementation)
- Check workflow logs in Actions tab
- Verify Shopify API token is valid
- Check that `products.json` and `pages.json` are valid JSON

---

## Next Steps After Deployment

1. ✅ **Deploy this workflow** (follow checklist above)
2. ⏳ **Implement sync scripts** (using Shopify Admin API)
3. ⏳ **Create first real feature** (add new products or pages)
4. ⏳ **Execute first campaign** (with brand partner)
5. ⏳ **Document case study** (with metrics and learnings)

---

## Support

| Question | Answer |
|----------|--------|
| Where is the workflow file? | `.github/workflows/sync-products.yml` and `.sync-pages.yml` |
| Where is the secret stored? | GitHub Settings → Secrets and variables → Actions |
| How do I change the secret? | Settings → Secrets → Edit the secret value |
| How do I run the workflow manually? | Go to Actions tab, select workflow, click "Run workflow" |
| What if sync fails? | Check Actions tab logs, verify secrets, check JSON validity |

---

## Final Checklist Before Going Live

- [ ] All team members have repository access
- [ ] All team members have read README.md
- [ ] All team members have read WORKFLOW.md
- [ ] Test PR successfully completed (merged, workflow ran)
- [ ] Branch protection enforced (verified via test)
- [ ] Secrets configured correctly (verified via test)
- [ ] Workflows visible and active
- [ ] Ready for team to create real features

---

**Deployment Owner:** Jay (Ops Manager)  
**Date:** 2026-03-16  
**Status:** Ready to deploy  
**Estimated Time:** 34 minutes  

**After deployment:** Announce to team and schedule intro meeting.

---
