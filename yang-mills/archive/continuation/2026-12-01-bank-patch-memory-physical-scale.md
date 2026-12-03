# The physical-scale memory test for compressing the bank chain

The [common-cylinder approximation](2026-12-01-common-local-bank-covariance-error.md) retains the joint law of the local bank coordinates. It does not say that they evolve by a Markov kernel. This note states the condition needed to justify that additional step, and checks an obstruction even when one-step leakage vanishes and the discarded block has a large gap.

Let \(L=KK^*\) be the actual positive reversible transfer of the *full* Gaussian bank chain. Let Q be conditional expectation onto a specified spatial bank patch in its stationary \(L^2\). Set \(A=QLQ,\ B=(1-Q)LQ,\ C=(1-Q)L(1-Q)\) on the respective ranges. A is the transition obtained by averaging the outside conditional on the current patch and then applying one true step. Iterating A resets the discarded state at every step; it is not the actual conditional trajectory in general. In fact
\[
QL^2Q=A^2+B^*B.
\]
The two-step defect is the conditional-variance operator of the full one-step predictors given the current patch.

## Exact memory criterion at physical scale

By block elimination, for \(0<z<1\),
\[
Q(I-zL)^{-1}Q=(I-zA-z^2 B^*(I-zC)^{-1}B)^{-1}.
\]
This identity is valid for the actual Wilson bank law and any patch, without a finite-rank assumption. The discarded term makes a nonnegative contribution to the resolvent quadratic form. Write \(D_z=I-zA\) and \(H_z=z^2D_z^{-1/2}B^*(I-zC)^{-1}B D_z^{-1/2}\). The Schur complement is strictly positive, so \(0\le H_z<I\) at each \(z<1\) in operator order. If \(\|H_z\|\le\eta<1\), the difference of exact and Markov-projected resolvent forms against any patch mark f is bounded by \(\eta/(1-\eta)\langle f,D_z^{-1}f\rangle\), by conjugating the inverse. This is a sufficient comparison, not a proof the actual \(\eta\) is small.

At physical Laplace parameter \(s>0\), set \(z=e^{-as}\). The geometric sum times a is the physical-time discrete Laplace transform, bounded for unit f by \(a/(1-z)\). Thus \(\|H_{e^{-as}}\|\to0\) would give a vanishing physical-time Laplace error for bounded-norm patch marks. For example, if \(\|C\|\le1-g\), then
\[
\|H_z\|\le \frac{z^2\|B\|^2}{(1-z)(1-z+zg)}.
\]
Even at fixed positive discarded gap g this requires \(o(a)\) squared leakage by this norm estimate. A small leakage test over one or two steps, without its rate relative to a, is not enough. One may also seek a weaker truly source-weighted resolvent bound in the actual law, rather than this uniform criterion.

## A vanishing-leakage counterfixture

This is **not** a Wilson counterexample. Use a reversible stationary full state \((S,Y)\), with hidden sign S and visible sign Y. S evolves by a symmetric flip kernel with eigenvalue \(\lambda=1-a^2\) on its sign, and after each step Y is freshly sampled conditional on S with \(\mathbb E[Y\mid S]=\rho S\), \(\rho^2=1-ca\), \(c>0\) fixed. The full kernel is positive and reversible: on the centered Hilbert space it is the rank-one operator \(\lambda |S\rangle\langle S|\) (all other components are refreshed or averaged away). Observing only Y, on the span of the unit centered Y and its orthogonal hidden companion, the blocks are
\[
A=\lambda\rho^2,\quad |B|^2=\lambda^2\rho^2(1-\rho^2),\quad C=\lambda(1-\rho^2).
\]
The rest of the discarded centered block is zero. Thus \(C\to0\), \(B\to0\), and the one-step observed operator approaches the identity. Nevertheless at any positive physical time \(t\) and \(n=\lfloor t/a\rfloor\), the true autocorrelation of Y is \(\rho^2\lambda^n\to1\), while the Markov-projected prediction is \(A^n\to e^{-ct}\). Missing memory alone creates a spurious exponential physical-time decay. For \(z=e^{-as}\), \(H_z\to c/(s+c)\), so the exact criterion detects the failure even though squared leakage is only \(O(a)\). Four numerical scales with c=2, s=t=1 confirmed the direct and Schur resolvents and their respective limits (exact correlation to 1 versus projected correlation to \(e^{-2}\)).

**Decision.** The previous local approximation of two-bank source marks controls loss of observable resolution; it does not control \(B\) or its return through C. Do not claim decay from a powers-of-local-kernel calculation unless the actual source-weighted memory term is quantified at the physical scale. The next path must bound the true neutral return term or work with the full-bank law directly. Neither capture of the source on a shrinking patch nor the above obstruction establishes an interacting Yang–Mills mass gap or its absence.
