# FairSplit

How a bakery owner and a lender can agree on a rate

## What would the oven loan cost?

Meera needs ₹50,000 for six months. Arjun is willing to lend if the rate reflects his risk.

- **Meera’s offer** At 18% a year with no fees, Meera would pay ₹4,500 in interest.
- **Arjun’s minimum** At 7% a year, Arjun would earn ₹1,750 if Meera repays in full.
- **₹2,750 difference** How much of that difference can each side keep after the platform fee?

These example rates are assumptions. The loan uses simple interest with one payment at maturity.

## How FairSplit arrives at 12%

The prototype divides the difference equally after subtracting the upfront fee.

- **₹250 fee** Meera pays 0.5% of ₹50,000 upfront. That leaves ₹2,500 to split between the two participants.
- **₹1,250 each** Meera saves ₹1,250 on her other offer. Arjun could earn ₹1,250 above his minimum.
- **12% annual rate** Arjun’s ₹1,750 minimum plus ₹1,250 gives ₹3,000 in interest over six months.

Meera’s total financing cost is ₹3,250. The fee is gross platform revenue before operating costs.

## Can the bakery afford repayment?

An oven can improve profit while leaving the bakery short of cash when payment falls due.

- **Profit estimate** If the oven adds ₹15,000 in operating profit, Meera keeps ₹11,750 after financing costs.
- **Cash check** With ₹60,000 available at maturity, Meera can pay ₹53,000 and retain ₹7,000.
- **Lower sales** With only ₹48,000 available, the bakery falls ₹5,000 short. The simulator blocks the match.

The prototype uses the cash estimate entered by the user. It does not verify income or assess credit.

## What happens after both sides agree?

The prototype simulates the transfer process without moving real money.

- **Review** Meera accepts the fee and payment date. Arjun acknowledges that he could lose his principal.
- **Funding** The proposed lender escrow account would pass ₹50,000 to Meera for the oven.
- **Repayment** At maturity, the borrower escrow account would pass ₹53,000 to Arjun if Meera pays in full.

If Meera pays nothing and Arjun recovers nothing, he loses ₹50,000 and earns no interest.

## What we need to test before launch

The current prototype uses a formula. We plan to evaluate credit models separately.

- **Borrower testing** Ask shop owners to compare two offers and explain when each payment falls due. Measure mistakes.
- **Lender testing** Check whether lenders can identify potential losses and distinguish the annual rate from six months of interest.
- **Partner review** Review the proposed fee and escrow process with a registered P2P operator. Compare costs per loan with ₹250 in revenue.

We are seeking pilot partners to test the simulator with fictional loans before any real lending.
