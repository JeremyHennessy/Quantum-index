# Exact scalar extra-jet obstruction for the three-shift gap

December 8 UTC · Track B · additive. The [all-width zero-extra-jet theorem](JOINT-RANK-THREE-SHIFT-ALL-WIDTHS-2026-12-08.md) identified every homogeneous gap seed at s=0 and exhibited all of them using the two outer positions. For **every** Taylor order, we now characterize exactly which seeds can pass the **scalar primitive-quotient** test. This excludes a new whole range of actual gaps, without assuming that scalar support alone implies separate supported source lifts.

## 1. The statement and its exact scope

Keep the actual admissible full bracket chart, three shifts, and q,s,a,c,T,J as in the all-width theorem, with J≥1. Set
```
m=a+c−2q−2≥2,    g=q+m+2,    E=a−1, F=c+1,
I=a−q−2≥1,       K=c−q≥1,    I+K=m,
r=q−m,           d=q+2 .
```
Use one variable (A) for the first pole and (b=B/(1-B)) for the second pole; below (H=X-Y). A genuine relation has cleared image
```
(Vb)^2 p_0 + UVb p_1 + U² p_2 = G C,
D=A(1+b)^2, G=D−H1, H1=alpha X+gamma Y, L=H1/D,
alpha=A(1+b)+b, gamma=b[A(1+b)−1].
```
By the earlier proof, (C) has low part at degrees ≤q+1, upper part at degrees ≥g, and possible gap
```
C_gap = D^(m−1) H² W (1+L+...+L^(m−1)).
```
Here (W=X^IY^K Q) is homogeneous of degree q, (Q) is homogeneous of degree r, its A-degree is ≤T−m and it uses b slots 2…J−2m; (C) has coordinate caps (E,F), and Taylor order ≥q+s+2 at (1,1). Empty parameter ranges give zero seed.

**The scalar test is exact:** (C) with these constraints exists if and only if, coefficientwise in (A,b),
```
W = (∂_X+∂_Y)^s Z,
Z homogeneous of degree q+s, divisible by X^(I+s) Y^(K+s).
```
When (C) exists by the constructive direction, its upper part can be chosen to vanish at least quadratically at (1,1). The stated criterion is a linear subspace of dimensions ((r-s+1)_+) per admissible A,b slot. Consequently the additional actual kernel dimension beyond the previous gap-free answer is **at most**
```
(T−m+1)_+ (J−2m−1)_+ (q−m−s+1)_+ .
```
In particular, **q<m+s rules out all actual gap directions, at every width**; the previous exact gap-free rank (R_0) then settles the whole family. At positive bound the full source rank is between (R_0) minus this number and (R_0), inclusive. Attainment in the scalar quotient does not impose the additional Taylor/support restrictions on the three separate p_k. The old exact s=0 result for those p_k is unchanged.

## 2. A dual obstruction of exact leading rank

If no gap seed is available the result is immediate. Otherwise (r≥0). In the exponent variables (x,y) define
```
T0(x,y) = sum_(i=0)^(d−1) (−1)^i binom(d−1,i)
             binom(x,i) binom(y,d−i) / [binom(E,i) binom(F,d−i)] .
```
All denominators exist since (E,F≥d). This is the first normalized alternating dual polynomial of the [unequal opposing-triangle theorem](JOINT-SINGLE-SHIFT-TWO-POLE-RANK-2026-12-07.md#unequal-triangle-evaluation-theorem). It vanishes on the low triangle (T_{d-1}) by total degree of the binomial tests. At a point ((E-i_0,F-j_0)) in the upper triangle, dividing the binomial coefficients by their corner values yields
```
(E−i)_(i_0) (F−d+i)_(j_0) / [(E)_(i_0) (F)_(j_0)],
```
with ordinary falling products. This polynomial in (i) has degree (i_0+j_0≤d−2) and its alternating difference of order d−1 is zero. Hence every multiplier (T_0(x,y)(x)_ell) for (0≤ell<s) also vanishes on both supports and has degree ≤q+s+1. These multipliers are legitimate linear combinations of the Taylor coefficient tests. Pair each with (C) by evaluating it on the exponent of every monomial; the assumption on the total Taylor order implies zero. Both low and high vanish separately, so the multipliers must annihilate the prescribed gap.

For homogeneous (Q) in its monomial basis, factor out the nonzero (D^{m−1}). The resulting row matrix as a function of (λ=alpha/D) is polynomial of degree ≤m−1: use (L=λ X+(1-λ)Y). Only the last term of the gap contributes at order (λ^{m−1}). Its leading row is
```
ell_ell(Q) = < T0(x,y)(x)_ell, X^IY^K H^(m+1) Q > .
```
These particular rows can be ranked exactly before substituting (λ). At any exponent ((x,y)) on this final gap layer, the reverse indices (i_0=E-x, j_0=F-y) satisfy (i_0+j_0=d−1). The same alternating difference now extracts the leading coefficient rather than zero:
```
T0(x,y) = (−1)^(d−1+i_0) (d−1)! x! y! / (E! F!).
```
No global rational fit or asymptotic estimate enters this last-layer identity.

For column (Q=X^kY^{r-k}), (0≤k≤r), put (u=I+k, v=K+r-k, n=m+1). A term of (H^n) has exponents ((u+j,v+n-j)). The sign in the last formula combines with the sign of that term to give a fixed column sign times ((-1)^k), independently of (j). Thus after a common nonzero factor the leading matrix entry is the weighted sum of ((u+j)_ℓ), with positive weights
```
binom(n,j) (u+j)! (v+n-j)! .
```
Up to a common constant their sum is (u!v!). Normalize them: by the [elementary beta integral](https://dlmf.nist.gov/5.12.E1) they are the distribution of (j) from a Binomial with n trials and parameter mixed by Beta(u+1,v+1). The falling moments are
```
E (j)_h = (n)_h (u+1)^(rising h) / (q+2)^(rising h).
```
Expand ((u+j)_ℓ) in the falling binomial basis. Its expectation is a polynomial of degree precisely (ell) in (u); its leading coefficient is (sum_{h=0}^{ℓ} binom(ℓ,h)(n)_h/(q+2)^{(rising h)}>0), including the h=0 term. Therefore the leading matrix is a nonzero diagonal change of column weights times evaluation of polynomials of consecutive degrees (0,…,s−1) at the distinct k's. It has rank (min(s,r+1)).

The corresponding top coefficient of a square minor of the full dual matrix (using the first (min(s,r+1)) rows) is nonzero. Thus this minor is a nonzero polynomial in (λ), and remains nonzero over (Q(A,b)) after the actual rational substitution, since (λ) is nonconstant and hence transcendental over (Q). In particular no assumption that a b-dependent seed is constant while (λ) varies has been made. This gives the exact upper on the dimension of the allowable scalar seeds over that field.

## 3. Constructive attainment for the scalar quotient at all Taylor orders

For the reverse implication reuse the [characteristic-zero polynomial compensator](JOINT-RANK-EXACT-ALL-JET-ORDERS-TWO-SHIFTS-2026-12-08.md#supported-polynomial-compensation), now at (M_0=m-1). For (W=(∂_X+∂_Y)^s Z), that construction produces the polynomial (K_{m-1,s}(Z)) of order ≥q+s, with precisely (W(1+L + … + L^{m-1})) in degrees q…q+m−1, low degrees ≤q−1 and upper degrees ≥q+m. For s=0 this is just the same gap with low Taylor subtraction. Its actual upper terms use powers of L between zero and (m-1), including at (s>m-1). They are products of the prescribed derivatives of Z and those nonnegative powers; taking the lower Taylor completion keeps the same parameter bounds.

Use the literal scalar lift
```
C = D^(m−1) H² K_(m−1,s)(Z).
```
Multiplication by (H^2) raises the Taylor order by two and moves exactly the old gap to the stated gap, its low part to degrees ≤q+1 and its upper part to degrees ≥g. Because (Z) has margins (I+s,K+s), its separate X,Y degrees are ≤q−K,q−I; differentiation only reduces them. Multiplication by at most (m-1) powers of L and by (H^2) gives the required coordinate caps (E,F). The power of D clears every (λ) denominator; each involved power uses at most (m-1) factors of D, alpha or gamma in total, of A-degree at most one and b-degree at most two each. With the stated seed degrees this stays at A-degree ≤T−1 and b-slots 2…J−2. No change of the original rational graph or lower leading-coefficient assumption occurs.

The derivative on the allowed Z's is injective. In the X,H chart, (∂_X+∂_Y) is ordinary differentiation in X with H fixed, and divisibility by (X^{I+s}) precludes any nonzero annihilated polynomial of X-degree <s. Thus these lifts realize the full dimension ((r-s+1)_+) of the dual's kernel, over (Q(A,b)) as well. Because the derivative image is a constant rational subspace in the coefficients of Q, membership of the whole polynomial Q is equivalent to membership in each A,b coefficient: expand against a fixed rational complement. This proves the equality of the stated scalar seed kernel at every width, not just the first window.

## 4. Remaining source condition and verification

For genuine p_k, `upper(G C)` must still have a decomposition with the **three separately vanishing** source coefficients, not just the right total Taylor order. Unlike the zero-extra-jet case it is not enough to split the reversed high polynomial into degree-two coordinate factors and subtract the low Taylor polynomial through q. Any proof of attainment of the actual rank correction must check the remaining q+1,…,q+s jets and the possibility of an outer-only compensator. No new rank outside the three-shift span, originality determination or mass-gap implication. This is a support-specific refinement within the already known [Cox ring presentation](https://arxiv.org/abs/1712.08193), not a new presentation; scientific priority and separate mathematical referee review remain open, and the frozen paper/readiness B are unchanged.

[Verified fixtures](verify-three-shift-scalar-jet-obstruction.mjs) include 546 exact leading-dual rank checks, 10,213 support vanishings, 18,424 exact last-layer factorial identities and 2,548 exact falling-moment identities. The 168 integer scalar lifts include 80 with s above the gap-polynomial order, 22,897 coefficient slots, 5,845 gap slots and 23,016 Taylor checks. Eight optional full-image modular checks agree with the scalar correction and found all relations pair-generated in those tested cases only; they do not certify stronger actual-rank or pair-splitting assertions in characteristic zero.
