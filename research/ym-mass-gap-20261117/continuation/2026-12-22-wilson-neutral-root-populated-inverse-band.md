# A populated neutral Wilson band pays an order-one dissipative inverse-fifth debit

December 22 UTC · A2/D1 · actual finite periodic Gauss Hamiltonian of compact SU(2), electric units after the ordered-time limit. All original Wilson plaquettes and the original signed spatially normalized source remain present. Fix the box and a sufficiently high finite carrier \(n\), then \(g\to0\), at a fixed positive inverse temperature \(T\). This is **not** an isotropic continuum or a uniform large-volume statement.

**Result.** Let \(E=8n(n+2)\), \(D=n+1\), \(N\) be the spatial site count, \(Z_T(g)\) the full physical partition function and \(p_E=e^{-TE}/Z_T(0)\). For fixed \(D,N\), select the actual nearby absolute-energy windows of the root quadratic splitting and retain the full spectral blocks between different such windows. For some \(0<a_D'<b_*\), with \(b_*\) absolute and \(a_D'\ge cD^{-2}\), this part of the original source has forward mass at least \(c p_E D^{-9}|g|^8\). Thus its positive-frequency forward inverse fifth diverges at least as \(c p_E D^{-9}|g|^{-2}\), whereas its dissipative inverse fifth has a positive lower limit at least \(c T p_E D^{-9}\). The constants c in these lower bounds may be chosen absolute; how small g must be depends on the box, n and T. There is **no** claim that the full dissipative rectangle is bounded above. The factor \(p_E\) is explicit and can be tiny. This converts the [nonzero signed root-window witness](2026-12-22-wilson-neutral-root-true-signed-transition.md) into a quantitative Gibbs-weighted spectral result.

## 1. Lower bound the combined off-diagonal root matrix elements

Use the exact crossed-basis operator \(X\), with \(x_l=l(l+1)\), and \(Y\) from the established [six-operator reduction](2026-12-22-wilson-neutral-root-quartic-casimir.md). Write \(F=bX+aY\), with \(b=b_D, a=a_D\). In the real crossed basis,
\[
 Y_{ll}=2j(j+1)-x_l/2,\qquad
 |Y_{l-1,l}|=\frac{l(D^2-l^2)}{2\sqrt{4l^2-1}},\qquad j=n/2 .
\]
For the diagonal, exchanging the two factors of the complementary crossed pair acts by a phase on each l and interchanges the two other pair Casimirs; their sum is \(4j(j+1)-X\). To derive the off-diagonal modulus, let \(T_l\) be the sum of squared Hilbert–Schmidt norms of the three components of one leg spin from total pair spin \(l\) to \(l-1\). Its internal compression is half the total pair spin, by exchange symmetry. The tensor rank-one rule and the leg Casimir therefore give
\[
 T_l+T_{l+1}=(2l+1)\big(j(j+1)-l(l+1)/4\big),\quad T_0=0,
 \qquad T_l=l(D^2-l^2)/4 .
\]
The singlet contraction of the two equal-pair rank-one tensors has modulus \(T_l/\sqrt{(2l-1)(2l+1)}\): in their paired singlets identify the two spin spaces by antiunitary spin reversal, under which the spin components change sign, leaving the Hilbert–Schmidt pairing divided by the two singlet norms. The scalar term in Y does not contribute and the two-leg dot product is multiplied by two, proving the formula. In particular both adjacent factors of Y have magnitude \(\asymp D^2\) uniformly in closed bulk intervals away from the ends.

Let \(B=dI+uX+vY+\alpha X^2+\gamma(XY+YX)+\eta Y^2\). Set \(C=[X,Y]\), \(s=b\gamma-a\alpha\) and \(t=b\eta-a\gamma\). The commutator is
\[
  [F,B]=(b v-a u)C+s\{X,C\}+t\{Y,C\},\qquad
  a s+b t=b^2\eta-a^2\alpha.
\]
The pure coefficients just computed satisfy \(\eta=O(D^{-10})\) and \(\alpha\ge cD^{-4}\) at high D; so \(|a s+b t|\ge cD^{-12}\). This is a signed difference of actual Wilson coefficients, not an absolute count of paths.

The second superdiagonal of this commutator is exactly \(t(x_l-x_{l+2})Y_{l,l+1}Y_{l+1,l+2}\); in a bulk interval of \(\asymp D\) indices it proves \(\|[F,B]\|_2\ge cD^{11/2}|t|\), where subscript 2 denotes Hilbert–Schmidt norm. The first is
\[
 (x_l-x_{l+1})Y_{l,l+1}
 \big[bv-au+4j(j+1)t+(s-t/2)(x_l+x_{l+1})\big].
\]
Pair indices in \([D/4,D/3]\) with indices in \([2D/3,3D/4]\). The arguments \(x_l+x_{l+1}\) differ by at least \(cD^2\); the \(\asymp D\) disjoint pairs give a squared residual at least \(cD^5|s-t/2|^2\) inside the brackets, independent of the unknown affine intercept. As the squared prefactors are \(\ge cD^6\), the first band pays \(cD^{11/2}|s-t/2|\). Together these estimates and \(|a|+|b|\le C D^{-2}\) imply
\[
 \|[F,B]\|_2\ \ge\ cD^{11/2}(|s|+|t|)\ \ge\ c D^{-9/2}.
\]
The F eigenvalue range is bounded by an absolute constant, so for the actual quadratic eigenvectors
\[
                 \sum_{\lambda_i<\lambda_j}|u_i^*Bu_j|^2\ \ge\ cD^{-9}.
\]
This does not assume that a particular neighboring pair is bright.

## 2. Restore translated roots, true energy, and the full spectral counting

For every translation \(x\) of the two-square configuration, the bare root subspaces \(W_x\) are mutually orthogonal: the degree-four root uniquely determines the active-label support. The original full Hamiltonian is translation invariant and all these subspaces have the same quadratic splitting. Each compressed root eigenvector \(v_{x,l}(g)=u_{x,l}+O_{N,n}(g^2)\) has \(O_{N,n}(g^6)\) residual in the full continued electric cluster by the [original five-hit rigidity and even symmetry](2026-12-22-wilson-marked-neutral-frequency.md). Use the same disjoint true windows \(\mathcal I_l(g)\) of width order \(g^2\) for every translation, centered at the equal translated eigenvalue expansions. The distance between positive ordered windows lies in \([a_D'g^2,b_*g^2]\) by the [actual quadratic eigenvalues](2026-12-22-wilson-neutral-root-quadratic-spectrum.md). Projection onto each corresponding full spectral window changes the vector by \(O_{N,n}(g^4)\). In each window orthonormalize the N projected vectors by multiplying their column map by the inverse square root of its Gram matrix \(I+O_{N,n}(g^4)\). This changes every vector again by \(O_{N,n}(g^4)\), since the box, rank and label are fixed before g tends to zero.

Let \(S=(gV-K)/\sqrt N\) be the original source and subtract the same affine function of the exact Hamiltonian as in the [true window comparison](2026-12-22-wilson-neutral-root-stress-channel-tail.md). The subtraction is invisible between disjoint full energy windows. The resulting operator restricted to the full continued shell is \(O_{N,n}(g)\), so those \(O_{N,n}(g^4)\) packet corrections contribute only \(O_{N,n}(g^5)\). The same-translation entry between different windows is \(4g^4 u_l^* B u_{l'}/\sqrt N+O_{N,n}(g^5)\). Summing positive ordered squared entries over the same translations gives a lower bound for the entire unmarked Hilbert–Schmidt rectangle by Bessel's inequality. All other exact eigenvectors are still included in the rectangle; no destructive interference with an omitted source term is invoked. The N translations cancel the normalization denominator in the **leading** sum:
\[
 \liminf_{g\to0} |g|^{-8}
 \sum_{\mathcal I_l<\mathcal I_{l'}}\|P_l(g) S P_{l'}(g)\|_2^2
 \ \ge\ 16\sum_{\lambda_l<\lambda_{l'}}|u_l^* B u_{l'}|^2
 \ \ge\ cD^{-9}.
\]
No boundary truncation, bare-shell substitution inside the spectral rectangles, or extensive assumption on \(Z_T\) is used. Orthogonalization is only for this lower bound and does not change the actual Gibbs measure.

## 3. Read the forward and dissipative weights separately

For each exact eigenpair \(i,j\) in these rectangles with \(\omega=E_j-E_i>0\), \(p_i=e^{-TE_i}/Z_T(g)\) tends to \(p_E\) uniformly over the selected finite continued shell. Bounded perturbation and the finite electric heat trace give continuity of \(Z_T(g)\) by min-max comparison. For small g, \(p_i-p_j=p_i(1-e^{-T\omega})\ge (T\omega/2)p_i\). These are the elementary forward and dissipative spectral conventions in [Kubo's original response treatment](https://staff.ulsu.ru/moliver/ref/kubo/kubo57.pdf#page=14); the two inverse moments are not interchangeable.

The rectangle bound gives the forward mass, the factor \(\omega^{-5}\ge b_*^{-5}|g|^{-10}\) yields the forward divergence, and \((p_i-p_j)\omega^{-5}\ge (T/2)p_i b_*^{-4}|g|^{-8}\) gives the stated positive dissipative debit. The bound is compatible with an ordinary **vacuum** gap at this fixed finite box: the electric vacuum is the unique constant state and the first positive kinetic energy is separated; bounded perturbation retains a gap for sufficiently small g. These are thermally populated transitions within a high absolute-energy cluster, not vacuum excitations approaching zero. In particular a universal estimate forcing the dissipative weight of every such shrinking band to vanish at fixed T is false for this original finite-regulator source, even after using all N translated placements. Taking T to infinity, joint volume scaling, comparison to the specified isotropic physical trace, and suppression of the complete infrared tail are different tasks. The Boltzmann factor in the lower bound is the precise obstacle to a direct claim in those regimes.

[Exact structural replay](verify-wilson-neutral-root-populated-inverse-band-2026-12-22.mjs) checks the reduced-spin trace recurrence, commutator bands and intercept-independent bulk-debit mechanism independently of Wilson amplitude signs. This is an internal calculation, not external review. The next physically relevant question is whether actual cooling/population estimates remove the neutral debit in the required limiting order, or whether other genuinely populated low-energy sectors survive; no new finite-label selection refinement is needed for this channel.
