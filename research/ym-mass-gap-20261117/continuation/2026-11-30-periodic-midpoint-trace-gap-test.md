# One moving midpoint bound would exclude soft trace weight in the ordered Wilson limit

**2026-11-30. A sufficient criterion on the actual periodic stress-trace pairing, not a proof of the required midpoint bound.**

The [periodic positive commutator curvature](2026-11-26-periodic-trace-block-commutator.md) sees both forward and backward transitions rather than only vacuum excitations. One cannot demand its finite-period moment measure be supported below one. However, a bound at just the farthest separation in each periodic box, relative to one fixed positive separated normalization, would suffice to prove a trace-sector rate in the ordered limit. No estimate on an independently adjustable temporal cylinder or on a full finite-volume excited trace is required.

## Positive midpoint measure on the same finite torus

Use the [real reflection-matched trace packet](2026-11-26-matched-wilson-trace-reflection.md), with a time-even test about the center of its own slab so that its transfer block B is self-adjoint. The positive separated calibration can use such a symmetric narrow bump in the original [nonzero fixture](2026-11-25-first-separated-trace-gap-fixture.md); a small enough even bump approximates the same positive point difference. Choose slab endpoints and fixed shifts on the common reference grid for the following transfer identities. One may equivalently symmetrize directions for a non-self-adjoint block using the conjugate-reflected placement; both normalized terms must be the actual trace test in the limit. The compact stencil stays strictly inside its slab.

If T is positive one-step transfer, a is the fine mesh, M the common spacetime period in steps, and b the packet slab width in steps, write \(\ell=a(M-2b)\) for the free corridor period and
\[
 C_{N,p}(t)=\frac{\operatorname{Tr}(T^{M-2b-t/a}B^*T^{t/a}B)}{\operatorname{Tr}(T^M)}.
\]
For a fixed grid-exact physical \(\Delta>0\), define the central curvature \(H_{N,p}(t)=C(t-\Delta)-2C(t)+C(t+\Delta)\) wherever all free corridors are open. Pair a matrix element and its transpose in the actual transfer eigenbasis; the self-adjoint B makes their squared coefficients equal. With \(\omega=|\log(\lambda_j/\lambda_i)|/a\), the normalized symmetric representation is
\[
 H(t)=\int_{[0,\infty)}\cosh\!\bigl(\omega(\ell/2-t)\bigr)\,d\mu_{N,p}(\omega).
\]
The symmetric midpoint weights are the actual normalized transfer weights at the midpoint multiplied by \(2(\cosh(\omega\Delta)-1)\). They are nonnegative and remove equal energies and additive constants. Even if the midpoint is not a grid point, this defines its total measure; the curvature at the nearest allowed grid point \(t^*\) is automatically at least that mass. The finite sums (or trace-class expansions with positive terms) are those of the preceding commutator calculation, not a new relation to a vacuum Hamiltonian. Small \(\omega\) at fixed period can come from two excited levels.

## One relative bound at the midpoint is sufficient

Fix a short-distance baseline \(t_0>\Delta\) whose actual ordered mixed limiting curvature \(H_\infty(t_0)>0\) is verified by the [separated calibration](2026-11-30-projective-trace-off-grid-calibration.md), with \(t_0\) shifted by \(\Delta\) relative to the forward-difference notation there. Write \(D_p=\ell/2-t_0\); its UV limit at fixed period is understood if the slab endpoints are approximated on the grid. For notational clarity take exact physical slab widths throughout. Let \(s\ge0\) be a fixed extra physical grid delay, and take \(D_p>s+\Delta\). Split the positive measure at any trial \(0<\nu<m\). The low-frequency portion of \(H(t_0+s)\), with \(\omega<\nu\), is at most \(e^{\nu(D_p-s)} H(t^*)\). The high portion satisfies
\[
 \frac{\cosh(\omega(D_p-s))}{\cosh(\omega D_p)}
 \le e^{-\nu s}\left(1+e^{-2\nu(D_p-s)}\right)
 \qquad(\omega\ge\nu).
\]
The identity in exponentials proves it directly, bounding the denominator below by its forward exponential and retaining the wrap error in the numerator. Hence for the same boxes where \(H(t_0)>0\),
\[
 \frac{H(t_0+s)}{H(t_0)}
 \le e^{-\nu s}(1+e^{-2\nu(D_p-s)})
   +e^{\nu(D_p-s)}\frac{H(t^*)}{H(t_0)}.
\]
In particular the **single-family sufficient input** is, at increasing physical periods p on the specified refinement,
\[
  \limsup_{N\to\infty}\frac{H_{N,p}(t^*)}{H_{N,p}(t_0)}
     \le A e^{-m D_p}
\]
for finite A and strictly positive m. Both numerator and denominator use the same fixed normalized trace source; its common scalar factor cancels in their ratio. This condition is not a consequence of fixed-delay convergence: the midpoint moves with p. If that input is proved, take the mesh limit first and the prescribed period limit second in the finite inequality for each fixed s. The second term vanishes because \(m>\nu\), and the first becomes \(e^{-\nu s}\). Let \(\nu\uparrow m\). Thus \(H_\infty(t_0+s)\le H_\infty(t_0)e^{-ms}\) on the fixed grid of delays. In the actual mixed continuum semigroup this curvature has positive spectral weight, multiplying the underlying positive energy measure by the squared time-difference factor, strictly positive for every positive energy. The bound excludes weight in \((0,m)\) for this packet by comparing any putative positive mass below \(\nu<m\) against its slower exponential. It gives no whole-Hilbert-space gap without a total family with common rate and the phase conditions already tracked.

Direct arithmetic checked the displayed finite inequality in 24 mixed-frequency configurations including both frequency categories and wrap terms. Unlike a finite list of time moments, the proposed input requires control at unbounded physical period; it is no shortcut to inferring a gap from a few data points. It is sufficient, not necessary: a sequence of positive thermal near-zero weights could vanish at every fixed time but decay too slowly at the moving midpoint. It gives a focused new physical target now that a local fallback path argument alone cannot control the physically normalized trace. No midpoint estimate or mass gap is established here.
