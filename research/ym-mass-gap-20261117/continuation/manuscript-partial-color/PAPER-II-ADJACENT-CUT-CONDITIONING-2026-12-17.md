# Paper II: exact collinear singlet tails and poor conditioning of adjacent cuts

Track B companion. Kinematic result in the literal Hilbert metric; it does not assert a physical Wilson energy, source overlap, or a new coherent-state construction. Base: c5fb8ac6b9c95718296094c1e06b40ea1c9d65aa.

## Result

Use highest-weight notation \(V_m\) for spin \(m/2\). In a product of carriers divide the slots into two groups with equal total highest weight \(M\). Take all highest magnetic vectors on one side and all lowest vectors on the other. Project this unit product \(u\) by the total Gauss projector \(G\), and normalize \(v=Gu/\|Gu\|\). For a cross pair of equal highest weight \(n\), assume \(h=M-n\ge n\) (the six-equal case has \(h=2n\)). Let \(P_q\) be that pair's soft projector onto pair **spin** \(0,\ldots,q\), i.e. highest weight at most \(2q\). Define
\[
 T_m(k)=\frac{(m!)^2}{(m-k)!(m+k)!},\quad 0\le k\le m,\qquad T_m(m+1)=0 .
\]
For \(0\le q\le n\) the loss on every such cross pair is exactly
\[
 \|(1-P_q)v\|^2=T_n(q+1)T_h(q+1)=:\delta
\]
(where the product is zero at \(q=n\)). The spectator carriers enter only through their total \(h\) on each side. This is a projected, normalized statement, not a bare product or a heuristic classical angle.

For six equal carriers place central slot 1 on one side and distinct leaves 2 and 3 on the other. Take \(q=\lfloor n/8\rfloor\) as in the [literal-quarter algebra](PAPER-II-ELEVEN-CUT-ASSEMBLED-B2-2026-12-16.md). The two soft ranges have **exactly zero intersection**: the first is divisible by \([12]^{n-q}\), the second by \([13]^{n-q}\), and their product would exceed slot 1's degree. Nevertheless, writing \(P,Q\) for their Hilbert projectors gives
\[
 0<1-\|PQ\|\le 2\delta,\qquad
 s_{\min}([\,\iota_P,\iota_Q\,])^2=1-\|PQ\|.
\]
Here the column maps are the isometric inclusions of the two ranges, not unnormalized bracket multiplication maps. Indeed the Gram matrix of the addition map is \(I+\left(\begin{smallmatrix}0&\iota_P^*\iota_Q\\\iota_Q^*\iota_P&0\end{smallmatrix}\right)\). Its extreme eigenvalues are \(1\pm\|PQ\|\), and its largest eigenvalue is also \(\|P+Q\|\). Testing the latter on \(v\) gives \(\|P+Q\|\ge2-2\delta\); finite-dimensionality and zero intersection give strict positivity of the defect. The same witness gives \(\lambda_{\min}\sum_{e\in S}(1-P_e)\le |S|\delta\) for any collection of cross cuts under the given balanced partition (not arbitrary enlargements including same-side edges).

Stirling gives \(\log\delta=-n[I(1/8)+2I(1/16)]+O(1)\) at the literal quarter, where \(I(x)=(1-x)\log(1-x)+(1+x)\log(1+x)\). The exponential rate is for this *witness bound*, not a matching lower bound for the smallest singular value. More generally multiplying the exact ratios gives \(T_m(k)\le e^{-k^2/(m+k)}\) for \(k\le m\); therefore the poor conditioning sets in for any \(q/\sqrt n\to\infty\) when \(h=2n\). At \(q/\sqrt n\to c\), Taylor expansion of the product gives \(\delta\to e^{-3c^2/2}\). This supplies a quantitative obstruction to a size-independent angle or numerical rank tolerance even for two cuts with provably independent ranges. It does not invalidate rank calculations in exact arithmetic.

## Exact coefficient and Haar computation

The two maximal-spin groups lie in \(V_M\otimes V_M\), and the extreme up/down product has scalar singlet probability \(1/(M+1)\), as follows either from the normalized standard singlet or the Haar integral \(\int_0^1 x^M\,dx\). The pair magnetic weight is zero. Before Gauss projection its spin-\(k\) probability is
\[
 p_k=\frac{(2k+1)(n!)^2}{(n-k)!(n+k+1)!}.
\]
For a self-contained derivation use the two-spinor oscillator representation with factorial monomial norms. A pair highest vector is \(w=[12]^{m}x_1^kx_2^k\), \(m=n-k\). Its squared norm is \((m!)^2(k!)^2\binom{m+2k+1}{2k+1}\): expand the bracket and apply Vandermonde to \(\sum_{r=0}^m\binom{k+m-r}{k}\binom{k+r}{k}\). Lowering \(k\) times multiplies squared norm by \((2k)!\). The coefficient of \(x_1^ny_2^n\) in that lowered vector is \(k!\), since any initial \(y_1\) cannot be removed by lowering and all surviving lowerings are on slot 2. Divide its overlap squared by the squared norms of the lowered vector and the target monomial; this gives \(p_k\).

The pair projector commutes with \(G\). In the Haar average for \(\|G P_{=k}u\|^2\) the spectators contribute \(x^{h}\) with \(x=|g_{11}|^2\), uniform in \([0,1]\); the pair contributes \(p_k\mathsf P_k(2x-1)\). The integer-spin \(00\) matrix coefficient equals the Legendre polynomial here; this also follows by expanding the coefficient of \(z_1^kz_2^k\) in its rotated monomial. Shifted Rodrigues and \(k\) integrations by parts give
\[
 \int_0^1x^h\mathsf P_k(2x-1)dx=\frac{(h!)^2}{(h-k)!(h+k+1)!}.
\]
All boundary terms vanish from the endpoint roots in \(x^k(x-1)^k\). Thus the normalized spin-\(k\) probability is
\[
 (n+h+1)p_k\,\frac{(h!)^2}{(h-k)!(h+k+1)!}
 =T_n(k)T_h(k)-T_n(k+1)T_h(k+1).
\]
The last identity follows from subtracting products of the two consecutive factorial ratios, and proves the tail. At \(k=n=h\) both outgoing factors are interpreted as zero; if \(h>n\) only the first is needed to vanish.

## Prior comparison, interpretation, verification

The singlet is the collinear member of the group-averaged coherent intertwiners of [Livine–Speziale](https://arxiv.org/abs/0705.0674), not a new class of intertwiners. [Freidel–Hnybida, Section II A, Eqs. (7), (13)–(14)](https://arxiv.org/pdf/1305.3326#page=4) give the general Haar-projection and bracket-basis expressions. They imply the projection setup and can be specialized to the coefficient, but their stated conclusions do not give an angle for the two literal cut ranges or combine it with exact disjointness. Treat the factorial tail as a classical specialization; the specific quantitative conditioning consequence is a candidate extension, with scientific priority not established. In particular a rank certificate and a stable approximate decomposition are different assertions. Nor does this example say that these states survive the procedure that *deletes* soft channels (they largely lie in those channels), that all eleven cuts are simultaneously close, or that an actual transfer Hamiltonian has low excitations of this form.

[Exact verification](verify-adjacent-cut-conditioning-2026-12-17.mjs) compares 702 independent tridiagonal pair-Casimir moments, 2,106 shifted-Legendre monomial integrals and 2,106 projected point/tail identities independently of numerics. The analogies to physical neutral transmission, massless comparison and source normalization must not replace a calculation in the real Wilson transfer. Internal verification only; manuscript readiness B and frozen text unchanged.
