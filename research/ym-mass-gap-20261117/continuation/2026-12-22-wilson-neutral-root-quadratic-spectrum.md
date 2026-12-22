# Resolve the full quadratic magnetic spectrum at the equal-label Wilson root

December 22 UTC · Track A2/C/D1 · actual ordered-time compact SU(2) Wilson Hamiltonian on a fixed even spatial torus. Same full physical electric shell, all Wilson plaquettes, and the equal-label NE/SW root geometry of the [bare channel return](2026-12-22-wilson-root-neutral-magnetic-return.md). This advances the neutral dynamics from a single matrix element to a stable quadratic eigenvalue list. It does not assert a physical mass gap or a lower bound on signed source overlaps.

**Result.** Write \(D=n+1\) and use the root labels \(a,b,c,d'\) of the parent. On the full \(D\)-dimensional root intertwiner space \(W\), the true second-order Wilson energy correction, after adding a scalar and reversing its sign, equals
\[
 F=b_D(\mathbf J_a+\mathbf J_{d'})^2+a_D(\mathbf J_a+\mathbf J_b)^2,\qquad
 b_D=\frac1{4(D^2-4)},\quad a_D=\frac3{(D^2-1)(4D^2-1)} .
\]
Its consecutive eigenvalues in increasing order are strictly distinct. The first difference exceeds \(1/(8D^2)\), and every later consecutive difference exceeds \(1/(4D^2)\). At the actual fixed regulator and each sufficiently high fixed n, the **full** continued electric cluster therefore contains at least D distinct quadratic-scale spectral windows, each with a root quasimode. This is not a spacing theorem for other states of the cluster.

## 1. Include both active-square self-returns

Each two-hit return to W uses the same face twice by center parity. Faces touching zero or one active edge are scalar; the two crossed root quadrants give the parent coefficient \(-b_D\) multiplying \(\mathbf J_a\cdot\mathbf J_{d'}+\mathbf J_b\cdot\mathbf J_c\). We now compute the **non-scalar** contributions of the two original active squares, which were absent from the earlier off-diagonal entry because they preserve the original pair spin.

Collapse the three bivalent vertices on either original active square by Haar invariance: the link product around that loop is one copy of the Haar variable \(U\), with orthonormal matrix coordinates \(\sqrt D\,D_j(U)_{mn}\), \(j=n/2\). This is an isometry for loop-coordinate functions; projection onto a new all-edge common color is precisely projection onto the corresponding loop coefficient. One multiplication by \(\chi_1(U)\) takes the square to \(n+s\), \(s=\pm1\), uniformly on its four links: the three bivalent singlets require the same label everywhere. In the loop irrep coordinate, the map for that intermediate color is the compression of \(X\otimes I_2\) to the \(j+s/2\) carrier, with factor \(\sqrt{D/(D+s)}\) from the normalized matrix bases. This follows by multiplying \(D_j(U)\) with the diagonal entries of \(D_{1/2}(U)\) and using the unitary Clebsch–Gordan decomposition.

To compute its returning square write \(P_s=(\alpha_s I+s\mathbf J\cdot\boldsymbol\sigma)/D\), with \(\alpha_+=j+1,\alpha_-=j\). Contract the two auxiliary spinor matrix indices of \(P_s\) and its conjugate from the map and its adjoint. The scalar contraction is \(2\alpha_s^2\), the cross contractions vanish, and the Pauli contractions give \(-2\mathbf J_a\cdot\mathbf J_b\), where the minus sign converts the conjugate generator to the outward dual generator. Hence the short-loop piece before kinetic energy division is
\[
        B_s^{\rm loop}=\frac{2}{D(D+s)}
             (\alpha_s^2 I-\mathbf J_a\cdot\mathbf J_b).
\]
In the pair singlet it equals one for either sign, as required by \(\chi_1\chi_n=\chi_{n+1}+\chi_{n-1}\). In the stretched pair its direct two-spinor diagonal trace is \(2(\alpha_s^2-j^2)/[D(D+s)]\). These tests distinguish this contracted short-loop factor from the two-trivial-link crossed-quadrant return.

The intermediate kinetic increments are \(4(1+2sD)\). Thus the coefficient of \(\mathbf J_a\cdot\mathbf J_b\) in the second-order reduced resolvent is
\[
 \sum_s\frac{2}{D(D+s)\,4(1+2sD)}=-\frac3{(D^2-1)(4D^2-1)} .
\]
Both energy signs are retained. The other original square gives the same coefficient on \(cd'\). On a total singlet the two complementary pair Casimirs agree as operators, so the sum of the two corresponding dot products is one pair Casimir minus \(2j(j+1)\). This establishes \(F\) as stated. The [original Wilson Hamiltonian](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395), elementary Peter–Weyl/Clebsch–Gordan analysis and [bounded isolated-band effective operator](https://arxiv.org/abs/1105.0675) are prior tools; no originality claim is made for them.

## 2. Quantitative eigenvalue separation within W

For \(L=0,\ldots,n\), the crossed-pair Casimir has a single eigenvalue \(L(L+1)\) on W in each channel, and the original-pair Casimir satisfies \(0\le C_{\rm original}\le nD\,I\). Let \(\lambda_L\) be the sorted eigenvalues of F. Min–max places each in \([b_D L(L+1),b_D L(L+1)+a_DnD]\). For \(L\ge1\),
\[
 \lambda_{L+1}-\lambda_L\ge 2b_D(L+1)-a_DnD>\frac1{4D^2},
\]
since \(4b_D>1/D^2\) and \(a_DnD<3/(4D^2)\). For the lowest difference, use the **product of the two crossed singlets** as a trial vector. Its original-pair Casimir expectation is \(2j(j+1)\) (the two one-leg means vanish independently). Hence
\[
 \lambda_1-\lambda_0\ge 2b_D-2j(j+1)a_D
 =\frac{D^2+11}{2(D^2-4)(4D^2-1)}>\frac1{8D^2}.
\]
This sharper lowest bound is necessary: the simple operator-norm debit does not resolve the lowest spacing.

## 3. Transfer to actual energy windows without assuming an isolated root sector

At sufficiently large n the [parent rigidity](2026-12-22-wilson-marked-neutral-frequency.md) for paths of length at most two forces every return to the **full** bare electric shell from W back into W, and the first-order term vanishes there. In the canonical analytic frame for the entire bare-energy cluster, the residual when applying \(H_{\rm eff}-(E+g^2(c-\lambda_L))\) to the corresponding normalized root vector is therefore \(O_{N,n}(g^3)\), with the actual additive constant c. For sufficiently small g at fixed N,n, center intervals of width comparable to \(g^2/D^2\) can be chosen disjoint and each contains spectrum by the spectral theorem and the residual estimate; each window has a root-vector projection tending to one as g goes to zero at those fixed regulators. This does not rule out other states in each window or arbitrarily smaller positive splittings. No such claim is made with N or n varying jointly before controlling the residual.

At leading order the full homogeneous stress can still be proportional to the same quadratic Hamiltonian in this block. Real energy splitting is therefore **not** by itself a positive signed-stress line. Next determine the first noncommuting source coefficient or a surviving symmetry cancellation in these now separated root windows, rather than computing another bare return. No fixed-physical-scale estimate, inverse-moment closure, continuum result, or common mass gap follows. [Exact fixture](verify-wilson-neutral-root-quadratic-spectrum-2026-12-22.mjs) checks algebraic coefficients and spectral inequalities, not independent peer review.
