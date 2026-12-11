# Relative signed Wilson transmission through a shared loop with branching

December 11, 2026 UTC · Track A C/D1 spatial magnetic control · base 089472f3b22bb967d39f5156d2d6e49ea4bc11e1.

**Result.** Glue two marked Wilson disks and any number of spectator pages along one common boundary loop. At this seam three or four incident faces really can branch into different representations. The complete off-page connected response of the two marked pages still has a controlled leading term: the two true page transmission weights times the variance of the **actual exterior loop trace**. The error is relative to that same variance, even for an arbitrarily concentrated exterior. Signed compensation on either page gains its inverse-coupling factor. No ambient four-dimensional stress or mass-gap estimate is inferred.

## 1. Original link measure and a nontrivial seam

Use probability Haar SU(2) on the links of the union. Each disk page is an oriented plaquette cellulation of a topological disk with the same simple boundary C; page interiors have disjoint links and do not meet the exterior except through C. Finitely many pages/links at each regulator. Exterior fields, including any unmarked pages and any other Wilson terms supported on those fields and C, are unrestricted; their marginal on the C links need only define a nonzero finite positive measure. Normalize this marginal with the two marked page weights omitted. Write x=χ_1(U_C)=tr(U_C)∈[−2,2] and μ for its pushforward. No assertion about independence inside the exterior.

For page i let L_i=Σ_(f in i) κ_f^−1, with each κ_f≥1, and
\[
 W_i(n)=\prod_{f\in i}a_n(\kappa_f)/a_0(\kappa_f),\quad w_i=W_i(1),
 \qquad D_i(x)=\sum_{n\ge0}(n+1)W_i(n)\chi_n(x).
\]
The a_n are the exact Wilson Fourier coefficients of the [closed-surface calculation](2026-12-11-wilson-surface-signed-neutral-response.md). Before normalizing by ∏a_0, D_i is the disk partition conditional on the **original boundary links**. Indeed expand each face in characters, use opposing orientation and Schur integration on each interior edge, and retain the single boundary matrix trace along C. The exponent of the representation dimension is F−E_int+V_int=1 by the disk Euler identity and E_boundary=V_boundary. This also follows by normalized central convolution. Reversing an entire page changes U_C to its inverse, which has the same SU(2) characters. The disk factorization and surface sewing are classical; see [Lévy, 2010, §4.1 and Proposition 4.1.1](https://www.numdam.org/item/AST_2010__329__R1_0.pdf#page=132) and [Rusakov's partition/loop formulas](https://inspirehep.net/literature/302474). The present result uses the Wilson coefficients at their actual face couplings and bounds marked responses through the shared loop, rather than asserting erasure of the exterior.

For three pure disk pages (Haar exterior before any page factor), the exact partition expansion couples labels n,m,k by the SU(2) triple-invariant multiplicity 1_(triangle and even parity); n=m=k is not required. For four pages the coefficient is dim Inv(V_n⊗V_m⊗V_k⊗V_l), which can exceed one and includes (j,j,k,k) with j≠k. Thus the model has genuine branch interactions and is not the two-face equality case in disguise. Conversely gluing only one open link has no loop holonomy: independent endpoint gauge covariance of each disk partition/mark makes it constant as a function of the shared link, so it cannot transmit a connected gauge-invariant signal by itself. The loop assumption is material.

## 2. Carry the literal coefficients through the positive conditional law

On page i take the real mark
\[
 F_i=\sum_{f\in i}u_f\kappa_f^2
 \big[Y_f-\partial_{\kappa_f}\log a_0(\kappa_f)\big],\qquad Y_f=\tfrac12\operatorname{tr}U_f .
\]
This is a chosen signed linear combination of genuine face actions, not the four-dimensional normalized stress. Its mean conditional on the original loop links is exactly K_i(x)=N_i(x)/D_i(x), where
\[
 N_i(x)=\sum_{n\ge1}(n+1)W_i(n)m_i(n)\chi_n(x),\qquad
 m_i(n)=\sum_f u_f g_{\kappa_f}(n).
\]
This is differentiation of the normalized disk factors; κ_f² is the prescribed coefficient evaluated at the current coupling, not differentiated. D_i>0 because it is an actual conditional integral of a strictly positive action density. Condition on the shared original links and exterior fields. Distinct page interiors are independent exactly, and their means depend only on x. Consequently, with dν=D_iD_j dμ / μ(D_iD_j),
\[
 \operatorname{Cov}_{\rm full}(F_i,F_j)=\operatorname{Cov}_\nu(K_i,K_j).
\]
This is the whole spatial connected covariance of the two marks; no conditional mixed component was discarded. If the page interiors also share links, this factorization no longer follows.

For L_i≥1 the previous Riccati estimate gives
\[
 W_i(n)\le w_i e^{-c(n-1)L_i},\quad w_i\le e^{-cL_i},\quad c=\operatorname{arsinh}(3/2).
\]
Let S_i=Σ|u_f|. If Σu_f=0, one can use the smaller S_i=Σ|u_f|/κ_f instead, because the common leading n(n+2)/2 cancels; in either case |m_i(n)|≤C(n+1)^3 S_i at n≥1. The value at n=0 is exactly zero. Write ε_i=e^(−cL_i). Since χ_n(x)=U_n(x/2), its sup norm is ≤n+1 and its derivative on [−2,2] is ≤C(n+1)^3 directly: write the character as the sum of exp(imθ) for m=−n,−n+2,…,n and pair opposite frequencies. For x=2 cos θ, each cosine derivative has magnitude at most m²/2 by |sin(mθ)|≤|m|sin θ; continuity includes the endpoints. See the [Chebyshev representation](https://dlmf.nist.gov/18.5.i). Hence the tail estimates are in **C¹**:
\[
 D_i=1+2w_i x+O_{C^1}(w_i\epsilon_i),\quad
 N_i=2w_i m_i(1)x+O_{C^1}(w_i S_i\epsilon_i).
\]
Orthogonal normalization is essential: a factor d_1=2 multiplies χ_1=x, not the Y=x/2 used in the source. For L_i≥L_* with an absolute L_*, D_i≥1/2 uniformly on the entire compact group and
\[
 \big\|K_i'-2w_i m_i(1)\big\|_\infty
       \le C w_i S_i\epsilon_i .
\]
This uses the ordinary derivative of the exact quotient and w_i≤ε_i. It is not obtained by a local kernel estimate that fails near the center or switches to a typical value of x. At finite regulators the differentiated sums converge uniformly; the estimates justify all width limits with L_i≥L_*.

## 3. Relative result, arbitrary exterior, and three exact ways to test it

For two such pages and any exterior μ, the independent-copy identity
\[
 2\operatorname{Cov}_\nu(K_i,K_j)
    =\int (K_i(x)-K_i(y))(K_j(x)-K_j(y))\,d\nu(x)d\nu(y)
\]
and the two uniform derivative estimates give, before changing measures, the leading 4w_iw_j m_i(1)m_j(1) Var_ν(x) with absolute error bounded by Cw_iw_j S_iS_j(ε_i+ε_j) Var_ν(x). The near-one density D_iD_j/μ(D_iD_j) has sup relative error O(w_i+w_j); the **same independent-copy variance formula** then shows Var_ν(x)=Var_μ(x)[1+O(w_i+w_j)], including variance zero. Thus
\[
 \boxed{\quad
 |\operatorname{Cov}_{\rm full}(F_i,F_j)
   -4w_iw_jm_i(1)m_j(1)\operatorname{Var}_{\mu}(x)|
 \le Cw_iw_j S_iS_j(\epsilon_i+\epsilon_j)\operatorname{Var}_{\mu}(x).\quad}
\]
In particular |Cov|≤Cw_iw_jS_iS_j Var_μ x. A single literal calibrated face per page has m_i(1)=g_κ(1) bounded uniformly above and away from zero by the previous result. Taking a sufficiently large absolute L_*, both sides are comparable to w_iw_j Var_μ x. For signed marks the error bound is still valid, not divided by m_i(1); if one mark has zero coefficient sum, it gains the corresponding S_i inverse-coupling factor. If a compensated support has equal couplings, N_i is exactly zero. All constants are independent of μ and of the areas and shape of both pages. An atom μ at a loop conjugacy class has exactly zero covariance. Ordinary total variation of the exterior would not by itself justify this **relative** conclusion.

1. **Haar exterior:** Var x=1 by character orthogonality. The leading term reduces to 4w_iw_j m_i(1)m_j(1), exactly the n=0,1 scale for two disks sewn into a sphere. No spectator is necessary for this control.
2. **Genuine frozen-loop limit through an exterior action, not a hard condition:** add a single plaquette spectator with action exp(Bx/2). Its actual normalized μ has Var x∼6/B² as B→∞. To see this, use y=B[1−cos θ] and the SU(2) Haar angular factor. The density in y is proportional to e^(−y)√[y(2−y/B)] 1_[0,2B], so it converges with its first two moments to Gamma(3/2,1), and x=2−2y/B. Neither w_i nor w_j changes. Thus the shared loop can arbitrarily suppress both ordinary marks, and the quantitative error shrinks with the same variance. This is an actual varying-strength exterior comparator, not a replacement source.
3. **Signs and missing channels:** the compact U(1) model has the same conditional mechanism on its first cosine harmonic. Equal-coupling zero-sum cancellation is exact, but gives no assertion about uncompensated neutral harmonics in arbitrary sources. Hidden states, coherent curvature and competing loops are not removed by conditioning one loop.

## 4. First unpaid step on the full lattice

For this complex all exclusions from the marked pages are paid by a single exact boundary variable; four incident faces along that loop are allowed. In an ambient Wilson slab the active chambers can meet the exterior along **several** cycles, with actual correlations between their boundary holonomies and multiple intertwiner choices. The one-dimensional signed derivative argument above does not exclude cross propagation through another variable. Further, the full normalized signed stress is not a freely chosen linear combination with a prescribed zero coefficient sum, and neither the original thermal period nor a physical Hamiltonian is represented here. The inverse-5/2 moment, the null alternative and dense physical gap remain unpaid. The next useful transfer is an actual multi-boundary Wilson comparison with a source-weighted off-diagonal exterior correlation bound, not an unpriced substitution of one marginal variance.

[Exact and numerical checks](verify-wilson-shared-loop-relative.mjs) compare fusion multiplicities with an independent polynomial Haar calculation, evaluate both the conditional and direct signed derivatives, and verify strong-spectator and compensation controls. The checks cover 512 exact triple and 4,096 exact quadruple fusion coefficients. With the two pages unchanged, the actual cap covariance in the numerical control falls from 5.94×10⁻¹⁵ under Haar to 9.12×10⁻²⁰ with B=625, following the variance factor; the relative leading-term error stays below 4.2×10⁻⁶ in that fixture. This is an internal verification of the spatial formula, not a separate referee or priority claim.
