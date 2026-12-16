# High-electric obstruction to moving a Wilson mark in imaginary time

December 16 UTC · Track A C/D1 · base 68e377cb546768c5b4b3b4f857f89cc32f126219. Actual compact SU(2) elementary Wilson plaquette and untruncated link Hilbert space at fixed spatial regulator. This is a countertest to a local operator-norm step in a thermal contour argument, not an assertion of infrared spectral weight.

**Result.** Let \(w_p=\chi_1(U_p)/2\) be the fundamental normalized Wilson face, \(K_\ell(t)=t(t+2)/2\), and \(K=\sum_\ell K_\ell\). For \(a>0\), the formally local \(e^{aK}w_p e^{-aK}\) has no bounded extension even on physical Gauss singlets. Adding a positive heat debit \(\delta\le a\) on the incoming side gives a bounded map, but
\[
 \frac12 e^{2a^2/\delta+2a+3\delta/2}
 \ \le\ \|e^{aK}w_p e^{-(a+\delta)K}\|_{\rm phys}
 \ \le\ 16 e^{2a^2/\delta+2a+2\delta}.
 \tag{1}
\]
Moreover for **every** \(a,s,t>0\) the vacuum of the actual single-face Hamiltonian \(H_p=K-sw_p\) satisfies
\[
 e^{-tH_p}\Omega\notin \operatorname{Dom}(e^{aK}).
 \tag{2}
\]
The same failure holds after a finite magnetic kick \(e^{s w_p}\). Thus replacing a whole dressed thermal contour by operator-norm imaginary-time shifts with infinitesimal bare heat slack is already false for a single compact face. The positive thermal **trace**, with its two endpoint heat factors, is a different question.

## 1. Single face, exact Hilbert space and difference cost

Let \(\phi_n=\chi_n(U_p)\) for \(n=0,1,\ldots\), with all other links in the constant state. These are orthonormal actual Gauss singlets: the product of four independent Haar variables has Haar distribution, and each loop character is gauge invariant. Every occupied edge carries \(n\), so \(K\phi_n=2n(n+2)\phi_n\). The exact SU(2) character rule makes \(w_p\phi_n=(\phi_{n+1}+\phi_{n-1})/2\), with \(\phi_{-1}=0\). Compact adjoint-invariant heat and the one face both preserve this closed subspace. A trial ascending matrix element of \(e^{aK}w_p e^{-(a+\delta)K}\) is
\[
 \tfrac12 \exp\{a(4n+6)-2\delta n(n+2)\}
 =\tfrac12\exp\{2a^2/\delta+2a+2\delta-2\delta(n+1-a/\delta)^2\}.
\]
At \(\delta=0\) the matrix elements are unbounded. If \(0<\delta\le a\), choosing the nearest integer \(n+1\ge1\) proves the lower in (1).

For the upper, independent Peter–Weyl projections on the four edges give shifts by \(+1\) or \(-1\) on each edge. For each of the 16 sign choices input and output label tensors are orthogonal as the input label varies. Each fixed shift thus has norm at most \(\|w_p\|\le1\). For \(y_i=n_i+1\ge1\) the exponent on a block is at most
\[
 a\sum_{i=1}^{4}(y_i+\tfrac12)-\frac{\delta}{2}\sum_{i=1}^{4}(y_i^2-1)
 \ \le\ 2a^2/\delta+2a+2\delta .
\]
The spectator heat \(e^{-\delta K_{\rm outside}}\) is contractive; no global spectator energy is paid by the mark. This argument gives a bounded extension from the finite Peter–Weyl core and proves (1) on the full link tensor space, hence also on the invariant physical subspace. The literal Wilson normalization is used on the lower, so an arbitrary scalar relabeling of the field would not be the same statement.

## 2. Resumming a bounded magnetic kick does not make it bare-heat smooth

On the character ladder all \(w_p\) matrix elements are nonnegative. By the norm-convergent exponential series,
\[
 \frac{(s/2)^n}{n!}\ \le\ \langle\phi_n,e^{sw_p}\Omega\rangle
 \ \le\ \frac{s^n e^s}{n!}.
\]
The lower keeps the unique shortest all-up path, and the upper uses \(\|w_p\|\le1\) and the absence of paths with fewer than \(n\) steps. This is \(\exp[-n\log n+O_s(n)]\), much larger than \(\exp(-c n^2)\) for any fixed \(c>0\). Incoming bare heat leaves \(\Omega\) unchanged, so an arbitrary finite amount of incoming heat cannot stop the inverse heat on the outgoing side from failing even on that vector.

There is also a genuine interacting semigroup check without time splitting. Its Dyson series on this one-face ladder is norm convergent for positive \(t\), since the magnetic perturbation is bounded and the bare heat is contractive. Every coefficient between basis vectors is nonnegative: all multiplication steps and bare positive heat diagonal entries are nonnegative in this basis. Keep the term with \(n\) upwards insertions, all in the last \(d_n=\min(t,1/n)\) of the original interval. Before the first insertion the vacuum energy is zero; the sum of the subsequent heat-interval lengths is at most \(d_n\). Since the intermediate energies do not exceed \(2n(n+2)\), the actual matrix element is bounded below by
\[
 \langle\phi_n,e^{-tH_p}\Omega\rangle
 \ \ge\ (s/2)^n \frac{d_n^n}{n!}\exp[-2n(n+2)d_n].
\]
For all sufficiently large \(n\) this is at least \(\exp[-2n\log n-C_s n-O(1)]\). Multiplying by \(e^{2a n(n+2)}\) gives a non-square-summable sequence and proves (2) on the exact compact ladder, including the case of an isolated gauge-invariant vacuum and positive physical lattice gap. No general positivity of magnetic matrix entries on a three-dimensional lattice was asserted; the single-face ladder is a genuine special geometry that any uniform local absolute-product proof must survive.

## 3. Consequences for the local thermal estimate

The lower in (1) shows why merely introducing a vanishing heat reserve to move one face is not a uniform bound. The resummation check is stronger: even a finite true thermal transfer need not smooth into the domain of **inverse bare** heat on the output. Imaginary-time locality for bounded interactions in finite-dimensional or bounded onsite settings cannot be transferred to the unbounded Wilson kinetic clock by this argument. For comparison, [Pérez-García and Pérez-Hernández](https://arxiv.org/abs/2004.10516) treat locality for bounded interactions in one spatial dimension; this note does not contradict their results. The obstruction here is entirely local, before any spatial growth or limit, and uses high electric labels rather than any guessed physical low-mode distribution.

This rules out one concrete way to remove the untransported Wilson thermal tail using an inserted bare inverse heat on an individual mark. It does **not** rule out two-sided genuine Gibbs Hilbert–Schmidt estimates, actual linked rearrangements preserving all positive heat intervals, or cancellations in the complete signed physical trace. The next test should carry the original two-arc positive heat, use physical \(H\) at any spectral split, and seek necessary source-weighted local summability rather than a separate absolute imaginary-time operator bound. The local expectation beyond the dilute window, first physical inverse-5/2 moment, all-scale normalization and dense common threshold remain open. No change to manuscript readiness.

[Independent fixture](verify-wilson-local-imaginary-heat-obstruction-2026-12-16.mjs) checks the exact four-link exponent and a separate two-arc ladder walk recurrence. The infinite lower bounds and the domain conclusion are analytic.
