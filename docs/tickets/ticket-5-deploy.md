# Ticket 5: Deploy to Vercel

## Summary
Deploy the application to Vercel with Supabase environment variables configured.

## Dependencies
- Ticket 1 (Minimum - app works with deck creation)

## Acceptance Criteria
- [ ] Application builds successfully with `npm run build`
- [ ] Vercel project created and linked to GitHub repo
- [ ] Environment variables configured in Vercel:
  - SUPABASE_URL
  - SUPABASE_SECRET_KEY
- [ ] Live URL is accessible
- Can create a deck on live site
- Can add cards on live site (after ticket 2)
- Can study cards on live site (after ticket 3)

## Technical Notes
- Push to GitHub triggers automatic deployment
- Environment variables must be set before first deploy
- Verify no secrets are in the codebase

## Tests Required
- Manual verification on live URL

## Deliverables
- Working Vercel deployment
- Live URL in format: studysprint-*.vercel.app
