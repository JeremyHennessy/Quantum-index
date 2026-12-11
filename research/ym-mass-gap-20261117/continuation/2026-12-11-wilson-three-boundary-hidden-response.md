# An actual three-boundary Wilson chamber can hide its leading magnetic response from every pair test

December 11, 2026 UTC · Track A C/D1 · base 7e036bfabb8f31b7b77d3aa52ccd99e979098294.

**Result.** In an exact compact SU(2) Wilson chamber with three disjoint boundary loops, all two-loop marginals can be independent while an actual calibrated interior plaquette source has a nonzero connected response to the three-loop product. A genuine positive Wilson action on the third boundary then unlocks a two-loop covariance. The conditional response can have either sign, including an even-character signal when the fundamental channel vanishes. Thus a proposed control based solely on pair-marginal observations would miss the entire leading three-boundary contribution, not just a small error in it. This is a static spatial Wilson control, not an ambient physical stress or gap result.

## 1. Exact nonseparable chamber and normalized boundary law

Take an orientable quadrilateral cellulation of a sphere with three disjoint open disks removed. As an actual compact spatial realization one can take the boundary of a subdivided cuboid in three dimensions and omit three sufficiently separated plaquette interiors so their boundary cycles are disjoint. Keep the original boundary links, integrate interior links against probability Haar, and put positive Wilson actions on all present faces with κ_f≥1. Each omitted face can be restored by its own legitimate Wilson plaquette weight. There is no temporal freezing or independence assumption on interior curvature. There are no additional volume plaquettes in this comparison.

Write x,y,z for the true fundamental traces of the three oriented boundary holonomies; each lies in [−2,2]. Normalize by the exact trivial face coefficients a_0(κ_f) and let
\[
 W_n=\prod_f a_n(\kappa_f)/a_0(\kappa_f),\qquad
 D(x,y,z)=\sum_{n\ge0}\frac{W_n}{n+1}\chi_n(x)\chi_n(y)\chi_n(z).
\]
Schur integration across interior edges leaves one shared representation and a separate trace along each surviving loop, with dimension power F−E_int+V_int=−1. This is the actual finite Wilson version of the classical three-boundary sewing formula; see [Gross–Matytsin, §4](https://arxiv.org/pdf/hep-th/9410054) and [Tachikawa, equation (2.17)](https://arxiv.org/pdf/1608.02964#page=7). The coefficients here are literal Wilson Bessel coefficients as in the [closed-surface estimate](2026-12-11-wilson-surface-signed-neutral-response.md), not continuum heat-kernel weights. Because the boundary links of the three cycles are disjoint under the bare measure, their three holonomies have independent probability Haar before multiplication by D. The actual conditional interior integral is strictly positive. Orthogonality with the trivial character gives ∫D dH³=1, and **each of the three two-boundary marginal laws is exactly H⊗H** for all face couplings. Here H is Haar pushed to the trace; no diffuse approximation is used.

Nevertheless, under that full joint law,
\[
 \mathbb E[\chi_m(x)\chi_m(y)\chi_m(z)]=W_m/(m+1)>0
       \quad(m\ge1).
\]
All centered lower moments among the three such marks vanish, so this is a genuine third connected cumulant. If κ_min→∞ and Σ_f κ_f^−1→τ∈(0,∞) on growing chambers, W_1→e^(−3τ/2): the missed fundamental cumulant remains a nonzero constant. This is a statement about the declared cumulative Wilson action regime, not an identification of it with physical four-dimensional separation. At ordinary log coupling with much faster growing surface area, this coefficient may instead tend to zero.

## 2. An actual interior plaquette source invisible to pair observables

For an original present face f use the literal magnetic mark Y_f=tr(U_f)/2 and S_f=κ_f²[Y_f−∂ log a_0(κ_f)]. This calibrated local scaling is as specified in the preceding Wilson surface control, **not** the native normalized four-dimensional stress. Since the total original partition with all boundary holonomies integrated is exactly ∏a_0, S_f has mean zero. For any bounded Q depending on at most two boundary holonomies (including their full group elements, not just traces),
\[
  \operatorname{Cov}(S_f,Q)=\kappa_f^2\,\partial_{\kappa_f}\mathbb E Q=0.
\]
The equality is legitimate on the original finite regulator with bounded source; the independence of the full group-valued marginal follows by integrating the remaining characters, not just by testing polynomial moments. But with X=x,Y=y,Z=z in the **same** Wilson ensemble,
\[
 \operatorname{Cov}(S_f,XYZ)=\tfrac12 W_1 g_{\kappa_f}(1)>0,\qquad
 g_\kappa(1)=\kappa^2\,\partial_\kappa\log[I_2(\kappa)/I_1(\kappa)].
\]
The previously verified Riccati estimate bounds g_κ(1) uniformly above and below for all κ≥1. At large face couplings it tends to 3/2. Thus every possible two-boundary test of this native face insertion is exactly blind to its leading joint response even when the three-boundary covariance survives at order W_1. It is not enough to collect more two-boundary moments. If an argument uses a genuinely conditional or mixed response norm instead of marginals, this example does not refute that stronger hypothesis.

## 3. Exact conditional signs and their Wilson cap derivative

Keep z fixed and integrate the other two boundaries with Haar. Both one-loop marginals are still Haar; for all m,n≥1,
\[
 \operatorname{Cov}(\chi_m(x),\chi_n(y)\mid z)
     =\mathbf1_{m=n}\frac{W_n}{n+1}\chi_n(z).
\]
In particular Cov(x,y|z)=W_1 z/2, so its sign flips with the actual exterior fundamental trace although the original joint two-loop covariance is zero. The conditional means of x and y are zero; in this control the cancellation is in the **conditional mixed covariance**, not in an artificially subtracted exterior-mean covariance. Its L²(H) norm is W_1/2. Even at the exterior conjugacy class z=0, where the fundamental conditional covariance is exactly zero, χ_2(0)=−1 gives Cov(χ_2(x),χ_2(y)|z=0)=−W_2/3. This is an exact sign/neutral-harmonic test with the original positive Boltzmann measure; it does not require inserting a negative action.

Now restore the third opening with one actual positive fundamental plaquette action exp(Bz/2), B≥0, leaving the other two Haar. In the actual tilted Gibbs law the third boundary law is precisely dH_B∝e^(Bz/2)dH, and its two surviving end marginals are still individually Haar. Hence
\[
 \operatorname{Cov}_{B}(x,y)=\tfrac12W_1\mathbb E_B z
       =W_1 \frac{a_0'(B)}{a_0(B)},\qquad
 \partial_B\operatorname{Cov}_B(x,y)=\tfrac14W_1\operatorname{Var}_{B}(z).
\]
At B=0 the derivative is exactly W_1/4. Increasing this **one genuine plaquette coupling** unlocks a positive same-order two-marker response without changing either of the individual laws or replacing the other sources. No comparison that only sees the unchanged marginals can account for this derivative. The cap at B=0 is just a zero-coupling face, approached from B>0 if desired.

## 4. Quantitative failure of a pair-factor ansatz

Let L=Σκ_f^−1 and ε=e^(−cL) with the positive Bessel constant c from the prior proof; w=W_1≤ε and W_n≤wε^(n−1). The mixed-derivative Chebyshev bounds give
\[
 D=1+(w/2)xyz + O_{C^{1,1,1}}(w\epsilon),\qquad
 \partial_x\partial_y\partial_z\log D=w/2+O(w\epsilon)
\]
uniformly for L≥L_* (absolute), where the norm bounds at most one derivative in each coordinate. Product and quotient errors cost O(w²) and D is bounded away from zero. In contrast, the logarithm of a positive product of arbitrary unary and two-boundary factors has zero alternating three-corner difference on every box. On the full cube [−2,2]³ the alternating difference of log D is 64(w/2+O(wε)). Therefore for any such product P (with positive finite factors), including arbitrary unary reweighting and global normalization,
\[
 \|\log D-\log P\|_\infty\ \ge\ \frac{1}{8}\,|\Delta_x\Delta_y\Delta_z\log D|
      \ \ge\ c_*w
\]
for large enough absolute L_*. With discontinuous factors use their point values, or interior boxes approaching the cube; the exact cancellation of alternating differences remains. The lower bound is on pair **factorization**, not on arbitrary mixtures of pair laws. Thus the earlier annular-network hypothesis cannot be validated by simply matching all pair marginals, even for an actual compact smooth Wilson chamber. A bounding proof would need the joint conditional response or an independently priced three-way term.

## 5. What this rules out, and where to pivot

A cyclic or higher-boundary ambient cut can hide a leading interaction in a signed mixed response even when every two-boundary marginal and every two-boundary face derivative is exactly benign. This sharpens the insufficiency of marginal agreement. The mechanism also has a compact Abelian analogue (the group characters are U(1) exponentials); it is not itself evidence of non-Abelian mass generation. Neither actual periodic thermal transfer, the full physically normalized signed stress, nor fixed physical isotropic refinement are controlled by this spatial surface model.

Do not spend another batch making a larger closed-surface analogue. The next decisive test is the actual conditional mixed **physical** source in an interacting slab with shared links and exterior correlations, retaining both terms of total covariance and the original physical normalization. Need a Wilson-specific bound that sees the missing joint term, not another marginal proxy. The inverse-5/2 stress moment and dense mass gap stay open.

[Reproducible checks](verify-wilson-three-boundary-hidden-response.mjs) independently integrate the normalized Haar/character law, its genuine cap tilt and source derivative, and test the finite signed conditional and irreducible three-factor contrast. The heterogeneous fixture has L=5.75, w≈7.5344×10⁻⁵, vanishing pair-marginal response to numerical precision, and a calibrated mixed face response ≈6.7267×10⁻⁵. It checks both signs, the exact even mode and cap derivative, and 48 signed three-way boxes. These are internal controls, not a separate referee or first-priority claim.
