# Projection prior art and the sharp loss-only modulus for two fixed-time marks

December 5, 2026 UTC. Base 5f04859575e111f33e14f6385527c7e3a62d05d7. Track B; internal priority audit, no manuscript readiness change. The [prior disk note](ORIGINAL-PERIOD-PROJECTION-DISK-2026-12-05.md) already has a two-state swap counterexample. The additional check here identifies the optimal generic small-loss exponent and precisely when that exponent yields no convergence in a moving-cut limit. It is elementary Schatten Hölder, **not a candidate original theorem**. The distinction helps exclude a false deduction of the Wilson-specific same-period estimate from ordinary projection theorems.

## What the primary literature proves

| Primary reference and locator | Established result | Consequence for the frozen paper |
|---|---|---|
| [Gao, arXiv:1410.5688, Theorem 1](https://arxiv.org/abs/1410.5688); [O'Donnell–Venkateswaran, arXiv:2103.07827v2, p. 1 Theorems 1.1–1.3 and §2](https://arxiv.org/pdf/2103.07827) | Bounds on sequential projective failure and the fidelity of the conditioned state; the latter paper derives the former bounds by a one-step fidelity inequality and Cauchy–Schwarz. | Prior art for the projection geometry, not a fixed-time bound for a trace word with two inserted sources and distinct positive imaginary-time arcs. Do not claim sequential projection control as original. |
| [Anshu–Arad–Vidick, arXiv:1602.01210v3, §III, detectability lemma and Lemma 4](https://arxiv.org/pdf/1602.01210) | Ordered products of local constraint projections contract away from the common zero space, with quantitative relation to the gap of the sum of constraints. | It addresses a constraint Hamiltonian, not the gauge-normalized magnetic–kinetic Wilson transfer. Identifying its gap with the Wilson physical gap would require a new comparison. |
| [Draper–Gupta, arXiv:2610.23681v1, §§3.1–3.3, Eqs. (38)–(54)](https://arxiv.org/html/2610.23681v1#S3) | Exact Wilson transfer, projector seams, and local electric/singlet thermal weights. | Exact projector insertion and seam geometry are already known. The candidate distinction remains the estimate for specified recoupled proper-subset deletion on the original period with source costs paid. |

The conclusions are theorem-level scope distinctions, not evidence of exhaustive originality. The first two references do not fail in the counterexample below; their stated successes concern different observables.

## Sharp generic comparison under a commuting spectral cut

Let \(A\) be bounded positive with \(0<Z=\operatorname{Tr}A^N<\infty\). Let \(P+Q=I\) be complementary projections commuting with \(A\), and \(q=\operatorname{Tr}(A^N Q)/Z\). For contractions \(M,L\), and \(r,b>0\), \(r+b=N\), compare the original \(Z^{-1}\operatorname{Tr}(A^r M A^b L)\) with the retained \(Z^{-1}\operatorname{Tr}(A^r P M A^b P L)\). Keep the original partition here. Write \(\theta=r/N\). Expansion gives three sectors \(QQ,QP,PQ\) in the error. Hölder with exponents \(N/r,N/b\) gives for each sector \(E,F\)
\[
Z^{-1}|\operatorname{Tr}(A^r E M A^b F L)|
\le \left(\operatorname{Tr}A^N E/Z\right)^\theta
    \left(\operatorname{Tr}A^N F/Z\right)^{1-\theta}.
\]
Commutation is what makes the two Schatten terms exactly those weights. Therefore the absolute error is at most
\[
q+q^\theta(1-q)^{1-\theta}+q^{1-\theta}(1-q)^\theta .
\]
Identity marks attain the \(QQ\) term alone. In the previously known two-level example \(A=\mathrm{diag}(1,t), P=\mathrm{diag}(1,0)\) with \(0<t<1\), use both marks equal to the swap. This attains **both cross terms simultaneously**, not the whole three-term bound. As \(q\downarrow0\) at fixed \(\theta\), the optimal generic leading power is \(q^{\min(\theta,1-\theta)}\) with leading constant two at equal arcs, one otherwise. This follows from the matching upper and lower bounds. If the edited trace instead divides by \(Z(1-q)\) with \(q<1\), that denominator change adds at most \(q\) by the \(PP\) sector bound, which does not affect the leading behavior.

For this two-level geometry the exact maximum over *all* contraction marks is the larger of \(q\) and the sum of cross terms. Indeed for arbitrary \(M,L\), apply Cauchy–Schwarz to the correspondence of the three weighted entries \(M_{ij},L_{ji}\), reducing the maximum to \(L=M^*\). If \(d=|M_{QQ}|^2\), row and column norm bounds give both mixed squares at most \(1-d\). Thus the weighted total is at most the convex interpolation between the two endpoints, with weights \(d\) on \(q\) and \(1-d\) on the cross sum. The identity and swap reach the two endpoints. This exact maximum is only asserted for two levels.

In a moving-cut limit \(q\to0\), the **worst case** tends to zero if and only if \(\min(r,b)|\log q|/N\to\infty\), by the same two-level saturation. In particular, \(t=1/2\), fixed \(r=1\) and \(N\to\infty\) give \(q\to0\) exponentially but swap defect tending to \(1/2\). All cuts commute, the retained vacuum and its eigenvalue are exact, and the lost partition weight vanishes. Both swap marks have norm one, are self-adjoint and have zero one-point expectation. Nevertheless there is a finite two-mark error. This is a finite-dimensional generic control, not a Yang–Mills counterexample.

## Attribution decision

Classify the generic sector bound as a direct consequence of standard mathematics. Treat the old swap obstruction as established in this project, not as a new result. Its matching sharp bound justifies a specific manuscript sentence: small marginal Gibbs cost alone, even if known exactly from an earlier projector theorem, cannot give a fixed-time signed-trace error uniform as a source separation becomes a shrinking fraction of the period. The logarithmic-mark Wilson estimate uses the actual rare-mark geometry and a repeated normalized Wilson trace to avoid a fractional-arc loss where its source hypotheses hold; those inputs do not follow from the three comparisons here. This remains potentially original but unconfirmed. No claim of source control for the complete physical stress trace, mass gap, or external readiness is made.

Separate internal review checked the modular exponents, both-sector saturation and fixed-arc obstruction. The [fixture](verify-two-mark-gibbs-modulus.mjs) comprises 175,111 exact arithmetic checks on sector costs, two-level convexity, and the moving-period example; it is not an interacting simulation.
