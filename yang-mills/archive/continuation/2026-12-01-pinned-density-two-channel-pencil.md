# The pinned SU(2) density has a two-polynomial finite-cutoff test

**2026-12-01. Exact raw-label and transfer reduction for the ordinary energy-density packet. No large-distance bound.**

The [density stress probe](2026-12-01-density-null-and-log-moment.md) can test the entire stress-visible threshold in the continuum. Its finite Wilson representative is not just the ordinary spatial plaquette energy or the previously isolated scalar trace. This note separates its two running tensor directions and gives a normalization-free sufficient finite-period test.

## Two nonconstant raw directions

Use the [same grade-four raw polynomial space and jet coordinates](2026-11-30-pinned-su2-trace-canonical-jet.md). After axis-sign averaging, the only nonconstant real possibilities are the six \(X_{ij}=\|A_{ij}\|^2\), \(i<j\). The pinned [raw tensor law](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Euclid/Stress.lean#L57-L70) is the signed axis-permutation tensor rule. For the time-time diagonal the axis stabilizer has two orbits on the six pairs: those containing time and those not containing it. Define
\[
 e=\sum_{i<j}X_{ij},\qquad
 d_a=\sum_{i<j;\ a\in\{i,j\}}X_{ij}
    -\sum_{i<j;\ a\notin\{i,j\}}X_{ij}.
\]
The unsigned Euclidean diagonal tensor transforms by permutation of its axis index, and \(d_a\) transforms in the same way with \(\sum_a d_a=0\). A representative for the diagonal field tuple can be chosen real and equivariant by averaging any lift over the finite signed group and conjugation; its image is unchanged by the corresponding quotient equivariance. The scalar diagonal sum and traceless part are then respectively a constant plus a multiple of \(e\), and a fixed multiple of the tuple \(d_a\). Thus the density's chosen raw lift is \(u\,1+c_e e+c_d d_{\rm time}\), for fixed real \(u,c_e,c_d\) prior to the finite-cutoff running map. This does not assume either coefficient nonzero in the physical quotient. For the temporal diagonal the [pinned Wick conversion](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Tensor.lean#L20-L28) multiplies by one.

The exact [terminal insertion map](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L72-L114) and its inverse commute with the real signed action. On the scalar plane this is the [previous triangular map](2026-11-30-pinned-scalar-terminal-projective-test.md); on \(d_a\) it is multiplication by one nonzero real scalar \(\alpha_d(N,p)\), without a scalar or constant admixture. To see the latter without choosing an irreducible basis: the image tuple has zero sum and is covariant, and the time stabilizer leaves only the span of \(1,e,d_{\rm time}\) in that component. The zero-sum rule kills both invariant coordinates. The \(d_a\)'s span dimension three (Gram diagonal 6, off-diagonal \(-2\) in the six-edge basis), so invertibility gives nonzero multiplication. Both nonconstant polynomials have factor count two, hence the same threshold power \(\tau_N^{-2}\), though their terminal scalars need not agree.

Let \(P_e,P_d\) be the two actual pinned local section polynomials evaluated on links, not trial plaquette representatives. Take the same real time-even packet at each location and apply a fixed spatial lattice translation difference so the discrete weights sum exactly to zero. The raw constant cancels. On the lifted actual density the resulting Wilson observable is
\[
 Y_{T_{00}}=v_e(N,p) Y_e+v_d(N,p)Y_d,\qquad
 v_j(N,p)=c_j a_N^{-4}\tau_N^{-2}/\alpha_j(N,p).
\]
This statement concerns the specified lift; equality of different continuum quotient lifts need not imply equality of their cutoff cylinders. The [local section](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Local.lean#L69-L105) only guarantees the recorded matching, so classical electric and magnetic plaquettes cannot be substituted in this formula.

## A two-by-two calibration pencil

For these two real, reflection-matched raw packets denote their symmetric separated covariance matrix by \(C(t)\), and \(H(t)=C(t-\Delta)-2C(t)+C(t+\Delta)\). In the ordinary finite periodic transfer representation the matching reflection makes the slab operators Hermitian. Hence each Frobenius pair of matrix elements in the transfer eigenbasis supplies a positive semidefinite rank-one (or rank-two real) Gram matrix to \(C(t)\), weighted by the positive periodic midpoint \(\cosh\) factor. The spatial difference gives exact zero finite mean by translation invariance, so no extra connected subtraction changes this positivity. Central time curvature adds the common nonnegative multiplier \(2(\cosh(\Delta\omega)-1)\) to each contribution, where \(\omega\) is an actual Bohr difference. These identities use lags where slabs are disjoint with the same fixed geometry and do not identify the periodic Bohr measure with a vacuum mass measure.

Take the same separated lag \(t_0\) for calibration and use \(G=H(t_0)\). Null directions of \(G\) are also null for the other \(H(t)\), by positivity of the same Bohr weights and the same vanishing zero-frequency multiplier. If \(G\) is nonzero, invert only on its support and set
\[
 L(t)=\lambda_{\max}\!\left(G^{-1/2}H(t)G^{-1/2}\big|_{\operatorname{ran}G}\right).
\]
Then for every mixture \(v\), including the actual running \(T_{00}\) coefficients with nonzero calibration, \(v^\top H(t)v/(v^\top Gv)\le L(t)\). Invertible changes of the two raw bases preserve this generalized eigenvalue. No choice of positive sign for the running scales, coincident variance, independent lattice gauge positivity of trace versus traceless, or estimates on condition numbers of the individual source lifts enter this implication. The uniform-in-mixture estimate is sufficient and could be stronger than necessary: a slow pencil direction might carry no weight in the physically matched density.

The available finite periodic positive-mixture bounds imply polynomial suppression at a distant midpoint but do not bound this two-channel pencil exponentially. A true estimate for the matched density, or for this sufficient calibration pencil, remains the next physical target. Raw link-section coefficients, midpoint uniformity and the full stress-invisible sector remain unresolved. The Gram calculation above was independently checked directly in the six-edge basis. No proof of a continuum or full mass gap.
