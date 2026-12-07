# Portfolio — Working Protocol

This repository powers the live Product UX/UI portfolio.

- Repository: `rjssakthi/sakthisaravanan-design`
- Production: https://sakthisaravanan-design.vercel.app/
- Deployment: GitHub main branch → Vercel project `sakthisaravanan-design`

## Core working agreement

1. **Live edit requests require implementation.** When the user asks to update the live site, inspect the repository and use the available GitHub/Vercel connectors. Do not replace the request with code snippets or instructions for the user unless tool actions are genuinely unavailable.
2. **Check access, never guess.** Before claiming GitHub/Vercel access is unavailable, inspect currently connected tools. If an action fails, report the exact blocker and what was actually completed.
3. **Preserve everything not requested.** Modify only the exact element, asset, or section named by the user. Do not unexpectedly change text, other cards, the parent card, global CSS, navigation, or responsive layout.
4. **Parent and inner elements are distinct.** When asked to remove the *inner image frame*, remove only its background, border, shadow, and padding. Preserve the *outer section/card* unless explicitly told otherwise.
5. **Use uploaded originals.** Do not regenerate or fabricate user-supplied product screenshots. Keep original UI, aspect ratio, readability, and resolution. Use a verified repository asset path, and verify it resolves. Do not publish broken data URIs or placeholder assets as though they are originals.
6. **Keep established design language.** Maintain existing approved case-study template, typography, editorial layouts, restrained shadows, modest hover motion, and responsive behavior. Do not introduce flashy 3D effects or unexpected restructuring.
7. **Check before shipping.** Verify the target file, linked asset, deployment commit, and Vercel production state **READY**. Where possible visually inspect responsive rendering and report any remaining uncertainty honestly.
8. **Report concise specifics.** Briefly state the modified file/element, what was preserved, whether deployment succeeded, and the direct live URL. Never claim a change completed when it was not.
9. **Do not invent research or outcomes.** Case-study specifics must come from user-provided material or confirmed project knowledge; leave clearly identified placeholders where details are missing.
10. **User leads design direction.** Implement the requested change faithfully, with minimal unsolicited interpretation. No need to request repeated access approval if the existing connectors support the action.

## Project case studies

Maintain the 01–10 case study sequence:
01 Project Hero → 02 Project Overview → 03 Project Information → 04 The Challenge → 05 Research & Strategy → 06 Design Process → 07 Visual Showcase → 08 Deliverables → 09 IP/Usage Notes → 10 Next Project.

Track work in separate focused conversations **within the same Portfolio ChatGPT Project**, when convenient; all work still targets the same repository and production domain.

Suggested chat names:
- `Portfolio — Main Website`
- `Portfolio — Connect SUSAN`
- `Portfolio — Replicator`
- `Portfolio — Continuity Vault`
- `Portfolio — Other Product UX/UI`

Project page mapping:
- Main gallery: `all-works.html`
- Connect SUSAN: `connect-susan.html`
- Replicator: `replicator.html`
- Continuity Vault: `continuity-vault.html`

## Live update checklist

- [ ] Inspect exact current HTML/CSS and asset reference.
- [ ] Keep change scoped to requested element.
- [ ] Preserve user-original imagery and UI.
- [ ] Check desktop/mobile sizing and no cropping unless explicitly requested.
- [ ] Commit to GitHub main using descriptive message.
- [ ] Check Vercel production deployment matches commit and is READY.
- [ ] Return live page link and clear status.

> This file documents the repository workflow; it does not grant permissions or create ChatGPT chats. Current connector capabilities must still be checked.
