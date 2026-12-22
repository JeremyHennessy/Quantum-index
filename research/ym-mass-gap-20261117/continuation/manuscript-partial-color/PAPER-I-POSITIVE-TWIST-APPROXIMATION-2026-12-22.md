# Paper I: quantitative barrier to positive local-twist replacement

December 22 UTC · Track B1 · additive theorem-level scope and attribution. Original isotropic compact SU(2) Wilson transfer; no change to the frozen manuscript, readiness, or physical mass-gap claims.

**Finding.** On \(m\) separated proper stars, a normalized nonnegative mixture of local twists has best uniform *relative physical operator error* between
\[
 \max(0,\tfrac12-25/[m(J+3)])\quad\hbox{and}\quad\tfrac12
 \qquad(J\ge1)
\]
as an approximation of the joint sharp low-color projector at the **original** kinetic midpoint. The mixtures may be correlated across stars, and their group marginals need not initially be central. In particular the best error tends to one half when \(m(J+3)\) diverges. This strengthens the [exact non-representability check](PAPER-I-LOCAL-TWIST-CHESSBOARD-PRIORITY-2026-12-21.md): merely allowing a vanishing operator approximation does not repair the raw positive-twist route. It is distinct from the [elementary-label obstruction](PAPER-I-TEMPORAL-LABEL-COLLECTIVE-SEPARATION-2026-12-22.md), which concerns even signed functions of the elementary spins rather than nonnegative mixtures of *actual collective rotations*.

## 1. What is being compared, and what prior work pays

[Tomboulis–Yaffe, CMP 100, pp. 323–24, Eqs. (3.11)–(3.17), and Appendix III](https://scispace.com/pdf/finite-temperature-su-2-lattice-gauge-theory-530spmhqyk.pdf#page=22) gauge the full time-like column to a twist at a period boundary, then compare its positive coordinate kernel and derive spatial reflected moment bounds for their positive weights. They do not move every local twist into a single proper-star kinetic midpoint or pay signed source differences after a sharp spectral cut. Their high-temperature result is not implied by our cut estimate. [Giulini–Travaglini, JFA 68 (1986), 106–116](https://boa.unimib.it/handle/10281/23275) is prior work for the growth of the absolute Dirichlet kernel, as stated in its institutional abstract. That norm gives the variation of an *exact signed convolution*, not the quantitative distance to all positive mixtures in the operator criterion below. The complete Giulini–Travaglini article was not verified in this pass. The Casimir heat multiplier is standard: [Menotti–Onofri, NPB 190 (1981), 288–300](https://www.sciencedirect.com/science/article/pii/0550321381905605) introduce the alternative group heat action, and [Aroca–Fort–Gambini Eq. (36)–(37)](https://arxiv.org/pdf/hep-th/9605068#page=8) give its character form explicitly. Here the heat measure is an example *inserted in one seam*, not a replacement for the Wilson action.

In [frozen Theorem 2](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion) write \(T=R^*R\), \(R=C^{1/2}\Pi M\), actual kinetic factor, Gauss projection and spatial half-step. At each star use a nonempty proper subset of oriented links. Write \(\rho(g)\) for the product of rotations on those subsets and \(P=P_J\) for the joint selection of highest weights at most \(J\). For a Borel probability \(\mu\) on \(SU(2)^m\), compare the two true one-step sandwiches by
\[
 d(\mu)=\sup_{0\ne f\in\mathcal H_{\mathrm{phys}}}
 \frac{\left|\langle f,R^*(P-\int\rho(g)\mu(dg))R f\rangle\right|}
      {\langle f,T f\rangle}.
\]
These are relative to the exact original positive step, not to a volume-extensive scalar envelope. The denominator equals \(\|Rf\|^2\). At any fixed \(\beta>0\) the strict Wilson character coefficients make \(C^{1/2}\) injective with dense physical range; \(M\) is a positive invertible multiplication preserving the physical space. Thus \(d\) is the supremum over physical midpoint vectors, with the twists compressed by the Gauss projector. Gauge-transforming only at the marked roots conjugates the associated \(g_i\) independently. Pairings of physical vectors are unchanged, so no generality is lost in independently centralizing \(\mu\). The resulting partial-color multiplier is real for SU(2).

## 2. Physical tests and lower bound even for correlated twists

For each separated root select the crossing plaquette in the frozen theorem, containing one selected link at its own star, with disjoint edge sets and no selected link of any other star. The normalized physical function \(\prod_i\chi_{n_i}(U_{p_i})\) has twist pairing
\(\prod_i\phi_{n_i}(g_i)\), where \(\phi_n=\chi_n/(n+1)\), by Haar orthogonality. The sharp target is 1 when every \(n_i\le J\), 0 otherwise. This uses disjoint link integration in the Hilbert-space tests, not independence under the interacting Wilson law or under \(\mu\).

Compare all \(n_i=J\) to the uniformly averaged \(m\) alternatives with just one \(n_i\) increased to \(J+2\). The target difference is 1, so the difference of their measured pairings is at least \(1-2d(\mu)\). The choice of \(J+2\), not \(J+1\), preserves center parity. For a class angle \(\theta\),
\[
 \phi_J-\phi_{J+2}=\frac{2}{J+3}
       [\phi_J-\cos((J+2)\theta)],\qquad
 |\phi_J-\cos((J+2)\theta)|\le25(1-|\phi_J|).
\]
Here is a direct check of the second inequality. Replace \(\theta\) by \(u=\min(\theta,\pi-\theta)\); both terms pick up the same parity sign. If \(0\le u\le2/(J+1)\), \(\phi_J(u)\) is nonnegative. Its weight average \((J+1)^{-1}\sum_{k=0}^J\cos((J-2k)u)\) and \(1-\cos x\ge 2x^2/\pi^2\) on \(|x|\le\pi\) give \(1-\phi_J(u)\ge 2u^2J(J+2)/(3\pi^2)\). The triangle inequality through 1 and \(1-\cos x\le x^2/2\) give a numerator at most \(u^2[J(J+2)/3+(J+2)^2]/2\); their ratio is at most \(5\pi^2/2<25\) for \(J\ge1\), with equality of both zeros at \(u=0\). If \(u\ge2/(J+1)\), then \(|\phi_J(u)|\le ((J+1)\sin u)^{-1}\le\pi/4\) by \(\sin u\ge2u/\pi\); the ratio is less than 9.

For each vector of twists put \(a_i=|\phi_J(g_i)|\) in \([0,1]\). The absolute difference between its original all-\(J\) product and the once-raised average is no greater than
\[
 \frac{50}{m(J+3)}\sum_i(1-a_i)\prod_{j\ne i}a_j
 \le\frac{50}{m(J+3)}.
\]
The sum is a probability of exactly one failure for auxiliary independent Bernoulli variables with these deterministic success parameters. This proof does not assign an independent law to the twists. Equivalently the sum is a sub-sum of the expansion of the product of \(a_i+(1-a_i)\). Integrating under the same positive \(\mu\) proves the claimed lower bound. If a finite nonnegative measure is not mass-normalized, \(d\) controls its mass by \(1+d\) using the physical constant test, and the argument still gives \((1-c)/(2+c)\) when positive, with \(c=50/[m(J+3)]\). Allowing finite positive mass instead of a probability still cannot make the error vanish.

## 3. Matching limit, and exact boundaries of the claim

A half-and-half mixture of the all-identity twist and **joint product** Haar is \((I+P_0)/2\), where \(P_0\) selects all zero colors. It has error at most one half since \(P_0\le P_J\). At \(J=0\), product Haar itself is exact, explaining the required \(J\ge1\). For a single star the order of the approach to one half is sharp: let \(a=J(J+2)\), \(b=(J+1)(J+3)\) and use the positive group heat measure at \(t=2\log 2/(a+b)\). On all irreps its multiplier is \(e^{-tn(n+2)}\). Monotonicity makes the two edge errors \(1-\frac12e^\delta\) and \(\frac12e^{-\delta}\), where \(\delta=(b-a)\log 2/(a+b)>0\); the second is larger. Thus the best error is at most \(\frac12e^{-\delta}\), improving on one half by order \(1/J\) as \(J\to\infty\). We do not claim the exact minimizer or a matched \(1/(mJ)\) correction for many stars.

The comparison takes place in the **relative physical operator** norm. It cannot exclude a different positive kernel representation not made from these local rotations or a measure tailored to a particular band, Gibbs density, or source expectation. It is not a lower bound on stress overlap, occupation of high colors or the physical spectrum. In particular no gapped or massless comparator is classified by this result. The uniform input in the frozen signed-period theorem is not recovered from the old raw positive twist estimate by an operator-small edit, and the determinant/Ritz/trace Hölder deductions remain ordinary known analysis. Classification: a quantitative nonimplication derived from classical character identities and genuine Wilson seam geometry; the original interacting midpoint estimate is a nontrivial extension relative to the identified prior statements, with worldwide priority unresolved. Readiness B remains.

[Exact internal replay](verify-paper-i-positive-twist-approximation-2026-12-22.mjs) verifies the adjacent-parity character identity and inequality with rational class cosines, plus the deterministic product bound. The proof, not the finite arithmetic grid, gives the uniform statement.
