# Paper I: original Wilson normalization paid by fundamental SU(2) transfer order

December 13, 2026 UTC · additive independent internal Track B1 review · exact base 1a16699a9eea55d3d9fa04e9ce5bdfd80ee6ad3c. The frozen manuscript is unchanged.

**Result.** For the fundamental SU(2) Wilson action on a nonaliasing periodic rectangular lattice, the normalized exponential cost of an arbitrary small collection of actual plaquette weakenings is bounded, with the original partition, by an explicit product over just the affected plaquettes. The underlying coupling may depend on orientation, but not on space or time within an orientation. This removes the finite-size factor \(H=1+\log(2+\beta)/V\) from the exposed-witness normalization in the existing **isotropic fundamental SU(2)** signed-path theorem, and from its original-period unmarked upper under the established witness assumptions. No pressure estimate, transfer-root kernel positivity, or reflection tiling is used for the new normalization. No arbitrary group's \(H\) is silently removed.

## 1. The one-link comparison, including the exact constant

Let \(v(g)=1-\tfrac12\operatorname{tr}g\), \(k_b(g)=\exp[-b v(g)]\), and \(K_b\) be convolution with \(k_b\) on probability Haar. For highest weight \(n\ge0\), integrate the Weyl character \(\sin((n+1)\theta)/\sin\theta\) with Haar class density \(2\sin^2\theta/\pi\). The eigenvalue on a physical representation link is
\[
 \lambda_n(b)=\frac{e^{-b}}{n+1}\{I_n(b)-I_{n+2}(b)\}
             =\frac{2e^{-b}}{b}I_{n+1}(b)>0.
\]
The dimension division in a convolution eigenvalue is essential. The identity follows by sine multiplication and the [DLMF modified Bessel recurrences](https://dlmf.nist.gov/10.29). For nonnegative integer \(\nu\), \(r_\nu=I_{\nu+1}/I_\nu\) satisfies \(r_\nu'=1-r_\nu^2-(2\nu+1)r_\nu/b\). The positive zero of this right side as a function of \(r\) is strictly increasing in \(b\). The ratio starts below that root by the small-\(b\) series \(r_\nu\sim b/(2\nu+2)\), and cannot first touch it from below, since its own derivative at a contact is zero but the root has strictly positive derivative. Thus \(I_{n+1}/I_1\) is nondecreasing, as a product of the unit ratios. Consequently for \(0<b'\le b\), \(\lambda_n(b')/\lambda_n(b)\le\lambda_0(b')/\lambda_0(b)\) simultaneously over all representations.

The last ratio even has constant one:
\[
 b^{3/2}\lambda_0(b)=\frac2\pi\int_0^{2b}e^{-y}\sqrt{y}\sqrt{2-y/b}\,dy
\]
is increasing in \(b\) by pointwise positivity of the integrand extended by zero. Here \(y=b(1-\cos\theta)\) is the actual action variable. Therefore
\[
        0\le K_{b'}\le (b/b')^{3/2}K_b                                  \tag{1}
\]
in operator order. Both (1) and the stronger version with \(\lambda_0(b')/\lambda_0(b)\) retain the original unnormalized Wilson kernel. This is not pointwise domination of position kernels with the same constant. In particular dividing each kernel by its own \(\lambda_0\) before inserting it in the lattice partition would erase the very cost that needs to be paid.

## 2. An arbitrary batch of weakened plaquettes, with the full original Gauss trace

First weaken only plaquettes containing one chosen coordinate direction \(\mu\), use it as time, and leave every spatial coefficient in that orientation unchanged. The unmarked transfer is the **same** positive \(T=M K M\) at every original time step, because the coupling of each plaquette depends only on its orientation. The orientation weights need not all be equal. Place any finite collection of temporal face weakenings \(b'_p=(1-\epsilon_p)b_p\), at arbitrary locations and steps; \(0\le\epsilon_p<1\). At each step its modified convolution \(\widetilde K_t\) is the tensor product of commuting-by-link positive central convolutions. Formula (1) on each affected link gives \(\widetilde K_t\le d_t K\), \(d_t=\prod_{p\text{ altered at }t}(1-\epsilon_p)^{-3/2}\). They commute with gauge averaging even when only one link coefficient is changed. Thus \(0\le\widetilde T_t=M\widetilde K_t M\le d_t T\) on the same Gauss subspace. The exact trace representation uses temporal links by ordinary periodic gauge closure; the Gauss projection does not select only some singlets.

At original integer length \(N_\mu\), use min–max on each **separate positive sandwich**, then the \(N_\mu\)-factor Schatten Hölder inequality. With probability Haar partition functions this gives
\[
 \frac{\widetilde Z}{Z}
 =\frac{\operatorname{Tr}(\widetilde T_1\cdots\widetilde T_{N_\mu})}{\operatorname{Tr}T^{N_\mu}}
 \le\frac{\prod_t\|\widetilde T_t\|_{N_\mu}}{\operatorname{Tr}T^{N_\mu}}
 \le\prod_p(1-\epsilon_p)^{-3/2}.                                    \tag{2}
\]
The left side is nonnegative as a literal Wilson path integral. It is important **not** to assert that the heterogeneous cyclic word itself is ordered term by term. Real-time proper-color dynamics are not part of (2).

For an arbitrary collection, assign each altered unoriented plaquette to one of its two coordinate directions. For example choose the smaller direction in four dimensions, so at most three classes are nonempty. Let \(L\) denote their number, with the empty list handled by identity. Apply scalar Hölder with exponent \(L\) to the positive action factors under the unchanged original Wilson measure. Within a class choose its own time direction and apply (2), with the local weakening replaced by \(L\epsilon_p\). For \(L\epsilon_p<1\),
\[
 \boxed{\ \mathbb E_b\exp\!\big[\sum_p\epsilon_p b_p v(U_p)\big]
       \le\prod_p(1-L\epsilon_p)^{-3/(2L)}.\ }                       \tag{3}
\]
Changing the coordinate used to express the transfer never changes the partition, action, torus lengths or integration law. An alternative equivalent stepwise bound uses the exact \(\lambda_0\) ratio. For a single face, differentiation at zero proves \(b_p\mathbb E v(U_p)\le 3/2\), uniformly in the periodic volume and all other orientation couplings. Thus along a homogeneous coupling ray \(Z(b/2)/Z(b)\le 2^{3|P|/2}\) by integration, also with no finite-size logarithm. This last consequence is weaker than (3), which prices only the altered plaquettes. The proof does not apply unchanged to an input spatial action varying with time, when the reference step in (2) itself varies.

## 3. Re-audit the exposed witness rather than assuming its marked extension

Use the original [literal Wilson cube and contraction proof](PAPER-I-ROOT-FREE-UNEQUAL-COMPACT-SEAMS-2026-12-12.md#2-audit-and-reconstruct-the-genuine-wilson-input-at-every-step). The six-face triangle uses the unchanged upper and lower spatial squares and four temporal faces, with exactly one uncompensated edited end. The chord comparison pays \(v\)-cost at least \(L(h)^2/12\) in each witness. Choose a fixed per-occurrence fractional debit \(\epsilon<1/12\) on an isotropic action. In a repeated list at most two occurrences charge a shared original spatial face; \(L\le3\) in (3), so the aggregate fractional charge still satisfies \(L\epsilon_p<1/2\). Also the total charge counts at most six faces per hit, with multiplicity. Using \(-\log(1-x)\le2x\) for \(x\le1/2\), the corresponding \(\log(\widetilde Z/Z)\le C N m_t\) for a fixed list of \(m_t\) hits repeated through the original period, with \(C\) independent of volume and coupling. No half-coupling partition estimate or fractional moment weakening \(1/H\) is needed.

For different actual lists \(t\), the altered Wilson step without the physical mark is \(R_{\epsilon,t}^*\Pi U_t(h)\Pi R_{\epsilon,t}\), as in the original compact proof. The same weakened multiplier occurs at both ends of that step because both spatial faces are the same spatial square at consecutive time slices; between steps a shared face is still charged twice. Central link convolution commutes with either left or right endpoint action. The middle operator is a contraction, regardless of whether the unprojected partial rotation preserves physical Gauss states. At fixed \(h\) the Schatten ideal estimate bounds the unmarked twisted integral by \(\prod_t\|R_{\epsilon,t}R_{\epsilon,t}^*\|_{N}\). Each factor's \(N\)th power is the actual *positively weakened, unrotated* repeated-list partition just paid. Haar integration of the witness chord then gives, for \(m=\sum m_t\),
\[
        Z^{-1}\int W(U;h)\,dU\,dh\le C^m b^{-3m/2}.                  \tag{4}
\]
Apply the already verified conditional Fourier argument to the **same original unedited-field mark** \(F(U)\), not to the factors of the transfer after marking. Thus on the fundamental SU(2) scope the consolidated signed bound is
\[
 |{\cal I}_J(F)|\le \|F\|_\infty\, C^m\prod_{j\in J}\min\{1,D(r_j)b^{-3/2}\}.
\]
The analogous factorial large-color estimate holds with its existing conditional factor and with no \(H\) penalty. The original unmarked upper uses the same fixed-cost repeated-list argument and positive whole-step saturation. The separately proved lower regimes and the arbitrary twist-dependent signed-mark obstruction are not expanded. This says nothing about a physically renormalized \(F\) with unbounded sup norm, negative mark denominator, unguarded site operator or common continuum gap. The normalization itself needs no compatible chessboard tiling, but retains a legal periodic transfer and the actual separate witness geometry when invoked in (4).

## 4. Scope, primary references and checks

[Oeckl–Pfeiffer, §2–3](https://arxiv.org/pdf/hep-th/0008095#page=6) give character expansion and gauge contractions. The scalar Bessel identities and ratio analysis are classical; the short Riccati argument is provided to make (1) auditable without importing a claim about all compact groups. [Faria da Veiga–O'Carroll, Theorem 1 (71)–(72), Theorem 2 (77)–(78)](https://arxiv.org/pdf/2205.07376#page=28) provide factorized free/periodic stability, and their scaled-field generating method supplies useful precedent. Those assumptions/conclusions are not the exact affected-face control (3). Compared with [Biskup–Chayes–Starr Theorem 2.4](https://arxiv.org/pdf/math-ph/0509017#page=9), (3) requires no dissemination and pays original SU(2) energy insertions, but relies on this representation-specific transfer order. Neither source certifies new priority; the correct classification is a nontrivial normalization refinement with priority unresolved. The analytic shift/character method and its classical attribution remain independent.

An Abelian check matters: on the circle the analogous monotone normalized Bessel ratios still apply and the same approach pays the appropriate order of the moment up to a constant. The **exact** constant-one dimension exponent in (1) is not generic: the circle weight in the analogous gamma integral has \((2-v)^{-1/2}\), and, e.g., the \(\lambda_0\) ratio at 5 vs. 10 exceeds \(\sqrt2\). This is a genuine restriction, not evidence of non-Abelian mass generation. The [internal Bessel and transfer controls](verify-paper-i-su2-transfer-normalization-2026-12-13.mjs) cover all-order monotonicity numerically, direct Haar integration, 2D actual torus full character sums, and the circle/excess-scope contrast. The proof pays original Wilson normalization, not long-distance normalized stress, the inverse-5/2 moment, any common positive spectral gap, or external scientific priority. Readiness B remains.
