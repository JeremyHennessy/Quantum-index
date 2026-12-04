# The exact loop probe lacks an extra relative Bohr factor also at equal Wilson couplings

December 4, 2026 UTC • Track A D1 • base `e29bcc09a38d7e059c05d360753ecede71b0b54d`. The [anisotropic control](2026-12-04-actual-exterior-loop-resolvent-bohr-obstruction.md) allowed time coupling to remain fixed while spatial coupling tended to zero. Here both couplings are exactly b at every point, and b→0 on a fixed finite page: this is **strong lattice coupling**. The new result is relative to the explicit thermal cluster weight, not an absolute physical-scale lower bound.

## 1. A pencil that controls coupling to lower kinetic grades

On the same fixed spatial cubic torus and physical gauge-invariant Hilbert space (infinite dimensional even on the finite spatial lattice), use the positive Wilson transfer with product trivial kinetic scalar divided out:
`T_b=M_b K_b M_b, M_b=e^{bF/2}`,
where F is the sum of all spatial plaquette half-traces and K_b is the temporal Wilson convolution at the **same b**. This is the standard [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349). Let r_b=I₂(b)/I₁(b)∼b/4, and P be the full fundamental-only grade-six projection, independent of b. Total grade is the sum of the link highest weights n_e. For clarity the leading coefficient of a grade-g kinetic eigenvalue **relative to r_b^g** is ∏_e 2^(n_e)/(n_e+1)!; **relative to (b/2)^g** it is ∏_e 1/(n_e+1)!. At g=6 only the pure fundamental list has leading ratio one. This specifies the normalization in the grade paragraph of the preceding [anisotropic control](2026-12-04-actual-exterior-loop-resolvent-bohr-obstruction.md). The bound k_n≤(b/2)^n/(n+1)! puts every higher grade uniformly below this scaled cluster for b small. Other grade-six lists are separated from one; lower grades have scaled values diverging to infinity. Thus Q=1−P has a uniform resolvent bound for K_b/r_b^6 in a fixed neighborhood of one.

The naive compression P T_b P is unsuitable: spatial multiplication can connect to grades whose transfer eigenvalues are much larger than r_b^6. Instead use the nonzero spectrum of K_b^(1/2)e^{bF}K_b^(1/2), equal including multiplicities to that of T_b. Its positive operator bounds by e^(±b||F||)K_b and the min-max principle keep precisely dim(P) eigenvalues in the cluster and imply λ/r_b^6=1+O(b) there. For a normalized eigenvector ψ set x=M_b ψ, l=λ/r_b^6. The exact eigenvalue equation is

    K_b x=λ e^(−bF)x;
    (K_b/r_b^6−l)x=l(e^(−bF)−1)x.

Applying the separated Q-resolvent yields ||Qx||=O(b)||x||. Applying P gives

    ((l−1)/b) Px=l PFP Px+O(b)||x||.

In particular the scaled slopes approach eigenvalues of G=PFP. The projected vectors Px form an approximately orthonormal basis of P because M_b=I+O(b), ||Qx||=O(b), and the multiplicity matches. Along any sequence b→0 one can take a convergent subsequence of these finitely many vectors and slopes; the limit is an eigenbasis of G with its correct multiplicities. This proves convergence of the spectral projections grouped by distinct limiting slopes, regardless of crossings within them. The O(b) slope residual yields assigned slope errors O(b), so `λ=r_b^6 (1+b g+O(b²))` for the group with slope g. No operator norm control of the diverging lower-grade part was assumed.

## 2. Source weight relative to the cluster

For the exact dimensionless slice probe `h_u=(1−x_loop)u/(u+x_loop)` the previous report proves `[P h_u P,G]≠0` for any fixed u>0 except possibly a discrete set. Consequently the centered slice mark between at least one distinct pair of slope groups has a nonzero limiting Hilbert–Schmidt block. Scalar centering cannot change it. In the positive orientation their vacuum-relative Bohr frequencies lie in `[c b/a,C b/a]` at the fixed lattice spacing, because the common factor r_b^6 cancels from energy differences. On the **original** N-step period, with the balanced Wilson packet, the weight of that block divided by `(r_b^6)^N` converges to the positive squared matrix norm of the limiting block. More explicitly the actual weight is

    (Tr T_b^N)^−1 Σ_(i,j in the block)
        (λ_i λ_j)^(N/2) |(h_u)_ij|²,

and `Tr T_b^N→1` as b→0: the character bound makes K_b tend in trace norm to the unique trivial vacuum on the fixed finite spatial volume and the spatial multipliers tend to identity in norm. For the undivided halo-family mark H_u=4b h_u the squared packet acquires exactly 16b².

Thus no additional factor `(aδ)^γ`, γ>0, can bound the **dimensionless** probe relative to its grade-six thermal weight at δ=Cb/a, even with equal spatial and temporal couplings. On the same scale the [qualified complete isotropic bare derivative](2026-12-03-actual-isotropic-strong-coupling-bohr-source.md) does have a quadratic Bohr factor. A local scalar probe cannot inherit that cancellation merely from identical couplings; the complete source mechanism matters. Since `(r_b^6)^N∼(b/4)^(6N)`, the absolute lower bound vanishes in this strong-coupling comparison. Nothing is asserted for physical logarithmic coupling, growing volume, the exact L_ext combination, or the normalized signed native stress field. The native inverse moment is still open. The next decisive mechanism should exploit the matched signed source at physical weak coupling, rather than re-test local loop symmetry on more small-b regulators.

[Exact fixture](verify-actual-isotropic-loop-resolvent-relative-bohr-obstruction.mjs) gives 502 grade-coefficient and rational pencil checks, including a two-level lower-grade example where naive target compression has O(b²) leakage but the exact pencil residual is O(b²b⁶). Independent internal reviewer checked the infinite-dimensional spectral separation at a finite spatial regulator, limiting slopes, source normalization and finite original-period weights. Not peer review, no deployment or manuscript change.
