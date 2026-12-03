# The original physical spatial trace can use the kinetic midpoint split

December 2, 2026 UTC. The [actual high electric estimate](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md) was on an exact positive midpoint cut, without assuming that its moving half-step reflection converges to the ordinary site-cut trace test. This note verifies the comparison on the original periodic page by a transfer isometry and two fixed separated anchors. The cutoff-priced high sector can therefore be discarded for the **original** physical target after transporting its representation. The remaining low electric trace covariance is still open.

## Isometric comparison with the original site cut

On the gauge-invariant transverse slice Hilbert space, T=R*R for R=C^(1/2)ΠM as in the midpoint construction. The finite-regulator spatial multiplier M is positive boundedly invertible, and all kinetic Fourier eigenvalues are strictly positive, so R and R* are injective on the invariant space. The polar isometry V determined by R=V T^(1/2) is therefore unitary on that space. It is not unitary on the full raw space including gauge-null vectors. R and T already include the same unnormalized Wilson factors.

For a source supported with strictly positive clearance inside the chosen half let N0 be the signed half-kernel after removing its two outer split factors, of length ℓ−1 genuine full steps. The midpoint insertion is Nmid=R N0 R*. Move both cuts by a half step in the same direction to reach the adjacent ordinary site cut, so the source half still has exactly ℓ steps. Choose direction such that its site half-kernel is Ns=T N0; the other direction gives N0 T. Then exactly, in the original slice Hilbert space,

    V* Nmid V = T^(1/2) N0 T^(1/2).

The partition is Z=Tr T^(2ℓ) in **both** geometries. In the eigenbasis of T write its positive eigenvalues as Λ e^(−a E_i), E_i≥0. Entrywise the mapped midpoint kernel differs from Ns only by the multiplier exp[a(E_i−E_j)/2]. Thus the difference is controlled by transition **differences**, not by common absolute thermal energies.

## Two actual fixed physical anchors

Choose a fixed physical h>0 equal to an integer number of mesh steps along the native sequence (an integer in the fixed physical units suffices here), with both +h and −h translated site cuts, including their respective antipodes, still separated from the complete bare source. The standard [positive bare spatial trace](2026-12-02-positive-spatial-bare-cut-trace-moment.md) has such a choice at its qualified separations and sufficiently large selected periods. Keep the **same** signed source, scalar normalization and transfer at all cuts. Shifting the complete site cut by h removes h/a empty whole steps from one source buffer and adds the same count to the other. Thus the two squared anchored HS weights relative to |Ns_(i,j)|² are exp(±2h(E_i−E_j)). Their normalized HS norms are the two actual separated reflected pairings on the original bare Wilson law. They are bounded on the prescribed ordered tails by the fixed physical smeared trace convergence, with no changing reflection or test during that verification. For example, at the large spatial displacements in the D1 test one may take h=1 while respecting the fixed packet supports.

For a≤h and real x,

    |exp(a x/2)−1|² ≤ C(a/h)² [exp(2h x)+exp(−2h x)].

This is the derivative bound by (a|x|/2)exp(a|x|/2) and the exponential moment of the two anchors. Summing in the actual eigenbasis gives

    ||Ns−V* Nmid V||_HS / sqrt(Z)
      ≤ C (a/h) [ (||Ns,+h||_HS²+||Ns,−h||_HS²)/Z ]^(1/2).

It handles any absolute common thermal energy and requires neither changing the physical volume/partition nor comparing pointwise transfer kernels. The anchored continuation and a third trivial finite norm via the same weight bound give the same ordered value of the midpoint and original site reflected trace. The proof does not assume uniform convergence of arbitrary cutoff-dependent smears.

## Electric transport to the original physical target

For the selected-mode projector P_H in the [midpoint estimate](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md), let Q_H=V*P_H V on the invariant site space. This is an abstract transported projector, **not** ordinary link-wise Fourier projection of the original raw site-cut data. Apply the triangle inequality and the unitary map to bound ||Q_H Ns||_HS/sqrt(Z) by the HS comparison error plus ||P_H Nmid||_HS/sqrt(Z). The same argument treats the other side using adjoints. For the actual fixed normalized trace, take H=C(k+log(1/a)) for k selected links; the high term can be made smaller than any desired mesh power, leaving only the actual O(a/h) transfer in normalized norm. The statement controls the physical trace test's discarded high sector, not an arbitrary classical truncation of the site variables.

In particular neither the half-cut offset nor high common energies spoil this specific ultraviolet electric removal. There is still no source-normalized decay upper on the surviving low electric neutral channel at increasing separations, no third inverse trace moment, and no mass gap. Independently checked using the physical anchor hypotheses and the [finite fixture](2026-12-02-verify-native-site-midpoint-anchors.mjs); not external or formal review.
