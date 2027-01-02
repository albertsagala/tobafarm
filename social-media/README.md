# TobaFarm Smart Social Content Automation

This workflow prepares bilingual content drafts for the owner's personal Facebook profile. It does not publish automatically to a Facebook Page or personal profile.

## Schedule and weekly formats
- Monday-Friday at 18:00 Asia/Jakarta (11:00 UTC).
- Monday: Smart Farming — Post/flyer brief.
- Tuesday: Agricultural IoT — Reels script.
- Wednesday: AI in Agriculture — Post/flyer brief.
- Thursday: Agroclimate Technology — Reels script.
- Friday: Future Agriculture — Post/flyer brief.

## Stage 1-2: scheduler and content draft generation
GitHub Actions runs `scripts/social-content-generator.mjs` and writes one dated draft to `social-media/drafts/YYYY-MM-DD.json`.
Each draft contains:
- English and Indonesian captions.
- A visual brief for a Post or a voice-over/subtitle storyboard for Reels.
- Research questions and source-verification requirements.
- `approved: false` and `publication_status: "draft"`.

The generator is deterministic and template-based. It does not call a paid AI API or claim to perform live web research. Verify claims and add trustworthy sources before approval.

## Personal Facebook profile publishing
Meta's supported Graph API publishing workflow is designed for Pages, not direct publishing to personal profiles. This repository therefore prepares content for manual publication: review the draft, create/download the media, copy the caption, and publish through Facebook yourself.

## Safety
- No Facebook password, personal-profile token, or Page token is required.
- No automatic publication occurs.
- Never set a draft to approved or published merely because the workflow generated it.
- Do not add secrets for the retired Page publisher to this workflow.

## Next stages
- Connect a source-verification/research provider.
- Generate original flyer and vertical video assets.
- Add a TobaFarm dashboard for preview, download, caption copy, and publication tracking.
