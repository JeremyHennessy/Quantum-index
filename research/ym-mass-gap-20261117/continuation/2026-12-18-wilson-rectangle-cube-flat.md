# Three flat quadratic rectangle modes and six split Wilson modes away from Γ

December 18, 2026 UTC · Track A/C–D1 · actual even periodic compact SU(2) Hamiltonian, fixed strong-electric regulator. The full momentum-dependent mixed rectangle–cube matrix has **one exact flat quadratic rectangle direction per short axis**. At each nonzero \(k\) with \(\|k\|_\infty\le\pi/2\), the other three rectangle directions couple with rank three and least singular value at least \(\|k\|_\infty/(192\pi)\). Regardless of the unresolved cube diagonal dynamics, at least three quadratic levels are above the flat energy and at least three below, at separation at least a constant times \(\|k\|_\infty^2\). The flat directions are **not** claimed to be invariant under the exact Hamiltonian at higher order.

## 1. Exact phases in the two-face contribution

Use the [actual rectangle–cube coefficient](2026-12-18-wilson-rectangle-cube-mixing.md), the [scalar full rectangle block](2026-12-18-wilson-rectangle-quadratic-cancellation.md) \(d=-1/42\), and the original period and transport of the [momentum-neighborhood proof](2026-12-18-wilson-zero-slope-momentum-neighborhood.md). Anchor loops at coordinatewise minima. Fix an omitted chair edge of direction \(t\), and let \(i,j\) be its two transverse axes, with signs \(s_i,s_j\) for the omitted location. The only nonzero links are to rectangles of short direction \(t\) and long direction \(i\) or \(j\), one of each, with coefficient \(1/96\). For long direction \(i\), the rectangle uses the cube face normal to \(j\) opposite the omitted edge and extends in direction \(i\) beyond the cube face opposite that edge. Its anchor offset has coordinates
\[
 (a_i,a_j,a_t)=(-(1+s_i)/2,\ (1-s_j)/2,\ 0).
\]
Interchange \(i,j\) for the other rectangle. The difference between the offsets is \(-e_i+e_j\), independent of signs. This is checked for all 24 nonzero edges per cube in the linked fixture; their amplitudes are the original Haar/resolvent values, not an auxiliary hopping rule.

With Fourier convention \(\psi_x=e^{{\rm i}k\cdot x}f\), the two columns have entry phases
\[
 e^{-{\rm i}(k_i s_i+k_j s_j)/2}\;e^{\pm{\rm i}(k_j-k_i)/2}
\]
respectively. After the cube kernel projection they stay proportional. The orthogonal complement of their normalized active direction in the two rectangle coordinates is exactly dark to quadratic coupling. The rectangle block is \(dI\) at every \(k\), so these are genuine exact eigenvectors of the quadratic symbol at eigenvalue \(d\). At \(\Gamma\) there is one more dark direction as shown by the loss of the constant cube direction; that agrees with the earlier restricted split.

## 2. Rank and quantitative lower bound for the active block

Use the four normalized sign characters on each chair-direction fiber. The common phase vector divided by 2 has coefficients
\[
 \cos(k_i/2)\cos(k_j/2),\quad
 -{\rm i}\sin(k_i/2)\cos(k_j/2),\quad
 -{\rm i}\cos(k_i/2)\sin(k_j/2),\quad
 -\sin(k_i/2)\sin(k_j/2).
\]
The cube kernel projection retains the first components only after removing their common constant across directions, retains all odd components, and kills the last components. Thus, writing \(C_t=\cos(k_i/2)\cos(k_j/2)\), the active coupling \(B(k)\) satisfies exactly
\[
 \|B(k)a\|^2=(\sqrt2/48)^2
 \left(\|P_E(C_t a_t)_t\|^2
 +\sum_t |a_t|^2[\sin^2(k_i/2)\cos^2(k_j/2)+\cos^2(k_i/2)\sin^2(k_j/2)]\right).
\]
Here \(P_E\) removes the common constant and \(\sqrt2/48\) comes from two rectangle columns and four chair positions. At \(k=0\) this has rank two. For \(K_*=\|k\|_\infty\in(0,\pi/2]\), take a largest coordinate \(m\), normalize \(\|a\|=1\), and separate two cases. If \(\sum_{t\ne m}|a_t|^2\ge1/16\), the odd terms give at least \(K_*^2/(32\pi^2)\) in the parentheses using \(\sin(|k_m|/2)\ge |k_m|/\pi\) and the other cosine squared at least one half. Otherwise \(|a_m|\ge\sqrt{15}/4\), \(C_m\ge1/2\), and the projected constant part has norm at least \(\sqrt{10}/8-1/4>1/(8\sqrt2)\ge K_* /(4\sqrt2\pi)\). This proves the claimed lower singular value and full rank even along axes. It requires no assumption on the uncomputed cube–cube entries.

## 3. Force levels to both sides without treating a flat branch as an exact all-order symmetry

On the active three rectangles plus eight cube variables, subtract \(dI\). The block is
\[
 \begin{pmatrix}0&B^*\\B&D-dI\end{pmatrix},\qquad \|D-dI\|<45.
\]
The latter bound uses the previous absolute same-cube row bound and the inter-cube Fourier norm, valid for every real \(k\). For \(M=46\), test the three-dimensional graph \(a\mapsto(a,Ba/M)\). Its quadratic form is at least \(\|Ba\|^2/M\) and squared norm is at most \(2\|a\|^2\). On \(a\mapsto(a,-Ba/M)\) the form is at most \(-\|Ba\|^2/M\), with the same norm bound. By min–max at least three eigenvalues lie on each side of \(d\) at distance at least \(\|k\|_\infty^2/[92(192\pi)^2]\), while at least three levels are exactly \(d\) in the quadratic symbol. There may be additional cube levels at or near \(d\); no isolation of the entire center spectrum was assumed.

The [center-even analytic transport](2026-12-18-wilson-six-loop-center-even.md) and the later \(CV^8u^4\) remainder give the corresponding actual spectral groups present at sufficiently small \(u\le c\|k\|_\infty V^{-4}\): at least three near \(u^2d\) up to the quartic error after adding the common energy shifts, and at least three above and below by order \(u^2\|k\|_\infty^2\). This is a statement about locating exact levels, not unique identification of dark vectors in a degenerate center. For transitions with that actual separation the signed quartic remainder and KMS give a fixed-\(k\) dissipative budget, but its inverse-frequency factor after KMS behaves as \(\|k\|_\infty^{-8}\); that bound alone is not summable at \(k=0\) in three dimensions. Intra-center motion and the actual source overlap in that sector are the concrete remaining obstacles. Neither center neutrality nor the quadratic flatness proves zero excitation weight there. Forward, physical weak-coupling and continuum statements remain open.

[Geometry and symbol fixture](verify-wilson-rectangle-cube-flat-2026-12-18.mjs): 3,717 checks, including exact anchor offsets for all surviving pair types and floating-point samples of the analytic singular-value bound. The inequalities above, not the samples, prove the continuum of finite Fourier parameters. This is not a physical mass gap.
