# Two local packet responses recover the exact Wilson momentum test

December 18, 2026 UTC · Track A D1 · finite-mesh Hamiltonian measurement result. Not an infrared-decay result.

**Result.** At the same fixed cell coupling, volume and Gibbs period as the actual [Wilson finite-ball estimator](2026-12-15-wilson-finite-ball-magnetic-shell.md), the exact momentum test is recovered, up to its exponentially small commutator-cone tail, by one calibrated **signed difference of two nonnegative spectral readouts** of normalized finite-support magnetic packets. No spectral subspace or common thermal energy is stopped. At rest this measures the complete signed cell with an exact factor four. Relative to the original full-state dynamics the two readings are positive; a finite-region dynamical implementation has a controlled absolute error and need not preserve separate positivity. A single positive normalized finite packet cannot do the same exact near-separation matching. This extends the previous site-by-site locality result to an explicit bounded-gain two-reading measurement, not a new estimate on the magnitude of the original signal.

## 1. Setup and translation covariance

Use exactly \(\mathcal H=D+M\) and the actual gauge-invariant, translation- and inversion-invariant Gibbs state after the ordered Hamiltonian-time limit on a spatial torus, with fixed \(b\). Let \(A_x=M_x\) be the bounded magnetic cell. Work in the upstairs link space for spatial restriction, with the unchanged Gauss Gibbs state embedded in it. For any coefficient vector \(h=(h_x)\), put \(A(h)=\sum_x h_x A_x\) and let \(Q(h)\) be half the odd compact-time test of the retarded pairing of \(A(h)^*\) and \(A(h)\) as in Eq. (2) of the finite-ball note. Its physical spectral expression is half the sum of the two positive-frequency measures for \(h\) and \(\bar h\) integrated against the nonnegative test \(h_\eta(\omega)\). It is nonnegative by stationarity and the KMS sign. Under inversion, for the real even profiles below both terms coincide; for the lower-bound assertion one may instead keep their symmetrization explicitly. The test annulus \([\eta,2\eta]\) is majorized by \(\cos^{-2}(1/2)\) times the test response; no assertion is made for a sharp annular projector by itself.

Translation invariance writes \(Q(h)=\sum_z K_\eta(z)\sum_x\overline h_x h_{x+z}\). Here \(K_\eta\) is the original integrated single-anchor commutator kernel. It is real and even: \(A_x,\alpha_t(A_y)\) are Hermitian, the commutator has imaginary expectation, the odd kernel can be taken purely imaginary with the common sign convention, and spatial inversion makes \(z\mapsto -z\) even. With \(W_\eta(k)=\sum_z e^{ikz}K_\eta(z)\), this is exactly the positive test at the torus character \(k\), not a momentum average from a single positive wavepacket. Use a torus large enough that all stencils and balls mentioned below fit without wrapping; all constants are independent of the remaining volume.

## 2. Two calibrations with exactly flat retained coefficients

Use cubic link-cell coordinates and an integer \(\ell^\infty\) cutoff \(R\ge1\); a fixed norm conversion in existing locality constants permits this metric. Put \(B=[-L,L]^3\), \(C=[-L-R,L+R]^3\), \(a=|B|,\ c=|C|\), and
\[
 f=a^{-1/2}{\bf1}_B,\quad g=a^{-1/2}{\bf1}_C,\quad
 x=\sqrt{c/a}>1,\quad F=\sqrt{x}\,f,\quad G=g/\sqrt{x}.
\]
Then \(\|F\|_2^2=\|G\|_2^2=x,\ (F,G)=1\), and \(\sum_y F_yG_{y+z}=1\) for all \(\|z\|_\infty\le R\). The same holds with \(z\) reflected. At any allowed \(k\) write \(u_\pm(y)=e^{iky}(F_y\pm G_y)/\sqrt{2x\pm2}\), so both are normalized. Hermitian polarization gives
\[
 {\cal P}_R(k)=\frac{x+1}2 Q(u_+)-\frac{x-1}2 Q(u_-)
 =\sum_z e^{ikz}K_\eta(z)\, b_R(z),
\quad
 b_R(z)=\frac1{2a}\sum_{y\in B}
   [{\bf1}_C(y+z)+{\bf1}_C(y-z)] .
\]
Thus \(0\le b_R\le1\), support radius \(2L+R\), and \(b_R=1\) throughout the retained cube. Take \(L=R\), yielding \(x=((4R+1)/(2R+1))^{3/2}<2^{3/2}\). There is no factor depending on the full lattice volume, the spectral degeneracy or the number of hot initial states. The coefficients sum to one, with total absolute gain \(x\). These are the positive and negative eigenvalues, respectively \((x+1)/2\) and \(-(x-1)/2\), of the rank-two symmetrized outer product of \(f,g\); the trace norm is the minimum gain for decomposing **that rank-two operator** into positive normalized readings. This does not claim global optimality over all flat-top constructions.

The already-established commutator tail gives
\[
 |W_\eta(k)-{\cal P}_R(k)|
 \le \sum_{\|z\|_\infty>R}|K_\eta(z)|
 \le C_{b,m}(1+R)^2 e^{-\alpha(R-v_b/(2\eta))}.
\]
This estimate compares full filtered readings, **not** a selected hard-only contribution or a sharp shell cut. At rest \(S(0)=\mathcal H/\sqrt{|\Lambda|}-2M(0)\) for the complete normalized signed lattice cell. The Hamiltonian has no nonzero-frequency entries and the odd window kills the exact zero-frequency block. Thus \(\int h_\eta\,d\mu_{S,0}^c=4W_\eta(0)\), at every finite torus and original Gibbs period, including all common energies. There is no assertion of equality of \(S(k)\) and \(-2M(k)\) for moving \(k\), or of identification with the frozen physically renormalized stress.

## 3. Evaluate on one finite region without asserting small thermal heat

Both packet stencils fit in \(C\) plus a one-cell collar. Pad this cube by an additional \(2R\) and restrict the **actual full** Gibbs density matrix there. Use the gauge-invariant Hamiltonian with the bounded face interactions that fit in the padded region and unchanged on-link generators. For each individual evolved \(A_y\) in the packet, the two evolutions differ in norm by \(C_b e^{-\alpha(2R-v_b|t|)}\) after absorbing surface-polynomial factors into slightly weaker locality constants. The standard input is the bounded-interaction comparison with arbitrary on-site evolutions of [Nachtergaele, Sims and Young](https://arxiv.org/abs/1810.02428); this is the same input already paid for magnetic \(A_y\) in the finite-ball estimate. A normalized packet supported in \(C\) has \(\ell^1\) norm at most \(c^{1/2}\), so the additional two-reading discrepancy is at most
\[
 C_{b,m}\,x(1+R)^3 e^{-\alpha(2R-v_b/(2\eta))}.
\]
The positivity assertion applies before this controlled replacement: the actual marginal need not be stationary under the truncated Hamiltonian. Nor may it be replaced by a standalone small-box Gibbs state. The final estimator uses that actual marginal and bounded time data. From \(R=\lceil v_b/(2\eta)+\gamma\log(1/\eta)\rceil+O(1)\) the entire implementation error is dyadically summable against an inverse fifth at fixed \(b\) by taking \(\gamma\) sufficiently large, and likewise for forward weights after paying the additional fixed-period factor \(1/(1-e^{-\mathcal B\eta})\). Source normalization, volume and weak-coupling/physical-scale estimates are still required in the actual order of limits.

## 4. Why a signed difference matters; limitations

For a single finite-support normalized shape \(h\), the real autocorrelation at a nonzero shift \(z\) satisfies \(1-\operatorname{Re}(h,T_zh)=\|h-T_zh\|_2^2/2>0\) on the infinite lattice. A convex mixture has the same strict defect. A useful quantitative test holds for all shapes supported in a cube \([-S,S]^3\): at shift \(R e_1\), decompose each line into chains modulo \(R\), of length at most \(q=\lfloor 2S/R\rfloor+1\). Compression of \((T+T^*)/2\) is the tridiagonal path matrix with spectral radius \(\cos(\pi/(q+1))\), by the sine eigenvectors. Hence any signed normalized mixture with weight sum one and exact plateau at this shift needs total absolute coefficient at least \(\sec(\pi/(q+1))\), or is impossible if that cosine is zero. Removing the character from the weights gives the same statement at a moving momentum. This confirms the needed sign tradeoff without relying on Maxwell. It does not show every failure to match real-space coefficients produces excessive spectral error in every state.

Known flat-top lag windows predate this study; cf. [Politis and Romano's original trapezoidal-lag construction](https://doi.org/10.1111/j.1467-9892.1995.tb00223.x). The result here is the two normalized readings, their positive Wilson test, and precise actual-dynamics rest implementation; no mathematical priority claim is made for flat-tops. The [hard Maxwell packet leakage](2026-12-18-maxwell-hard-thermal-window.md) on individual positive smooth packets is not a counterexample: the calibrated difference can cancel phase-dependent leakage, and only the full finite-time-filtered difference is bounded here. It cannot cancel genuine exact-rest Maxwell pair creation. The massive thermal control can have real moving low frequencies without a vacuum problem. The two-reading protocol retains hidden and surviving neutral Wilson states as well as exterior information; it proves neither smallness of the actual difference nor control of either exterior term.

**Next decisive use:** seek a Wilson-specific upper bound on the calibrated **difference** on the actual marginal (or exact-rest shell), not separate bound by the sum of its two positive inputs. Without that physics there is still no interacting inverse-fifth, inverse-\(5/2\) stress moment, or common physical spectral threshold.
