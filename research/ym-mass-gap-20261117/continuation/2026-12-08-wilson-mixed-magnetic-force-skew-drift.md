# Exact mixed magnetic force and skew drift in the physical compact Wilson transfer

December 8 UTC · Track A C/D1. Test a Wilson-specific mechanism after the [soft-neutral collar falsifier](2026-12-08-finite-period-collar-soft-neutral-obstruction.md): can a mixed electric generator convert a genuine neutral magnetic force product into an energy-difference insertion? For the actual transfer there is an exact separation: the *skew drift* is an energy-difference insertion, but the neutral force product is not controlled by that identity. In particular, opposite links with **no common plaquette** already produce a nonzero, sign-indefinite force product. No isotropic weak-coupling estimate or physical gap follows.

## Compact transfer and the exact signed split

Use a finite nonaliasing spatial cubic torus, all spatial plaquettes and all compact SU(2) links. On the physical gauge-invariant subspace of probability Haar, write the genuine one-step transfer (T=MKM), where (K) is normalized positive central product Wilson convolution (restricted to the invariants), (M=e^g), and (g=(s/2)\sum_p\mathrm{Re}\,U_p). The temporal coupling (b>0) and spatial coupling (s>0) are arbitrary here, in particular equal if desired. See the [positive lattice gauge transfer construction](https://bib-pubdb1.desy.de/record/396349) for the transfer framework; the following split is a direct calculation, not an originality claim.

At vertex (v) orient two distinct incident edges (e,f) outward, inverting a stored link if necessary. Let (X_e^a) differentiate left multiplication by (exp(t\tau_a)), with the three unit imaginary quaternions as generators (the convention for derivatives of functions is fixed by this expression). The smooth real operator (D=\sum_a X_e^aX_f^a) is formally self-adjoint since distinct edges commute and each (X^a) is skew in Haar. Independent left/right invariance of the central product convolution gives ([D,K]=0). At (v) both derivatives rotate by the same adjoint matrix; at other vertices their relevant right action commutes. Thus the contracted operator commutes with gauge projection and the equations below hold on the physical subspace. Define the real gauge-invariant scalar multiplier and skew drift
```
Q = Σ_a (X_e^a g)(X_f^a g),
J = Σ_a [(X_e^a g) X_f^a + (X_f^a g) X_e^a] + Dg .
```
The divergence of the first-order part is (2Dg), proving (J^*=-J). The product rule gives (M^{-1}[D,M]=J+Q) and ([D,M]M^{-1}=J-Q); the latter equivalently follows from (MJM^{-1}=J-2Q). In particular the exact identity is
```
[D,T] = M ({J,K} + [Q,K]) M,
[D−Q,T] = M {J,K} M.                                    (1)
```
There is no expansion, scale assumption, frozen exterior, or low electric-mode replacement here. Work first on smooth gauge invariants. At fixed finite torus and (b>0), the compact Wilson kernel is smooth, hence the differentiated kernels in (1) have Hilbert–Schmidt extensions. No uniform derivative bound is inferred.

Normalize (\widehat T=T/\lambda_0) by the true top eigenvalue, use physical (\widehat T u_i=e^{-aE_i}u_i), and put (B=M\{J,K\}M/\lambda_0). Then exactly
```
B_ij = (exp(-a E_j) − exp(-a E_i)) (D−Q)_ij.
```
Positive-eigenvalue vectors are smooth. All equal-energy blocks, including degenerate excited levels, have zero (B), and for (|E_j-E_i|\le\omega) this gains the factor (a\omega e^{-a\min(E_i,E_j)}) in amplitude. This holds term by term in any nonnegative original-period weight with its actual padding: no common-energy cutoff is necessary for the inequality. The norm of (D-Q) with those weights is a separate regulator-dependent input. The estimate is for the exact skew insertion only. In particular ([Q,T]) would also hide the diagonal of (Q); replacing the **scalar** multiplier by that commutator is not an estimate of its source weight.

## The neutral force term cannot be discarded on straight pairs

Take (e) and (f) opposite collinear outward links at (v). No elementary spatial plaquette contains both, so (Dg=0) identically, but this does **not** set (Q=0). Set all other links to the identity and the two outward links to (exp(\theta\tau_3)), (exp(\varphi\tau_3)). Four plaquettes meet each edge. The real trace of a lone nontrivial link is unchanged on inversion, and tangent differentiation in the other two color axes vanishes. Thus (X_e g=-2s\sin\theta\,\mathbf e_3), similarly for (f), and
```
Q = 4 s² sin(θ) sin(φ).
```
Both signs and a nonzero scalar survive in the full compact action. The configurations are not asserted typical; strict inequality persists on open neighborhoods in Haar. Moreover, the exact gauge identity is (sum_{e\ni v} X_e g=0) over all outward links, so pointwise
```
2 Σ_(e<f) Q_ef = − Σ_e |X_e g|² .
```
The sum is strictly negative on a positive-measure set. For any finite-volume positive thermal weight, or the strictly positive physical vacuum density, at least one mixed force has nonzero expectation. This is an exact joint cancellation, not an entrywise sign or decay statement. It warns against killing each mixed force by analogy with the zero sum, or invoking disjoint face support as suppression. Marginal or conditional centering would alter the precise multiplier being investigated.

## Decision and falsification controls

This pays exact energy detuning for (1)'s genuine skew drift, but not the physically normalized native stress source, which has not been identified with that drift. In particular, the scalar (Q)-sector is retained and can carry low-energy weight; the example proves nonvanishing, not a lower bound on that weight in the prescribed limit. The same differential algebra applies to Gaussian/Maxwell transfer where it is defined, and energy-difference weighting alone also passes the logarithmically improved gapless and hidden-state controls. No bound on typical exterior means, on the inverse-five-halves moment, on coherent multi-edge refinement, or on a common physical threshold. The next useful Wilson-specific test is a bound on an undifferenced connected force response with the exact source projection; another commutator identity will not pay that term.

Verification: analytic product rule, gauge covariance and complete spectral pairing; executed 384 exact compact Gauss component checks, 1,152 exact straight mixed-derivative checks, four signed force fixtures and 2,820 dyadic detuning controls. Arithmetic uses rational compact quaternions and exact quarter-turn differences of functions linear in each affected link. Separate mathematical referee review pending.
