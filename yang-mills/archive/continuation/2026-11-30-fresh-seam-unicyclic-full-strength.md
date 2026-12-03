# Forests and isolated cycles can be integrated at the full Wilson seam strength

**2026-11-30. An all-strength quantitative result for sparse activation of the actual embedded seam. No claim for its full many-cycle endpoint.**

Use the fresh cross-link graph of the [embedded-cube Wilson comparison](2026-11-30-embedded-cube-wilson-period-comparison.md), with the two-sided quaternion transports on its edges from the [quartic calculation](2026-11-30-embedded-seam-first-quartic-wilson-response.md). Activate any subset of fresh faces whose incidence components have at most one cycle each; the corresponding face strengths \(\lambda_e\ge0\) can be large. Keep all noncross fields arbitrary. After integration of the fresh links:
1. A tree component gives a factor independent of all inner and exterior fields.
2. A component with one long cycle has an explicit exponentially small *conditional log-density correction* in its cycle length measured against \(1+\max_e\lambda_e\).

## Exact normalized conditional integration

Write a bond as \(\exp(\lambda_e\langle q_y,O_e q_x\rangle)\) with \(O_e q=A_e^{-1}q B_e\). Divide by the one-bond normalization \(z_1(\lambda_e)=\int_{S^3}\exp(\lambda_e q_0)\,dq\), independent of every field and of the value of the other endpoint. Integration from the leaves inward removes all trees exactly, including trees attached to a cycle. The normalized factor of every tree is one.

For a cycle C of k bonds, compose the corresponding rotationally invariant spherical kernels and the two-sided orthogonal transports. These commute with harmonic-degree projection. On S³ the degree-j harmonic space has dimension \((j+1)^2\) and is the left/right SU(2) matrix coefficient space of spin j/2. The stationary normalized bond kernel has eigenvalue
\[
 r_j(\lambda)=I_{j+1}(\lambda)/I_1(\lambda),\qquad r_0=1 .
\]
For example this follows by writing \(q_0=\cos\theta\), Haar radial weight \((2/\pi)\sin^2\theta\) and the normalized character \(\sin((j+1)\theta)/[(j+1)\sin\theta]\), then integrating the cosine difference in the resulting Fourier coefficients. Left/right transport around the cycle traces as the product of the two SU(2) characters (orientation reversal is harmless for characters). Therefore, with \(\chi_j(I)=j+1\),
\[
 W_C = 1+\sum_{j\ge1}\left(\prod_{e\in C} r_j(\lambda_e)\right)
                 \chi_j(A_C)\chi_j(B_C).
\]
Here \(A_C,B_C\) are the ordered loop holonomies of the actual inner and exterior staples, with any inverse dictated by orientation. Each \(\lambda_e=0\) case is read by continuity, with \(r_j(0)=0\) for j>0. This is a trace of the cycle's composed normalized kernels, not an assertion that individual nontrivial terms are positive on arbitrary fields.

## Uniform bound, including growing bare coupling

The positive [modified-Bessel Turán inequality](https://arxiv.org/abs/1010.3346) gives decreasing consecutive ratios, hence \(r_j(\lambda)\le r_1(\lambda)^j\) for j≥1. The S³ heatbath barriers in the [neutral score calculation](2026-11-30-fresh-seam-all-strength-neutral-score.md) give \(r_1(\lambda)=A(\lambda)\le\lambda/(1+\lambda)\): for \(\lambda\le3\) use \(A/\lambda\le1/4\), for \(3\le\lambda\le4\) the upper barrier \(1-3/(2\lambda)+2/\lambda^2\le3/4\), and for \(\lambda\ge4\) the same barrier is at most \(1-1/\lambda\). Thus for
\[
 q_C=\exp\!\left[-\sum_{e\in C}(1+\lambda_e)^{-1}\right]
\]
the exact character expression yields
\[
 |W_C-1|\le\sum_{j\ge1}(j+1)^2q_C^j
 =\frac{1+q_C}{(1-q_C)^3}-1 .
\]
In particular \(|\log W_C|\le20 q_C\) if \(q_C\le1/20\). This is uniform in noncross fields, with no frozen flat-field approximation or small seam-strength assumption. At the actual logarithmically growing \(\lambda_e\le\beta\), a single isolated microscopic cycle much longer than \(\beta\) becomes weak; for example \(k\ge K(1+\beta)\log(1/a)\) bounds its conditional log correction by \(20 a^K\) when the latter condition is satisfied. Products over vertex-disjoint unicyclic components have a summed log error. Such deletion of all trees and suppression of isolated long cycles is exact even though the remaining inner and exterior fields fluctuate in the original Wilson law.

For a four-cycle at small common λ, \(r_1\sim\lambda/4\); its leading term is \(\lambda^4\mathrm{tr}_{\rm norm}(A_C)\mathrm{tr}_{\rm norm}(B_C)/64\), agreeing with the earlier explicit coefficient. Five character-series checks through λ=80 confirmed the bound, including a four-cycle at λ=.05 within 0.05% of that leading term.

**Limit.** The full embedded seam has many *overlapping short cycles*. Neither this estimate nor the leaf elimination factors their response, and the isolated-cycle factor need not be small at a short loop at strong strength. This is a controlled sparse path or subproblem for the genuine seam, not a bound on the physical glued endpoint, its normalized trace covariance, or the mass gap. A next test is whether exact elimination can leave a coarse cycle core with a quantitative small connector without changing the full seam law; dropping overlapping short cycles is not justified.
