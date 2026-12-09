# Original-period rare flux deletion in the complete signed Wilson trace

December 9 UTC · Track A C/D1, finite compact regulator. Removing a **whole physical flux sector** from a signed trace is different from erasing relative center data at a cut. For the former, derive a same-period comparison for the complete centered packet: a rare sector is charged by the square root of its original thermal weight times its **own** four-mark norm, uniformly at both energy endpoints, at all admissible gaps, and in every actual positive-frequency window. Removing an arbitrary set of wire tags does not give these conclusions. This is a control of the excluded part; it does not prove decay inside the retained sector.

## 1. Actual block and exact charge

Use the finite compact [positive Wilson transfer A](https://doi.org/10.1007/BF01614090) on its strictly positive spectral support, the original even period N>4h and Z=Tr A^N. Keep the [literal native self-adjoint signed h-step packet P](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md#1-native-source-and-original-clock). As verified in the [three-step wire representation](2026-12-09-wilson-three-step-wire-insertions.md#2-verify-center-invariance-for-the-selected-native-packet-not-merely-a-bare-mark), P commutes with the physical center flips and with their character projections. Let E denote the sum of any subset of **whole** character projections and F=I−E; both reduce A and P. In the eight-class frame their one-seam weights are exactly p=Tr(E A^N)/Z and w=1−p. The following trace argument also works for other joint reducing projections, but permits no replacing a generic tag effect by one. In the comparison assume 0<p<1; when p=0 there is no lost supported part, and when p=1 the retained ensemble is undefined.

Center once with the **original** mean μ=Tr(A^(N−h)P)/Z and X=P−μA^h, preserving the actual geometry and normalization. Put M=N−2h and m=N/2−2h. For S=E or F define same-period quantities with the full Z, not a projected partition:

    u_S = Z^−1 Tr(S A^(N−h)X),
    K_S(t) = Z^−1 Tr(S A^(M−t) X A^t X),
    Q_S = Z^−1 Tr(S A^m X² A^m X²).

Only admissible integer gaps t (original h-step packets with physical blank stencil clearances) are used as observables. The algebra also defines the endpoints t=0,M; existing guards permit adjacent h-step blocks where needed for the charge. Q_S is the actual separated four-mark form, with sector projection at closure: it is nonnegative as a fourth Schatten power on the *original* period, not a claim of positivity of every tagged signed history. No small heat trace or high common energy cutoff is assumed.

In a joint eigenbasis, K_S(t) is a positive sum of exponentials and symmetric under t↔M−t, so convexity gives 0≤K_S(t)≤K_S(0). Write on the S block

    Z^−1/2 A^(M/2) X =
       (Z^−1/4 A^(N/4)) (Z^−1/4 A^(N/4−h) X).

Taking the Hilbert–Schmidt norm and applying Schatten Hölder with exponents 4,4 yields

    K_S(t) ≤ K_S(0) ≤ sqrt(p_S Q_S).                        (1)

Here p_S is p or w; the two fourth powers are exactly p_S and Q_S. Finite trace bounds handle all physical common energies. Critically, the hard Bohr window can now be imposed **after** this factorization on the Hilbert–Schmidt matrix, at cost one, because the sector projection reduces **both endpoints** and commutes with the physical filter. One does not commute a tag cut through a Schur mask or pay a short higher-energy guard. Thus for all I⊂(0,∞),

    W_S(I) = Z^−1 Σ_(i,j in S; E_j−E_i∈I) λ_i^M |P_ij|²
           ≤ sqrt(p_S Q_S).                               (2)

Centering changes only equal-energy entries. The original weight is W=W_E+W_F. No period-frequency factor, time rescaling, alternate spatial law, or band cutoff at absolute energy is present. If a positive bounded weight multiplies the chosen band, (2) is multiplied by its supremum, not applied directly to an unbounded inverse moment.

## 2. Renormalizing the surviving thermal trace rather than dropping its mean

The normalized F-only connected correlator is

    C_F(t)=K_F(t)/w−|u_F/w|².

It is nonnegative for this same reflected source: the i=j part of K_F(t) already pays its mean-square by Gibbs Cauchy–Schwarz. This exact mean subtraction is needed also if all static flux effects have first been [measured by twist contrasts](2026-12-09-native-twisted-flux-mean-bound.md). The full original connected correlator C is K_E+K_F since X is centered globally. Since u_E=−u_F and |u_E|²≤p K_E(t) by its diagonal terms,

    0 ≤ C(t)−w C_F(t) = K_E(t)+|u_E|²/w ≤ sqrt(p Q_E)/w.    (3)
    |C(t)−C_F(t)|
       ≤ max{ sqrt(p Q_E)/w, p sqrt(Q_F/w) }.              (4)

The second term in (4) is the known weight change on the retained piece, using C_F≤K_F/w≤sqrt(Q_F/w). The error is a difference of two nonnegative pieces, so the maximum rather than their sum suffices. Analogously the F-only positive band W_F(I)/w obeys

    |W(I)−W_F(I)/w|
       ≤ max{ sqrt(p Q_E), p sqrt(Q_F/w) }.                (5)

For a centered symmetric source pair, use polarization or retain the original orientation and Cauchy–Schwarz; no analogous signed positivity for arbitrary unsymmetrized cross-source entries is asserted here. These estimates require the original continuous or discrete period throughout, including the same denominator before final projection.

## 3. Genuine compact control and falsification boundaries

* In the actual [fixed spatial Wilson regulator with full fixed magnetic factor and small temporal coupling](2026-12-03-actual-wilson-retained-mean-sector-plateau.md#an-exact-4d-winding-sector-contribution-with-full-spatial-magnetic-factor), p of all nontrivial center sectors is O(b^(N L_min)) as b↓0, for L_min the shortest spatial circumference in links. Indeed a nontrivial mod-two odd-link cycle needs at least L_min links; apply the Bessel-tail/minmax proof on each of the at most seven sectors, and use the even vacuum lower trace. For a genuinely bounded center-invariant spatial multiplier V inserted in the symmetric midpoint, P=A^(h/2)VA^(h/2) at even h, Schatten Hölder on S at the four intervening clocks (sum N) gives Q_S ≤ p_S ||V−μ||⁴. Hence both the connected correlator and every positive-frequency window change by O(p) at fixed spatial geometry, period and bounded V when restricted to the neutral thermal sector. This is an actual compact interacting benchmark, **not** a uniform isotropic continuum statement or a bound on the physically normalized native stress. For that native packet Q_S still needs to be paid with its actual scaling.
* The square-root rare-weight power in (2) cannot in general be improved from only bounded Q_E. Take a tensor product of two positive two-position transfers, one with center even/odd eigenvalues 1,λ and one center-neutral with eigenvalues 1,r (0<r<1 fixed); both kernels are strictly positive for 0<λ<1. Put p=λ^N/(1+λ^N) and make the even/odd source zero except on the odd block, where it is p^−1/4 λ^h times the fixed neutral midpoint offdiagonal source. The packet can be realized by a bounded signed position mark at each finite regulator (or as a padded marked kernel), with no bound asserted on a raw mark as λ→0. Then Q_E has positive constant order, while the genuine positive transition at the fixed neutral frequency has weight proportional to sqrt(p). This is a finite positive-transfer sharpness test, not an actual Wilson source or proof of a light state at physical scale.
* Conversely, within the **retained** sector arbitrarily small neutral frequencies can carry substantial weight even at J=0, as in the preceding flux-mean result. There is no estimate on W_F(I) from (5) when I shrinks. A hidden-state, Maxwell or logarithmically soft comparator therefore remains compatible. Even if the absolute discarded tail tends to zero under the physical limits, a weighted dyadic sum demands actual summability; no interchange of limits or inverse-5/2 conclusion follows.
* No contradiction with the [one-cut denominator obstruction](2026-12-03-relative-center-twist-source-denominator-obstruction.md): the present operation projects both original physical source blocks and the entire closed trace into a reducing sector. It does **not** average relative twists in an endpoint-conditioned quotient, where the vacuum/source denominator may have a different concentration. Do not use (3) to delete raw relative bits or an entire correlated exterior mean.

Internal analytic check and [exact synthetic checks](verify-native-rare-flux-trace-deletion.mjs): 192 partitions, 1,728 gap positions, 576 positive-window tests. Independent referee and priority review are pending. The useful next estimate is a spatial or spectral bound on the true retained neutral packet, plus the actual native four-charge in the prescribed physical limits. No mass-gap, readiness or publication change.
