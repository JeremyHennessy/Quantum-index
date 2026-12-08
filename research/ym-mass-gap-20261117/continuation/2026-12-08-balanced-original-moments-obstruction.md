# Exponential original-law moments do not pay the balanced low band

December 8, 2026 UTC · Track A C/D1 · exact three-state countermodel, **not** a Wilson construction. The [equal-arc interpolation](2026-12-08-wilson-hybrid-free-equal-arc-interpolation.md) shifted the unpaid input from a hybrid source moment to actual physical wavefunction overlap. This result tests whether that extra input can be eliminated by arbitrarily strong original-law moments or by simply clipping and repairing the mark. The answer is no, even at strictly positive detuning and bounded trace, and even if the balanced marked operator is negative semidefinite of rank one.

## Actual semigroup and original equal period

On three counting-coordinate states x,y,z, set n≥4, mesh a=1/n, ε=2^(-n²), b=1/n, and w=(ε,ε,1). Define
```
B = [[ 2, -1, -ε ],
     [-1,  3, -2ε],
     [-ε,-2ε,3ε²]].
```
It is the sum of the real quadratic forms (v_x−v_y)²+(v_x−εv_z)²+2(v_y−εv_z)². Thus its simple zero vector is w and its two positive eigenvalues λ_−,λ_+ tend to (5−√5)/2,(5+√5)/2. With D=diag(w), L=D^(-1)BD has zero row sum and nonpositive off-diagonal entries; −L is an irreducible continuous-time Markov generator. All entries of exp(−sB) are strictly positive for s>0 (conjugate the Markov chain and sum a Poisson series). For every u>0 the standard Gamma integral expresses (I+bB)^(-u) as a positive mixture of these semigroup kernels. Their conjugates are Markov, while the original matrices are strictly positive definite. There is no noninteger-Markov assumption for a general transfer here: this explicit family supplies that property directly.

Use A=(I+bB)^(-1/n), H=−log(A)/a=log(I+bB), half-period τ=na=1 and the original 2n-step circle. Write M=A^n, Z=Tr M², P=D^(-1)MD and μ_ij=M_ij²/Z. The normalized vacuum is w/||w||. Here 1≤Z≤3 and Z→3. The actual excited energies are E_±=log(1+bλ_±), both positive and below 6b because Tr B<6. Their actual detuning is asymptotic to √5 b. They are two distinct physical transfer levels, not a degenerate-frequency term. The matrix is a comparator to the positive-transfer structure of [Lüscher's Wilson construction](https://bib-pubdb1.desy.de/record/396349); its states and mark are not Wilson fields or the stress trace.

## Balanced mark with a fully bounded original moment budget

Choose R_xz=R_zx=1/b, R_xx=−P_xz/(bP_xx), R_zz=−P_zx/(bP_zz), and all other entries zero. These real entries make R exactly symmetric and row-balanced against P. Let K=M∘R. Reversibility gives P_zx=ε²P_xz and M_xz=εP_xz. Consequently,
```
K=−(P_xz/b)(e_x−ε e_z)(e_x−ε e_z)^T .
```
The actual marked operator kills the vacuum and is negative semidefinite rank one. The uniformly bounded entries of L give P=(I+bL)^(-1)=I−bL+O(b²) uniformly as b→0 (Neumann remainder). In particular P_xz=b+O(b²), P_xx=1+O(b), and P_zz=1+O(b); the remaining finitely many n cause no singularity. Thus |R_xx|=O(1), |R_zz|=O(ε²), and μ assigns the two large off-diagonal marks a total mass O(b²ε²). For every fixed κ>0, E_μ exp(κ|R|) is bounded uniformly in n, because b²ε² exp(κ/b)→0. This holds **even uniformly after conditioning on either entire endpoint** in the original law: in the conditional row probability, Z is replaced by Σ_j M_ij², bounded below since M→I uniformly. This is much stronger than separate L^p budgets or a global typical-event bound.

However K→−e_x e_x^T. The positive-energy eigenvectors of H equal those of B, and the limiting positive-energy eigenspaces are the eigenvectors of [[2,−1],[-1,3]] on x,y. Their squared x-component product is 1/5: for this symmetric two-dimensional block the off-diagonal entry squared divided by the squared eigenvalue difference is 1/5. Isolated finite-dimensional eigenprojections are continuous here; no choice of eigenvector signs affects the calculation. Vacuum entries vanish exactly, so
```
Z^(-1) Σ_(E_i<E_j≤6b) |K_ij|² = Z^(-1)|K_(−,+)|² → 1/15 .
```
At any fixed larger finite vacuum smoothing time, the rare excited wavefunctions still have fourth norms growing like ε^(-1/2) (at least one normalized counting coefficient at the rare state is bounded below, with vacuum density of order ε², and E_±→0). This shows why a generic positive transfer does not supply the overlap input. More decisively, **even uniformly bounded exponential original-law moments cannot force the positive low-band weight of a balanced mark to vanish**. Independently added product spectators are unnecessary to get the failure; Z is already bounded.

## Bounded clipping cannot generally be repaired in the original norm

For any other symmetric P-row-balanced mark R' with |R'|≤C, its x diagonal satisfies
```
|R'_xx| ≤ C(1−P_xx)/P_xx = O(Cb).
```
Yet R_xx→−1 and μ_xx→1/3. Thus for every finite C the liminf of ||R−R'||_(L²(μ)) is at least 1/√3, uniformly over all such repairs, even if R' is chosen differently for every regulator. Uniform approximation by bounded balanced marks fails: taking C→∞ after the refinement cannot fix it. A direct truncation under μ has a small tail, but its rebalance is a genuine order-one correction. The missing factor is the vacuum edge transition from the rare x state: P_xz≈b while μ(z|x)≈ε²b². Replacing one conditional law by the other is exactly the forbidden move.

One sufficient, explicitly different condition would be a true vacuum-edge row moment: if sup_i Σ_j P_ij|R_ij|^q≤M_q for some q>1, then symmetry and the exact balance form give
```
||Π_d K Π_d|| ≤ 2^(1/q) M_q^(1/q)(1−e^(−τd))^(1−1/q).
```
In vacuum coordinates apply Hölder to |R|·(Δf)² with edge law ν₀, E_ν₀(Δf)²≤2(1−e^(−τd)) for ||f||₂=1, and E_ν₀|R|^q(Δf)²≤4M_q by (f_i−f_j)²≤2(f_i²+f_j²) and reversible symmetry. The form is selfadjoint; polarization is not needed for its norm. In this example the crucial row moment grows like b^(1−q). This sufficient estimate is a diagnostic, **not** a claim that Wilson pays the row bound or that it handles high common energy and the endpoint mark.

## Review and consequence

[Reproducible exact fixture](verify-balanced-original-moments-obstruction.mjs), n=4,…,32: 783 matrix identities, 290 positivity/trace checks, 348 balance checks, 647 original moment/envelope checks, 110 row tests, and 133 spectral tests. The fixture evaluates the forward weight without solving for eigenvectors: since B and K both annihilate w, ||[B,K]||_F²=2(λ_+−λ_−)²|K_(−,+)|², where the squared gap is exactly 5−10ε²+9ε⁴. This is independent of the limiting eigenvector calculation. One proposed fixture interval had the wrong sign for the ε² correction; it was replaced by the exact identity before the passing run. The exponential statement is proved analytically; the fixture uses rational bounds on the exponential, not guessed floating values.

This is a positivity-only obstruction, not a claim that a native Wilson source realizes this family. It supplements the [gapped rare hybrid control](2026-12-08-hybrid-rare-endpoint-gapped-obstruction.md), which did not show order-one marked weight at vanishing strict detuning with all original endpoint-conditional exponential moments. It does not apply the gapless Maxwell or rare-state comparator as a surrogate for interacting Wilson dynamics; the complete stress mark, nonlinear refinement and high-common-energy summation still have their own unresolved requirements. No stress inverse moment, continuum limit, dense-channel gap or originality claim follows. Separate mathematical referee pending. Pivot away from generic clipping or smoothing: analyze cancellations in the **native signed Wilson source**, keeping the endpoint mark along with the residual to test algebraic cancellation of exactly the rare-state mechanism above.
