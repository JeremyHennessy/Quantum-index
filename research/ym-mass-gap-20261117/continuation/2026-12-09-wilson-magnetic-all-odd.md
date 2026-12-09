# Original-period Wilson magnetic resolvent: cutoff-free all-odd detuning

December 9 UTC · Track A D1/C. The prior [cubic result](2026-12-09-wilson-magnetic-cubic-excursion.md) does not control the finite-amplitude nonlinear remainder. Here the **entire convergent odd remainder** of the same magnetic contrast has an explicit detuning/debit split. A positive time average cuts each individual magnetic step in **energy difference**, not the common thermal energy. Reciprocal symmetry forces every odd Taylor coefficient beyond the linear term to vanish to second order in the energy spread of a finite-step path. The alteration is charged to the actual original-period mark increment, even for a defect buried inside a long path.

## Statement and scope

Let A be the actual positive injective top-normalized Wilson transfer on a finite compact spatial slice, with eigenvalues λ_i=e^(−a E_i), inverse temperature L=Na, N≥2 and original Gibbs density ρ=A^N/Tr(A^N). Let V be a bounded real gauge-invariant spatial multiplier, R=||V||, and Q_s(V)=A^(1/2)e^(sV)A^(1/2) as in the [reference-polar construction](2026-12-09-wilson-centered-log-magnetic-detuning.md). Define, for nonzero real s,
    
    F_s(V) = [log Q_s(V)−log Q_(−s)(V)]/(2s)−V.
    
The logarithms mean their bounded relative differences from log A. Use the same forward positive-frequency seminorm
    
    ||B||_(Ω,N)² = Σ_(0<E_j−E_i≤Ω) ρ_i |B_ji|².
    
For cutoff K>0 set g=aΩ, M=3e^((L+a)K)R, x=2|s|M, u=2|s|R. For x≤1/2 and any 1≤k<N,
    
    ||F_s(V)||_(Ω,N) ≤ g² cosh(g/2) R/24
       + (e^(g/2) R/4) Σ_(odd n≥3) u^(n−1) (g+n²aK)²
       + 8x² √R_k(K),
    
where D_k(V)=½ E_N[(V(U_k)−V(U_0))²] in the full original positive periodic Wilson law and

    R_k(K)=2 D_k(V) / [(1−e^(−kaK))(1−e^(−(N−k)aK))].
    
The series term is at most 1164 e^(g/2) |s|² R³ a²(K+Ω)², since Σ_(n≥3) n⁴2^(3−n)=1164. No common-energy cutoff, trace ratio or shortened period appears. The allowed amplitude and debit are explicit; this is not a claim of an arbitrary-amplitude result or of a bound for the complete normalized stress.

## 1. Banded step and its original thermal cost

Let W_ji=(1−|E_j−E_i|/K)_+ V_ji. The triangular multiplier is the Fourier transform of the probability density (1−cos(Kt))/(π K t²), with its finite value at t=0. Thus W is the weak positive time average of e^(itH)V e^(−itH), ||W||≤R, W is self-adjoint, and one W step moves energy by at most K. This is the elementary spectral convolution underlying [Arveson, §1](https://www.isibang.ac.in/~soumyashant/misc/collected-works-of-arveson/1970s/1974_On_groups_of_automorphisms_of_operator_algebras.pdf#page=2); no priority claim is made. W need not be another spatial multiplier. The original measure enters only through V.

For D=V−W and δ=|E_i−E_j|, the alteration multiplier is min(δ/K,1). For c>0 concavity and monotonicity give 1−e^(−cδ) ≥ min(δ/K,1)(1−e^(−cK)). The original-period positive spectral identity for D_k in the [cubic report](2026-12-09-wilson-magnetic-cubic-excursion.md) pays an unordered pair at weight ρ_lower (1−e^(−kaδ))(1−e^(−(N−k)aδ)), and the two directional weights sum to at most 2ρ_lower. Therefore
    
    ||Dρ^(1/2)||_2² ≤ R_k(K).
    
A degenerate pair contributes zero to D, not an unobserved singular factor.

## 2. Exact resolvent expansion and a defect at any position

Put Y_t=A^(1/2)(A+t)^(-1), J_t=A(A+t)^(-1). The expansion of the bounded relative logarithm (the standard [resolvent formula](https://epubs.siam.org/doi/10.1137/1.9780898717778.ch11), with the zero-accumulation justification in the [centered log report](2026-12-09-wilson-centered-log-magnetic-detuning.md)) gives the coefficient C_n(V) of s^n as the sum over ordered positive compositions (m_1,…,m_ell) of n of
    
    [(-1)^(ell−1)/(m_1!⋯m_ell!)] ∫ Y_t V^(m_1) J_t ⋯ J_t V^(m_ell) Y_t dt.
    
Each operator term is bounded by R^n before the scalar coefficient, by Cauchy–Schwarz using ∫Y_t²dt=I and J_t≤1. Their total absolute scalar weight is ≤2^(n−1); hence the odd series is norm convergent under the amplitude hypothesis.

Telescoping from the right, a difference term has n−1−r ordinary V factors to the left of one D and r banded W factors to the right, all J_t insertions unchanged. For t>0 set G_t=Y_tρ^(1/2). The derivative of log G_t(E) in energy has absolute value ≤(L+a)/2. In the spectral decomposition by intervals [bK,(b+1)K), W has only the three block diagonals (adjacent intervals or equal), and each conjugated block of G_t^(-1)WG_t has norm at most e^((L+a)K)R. To see this, put the inverse and direct weights on the two blocks separately; any pair of energies in those blocks differs by at most 2K. Summing the norms of the three block diagonals gives the uniform conjugate bound M. The expression is first defined on finite-energy columns, then extended by the block estimate; no bounded inverse of G_t on the full space is assumed. J_t commutes with G_t and remains a contraction.

For any Hilbert–Schmidt test T, the inner product with ∫Y_t B_t G_t dt is bounded by
    
    (∫||Y_t T||_2²dt)^(1/2)(∫||B_t G_t||_2²dt)^(1/2).
    
The first factor is ||T||_2. In the second, move G_t through the r W and diagonal factors to just right of D. The bound is R^(n−1−r) M^r (∫||D G_t||_2²dt)^(1/2)=R^(n−1−r) M^r ||Dρ^(1/2)||_2. Summing n positions and all compositions yields
    
    ||(C_n(V)−C_n(W))ρ^(1/2)||_2 ≤ n (2M)^(n−1) ||Dρ^(1/2)||_2 .
    
No frequency restriction was needed for this difference. Thus its centered nonlinear tail is bounded by √R_k(K) Σ_(n≥3) n x^(n−1) ≤ 8x²√R_k(K). This includes interior excursions of arbitrary order; an incoming/outgoing edge estimate alone would not capture those.

## 3. Reciprocal cancellation of every odd banded coefficient

Fix a column i and n. All energy paths in C_n(W)e_i stay inside |E−E_i|≤nK. Compressing W to that spectral space preserves the column exactly at order n, since every individual step is within K; diagonal factors cannot move it. On this space interpolate the positive invertible transfer A_r=exp[−ra(H−E_i)] with −1≤r≤1. Common rescaling cancels in the relative log, so r=1 gives the same coefficient. The exact identity Q_s(A_r)^(-1)=Q_(−s)(A_(−r)) implies C_n(A_(−r),W)=(-1)^(n+1) C_n(A_r,W). At r=0 the entire logarithm is sW. Therefore every odd n≥3 vanishes at r=0 together with its first derivative; this is not a truncation of the cubic computation.

In individual resolvent terms rescale t by λ_i and use z=J_t(i). Then Y_t(i)² dt becomes Lebesgue measure on (0,1) after reversing endpoints. Each internal J_t and the external ratio Y_t(j)/Y_t(i) are diagonal logistic expressions in r. Put B=a nK. On the path space the J_t derivative norms are ≤B/4 and B²/4. On the observed forward rows the ratio and its derivatives of orders 0,1,2 have norms ≤e^(g/2), e^(g/2)g/2, e^(g/2)g²/2. These follow by differentiating qz/(1−z+qz) and √q/(1−z+qz) with q=e^(−ra(E_j−E_i)); derivatives introduce no edge denominator. Products of ≤n−1 internal factors cost ≤nB/4 and ≤n²B²/4 for the first and second derivatives. The ratio product rule bounds the second derivative of each observed column by e^(g/2) R^n (g+nB)²/2. Integrating the second derivative against 1−r, and paying the composition count, gives 2^(n−1)e^(g/2)R^n(g+n²aK)²/4. The original thermal column weights sum to one. Combine this with the known linear phi multiplier and the hard error above.

## 4. Falsification, limits and what changes

- In the existing [three-level hard-return comparator](2026-12-09-wilson-centered-log-magnetic-detuning.md), a nonvanishing odd low-frequency coefficient can come via a remote intermediate. Such hops are in D, so the estimate does not falsely force detuning on the entire nonlinear coefficient.
- Tensoring an arbitrary trace-class thermal spectator with the slice leaves the contrast for V tensor I and its normalized forward measure and time debit exactly unchanged: the spectator's log cancels between signs and its Gibbs probabilities sum to one. This explicitly avoids the fixed-period global heat-trace obstruction for extensive gapped systems.
- The abstract inequalities also allow gapless controls, including a suitable regulated Maxwell comparison, soft hidden weights and neutral transmission. They do not supply an Ω gain in the hard term. They neither cancel the actual symmetric native source/retained exterior bridge nor overcome coherent-curvature, rare-event relative or perimeter normalization costs.
- The true physical gap, an inverse-5/2 moment, or even a continuum estimate for the complete native stress are **not** implied. At fixed K the hard debit uses the same original mark increment with explicit period loss. After actual source normalization, it must itself be controlled in low frequency or cancelled in the full signed source. The next decisive question is whether the complete native source has a cancellation of this charged complement, or a stronger original-law source-weighted estimate with explicit shell gain.

621 [reproducible diagnostics](verify-wilson-magnetic-all-odd.mjs) check the Fourier filter debit, reciprocal cancellation, coefficient bounds through n=7 and the tail-series bound. They support the exact calculation; no outside referee or novelty verdict is claimed.
