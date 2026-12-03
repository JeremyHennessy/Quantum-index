# Actual Wilson exterior mean: the combined skew-slot terms retain thermal variance

December 3, 2026 UTC. Track A, C/D1. This strengthens the [Haar-only variance check](2026-12-03-wilson-native-type-slot-neutral-projection.md). It prices the complete conditional mean of the same local test on the actual unmodified finite-period Wilson law. It does not identify the pinned native scalar Ψ.

## Statement and geometry

Use the homogeneous periodic four-dimensional compact SU(2) Wilson law, coupling β, with nonaliasing side lengths and the compatible marked-action regime of [M1 §1](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md), in particular log(2+β)/N≤B. All constants below can depend on that bounded ratio. Let U be a link and V_i U, i=1,...,6, the based incident plaquettes in consistent orientation through U. Select V_1,V_2 on opposite sides in one plane. Let
\[
 D=|\operatorname{Im}(V_1 U)+\operatorname{Im}(V_2 U)|^2,
 \qquad m=E_W[D\mid U^\complement].
\]
This combined sum cancels the leading smooth curvature of the two opposite faces as in the previous test. Write v for the outer edge of the first plaquette parallel to U, appearing once in V_1 and not in the other five returns. Let H be all original link values except v, including the realized U. For large β we have
\[
 c_B \le E_W\operatorname{Var}_W(\beta m\mid H)
       \le \operatorname{Var}_W(\beta m)\le C_B .
\]
The first inequality pays an actual part of the local variance directly by the private hinge. It is not a lower bound on covariance across two physical regions.

## Integrate the common hit first

Once U has been integrated, m is a function of the returns alone. To study m while conditioning on H, use U_0 for the realized U now held fixed and write W_i=V_i U_0. The dummy hit in the inner integral is U_0 Z. Put S=ΣW_i, R=W_1+W_2 and q=conj(S)/|S|. The Z bath is vMF at concentration b=β|S|, and the exact combined projection is
\[
 m=\tfrac{3}{4}(1-\kappa_2(b))|R|^2
      +\kappa_2(b)|\operatorname{Im}(Rq)|^2.
\]
This is the preceding exact quaternion moment in the form of a sum of nonnegative terms. If z is the axial cosine under this bath then κ₂=(4E[z²]−1)/3. The radial density proportional to exp(bz)sqrt(1−z²) gives bE[1−z²]=3E[z] by integrating the derivative of exp(bz)(1−z²)^(3/2). The radial cap bound gives E[1−z]=O(1/b), hence 1−κ₂=4/b+O(b^−2). The ordinary integral normalization is also compatible with [DLMF §10.32](https://dlmf.nist.gov/10.32); no Bessel asymptotic beyond the elementary radial estimate is required.

On a positive-real local chart set x_i=√β Im(W_i), all x_i in a fixed compact ball. Uniformly there,
\[
 \beta m=2+\left|x_1+x_2-\frac13\sum_{i=1}^6 x_i\right|^2+O(\beta^{-1/2}).
\]
Indeed |S|=6+O(1/β), |R|²=4+O(1/β); their radial contribution tends to 2. The first-order imaginary coordinate of R conj(S)/|S| is β^(-1/2)(x_1+x_2−Σx_i/3). Its coefficient of the fluctuating x_1 is 2/3. No choice of the other five bounded coordinates makes this polynomial constant in x_1.

## Pay the good exterior event and two thermal caps

Take the union of the six U-incident and six v-incident plaquettes. The inherited original-law moment bound gives uniform E[βh] and E[(βh)²] for each, h=1−Re of the plaquette. Markov plus a finite union bound shows with probability at least 1/2 all their βh are bounded by a fixed large C_B. In that event each W_i has chord distance O(β^−1/2) from identity. Orient the six v terms in the form Re(v t_k^-1) with unit centers t_k. Then every t_k is O(β^−1/2) from the realized v. The v bath center t_* is their normalized sum, has distance O(β^−1/2) from v, and their sum has norm ≥3 for large β. Mapping v to W_1 is a fixed isometry once H is given, because v appears only once, possibly inverted. Thus the image center is within O(β^−1/2) of I. These five fixed W_i constraints, the v bath strength range [3β,6β] and its image-center constraint are all H-measurable. Their good-exterior event therefore has probability ≥1/2; it is not asserted that v stays in the original simultaneous good event after resampling.

On each good H, write the displayed affine residual as (2/3)x_1+d, with d uniformly bounded. Put candidate x_1-ball centers at −3d/2 and 3(e−d)/2 for a fixed unit e. Both centers are bounded, and small disjoint balls give a fixed separation of squared residuals, uniformly in H. Their lifts on the positive-real chart have Haar masses bounded below by constant times β^(-3/2). The pushforward hinge law remains vMF, with its mode within bounded scaled distance. On either ball its likelihood after removing the peak is bounded below by a positive constant; the radial normalizer after removing the peak is at most Cβ^(-3/2). Each ball therefore has positive conditional probability uniformly on the good event. The finite-β remainder is uniformly small on both balls. The two-independent-draw conditional variance formula now gives the claimed lower bound, averaged over H. For the upper, D≤4(h_1+h_2) by the unit quaternion identity |Im W|²≤2(1−Re W), and Jensen plus marked second moments pay E[(βm)²].

## What this rules out, and what it does not

The compensating type-two term cannot reduce the entire exterior mean of this smooth-high-pass test to a constant plus o(1/β) in L². It leaves a real local thermal innovation even if the **only** allowed private fluctuation is one outer hinge. This excludes a general cancellation argument based just on the local smooth matching and the two types of the shared-link projection. It neither measures the complete averaged section nor extracts a coefficient of the pinned Ψ. If remote G is H-measurable, the hinge innovation m−E[m|H] pairs exactly to zero with G; only the retained exterior mean can transmit. Thus the lower bound does not certify a slow mode. Maxwell and gapped extensive systems are not excluded by local thermal fluctuations. The physical decay, full normalization and inverse moment remain open; the next mechanism should eliminate the private hinge before attempting any retained source estimate.

Independent internal referee checked orientation, the uniform chart limit, good-exterior measurability, conditional cap bound and explicit limitations. [384 deterministic finite-bath fixtures](verify-wilson-combined-slot-mean.mjs) test the predicted constants and affine dependence using radial quadrature. Largest discrepancy at β=4096 was 0.001402. The variance statement is analytic, not inferred from those fixtures or a lattice simulation.
