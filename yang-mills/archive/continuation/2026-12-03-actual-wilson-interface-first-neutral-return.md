# The first closed Wilson interface return factors into two open-link responses

December 3, 2026. On the [actual zero-magnetic-interface Wilson transfer](2026-12-03-actual-wilson-interface-activation-parity.md), the first neutral effective coupling is an exact second-order return through two crossing spin halves. Its coefficients factor into genuine open-link responses in the two interacting blocks. Returns of any fixed positive physical duration are negligible in this particular second-order block at logarithmic running, even along a dense surface. The short returns produce a nontrivial spatial coupling; no physical mass or uniform full-activation expansion follows.

## Exact neutral and charged operators

Use the original Wilson kinetic terms and magnetic bulk factors, with the selected crossing plaquettes omitted at t=0. Let A=A_0 be the transfer normalized by its actual starting vacuum top. Let P_0 be the simultaneous spin-zero crossing projection, D=P_0 A P_0 on its range, and X_p the restriction of A to crossing spin 1 (highest weight, spin half) on the two edges of face p and spin zero on the remaining crossing edges. This is an exact invariant sector and ||X_p||<=κ_1², where κ_1=I_2(beta)/I_1(beta). On P_0 the transfer D is A_L⊗A_R with the true fully gauge-invariant block transfers normalized by their respective tops. Other crossing sectors have norm at most κ_1. Let J_p=2 W_p P_0 be the genuine isometry from the neutral range into the indicated pair sector; different faces with distinct interface masks have orthogonal parity ranges.

Write the two crossing links as c:a→a' and d:b→b', with u:a→b a left block link, v:a'→b' a right block link; W_p=(1/2)Tr(c v d^* u^*) is real. In the normalized Haar coefficient bases sqrt(2)c_(ij), sqrt(2)(d^*)_(kl), the coefficient of J_p is
```
[ (u^*)_(li)/sqrt(2) ] · [ v_(jk)/sqrt(2) ] .
```
The equality is the literal trace expansion and matrix-entry Peter–Weyl normalization. Define L_p and R_p as these two multiplication maps with the four matrix slots of each side kept as a finite-dimensional vector. Each is an isometry because ||u^*||_F²=||v||_F²=2 pointwise. The range transforms with the two correct residual endpoint charges; the crossing matrices contract them to a full gauge singlet. On this image further boundary Gauss projections are redundant: the full vector is already invariant and the zero-interface tensor transfer commutes with all boundary actions. No scalar dimension factor is lost.

Use the actual partially Gauss-projected left/right block transfers B_L,B_R, divided by their own true tops (not field-only or weak-field replacements). Set
```
G_L,p(k) = L_p* [(B_L)^k tensor I_(matrix slots)] L_p,
G_R,p(k) = R_p* [(B_R)^k tensor I_(matrix slots)] R_p.
```
These are positive contractions on the respective fully invariant block subspaces. The index contraction above and the tensor-product kinetic propagation give the exact operator identity, for every k>=0,
```
J_p* X_p^k J_p = κ_1^(2k) [G_L,p(k) tensor G_R,p(k)] .
```
In particular k=0 is the identity on the full neutral input, not a vacuum-only moment. This is an actual **open-link boundary response** on each interacting block: do not replace it by a partition number or an independently reweighted Haar field.

## Second-order block: cancellations and the product that survives

Give the interface faces arbitrary fixed real direction weights w_p and activate along that direction by
```
A(t)=exp(t beta Σ_p w_p W_p/2) A exp(t beta Σ_p w_p W_p/2).
```
The common scalar from 1-Re U may be omitted for vacuum-relative comparisons. Let P_lambda be an actual eigenspace of the neutral D at an eigenvalue λ>κ_1. Then no other crossing sector meets λ. The usual [fixed-regulator Schur perturbation](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=101) is valid for the isolated full eigenspace; no uniform spacing between two different neutral eigenvalues is claimed. Parity ensures the coefficient linear in t vanishes on the neutral block. At order t² the direct neutral block from a face is beta² w_p²(D+J_p*X_p J_p)/16. The linear coupling from that face into its charged sector is beta w_p(X_p J_p+J_p D)/4. Distinct faces do not contribute cross terms at second order because their masks differ; P_0 W_p W_q P_0=0 for p≠q, and the zero-interface resolvent conserves crossing parities. Compress to P_lambda. Adding the direct term to the reduced-resolvent feedback yields the exact coefficient
```
E_lambda = (beta² λ/8) Σ_p w_p²
  P_lambda J_p* [(λ+X_p)/(λ−X_p)] J_p P_lambda .
```
For example at scalar x it uses (λ+x)+(λ+x)²/(λ−x)=2λ(λ+x)/(λ−x). The coefficient is for t², not the full second derivative. Each term is positive before the vacuum-relative normalization. Normalizing by the deformed vacuum divides out the vacuum's own second-order coefficient, which is given by the same formula at λ=1; the net relative shift is not determined by this sign.

Equivalently the operator between the P_lambda projections, after taking out beta² λ/8, is
```
Σ_p w_p² [ I + 2 Σ_(k>=1) (κ_1²/λ)^k G_L,p(k) tensor G_R,p(k)] .
```
This decomposition isolates precisely where tensor factorization fails to give a scalar relative energy. Write g_L(k)=<Ω_L,G_L,p(k) Ω_L> and G_L=g_L I+G_L^c, similarly right. The product yields a scalar term, two single-block terms, and a remaining G_L^c tensor G_R^c. There is no proof that the latter vanishes or is small under physical source normalization. Vacuum subtraction also changes the return weights because λ can differ from one. No numerical or entrywise positivity is claimed for the centered operators.

## Fixed-physical-duration bound for the second-order charged excursion

For any fixed physical energy cap E_* and lattice steps a with a beta→0, restrict λ>=exp(-a E_*). The class-ratio bound κ_1<=1/(1+3/(2 beta)) gives κ_1²/λ<=exp(-c/beta) for all sufficiently small a. Since the G's are contractions, the tail in E_lambda/λ from k>=ceil(tau/a), each tau>0, has exact norm bound at most
```
C beta³ (Σ_p w_p²) exp(-c tau/(a beta)).
```
This vanishes faster than every mesh power when beta grows on the logarithmic Wilson scale and the number of marked faces is at most polynomial in 1/a with bounded weights. Dividing by another a to use lattice physical energy conventions does not change that vanishing. This estimate is a length bound for the **single second-order charged excursion**, not for all connected words once the interface is restored or for propagation of the surviving neutral center modes. It does not assume a neutral mass gap or substitute an auxiliary electric eigenvalue for the complete interacting physical spectrum. At this order one pays no number-of-resolvent-modes factor.

## Decision

The first neutral return is now an operator, not a single angular energy price. What remains is a bound on the centered tensor response and its source-weighted accumulation from short excursions at the actual coupling t=1. A local positivity argument or the prior charged gap alone cannot establish it. The missing stress-trace moment is still open; no full neutral threshold or continuum control has been reached. Independent internal review checked the Haar factor, exact tensor returns, reduced-resolvent algebra, energy normalization and physical-duration tail. [1,128 finite checks](verify-wilson-interface-neutral-return.mjs) test those algebraic formulas. Classical tensor recoupling and second-order perturbation are not priority claims.
