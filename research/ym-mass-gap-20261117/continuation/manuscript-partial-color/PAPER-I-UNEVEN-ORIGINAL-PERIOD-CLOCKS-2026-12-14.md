# Paper I: uneven original-period clocks and the sharp short-leg obstruction

December 14, 2026 UTC · Track B1 · additive proof and attribution audit · exact base fa5879195d3df20d52c1a64fd3765e105fd22178. The frozen manuscript is unchanged.

**Finding.** The genuine compact Wilson proper-color deletion estimate controls signed multitime words at uneven thermal placements without changing the original period or dropping thermal levels. At fixed positive physical imaginary spacings the norm estimate costs \(O(N\delta)\) for bounded real times, not \(O(N^2\delta)\). A leg shorter than one original step instead pays its fractional power of the one-step defect. A geometric-spectrum control shows that the \(O(N)\) coefficient at one time step cannot be made independent of \(N\) using only positivity and hard polar compression. It is a worst-case single-leg norm obstruction, not a counterexample to an actual Wilson stress estimate.

## 1. Exact Wilson input and statement

Use precisely the physical site space of the [compact whole-site theorem](PAPER-I-COMPACT-SITE-DYNAMICS-2026-12-13.md), including the original isotropic Wilson action, compatible finite torus and fixed admissible singly exposed separated proper-cut list. Let \(A=S^*S\) and \(C=S^*(1-P)S\) be its original and edited site transfers at the same reference scale, using the **same** cut at every step. For the compatible even integer clock \(N\ge2\), put \(Z_X=\operatorname{Tr}X^N\) and \(\delta=\|A-C\|_{S_N}/Z_A^{1/N}\). The previously proved repeated Wilson defect gives \(\delta\le b_N(P)\) from equation (1) of that theorem. No cutoff on common thermal energies, comparison at a colder period, or positivity of the edited position kernel enters. Nonzero \(Z_C\) is required; \(N\delta<1\) suffices below.

For finitely many bounded physical site operators \(F_j\), and \(z_j=s_j+i u_j\), \(s_j>0\), \(\sum s_j=N,\ \sum u_j=0\), keep the same operator at each site and define
\[
 W_X=Z_X^{-1}\operatorname{Tr}(X^{z_1}F_1\cdots X^{z_l}F_l).
\]
The complex powers come from the logarithm on the positive support and are zero at the kernel. No pretense that a fractional power is a fraction of the unmodified Wilson **path** or that the complete stress observable is a bounded site operator. With universal numerical constants (including the known Schatten Lipschitz constant), put
\[
 H_N(s,u)=C_0\begin{cases}
 [N(1+|u|)\delta]^s,&0<s<1,\\
 N(1+|u|/s)\delta,&1\le s\le N.
 \end{cases}
\]
Then
\[
 |W_C-W_A|\le \prod_j\|F_j\|\min\{2,\;N\delta+\sum_j \min(2,H_N(s_j,u_j))\}. \tag{1}
\]
For an integer leg \(s_j\) with \(u_j=0\) one can use \(s_j\delta\) instead; the balanced two-source Hilbert–Schmidt comparison retains its better explicit constants. For fixed \(l\), real physical intervals \(|t_j|\le T\), Euclidean intervals \(\tau_j\ge\tau_*>0\), and \(s_j=\tau_j/a,\ u_j=t_j/a,\ N=B/a\), (1) is \(O(l(1+T/\tau_*) B\delta/a)\) times the actual source norms once \(a\le\tau_*\). This does not imply \(B\,b_N(P)/a\to0\) along any prescribed running coupling. The separate physical source prefactor, if present, must be multiplied in before drawing any conclusion.

## 2. Proof with power grouping before interpolation

Scale both \(A,C\) by \(Z_A^{-1/N}\) while proving the leg estimates. Their \(S_N\) norms are then at most one by positive form order and min–max, and the \(S_N\) norm of the difference is \(\delta\). For every integer \(1\le k\le N\), exact noncommuting telescoping and Hölder give \(\|A^k-C^k\|_{N/k}\le k\delta\). For \(k\le N/2\), set \(p=N/k\ge2\). The Lipschitz extension \(f_v(x)=x^{1+iv}\) on \(x>0\), zero on \(x\le0\), has scalar modulus at most \(\sqrt{1+v^2}\); the derivative has that exact magnitude. Use real and imaginary parts in the known Schatten Lipschitz theorem, with \(v=u/k\) and **inputs \(A^k,C^k\)**, not \(A,C\). Caspers et al. give \(C_p\le Cp^2/(p-1)\le2Cp\), so
\[
 \|A^{k+iu}-C^{k+iu}\|_{N/k}\le C N (1+|u|/k)\delta.
\]
For \(N/2<k\le N\), split \(k=k_1+k_2\) into floor and ceiling halves with \(1\le k_r\le N/2\), assign \(u_r=u k_r/k\), and telescope the two complex factors. Hölder uses exactly \(1/(N/k_1)+1/(N/k_2)=k/N\), preserving the same bound up to a factor two. This does **not** invoke Schatten Lipschitz at \(p=1\).

For \(s\notin\mathbb Z\) apply complex interpolation on the strip from \(k=\lfloor s\rfloor\) to \(k+1\) to \(e^{(z-s-iu)^2}(A^z-C^z)\). On each positive-integer edge the Gaussian absorbs the linear deviation in imaginary height, since \(\sup_y(1+|y|)e^{-y^2}<\infty\); for \(s>1\) the two edge integers are at least \(s/2\). Interpolation gives the stated \(N/s\) index. For \(s<1\) use the operator-norm bound two on the zero edge (the phase at zero is set to zero on the kernel) and the \(S_N\) bound on the one edge. Interpolating at \(s\) gives the exponent \(s\) on the one-edge deficit. A rigorous compact-operator version follows by separately truncating the positive spectral decompositions of \(A,C\) in \(S_N\) (include the span of the two finite ranges for interpolation). Positivity **order between the two truncations is not needed** for these lemmas, only their individual \(S_N\) norms and difference norm. The truncated powers converge in \(S_{N/s}\) at each interior point because their tail norms are the true summable \(N\)-power eigenvalue tails. The interpolated estimates thus hold in the full space.

With the original normalization restored each other leg of a telescoping term has norm at most \(Z_A^{s_j/N}\). Hölder for a full word proves the sum divided by \(Z_A\). The unmarked integer telescope gives \(0\le Z_A-Z_C\le N\delta Z_A\); nonnegativity comes from ordered eigenvalues, not ordering of the noncommuting powers. Both normalized individual words have absolute value at most \(\prod_j\|F_j\|\) by Hölder at their own partition. This pays the normalization change with **one** additional \(N\delta\), rather than division by a small approximate partition.

## 3. Two different sharpness tests, neither an actual interacting Wilson construction

**Substep exponent.** Let \(A=\operatorname{diag}(1,x)\), \(C=\operatorname{diag}(1,0)\), exact polar deletion of the second state. Take \(F_1=|2\rangle\langle1|,\ F_2=F_1^*\), with arcs \(s+iu,\ N-s-iu\). \(W_C=0\) and \(|W_A|=x^s/(1+x^N)\), while \(\delta=x/(1+x^N)^{1/N}\). For \(0<s<1\) the quotient by \(\delta^\alpha\) diverges as \(x\downarrow0\) for every \(\alpha>s\). This example concerns the **whole normalized word** and both periods are the same.

**One-step complex leg.** Fix \(q=1/2,\ v=\pi/|\log q|\). Let \(A\) be diagonal on two \(m\)-dimensional blocks with \(x_i=q^{2i}\), \(y_j=q^{2j+1}\), \(0\le i,j<m\). Then \(x_i^{iv}=1,\ y_j^{iv}=-1\). Define \(D_{ij}=1/(j-i+1/2)\); \(\|D\|\le\pi\) because this Toeplitz block (up to transpose) is a compression of multiplication by \(i\pi e^{-i\theta/2}\) on \(L^2([0,2\pi],d\theta/(2\pi))\). Indeed its Fourier coefficient at \(k\) is \(1/(k+1/2)\). Therefore \(H=\left[\begin{smallmatrix}\pi I&D\\D^*&\pi I\end{smallmatrix}\right]\) obeys \(0\le H\le2\pi I\). For sufficiently small \(\epsilon>0\), \(C_\epsilon=A-\epsilon H\) is positive. All spectra for this derivative stay strictly positive at fixed \(m\), so differentiating by the holomorphic resolvent formula at \(\epsilon=0\) gives the ordinary divided-difference multiplier. On the off-diagonal block, up to a common sign from the direction \(-H\), its entries are
\[
 \frac{x_i+y_j}{x_i-y_j}\,\frac{1}{j-i+1/2}\ \ge\ \frac{1}{|j-i+1/2|}.
\]
Test on the two normalized constant vectors. The upper half of the diagonals alone gives a lower bound \(\tfrac12\sum_{k=0}^{\lfloor m/2\rfloor}1/(k+1/2)\ge\tfrac12\log(m/2+1)\) for the operator norm. The \(S_N\) norm is at least the operator norm and \(\|H\|_{S_N}\le2\pi(2m)^{1/N}\). Take \(m=2^N\), then let \(\epsilon\) tend to zero for each \(N\). The ratio \(\|A^{1+iv}-C_\epsilon^{1+iv}\|_{S_N}/\|A-C_\epsilon\|_{S_N}\) is bounded below by \(cN\) for sufficiently small positive \(\epsilon\). No uniform lower bound on \(\epsilon\) is asserted.

The same obstruction occurs for genuine **hard polar form** rather than just a positive order perturbation. For fixed \(N,\epsilon\), let \(E=\epsilon A^{-1/2}H A^{-1/2}\in[0,I]\), and on a second copy dilate it to the orthogonal projector
\[
 P_E=\begin{pmatrix}E&\sqrt{E(I-E)}\\\sqrt{E(I-E)}&I-E\end{pmatrix}.
\]
With \(A_\eta=A\oplus\eta I,\ \eta>0\), the actual hard edited \(A_\eta^{1/2}(I-P_E)A_\eta^{1/2}\) tends to \(C_\epsilon\oplus0\) as \(\eta\downarrow0\). The function \(x^{1+iv}\) is continuous at zero; finite-dimensional functional calculus and Schatten norms pass to that limit. Thus positive injective original transfer plus an exact hard projection does not remove the \(N\) obstruction in the single-leg Schatten estimate. **This is not an estimate from below on (1)**: the other thermal legs may suppress the critical directions. The honest route to improving that coefficient for native sources is to use their joint structure and thermal propagation, not invoke hard deletion alone.

## 4. Attribution and scope

- [Caspers–Montgomery-Smith–Potapov–Sukochev, Theorem 5.2 (5.11)](https://arxiv.org/pdf/1209.3948#page=16) gives the sharp **class-wide** \(p^2/(p-1)\) Lipschitz coefficient. [Potapov–Sukochev, Theorem 1 (1)](https://arxiv.org/pdf/0904.4095#page=2) gives the Lipschitz class result; [Aleksandrov–Peller, Theorem 5.8](https://arxiv.org/pdf/0908.3623#page=21) gives the generic fractional Schatten exponent for a Hölder function. [Calderón's strip method](https://doi.org/10.4064/sm-24-2-113-190) is classical. None is a Wilson defect estimate. The upper functional-calculus deductions here are an application, not a new operator Lipschitz or interpolation theorem. The lower is a direct specialization for this one complex power, positive order and a hard dilation, not a claim of historical priority for triangular Toeplitz multipliers.
- [Draper–Gupta, §3.2 Eqs. (47c)–(48) and §3.3](https://arxiv.org/html/2610.23681v1#S3.SS2) constructs and measures split-seam representation and site-singlet occupations. It does not supply the repeated original-period Schatten norm of this interacting proper-color defect. Conversely (1) assumes that prior Wilson-specific input and does not compute their anisotropic occupations or extrapolate to the KS ground state. The [earlier balanced homogeneous comparison](PAPER-I-HOMOGENEOUS-THERMAL-FREQUENCY-2026-12-13.md) remains sharper at equal half-circle placements. The new point is the range of unequal complex clocks, exact fixed-period norm budget and explicit failure at short placements, not a new signed Wilson path or a replacement for the main Paper I theorem.
- The bounded observable, source-free defect and vacuum-independent physical frequency are kept distinct. The hard-dilation control allows arbitrarily small original eigenvalues (high energies); vector narrowing, arbitrary positive weighting, and a scalar mass-gap claim are not licensed. The results are compatible with gapless comparators and neither eliminate hidden states nor bound the unchanged low-energy source. The normalized complete stress still needs a source-specific, quantitatively paid bound on both hot legs in the actual joint insertion. Paper readiness stays B; no external referee, published theorem or priority claim.

Exact arithmetic fixture: [verify-paper-i-uneven-clock-obstructions-2026-12-14.mjs](verify-paper-i-uneven-clock-obstructions-2026-12-14.mjs). The verification checks 9542 actual geometric divided-difference inequalities, 16 exact harmonic-sum identities/bounds, 25200 integer/interpolation allocations, and 180 scalar hard-cut normalization cases. The operator estimates are analytical, not inferred from the fixture.
