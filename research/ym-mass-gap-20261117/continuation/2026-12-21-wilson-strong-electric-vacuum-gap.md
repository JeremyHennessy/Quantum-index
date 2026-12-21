# The strong-electric Wilson vacuum has an actual uniform lattice gap

December 21 UTC · Track A D1 · cubic periodic spatial tori with side L>=3 · actual compact SU(2) ordered Hamiltonian, continuous time. This is a direct application of a published stability theorem, not a new mass-generation mechanism.

The [cold algebraic-window result](2026-12-21-wilson-cold-vacuum-algebraic-bands.md) controls vacuum and thermal contributions on [a g^p,b g] for fixed p. For the **vacuum only** in the same small-magnetic-coefficient regime, one can do better: the complete original source has exactly zero positive-frequency weight below a volume-independent threshold. Its full inverse-fifth integral is O(g²), without a lowest algebraic window cutoff. Finite-temperature transitions between excited states are a different question.

## Exact full-space stability application

Write H=K-gW on the full product of link L²(SU(2)), where K=−(1/2)Σ_e Δ_e and W=Σ_p w_p is the actual sum of fundamental half-traces (use the [native signed-source convention](2026-12-15-wilson-uncut-submagnetic-rest-bound.md)). The additive constants in the action are immaterial. All w_p are real and bounded by 1 in modulus. Group the three outgoing links at each site into one (infinite-dimensional) tensor-package. Let k_x be the sum of the three one-link electric operators, and κ_0>0 the first nonzero single-link electric eigenvalue in the actual metric convention. k_x has the unique product constant as vacuum and gap κ_0; Peter–Weyl really diagonalizes it on a product spectral partition. It is not replaced by a bounded truncation.

Apply [Yarotsky, arXiv:math-ph/0412040, §1 Eqs. (1)–(2), Theorem 1(1)](https://arxiv.org/pdf/math-ph/0412040#page=3). It allows infinite-dimensional sites, product-diagonal unbounded classical terms and cubic periodic volumes. To meet its requirement that **each interaction block** have a nondegenerate vacuum with gap at least 1, take S={0,e1,e2,e3} and h_x=κ_0^(-1)Σ_(y∈x+S) k_y. Every site is counted exactly four times, including wraps, and the three positively oriented plaquettes anchored at x act only on x+S. Thus
```
   (4/κ_0) H = Σ_x (h_x + φ_x),
   φ_x = −(4/κ_0) g Σ_(p anchored at x) w_p,
   ||φ_x|| <= (12/κ_0) g.
```
Take the relative form coefficient zero (or any allowed positive upper bound), and choose an upper permit g_* strictly below the theorem's bounded perturbation threshold. The periodic proof uses common strict majorants on local form coefficients and yields a positive gap uniform in volume and throughout this small-coupling budget. In particular no smallness of g times spatial volume is used. Undo the constant scaling to get a true gap Δ>0 of the full H above its one-dimensional vacuum.

The passage to the actual physical space is exact. This finite product of compact connected groups has a strictly positive free heat kernel; the bounded real multiplication potential preserves positivity improvement (for example by the Feynman–Kac representation). The normalized ground vector has a strictly positive representative, and every lattice gauge transformation is a unitary pullback commuting with H. It takes the positive unique ground vector to itself, not to another character state. Thus the global Gauss subspace is reducing, contains the same unique vacuum and has a gap at least Δ. No partial-charge projector or frozen exterior has replaced any low physical state.

## Bound for the original full vacuum source, not a new filtered source

Let V=L³, S=(H+2gW)/sqrt(V), and M=2gW/sqrt(V). The H term is exactly stationary and has no off-diagonal vacuum entry. Use the physical spectral measure ν of S at positive frequency (vacuum projection removed). Both original forward and dissipative measures coincide at B=∞. Then
```
   ν((0,Δ))=0,
   ∫_(0,∞) ω^(−5) ν(dω) <= Δ^(−6) m_1,
   m_1 = (1/2) <Ω,[M,[H,M]] Ω>
       = (1/2) E_Ω Σ_e |grad_e M|² <= C g².
```
This is a form calculation on the compact manifold; smooth bounded multiplication preserves the electric form domain and the finite-volume vacuum is smooth by ellipticity. The magnetic potential commutes with M. Each link meets exactly four plaquettes, every half-trace has bounded first derivative with respect to that link independent of spectator links, there are 3V links, and the two source normalizations produce a factor 1/V. This pays the cross terms without replacing the original squared norm by independent-plaquette variances. The same proof allows the given sign convention to be changed by a global sign or stationary scalar only. In particular the entire interval (0,a g^p) previously unpaid in the strong-electric vacuum is eventually below Δ, including beyond-all-algebraic scales.

## Adversarial scope check and strategic change

- This uses a product **electric** reference with a strictly positive on-site gap after the correct local rescaling. It cannot be applied to massless transverse Maxwell or log-soft gapless controls under the same small local perturbation hypothesis. A genuinely gapped extensive system may still have an enormous total heat trace at fixed period; this proof never bounds that trace.
- This excludes hidden **vacuum-relative** states in the specified regime but puts no floor under differences between two excited physical energies. It does not contradict the [actual thermally populated Wilson near-resonance example](2026-12-21-wilson-populated-crossing-resonance-all-bands.md); finite-period forward and dissipative estimates remain separate.
- Nothing sets boundary means to zero or assumes that magnetic transitions have positive entries. Coherent curvature and rare states are included in the exact finite-volume operator; only the local operator norm is perturbative. No raw-loop perimeter or absolute vs relative clipping inference is used.
- In the conventional Kogut–Susskind scaling (e.g. [Hamiltonian Eq. (2.1)](https://arxiv.org/pdf/hep-th/9511179)), after factoring out the electric coefficient, small magnetic coefficient is the **strong bare-coupling** regime. The required weak bare-coupling continuum path is outside this neighborhood. This is not a finite time-mesh Wilson transfer proof, a calibrated four-dimensional continuum result, or a solution of the Clay problem.
- The analytic stability engine is published. Strong-coupling gap mechanisms and expansions are prior [Osterwalder–Seiler](https://doi.org/10.1016/0003-4916(78)90039-8), [Münster](https://doi.org/10.1016/0550-3213(81)90570-8). The point here is to close an unnecessarily retained **internal** vacuum obligation in exactly the model and normalization used by the strong-electric notebook.

[Replay](verify-wilson-strong-electric-vacuum-gap-2026-12-21.mjs): 42,755 finite structural assertions check wrapped block support, incidence counts and inverse-moment comparison. It neither simulates the Wilson gap nor replaces the analytic application. Do not continue pushing strong-electric vacuum algebraic exponents: pursue an actual interacting **weak-bare-coupling** ordinary stress estimate, and demand a justified clock/source/scale bridge before importing any vacuum threshold.
