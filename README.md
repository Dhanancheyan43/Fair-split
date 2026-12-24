# FairSplit
A browser-based peer lending simulator for small businesses. [Watch the workflow](https://youtu.be/u35zzejOM3Y) or play FairSplit-Workflow.mp4 offline.

Open index.html in a browser. No dependencies, server, registration or API keys are required. To host it, serve the repository root as static files. The simulator starts at #prototype.

## Try it
1. Keep the ₹50,000 bakery example. Compare a 7% lender minimum against an 18% offer for six months.
2. Review the 12% quote, acknowledge both sides, simulate funding and choose repayment or zero recovery.
3. Reset. Reduce available cash to ₹48,000 to trigger the shortfall warning. Set the alternative offer to 8% to test a zero-benefit match.

## Pricing
Annual simple interest = principal × annual rate as a fraction × months / 12. Subtract the lender minimum interest and 0.5% upfront fee from the alternative cost. Divide the remainder equally. If it is zero or negative, there is no match. The separate cash check requires sufficient cash for principal plus interest at maturity. Figures exclude taxes and recovery costs.

## Scope
This prototype collects no personal data and transfers no money. It does not underwrite loans, implement escrow or guarantee outcomes. The design folder includes six Figma-ready screens and import instructions. The presentation outline is in Pitch.md.

## Tests
Run `node test.cjs` with Node.js 18 or later. The suite uses an in-memory DOM stub and checks pricing, both confirmations, repayment and default.
