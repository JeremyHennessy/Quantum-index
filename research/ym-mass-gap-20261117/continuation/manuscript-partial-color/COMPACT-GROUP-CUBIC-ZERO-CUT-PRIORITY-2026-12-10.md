# Zero-cut cubic angles: attribution correction and a compact-group extension

December 10 UTC · Track B additive theorem and primary-source audit · base 55fbf90404e5ce1cb42a64cd8f93cdfa0c66e72d.

**Result.** The six-carrier zero-cut pair projector is an exact restriction of existing universal Brauer traceless projection. It is not a new projector or a new general contraction spectrum. The **actual cubic overlap evaluation** nevertheless extends beyond \(\mathrm{SU}(2)\): the same two-angle formulas hold for any absolutely irreducible real orthogonal representation of a compact group carrying a nonzero symmetric or alternating cubic invariant. In the alternating case, the hook sees no pair component exactly when this cubic is the bracket form of a metric Lie algebra. Examples distinguish ordinary adjoint \(\mathrm{SU}(3)\) from the higher-spin \(\mathrm{SU}(2)\) case. This is an additive candidate, not a priority claim, mass-gap result, change to the frozen paper, or readiness upgrade.

## 1. Exact prior-art overlap: the projector is already known

[Bulgakova–Goncharov–Helpin, Lemma 3.3 and Proposition 3.4, PDF pp. 15–16](https://arxiv.org/pdf/2212.14496#page=15) give the unnormalized sum of pair-contractions eigenvalues \((d-1)f+c(\mu/\lambda)\) in orthogonal tensor degree \(m\), with \(f=(m-|\lambda|)/2\) and their Young restriction conditions. [Theorem 4.1, PDF p. 16, Eq. (4.1)](https://arxiv.org/pdf/2212.14496#page=16) projects orthogonally onto the common contraction kernel by a polynomial in that sum; [Proposition 4.2 and Theorem 4.3, PDF pp. 19–20](https://arxiv.org/pdf/2212.14496#page=19) restrict the polynomial to a specified permutation type. This overlaps the earlier pair calculation more directly than orthogonal matching-Gram inversion or just the double-form primitive decomposition.

To identify it exactly, let \(V\) have unit-normalized cup \(\Omega=d^{-1/2}\sum_i e_i\otimes e_i\), and let \(F_e\) insert this cup on the selected two slots. On \(V^{\otimes6}\), the paper's ordinary unnormalized trace operator is \(\mathscr A_6=d\sum_e F_eF_e^*\). It commutes with the action of a compact \(G\) through \(O(V)\). If \(Y\) is \(G\)-invariant, then every \(F_e^*Y\) is a four-slot \(G\)-invariant. Orthogonality to all pair ranges \(P=\sum_eF_e(V^{\otimes4})^G\) is therefore equivalent to vanishing of every full ambient contraction. It follows that \(\Pi_{P^\perp}\) on the invariant space is literally the restriction of their universal projector, and that our \(S=\mathscr A_6/d\) has their normalization. For the harmonic single-cup branch with residual type \(\lambda\vdash4\), their formula is \(d+c(\mu)-1-c(\lambda)\) on type \(\mu\vdash6\), before dividing by \(d\). For complete matching types \([6],[4,2],[2,2,2]\), \(f=3,\lambda=\varnothing\) gives \(3(d+4),3d+2,3(d-2)\). These are **already known**, not simply similar.

The existence of the two overlap scalars when the cubic orbit is multiplicity-free is a direct consequence of permutation equivariance. The substantive calculation is evaluating those scalars for the **particular cubic orbit**: the contraction weights and tetrahedral input must be evaluated, and classifying when one contraction branch vanishes requires information about the invariant cubic. The cited theorem constructs the projection on every tensor but does not give the cubic matrix elements below, nor does it deal with positive color cutoffs, the compact Wilson transfer, signed same-period sources or the physical mass gap.

## 2. Universal formulas on one chosen cubic

Assume \(V_\mathbb C\) is irreducible, \(d\ge5\) in the symmetric case and \(d\ge7\) in the alternating case. Choose one unit real \(G\)-invariant cubic \(t\), either fully symmetric or alternating. No uniqueness of the cubic is assumed. Let \(T_t\) be the span of its ten unordered split vectors from \(X=t_{123}t_{456}\), with consistent signs; its claim is not about sums involving differently chosen cubics. Put
\[
 Z_{ab,cd}=\sum_i t_{iab}t_{icd},\qquad
 \kappa=\langle Z_{ab,cd},Z_{ac,bd}\rangle .
\]
The two formulas in our [symmetric note](SYMMETRIC-ZERO-CUT-PRINCIPAL-ANGLES-2026-12-10.md#3-exact-source-geometry-and-angles) hold with this \(\kappa\) on types \([6]\) and \([4,2]\). Explicitly, with \(a=9/(5d^2)+18\kappa/(5d)\), \(m_0=12/[5d(d+2)(d+4)]\), \(m_2=18/[5d(d-1)(d+2)]\),
\[
\begin{split}
 \tfrac{d+9}{10d}c_0 &=
 m_0+\frac{a-3(d+4)m_0/d}{1+8/d},\\
 \tfrac{9(d-1)}{10d}c_2 &=
 m_2+\frac{2a/3-4(d-1)m_2/(3d)}{1-2/d}
 +\frac{9/d^2-5a/3-5(d+2)m_2/(3d)}{1+4/d}.
\end{split}
\]
In the alternating case the [two alternating formulas](ALTERNATING-ZERO-CUT-PRINCIPAL-ANGLES-2026-12-10.md) hold on the hook \([2,1^4]\) and rectangle \([2,2,2]\):
\[
 c_H=\frac{6(1-2d\kappa)}{(d-4)(d-3)},\qquad
 c_R=\frac{12}{(d+3)(d-2)}+\frac{12d\kappa}{(d+3)(d-4)}.
\]
The squared cosines have multiplicities \(1,9\) for the symmetric split and \(5,5\) for the alternating split. The Wigner-\(6j\) interpretation of \(\kappa\) is specific to the prior \(\mathrm{SU}(2)\) application.

**Why additional four-leg invariant types do not enter.** The one-leg marginal of \(t\) is \(I/d\) by irreducibility and the unit norm; an internal trace vanishes since \(V\) has no invariant vector. Hence the split Gram and its isotype weights are exactly as before. On four invariant slots the kernel of all cup contractions is the orthogonal complement of the three matchings, since \( (V^{\otimes2})^G\) is the metric line. In six slots the full matching summand and one-cup harmonic summands are still orthogonal. The one-cup Gram is the same \(I+(C_6-I-C_4)/d\) and is injective for the stated dimensions by the two-box content bound; no four-slot invariant dimensions enter.

Unlike the equal-spin \(\mathrm{SU}(2)\) argument, a general group might have extra four-slot symmetry types. But the contraction of any split vector is zero at an internal pair or belongs to the three pair-relabelings of \(Z/\sqrt d\) at a crossing. For symmetric \(t\), the crossing contraction is invariant under each pair flip and exchange of the pairs; the induced three-pair module consists of \([4],[2,2]\). For alternating \(t\), the pair flips have sign − and exchanging pairs has sign +; this twists the same three-pair module by the full \(S_4\) sign, giving \([1^4],[2,2]\). This excludes all other symmetry branches **on these source vectors**, not on the ambient four-slot invariant space. Now the known trace-spectrum coefficients, the matching Gram and the scalar products among the three \(Z\) pairings are identical to the earlier calculation. The symmetric crossing norms are \(1/d\) with mutual \(\kappa\); the alternating signed projector has squared norm \((1/d-2\kappa)/3\). The earlier pair-frame computation therefore yields the two displayed formulas without requiring a particular \(G\) or a one-dimensional cubic invariant space.

## 3. The alternating angle detects the Jacobi identity

Define the bracket by \(\langle[x,y],z\rangle=t(x,y,z)\). Its Jacobiator, paired with a fourth vector, is the alternating sum of the three \(Z\) pairings. The squared alternating contraction is \((1/d-2\kappa)/3\), so \(c_H=0\) if and only if the bracket obeys Jacobi. This follows from the actual hook scalar, not from testing a single arbitrary cup. If \(G\) is connected and acts nontrivially and irreducibly, the Jacobi case makes \(V\) the adjoint representation of the effective compact simple Lie algebra: the center is an invariant subspace and must be zero; an invariant positive metric makes the resulting algebra compact semisimple. Every skew derivation is inner, for example by the trace-orthogonality argument in the [alternating note](ALTERNATING-ZERO-CUT-PRINCIPAL-ANGLES-2026-12-10.md#3-strict-angles-exceptional-labels-and-scaling). The Lie image lifts to a nonzero invariant subspace of \(V\) under \(\mathrm{ad}^{-1}\) and hence to all of \(V\). Any simple ideal is invariant under the inner connected action, so there is exactly one. Conversely the invariant Cartan cubic in the adjoint of any compact simple Lie algebra satisfies Jacobi. This classification uses connectedness; the linear algebra and bracket test do not.

For adjoint \(\mathrm{SU}(3)\), \(d=8\), the unit Cartan cubic has \(\kappa=1/(2d)\). Thus \(c_H=0,\ c_R=7/22\), unlike the higher alternating \(\mathrm{SU}(2)\) representations in which \(c_H>0\). The symmetric standard representation of \(S_{d+1}\) gives another distinct example: if \(w_i=e_i-\mathbf1/(d+1)\) and \(t\) is the normalized \(\sum_i w_i^{\otimes3}\), then \(\kappa=(d-2)/[d(d-1)]\). This follows by expanding the tetrahedral product of six simplex Gram entries and grouping the four indices by equality type \(4,31,22,211,1111\). It shows that the collapse to one scalar input is not a special feature of Racah values.

The [exact fixture](verify-compact-group-cubic-zero-cut-extension.mjs) uses rational skew-Hermitian matrices and directly applies the unnormalized ambient trace operators on the two \(\mathrm{SU}(3)\) source isotypes. It obtains the vanished hook and \(7/22\) rectangle via two operator moments, independently of the earlier SU(2) bracket basis. Integer simplex tetrahedron enumeration agrees for \(5\le d\le15\). 1,101 exact assertions passed. No separate mathematical referee.

**Priority disposition.** Universal traceless projector, its permutation restrictions, and its eigenvalue formula: **previously established**. The resulting ability to form the two scalar projections: **direct consequence** of established equivariance and projector theory. The explicit cubic evaluations and adjoint/Jacobi diagnostic: **nontrivial extension of the audited results, originality unresolved**. No claim of a novel universal projector, a positive-cutoff theorem, or any physical result. Readiness B and frozen bytes remain unchanged. A closer cubic/Cartan-form evaluation precedent and independently reviewed positive-cutoff comparisons remain decisive.
