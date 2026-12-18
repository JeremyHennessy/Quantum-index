# An exact interior resonance in the neutral Wilson quadratic symbol

December 18, 2026 UTC · Track A/C–D1. The full actual zero-slope Wilson quadratic symbol has an **interior flat-to-dispersive crossing** in the five-copy \(E\) symmetry sector on a body diagonal, at \(\cos q=8539/20505\). No finite periodic torus lands exactly on this interior cosine, but arbitrarily fine momentum grids approach it and destroy any box-uniform quadratic separation of those two levels even away from \(\Gamma\). This falsifies a uniform-gap strategy for the completed quadratic symbol. Whether the original physical stress couples to the nearly resonant pair still needs an actual higher-order source comparison.

## 1. Reduce the five-copy sector without a numerical spectrum

Use the [complete compact Wilson symbol](2026-12-18-wilson-zero-slope-cube-symbol.md) and the exact [flat and active rectangle phases](2026-12-18-wilson-rectangle-cube-flat.md) in the \(K=-\frac12\sum\Delta_e\), \(H=K-uW+3Vu\) convention. For \(k=(q,q,q)\) the body-diagonal permutation subgroup preserves the state momentum. Its two-dimensional standard type \(E\) appears five times. A scalar symmetry-preserving Hamiltonian in this type acts through its five-copy multiplicity matrix. The cross-copy energies of that matrix, not the protected twofold dimension of the irrep, are the present issue. The same [analytic transport](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf) and center-even expansion apply.

One copy is the exact quadratic flat rectangle eigenvalue \(d=-1/42\). The other four coordinates are the active rectangle, the cube even constant plane, and the cube polar and twisted odd copies. Write \(x=\cos q\), \(y=\sin q\). Their diagonal entries relative to \(d\) are
\[
 0,\quad h=\frac7{192}+\frac{x}{48}-d,\quad
 \alpha=\frac{193}{1344},\quad \beta=-\frac{31}{1344}.
\]
Indeed the two odd diagonal energies have no odd-to-odd inter-cube term at equal transverse \(q\): in a fixed omitted direction, the real parts of the two flips sum to zero on each of its two odd sign characters, and the imaginary parts change parity. On the even constant plane the same flips contribute \(x/48\).

The active rectangle couples to the even cube coordinate with \(b=\sqrt2(1+x)/96\). The even cube coordinate couples to the odd polar and twisted copies with magnitude \(|y|/(96\sqrt2)\) and \(\sqrt{3/2}|y|/96\), respectively. To verify the latter factors: the map from direction constants to the six labeled odd coordinates \(t,j\) (\(j\ne t\)) places the same coefficient on the two signs at each fixed \(t\). Its polar projection is the matrix with zero diagonal and off-diagonal \(1/\sqrt2\) on direction vectors; on their sum-zero plane its norm is \(1/\sqrt2\). Its twisted projection has the signed antisymmetric incidence with off-diagonal entries \(\pm1/\sqrt2\); its squared norm on that plane is \(3/2\). Each odd phase is inherited from \(R_i(q)1=\cos q-{\rm i}\sin q\,s_i\). The corresponding rectangle-to-odd vector is exactly \(\sqrt2\) times the cube-to-odd vector, with the same phase, since its coefficient of \(s_i+s_j\) is \(-{\rm i}(\sqrt2/48)\sin(q/2)\cos(q/2)\). This alignment is necessary: independently taking magnitudes would not justify the cancellation below. Bases in the odd copies can identify the relevant intertwiners with real coefficients without changing that alignment.

## 2. Exact determinant and interior crossing

Eliminate the two odd coordinates at the flat value \(d\). They are invertible since \(\alpha,\beta\ne0\). With \(\omega\) the corresponding scalar correction,
\[
 \omega=\frac{y^2}{2\cdot96^2}\left(\frac1\alpha+\frac3\beta\right)
       =-\frac{959}{143592}(1-x^2).
\]
The Schur matrix on rectangle/even-cube coordinates is
\[
 \begin{pmatrix}0&b\\b&h\end{pmatrix}
 -\omega\begin{pmatrix}2&\sqrt2\\\sqrt2&1\end{pmatrix}.
\]
Its determinant is \(-b^2+2\omega(\sqrt2 b-h)\). The exact difference \(\sqrt2 b-h=-53/1344\) cancels the linear \(x\)-dependence, yielding
\[
 \det S(d)=\frac{(1+x)[14522(1-x)-5983(1+x)]}{4608\cdot5983}.
\]
The four-copy determinant relative to \(d\) is \(\alpha\beta\det S(d)\), not just a sign proxy. Besides the Brillouin-zone endpoint \(x=-1\), the only zero is \(x_*=8539/20505\). At the interior zero \(\omega\ne0\), so \(S(d)\) has rank one. Its determinant has a simple zero there; precisely one eigenvalue of the four-copy complement crosses \(d\) transversely, by analytic Hermitian perturbation and the nonvanishing product of the other three relative eigenvalues. This is a degeneracy with the flat copy in the same spatial symmetry type, rather than an exact selection between inequivalent irreps.

## 3. Finite momentum arithmetic and what this rules out

If \(q=2\pi j/L\) on a finite periodic grid, \(2\cos q\) is an algebraic integer, being the sum of a root of unity and its inverse. When rational it is therefore an integer; \(2x_*\) is not. Consequently no finite periodic grid realizes this **interior** exact equality in the quadratic symbol. This does not give a uniform lower gap: nearest grid points on even \(L\) approach \(q_*=\arccos x_*\) within \(\pi/L\); the simple branch difference from \(d\) is at most \(C/L\) there and comparable to \(|q-q_*|\) locally. There is also the exact endpoint equality, not covered by the interior argument.

Thus the quadratic symbol itself rules out using a uniform positive coefficient separation between the flat and all dispersive \(E\) levels on the diagonal away from zero. It does not show an interacting positive-frequency resonance of the full finite-\(u\) theory or a lower bound on normalized stress. The analytic \(O_L(u^4)\) remainder can change the behavior in a narrow frequency window near the crossing, and the original source may have additional selection or cancellation. A useful next test is the true signed source between these two continuation branches, including its higher-order terms and physical normalization, not a larger fixed-order level gap. Neither the body-diagonal comparison nor the crossing proves a continuum mass gap or its failure.

[Exact rational determinant fixture](verify-wilson-diagonal-E-crossing-2026-12-18.mjs) performs 2,648 checks using rational half-angle substitutions and an independent direct determinant of a rationally rescaled four-copy matrix. No floating-point root finding is needed.
