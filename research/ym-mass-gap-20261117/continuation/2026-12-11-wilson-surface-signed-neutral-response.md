# A signed neutral-response bound on a growing compact Wilson surface

December 11, 2026 UTC · Track A C/D1 comparison, base 9177804c978a42167d0a9e5eb89f54b4f318af40.

**Result.** In the exact spatial SU(2) Wilson Gibbs law on a closed plaquette tube, distinct face marks transmit one common representation. Its **complete connected covariance** is suppressed by the product of the face transfer ratios, not by the smallness of an individual local mark. A signed, disjoint-support mark with zero total coefficient cancels the leading transmitted Casimir even at unequal and growing couplings. We bound the entire residual, uniformly in the number of faces. This is a genuine compact spatial magnetic result and a test of what a source-specific cancellation must accomplish. It is not the normalized four-dimensional stress or its thermal Hamiltonian measure.

## 1. Exact growing geometry and genuine connected mark

Let the spatial complex be any connected, closed oriented quadrilateral cellulation of a sphere with no boundary or extra plaquettes. For example, the boundary of the 1×1×b rectangular stack of cubes in three-dimensional space has 4b+2 faces, with top and bottom cap faces b mesh spacings apart. Keep every face, all original spatial links of this surface and their independent probability Haar base measure. The exact Wilson weight is the product of exp(κ_f Y_f), where κ_f≥1 and the gauge-invariant literal face observable is Y_f=tr(U_f)/2. The optional additive constant in the Wilson action has no effect on mixed face derivatives. There is no weak-field expansion of the Gibbs measure.

Write d_n=n+1 and χ_n for the SU(2) character. Set
\[
 a_n(\kappa)=\frac{1}{d_n}\int e^{\kappa Y(g)}\chi_n(g)\,dg
             =\frac{2I_{n+1}(\kappa)}{\kappa}.
\]
Indeed the two sine factors in the angular Haar integral give I_n−I_{n+2}, and the [Bessel recurrence](https://dlmf.nist.gov/10.29#E1) gives the stated coefficient. The weight expansion is Σ_n d_n a_n χ_n. Every link has exactly two incident, oppositely oriented faces. Schur integration identifies their representations, pays 1/d_n per edge, and leaves one free index per vertex. Connectedness therefore gives the exact full spatial partition function
\[
 Z=\sum_{n\ge0}d_n^2\prod_f a_n(\kappa_f).
\]
Here the dimension power is F−E+V=2, not a missing gauge volume. This is the classical closed-surface character formula; compare [Bonati–Rossi, equations (5)–(6) and (36)–(37)](https://arxiv.org/pdf/1901.09830#page=5), who use face-dependent couplings and differentiate topological sources. The present calculation differentiates the literal real face action instead. The character expansion and its finitely many marked derivatives converge absolutely for each finite regulator and locally bounded positive couplings.

Put
\[
 W_n=\prod_f\frac{I_{n+1}(\kappa_f)}{I_1(\kappa_f)},\quad
 p_n=\frac{(n+1)^2W_n}{\sum_{j\ge0}(j+1)^2W_j},\quad
 g_\kappa(n)=\kappa^2\frac{d}{d\kappa}\log\frac{a_n(\kappa)}{a_0(\kappa)} .
\]
In particular W_0=1 and g_κ(0)=0. Since f and f' are distinct, differentiating log Z in their two separate couplings gives exactly
\[
 \kappa_f^2\kappa_{f'}^2\operatorname{Cov}_{\rm Wilson}(Y_f,Y_{f'})
       =\operatorname{Cov}_{p}(g_{\kappa_f},g_{\kappa_{f'}}).
\]
There is no contact term in this off-face identity. The law p is a positive sum over character factors for this derivative; it is **not** a claimed positive joint conditional law of n and the original link fields. Individual χ_n can be signed.

## 2. Uniform estimates, not just fixed-order asymptotics

Let r_m(x)=I_(m+1)(x)/I_m(x) for integral m≥0. The exact differential equation and initial limit are
\[
 r_m'=1-r_m^2-\frac{2m+1}{x}r_m,\qquad
       r_m(x)\sim\frac{x}{2(m+1)}\quad(x\downarrow0).
\]
The positive root b_m(x)=exp[−arsinh((m+1/2)/x)] is strictly increasing, and starts above r_m. At a first contact the differential equation would give r_m'=0<b_m', a contradiction. Thus r_m<b_m<1 and r_m'>0. This is a classical type of Bessel ratio comparison, not new special-function theory; see [Hornik–Grün, Theorem 9 and its Riccati setting](https://pmc.ncbi.nlm.nih.gov/articles/PMC4047631/). The elementary proof here yields the specific constants we use. Set L=Σ_f κ_f^−1. Since arsinh is concave on [0,∞), for κ≥1 and m≥1 the bound gives r_m(κ)≤exp(−c/κ), where c=arsinh(3/2). Therefore
\[
  W_1\le e^{-cL},\qquad W_n\le W_1 e^{-c(n-1)L}\quad(n\ge1).
\]
In particular at L≥1 all polynomial n moments over n≥1 are bounded by their fixed constants times W_1, and p_0 p_1 is bounded below by a fixed positive constant times W_1.

For the whole marked derivative, not just the partition, write v_m=r_m'/r_m. Its exact equation, by differentiating the log ratio, is
\[
 v_m'+(r_m+r_m^{-1})v_m=(2m+1)/x^2 .
\]
The recurrence r_m=x/[2(m+1)+x r_(m+1)] gives 0<v_m≤1/x because r_(m+1)>0 is increasing. The positive coefficient is at least 2. Integrating from x/2 gives v_m(x)≤2e^(−x)/x+2(2m+1)/x². For x≥1 this is ≤(4m+3)/x². The same recurrence and r_(m+1)<1 also imply r_m^−1−1≤2(m+1)/x, hence r_m+r_m^−1−2≤2(m+1)/x.

Compare v_m to a/x² with a=m+1/2. Its difference solves the same linear left side with forcing [2a−a(r_m+r_m^−1)]/x²+2a/x³. On [x/2,x] its magnitude is bounded by C(m+1)²/x³. The initial difference is bounded by 2/x+4a/x² and has decay e^(−x). This proves the **uniform** estimate
\[
 |x^2 v_m(x)-(m+\tfrac12)|\le C(m+1)^2/x\quad (x\ge1,\ m\ge0).
\]
Since a_n/a_0=∏_(m=1)^n r_m, summation gives 0≤g_κ(n)≤2n²+5n and
\[
  \left|g_\kappa(n)-\tfrac12 n(n+2)\right|
  \le C(n+1)^3/\kappa\quad(n\ge1).
\]
Both sides at n=0 are zero; keep that exact normalization. Also κ²v_1(κ)≥c_1>0 uniformly for κ≥1: integrate the positive forcing 3/x² on [x−1/2,x], where the coefficient is bounded above by 1+1/r_1(1/2). Thus this is not just an upper estimate using a vague “typical representation”.

## 3. Propagation, signed cancellation, and the balance test

Since g_κ is strictly increasing in n, the independent-copy covariance identity gives a lower bound p_0p_1 g_κ(1)g_{κ'}(1), where the prime here labels the other coupling. By the moment bound or Cauchy–Schwarz there is a matching upper bound. In particular, for κ_f,κ_f'≥1 and L≥1,
\[
 c_* W_1
  \le \kappa_f^2\kappa_{f'}^2\operatorname{Cov}_{\rm Wilson}(Y_f,Y_{f'})
  \le C_* W_1 ,
 \qquad W_1=\prod_f I_2(\kappa_f)/I_1(\kappa_f).
\]
The constants are independent of the spatial diameter and number of faces. For a uniform coupling on the tube this charges 4b+2 faces at rate approximately 3/(2κ) per face when κ is large. Face separation by itself does not identify the rate.

For two **disjoint supports**, take fixed linear combinations of the calibrated marks centered at the trivial sector κ_f²[Y_f−∂ log a_0(κ_f)], with coefficients u_f on one support and v_f on the other. Their covariance is the exact bilinear p covariance. Define U=Σ|u_f|, U_1=Σ|u_f|/κ_f and analogously V,V_1. If Σu_f=0, the leading common Casimir cancels identically, leaving an n-space function bounded by C(n+1)³U_1 for n≥1, and zero at 0. Therefore at L≥1
\[
 |\operatorname{Cov}(F,G)|\le C W_1 U_1 V,
 \qquad
 |\operatorname{Cov}(F,G)|\le C W_1 U_1 V_1
          \ \text{when also }\sum v_f=0.
\]
If all couplings on the compensated support are exactly equal, its sector score vanishes identically and the entire separated covariance is zero. This does not remove or bound a same-face contact contribution. A high-pass filter alone is not the reason: the actual original Wilson source has to have the specified signed coefficient sum in the physical calculation.

For any sequence with κ_min→∞ and L→τ∈(0,∞), the fixed-order [Bessel expansion](https://dlmf.nist.gov/10.40#E1) gives log(a_n/a_0)=−n(n+2)/(2κ)+O_n(κ^−2). Since Σκ_f^−2≤L/κ_min, p converges with all polynomial moments to
\[
 \pi_\tau(n)\propto (n+1)^2e^{-\tau n(n+2)/2}.
\]
Dominated convergence here uses the W_n envelope above with L bounded below, not a fixed finite collection of characters. For two literal cap marks the calibrated covariance converges to Var_(π_τ)(n(n+2)/2)>0. With uniformly bounded U,V and coefficient sums tending to u_0,v_0, the disjoint signed covariance tends to u_0 v_0 times that variance. A finite total L can therefore leave an order-one neutral contribution even as every individual face ratio tends to one. At L→∞ the exact finite bound gives decay. This is a falsifiable distinction between a real collective signed cancellation and absolute local smallness.

## 4. Neither the native stress nor the ambient four-dimensional mechanism follows

This is the magnetic **spatial surface** Gibbs law, not obtained by ignoring/flattening temporal links in the complete Wilson measure. In particular a temporal freezing limit of a gauge-projected transfer would require its actual orbit weight; we do not substitute product Haar for it. On an ambient spatial cube lattice an edge sees four plaquettes, and their Haar projection has nontrivial intertwiners: V_j⊗V_j⊗V_k⊗V_k permits a singlet already for unequal j,k, by coupling each identical pair to zero. So the two-face equality of adjacent labels, and hence this product along a closed surface, do not extend merely by embedding the tube in the full theory. A genuine transfer of the strategy requires an interacting quantitative bound on those branching neutral channels **and** proof that the literal normalized stress has the required compensated coefficient, with all unpaired modes paid. The frequency normalization and original thermal period have not been modeled by this static control.

The compact U(1) surface gives the same structural control with integer m, coefficients I_|m| and dimension one; its score follows the same estimate with limiting Casimir m²/2. Thus the phenomenon is not a diagnostic for non-Abelian mass generation. The result neither closes the inverse-5/2 moment, excludes hidden physical states, nor supplies a common threshold. It supplies an exact baseline for long spatial **magnetic** transmission and for a signed cancellation that can be tested against the real ambient source.

[Reproducible checks](verify-wilson-surface-signed-response.mjs) compare recurrence ratios to independent positive Bessel series and normalized Haar quadrature, test the derivative envelope and evaluate the actual heterogeneous and balanced-compensated surface predictions. The 1,602-face fixture at total inverse coupling 3/4 gives calibrated covariance 2.667775, close to the exact limiting variance 2.666666; with both sources compensated it gives 2.59×10⁻⁷. The estimate, not these numbers, controls the growing limit. The checks are corroboration, not proof of operator dynamics or an external referee review.
