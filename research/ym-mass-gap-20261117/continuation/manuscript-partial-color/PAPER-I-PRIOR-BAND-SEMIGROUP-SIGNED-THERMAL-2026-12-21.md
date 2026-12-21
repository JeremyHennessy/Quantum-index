# Paper I priority correction: Hamiltonian truncation already controls a band-restricted imaginary-time readout

December 21 UTC · Track B1, additive theorem-level attribution. State-norm truncation does not prove the full original Gibbs-word estimate, but saying it pays **no** imaginary-time signed readout would be too strong. The proof of an actual prior theorem supplies a direct semigroup comparison on the original low band. A uniformly gapped, growing product example then shows exactly what summing over the missing thermal states can change, even with perfect low-band preservation and no stationary contribution.

## 1. Exact prior and direct consequence

[Fang–Tong, Definition 3, Theorem 2, Eq. (19), Proposition 1 and Eqs. (45)–(46)](https://arxiv.org/html/2611.26720v1#S4.SS3) concern a compact \(U(1)\) Kogut–Susskind Hamiltonian on a finite lattice. Their retained projection \(P\) imposes an **upper** link-electric cutoff, and \(K=PHP|_{\operatorname{ran}P}\). Their result is stated in real time on every state in the vacuum-relative window \(\Pi\). With the original vacuum energy subtracted from both generators, \(H,K\ge0\). The proof, not just the statement, gives
\[
 \|(1-P)\Pi\|\le d=\sqrt{M}\,q_\Lambda,\qquad
 \|PH(1-P)\Pi\|\le b=\frac{2N_p}{ah}q_\Lambda .
\]
Here \(q_\Lambda\) is their explicit Agmon tail, \(M\) the links and \(N_p\) the plaquettes. The scalar vacuum shift does not change the off-diagonal remainder. At finite regulator their electric cutoff has range in \(\operatorname{Dom}H\); the physical band is also in that domain, so the Duhamel argument applies. In particular \(e^{-sH}\Pi\) stays in the original band and is contractive. Integrating the imaginary-time equation yields
\[
 \|P e^{-tH}\Pi-e^{-tK}P\Pi\|\le tb,\qquad t\ge0.
\]
When both endpoints are embedded on \(\operatorname{ran}\Pi\), write \(U_t=\Pi e^{-tH}\Pi\) and \(V_t=\Pi P e^{-tK}P\Pi\). Adding the missing endpoint term costs at most \(d^2\), not \(d\), since \(\Pi(1-P)\Pi=[(1-P)\Pi]^*[(1-P)\Pi]\). Thus \(\|U_t-V_t\|\le d^2+tb\). Both are contractions. Telescoping against any prescribed bounded, possibly signed band marks \(M_j\) and any original band-supported positive normalized density \(\rho\) gives the explicit error \((k d^2+b\sum_j t_j)\prod_j\|M_j\|\) for \(k\) arcs. This pays all states in the prescribed original band without a rank factor **for this prepared-state comparison**, not the full physical \(Z_B\) trace. If an unnormalized original anchor \(\Pi e^{-uH}\) is used with denominator \(Z_B\), the prefactor is \(\operatorname{Tr}(\Pi e^{-uH})/Z_B\) and need not be uniformly bounded for \(u<B\).

This implication is a routine Duhamel and Schatten consequence of the prior proof, not a new theorem to claim. [Tong et al., Theorems 6 and 12](https://arxiv.org/pdf/2110.06942) should separately be credited for real-time high-number truncation and isolated-eigenstate tails; the isolated-state result alone is not a trace comparison. [Liang–Qian v3, Theorem 1 and Corollary 1](https://arxiv.org/pdf/2611.14188v3) provide the high-cut whole-window comparison credited in the [Hamiltonian proper-cut audit](PAPER-I-HAMILTONIAN-PROPER-COLOR-WHOLE-WINDOW-2026-12-21.md). None of these statements supplies the interacting **low** proper-color defect in the native isotropic compact midpoint or a generic right to apply prepared-state control to every thermal transition.

## 2. Exact nonimplication even for local product dynamics

Work on \(N\ge16\) independent sites with levels \(0,m,m+\omega_N\), all local energies positive off the ground state. Fix \(B>0\), choose \(Bm=\log 2\), set \(t=e^{-B\omega_N}=1-1/N\), and \(k=\lfloor N/16\rfloor\). The keep space \(P\) includes exactly configurations with at most \(k\) excited sites. Since \(k\omega_N\le k/[B(N-1)]<m\), this is the **entire original spectral prefix** through \(km+k\omega_N\). The vacuum gap is exactly \(m\), uniformly, and on this entire growing band the original and compressed Hamiltonians and semigroups agree, so the low-band errors vanish identically.

Take the signed source \(S_N=N^{-1/2}\sum_i(|1\rangle_i\langle2|+|2\rangle_i\langle1|)\). Its ground-state line and exactly stationary part both vanish. Each nonzero matrix element changes the internal level of one excited site, so distinct sites do not interfere in the sum of squared amplitudes. With one-site partition \(z=1+(1+t)/2\) and thermal excited-site probability \(p=(1+t)/(3+t)\), the **complete original positive dissipative weight** at the nonzero line \(\omega_N\) is
\[
 w_N=\frac{1-t}{3+t}\asymp N^{-1}.
\]
For the word with both legs actually retained and normalized by the same original \(Z_B=z^N\), the line is exactly
\[
 w_N\Pr\{\operatorname{Bin}(N-1,p)\le k-1\}.
\]
The ratio decays exponentially: Markov with \(2^{-\operatorname{Bin}}\) gives \(2^{k-1}(1-p/2)^{N-1}\), and \(p\ge3/7\). Even using the *edited* partition only recovers the line
\[
 \frac{1-t}{1+t}\cdot\frac{\mathbb E[X\mid X\le k]}{N},\qquad X\sim\operatorname{Bin}(N,p),
\]
because the two internal Boltzmann weights retain their ratio on each allowed occupancy pattern. This is at most \(k/(Np)\le7/48\) times the original. It is not a denominator artifact, a dark state created by a changed vacuum, or stationary mass. On a shell capturing \(\omega_N\) the original inverse-fifth contribution grows like \(N^4\) while the common-denominator retained contribution vanishes. It is not a counterexample to the cited prior in its actual hypothesis class or an identification with the Wilson scalar trace. It demonstrates why state-norm comparisons on even a growing exact band cannot pay the full same-period source without additional thermal input.

## 3. Manuscript wording and next decision

Classify the band-limited signed imaginary-time comparison as **a direct consequence of prior truncation mathematics**. In Paper I retain the precise potentially distinct native compact \(SU(2)\) isotropic midpoint input: proper-subset low-color exclusion in the actual coupled plaquette law, cost with the original period and partition, and the justified complete bounded signed-word comparison in the stated clearances. The abstract error step, quantum-number tails of other regulators, and prepared-band signed readout are not novelty. No worldwide priority or readiness change. This scope map still pays neither the physically normalized infrared moment nor the mass gap. The next primary question remains the unchanged exact-rest Wilson near-degenerate source; there is no benefit in further refining state-only truncation constants on this branch.

[Exact replay](verify-paper-i-prior-band-semigroup-signed-thermal-2026-12-21.mjs): 7,905 rational binomial, common/edited normalization, occupancy and energy-order assertions. The signed spectral matrix element count and semigroup comparison are proved analytically; this is internal verification, not independent peer review.
