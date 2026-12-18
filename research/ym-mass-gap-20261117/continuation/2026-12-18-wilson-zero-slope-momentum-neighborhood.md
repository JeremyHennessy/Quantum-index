# A fixed momentum neighborhood retains two exact quadratic Wilson cuts

December 18, 2026 UTC · Track A/C–D1. The [actual three-level split at \(\Gamma\)](2026-12-18-wilson-rectangle-quadratic-cancellation.md) is not confined to a single lattice momentum. Two common quadratic separators persist through a nonzero, box-independent neighborhood of state momenta in the actual center-even zero-slope sector. All positive rest transitions across either separator have bounded original dissipative inverse fifth as \(u\downarrow0\) at fixed box. The argument neither controls what happens inside the continued groups nor supplies a useful physical weak-coupling/large-volume bound.

## 1. Use the locality of the actual quadratic matrix

Work on the even periodic \(L\ge8\) cube, \(V=L^3\), with \(T=K-uW\) and the [original reduced coefficient](2026-12-18-wilson-six-loop-quadratic-diagonal.md). In a 22-loop unit-cell basis, anchor all rectangles and cube loops at their coordinatewise minima. The complete bare \(K=9\) quadratic matrix has vacuum-relative diagonal of the three previously calculated values. Every distinct-loop connection requires two face boundaries in symmetric difference with the two loops. Therefore they share at least two links, so the anchor offset lies in \([-2,2]^3\). Local supports lift without ambiguity in these tori. Each witness must have a face containing a chosen exposed edge and that face fixes its partner. At most four faces use that edge; both orders give at most eight terms. The original reduced denominator has inverse norm at most 2 since the free energy lies on the half-integer grid. Each inserted Wilson plaquette times a six-loop character has norm \(1/2\), so each entry has modulus at most 4. The coefficient is independent of \(L\) on each such lifted configuration: the parity-matched finite products carry no representation outside their link support, and the free kinetic energies on that support are unchanged by lifting. The far diagonal vacuum debit cancels exactly already, not by estimating a large volume term.

Hence the Fourier symbol is a fixed-range Hermitian Laurent polynomial with
\[
 \|A(k)-A(0)\| \le 66000\|k\|_\infty .
\]
Indeed the row and column sums of the difference are bounded by \(22\cdot 5^3\cdot 4\cdot 6\|k\|_\infty\), using \(|e^{{\rm i} k\cdot x}-1|\le6\|k\|_\infty\). The bare zero-slope subspace is eight cube-kernel plus six rectangle variables per cell with a fixed projection in this same frame. Compression cannot increase the Lipschitz bound. The symbol and norm are for the actual reduced coefficient, not a local update eigenvalue.

## 2. Two separators survive without assuming the other Γ levels are separated

There are \(14\) zero-slope levels with multiplicity at each momentum. The three identified \(\Gamma\) \(E_g\) levels (each gives two full-space eigenvectors) have successive coefficient spacings at least \(g_0=1/52992\). Other \(\Gamma\) irreps may lie between them or coincide with them. In each of the two intervals between consecutive \(E_g\) levels choose a largest consecutive gap of the **full** ordered list of fourteen. Its length is at least \(g_0/13=\delta\). Take the midpoint as a cut, so all fourteen levels have distance at least \(\delta/2\) from each cut. Both cuts separate nonempty groups, with the three specified \(E_g\) energies witnessing one in each group.

Let \(r=\delta/(8\cdot66000)=1/363737088000\), and \(|k_i|\le r\) in radians. The entire quadratic spectrum changes by at most \(\delta/8\) by the Hermitian min–max principle. The set of discrete momenta in that cube has at least \((r/7)^3V\) elements: at least \(2\lfloor rL/7\rfloor+1\ge rL/7\) choices per coordinate using \(2\pi<7\). The radius is deliberately conservative and tiny; this is an exact positive-fraction statement for the bare momentum count, not evidence that the corresponding region dominates the stress weight.

## 3. Actual transported energies and signed thermal bound

The [six-loop spectral reduction](2026-12-18-wilson-six-loop-extreme-rest-moment.md) gives a disk of radius \(cV^{-2}\) for the two analytic projections. On a smaller such disk the analytic parallel transports and their inverses have absolute norm bounds. To check this for complex \(u\), use the resolvent estimates for bounded projections on the outer disks, then Cauchy's derivative estimate on smaller disks and integrate each generator \([P',P]\) along a radial line of length \(O(V^{-2})\) (see [Kato's analytic transport](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=122)). The whole finite compressed Hamiltonian minus \(9I\) is bounded on that disk by an absolute constant, from the bounded-contour Riesz integral of \(T-9\) and the bounded transports. The [exact evenness argument](2026-12-18-wilson-six-loop-center-even.md) then gives simultaneously on a smaller real interval
\[
 \|G-9I-u^2 A_{\rm bare}\|+\|uG'-2(G-9I)\|\le C V^8 u^4.
\]
This uses Cauchy only, deliberately not asserting sharp scaling. Here \(A_{\rm bare}\) is before the scalar vacuum correction; compare \((G-9I)/u^2+VI/8\) to the vacuum-relative quadratic coefficient used to place the two cuts. The scalar \(V/8\) never enters a transition energy or source.

For \(0<u\le c_*V^{-4}\) with \(c_*\) sufficiently small, the normalized energy perturbation from the quadratic symbol is at most \(\delta/8\). Every chosen momentum fiber now retains both cuts at margin \(\delta/4\). Distinct groups across either cut are separated in original energies by at least \(\delta u^2/2\). Translation invariance of the actual operators and transports ensures a rest transition is within one state momentum; this comparison is not a substitution of momentum for frequency.

The original positive-frequency rest mark is represented before squaring by \(2uG'/\sqrt V\) up to sign. After the commuting subtraction its norm is bounded by \(CV^{15/2}u^4\). Use \(p_i-p_j\le B\omega p_i\) and \(\omega\ge\delta u^2/2\) to bound the sum over all chosen fibers and both cuts counted as a union by
\[
 C_\delta V^{15}\,B\,\rho_B(P_0(u)) \le C_\delta V^{15}[1+\log(14V)] .
\]
The actual full Gibbs denominator remains; the last step only uses rank \(14V\) and the continued band's positive distance above the vacuum. No summation over frequencies is hidden in the operator-norm bound because the sum of squared entries in each row is bounded by the squared residual norm.

## 4. Precise limitation

This pays cross-group frequencies on a region, not all transitions at each momentum. In particular the formerly exact irrep selection at \(\Gamma\) can be lost away from that point and small splittings inside any group can still carry weight. Even the controlled contribution is not uniform along physical refinement: the regime \(u\le c_*V^{-4}\) is strong-electric and the polynomial debit diverges. This does not establish the original stress moment or exclude a hidden or Maxwell-like low-energy continuum. Do not optimize the tiny radius in isolation; the next mechanism must address intra-group transitions or genuine physical source scaling.

[Exact gap and momentum-count fixture](verify-wilson-zero-slope-momentum-neighborhood-2026-12-18.mjs) ran 7,219 discrete spacing and counting checks. The analytic locality, min–max and derivative proof establish the arbitrary-volume scope, not the finite fixture.
