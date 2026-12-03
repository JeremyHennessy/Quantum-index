# A matched radial mode removes a controlled part of an actual Wilson auxiliary cut

December 3, 2026. The [Gaussian kinetic midpoint](manuscript-partial-color/GAUSSIAN-AUXILIARY-MIDPOINT-SUR-2026-12-03.md) leaves matrix residuals beyond its polar readout. In the SU(2) quaternion version, projecting away unmatched radial modes at a chosen set of links costs O(m/β) in the actual same-period signed trace and in a squared cut-numerator norm. This prices a definite auxiliary component, not arbitrary polar conditioning or the surviving angular correlations.

## Match the radial reference to the Wilson half step, not to Haar

Use unit quaternions u,v∈S³, b=√β, and the exact Gaussian kinetic split q(z,u)=exp(−β+b z·u) with z∼N(0,I_4). Both endpoints give the true unnormalized C_β(u,v)=exp[−β(1−u·v)]. Write z=r w; the reference has independent χ₄ radius ρ(dr) and Haar w. Define M_b=∫e^(2b r)ρ(dr), f_b(r)=e^(b r)/√M_b and tilted reference ρ_*(dr)=e^(2b r)ρ(dr)/M_b. Project radius onto the one-dimensional space spanned by f_b **at each fixed w**. This is the matching mode at w=u=v, not constant projection under the bare Gaussian. It is equivariant under the actual left-right quaternion actions; they preserve r and rotate w. We denote by C_ang the new one-link positive Gram kernel using this projection.

Set t_u=b(w·u−1)≤0 and similarly t_v. In the angular integral the exact defect D=C_β−C_ang at w is
```
e^(−2β) M_b [ E_* exp((t_u+t_v)r) − E_* exp(t_u r) E_* exp(t_v r) ].
```
It is nonnegative pointwise, by the covariance of two decreasing functions of the same real radius, and PSD as an operator because it is the complementary Gram factor. The log generating function λ(t)=log E_* exp(t r) has 0≤λ″(t)≤1 for every real t by the one-dimensional [Brascamp–Lieb variance inequality](https://doi.org/10.1016/0022-1236(76)90004-5): the log density potential r²/2−3 log r−(2b+t)r on r>0 has curvature ≥1. The ratio defect against the original integrand is therefore
```
1 − exp[−(λ(t_u+t_v)−λ(t_u)−λ(t_v))] ≤ |t_u t_v|.
```
Use the two nested integrals of λ″ over the negative parameter rectangle; the bracket is nonnegative. This estimate does not assert that the conditional original radius really has the tilted reference distribution, only uses it inside the exact projection calculation.

## True conditional Gaussian pays its relative angular defect

Under the *original* unnormalized kinetic kernel the conditional latent z has law b(u+v)+ξ with ξ standard real Gaussian. Its normalized direction is w. For any nonzero z and unit vector u, |z/|z|−u|≤2|z/(2b)−u| by the Euclidean triangle and reverse triangle. Hence uniformly including near antipodal endpoints
```
|t_u|=b |w−u|²/2 ≤ C b^(-1)[β h(u* v)+||ξ||²],
```
and the same for t_v. Integrating their product by the true conditional Gaussian gives
```
0 ≤ D(u,v) ≤ (C/β) [1+(β h(u*v))²] C_β(u,v)
          ≤ (C_ε/β) exp[−(1−ε)β h(u*v)]
```
for a fixed small ε>0. This is original pointwise unnormalized kernel domination by a softened actual temporal face, not a renormalized link law or a semidefinite comparison with the softened transfer.

Insert this positive defect at a single marked temporal link, keeping the original spatial weights and Gauss average on the site step. It remains PSD and nonnegative pointwise. Repeat the softened positive majorant at that temporal mark through the original N-step period, using the [true marked Wilson action moment](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md). The relative S_N cost is at most C/β. Products of angular-projected kinetic factors retain PSD and are pointwise dominated by the original compact factors. Telescoping one/link gives a relative marked-step cost C m/β for m radial mode substitutions, and telescoping selected steps costs (C/β) Σ m_j times the legitimate paid signed-window norms at the **same original partition**. The unmarked or power-normalized correction is not assumed negligible for dense selections. The fixed-geometry compact four-source budget can pay the signed factors when their allocation stays unmodified.

## What is removed from the full signed cut signal

For a balanced Gaussian cut, let N_z=R N_0 R* be the complete signed midpoint numerator with a fully supported original site window inside, and choose P on the left Gaussian cut to retain f_b on m specified link radii and the full angular data (identity on other links). In the true Gaussian reference,
```
||(1−P)N_z||_(HS)^2 = Tr[(R*(1−P)R) N_0 T N_0*].
```
The marked positive step R*(1−P)R is exactly the site defect just priced, including for a product of m radial projections by telescoping. The rest is the original normalized signed trace with the two unchanged source windows. Thus the actual discarded squared **cut numerator** norm divided by Z is at most C(m/β) times the product of the two paid separated-source budgets (e.g. S_F²), on qualifying pages. For a fixed m this tends to zero at logarithmic running with no raw coincident source norm. This is an auxiliary radial omission, not a statement about all cut conditioning and not a ρ-comparison of ordinary spatial rotations.

In particular the ordinary conditional mean is h=N_z/K_z, with cut density K_z²/Z. A reference projection onto f_b is not that law's conditional expectation onto polar angles. A small error in N_z does not by itself control the denominator-weighted quotient; the [relative twist obstruction](2026-12-03-relative-center-twist-source-denominator-obstruction.md) illustrates the distinction. The direct bound also does not pay m growing faster than β, dense deletion at every physical step, or source overlap with neutral low angular modes. No mass gap, D1 moment or continuum cutoff removal follows. This is a true trace-normalized dynamical calculation for one auxiliary radial mechanism. Independent internal review checked covariance sign, the log-MGF bound, the exact Gaussian endpoint allocation and the signed reflected trace identity.

[35,551 finite checks](verify-radial-gram-defect.mjs) exercise the relative-angle price and radial MGF formulas in synthetic link integrals. Gaussian factorization and Brascamp–Lieb are established; priority of their specific Wilson application remains unverified.
