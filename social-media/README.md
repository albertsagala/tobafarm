# TobaFarm Smart Social Media Automation

A guarded publishing pipeline for the Toba Smart Farming Facebook Page.

## Schedule
- Monday-Friday at 18:00 Asia/Jakarta (11:00 UTC).
- GitHub Actions scheduled workflows run from the default branch. Merge this workflow to `main` only after configuration and testing.

## Daily content contract
Create one file per publication date at `social-media/queue/YYYY-MM-DD.json`:

```json
{
  "approved": true,
  "title": "Example topic",
  "caption": "English caption here\n\nBahasa Indonesia: ...",
  "image": "social-media/assets/YYYY-MM-DD-example.jpg"
}
```

The image must be committed to the repository. Keep `approved` false (or omit it) until a human has reviewed the factual claims, image rights, spelling, and caption. The publisher skips missing or unapproved content.

## Required GitHub Actions secrets
- `META_PAGE_ID`: Facebook Page ID.
- `META_PAGE_ACCESS_TOKEN`: Page access token with the required publishing permission.

Optional repository variable:
- `META_GRAPH_API_VERSION`: supported Graph API version, e.g. `vXX.X` after checking Meta's current supported version.

## Safety and duplicate protection
- The workflow uses a concurrency group to prevent overlapping runs.
- `social-media/published.json` records successful post IDs by date.
- The workflow commits that state after a successful publication.
- Never put access tokens in source files, content JSON, or logs.

## Important limitations
This first implementation is the scheduler and guarded Facebook image publisher. AI research, bilingual copy generation, and flyer rendering still need a configured content-generation provider/template integration. Do not claim those stages are automatic until they are connected and tested.
