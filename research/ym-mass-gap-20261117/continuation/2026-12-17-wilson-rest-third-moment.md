# Volume-uniform third energy moment of the actual weak Wilson rest mark

Track A D1 · December 17 UTC · exact parent bcedae0c799352093346827125b5a1843448b2a6. This replaces a bare extensive bound on two time derivatives by an original-law third energy-moment budget. It controls the ultraviolet tail more strongly, including high common energies with arbitrarily close relative differences still retained, but does not control the infrared weighted sum.

## Original law
On the same finite periodic three-dimensional spatial lattice and unit SU(2) link metrics as the [first-moment estimate](2026-12-17-wilson-weak-rest-fsum.md), let \(H=-a\Delta+\kappa W\), \(a=(2\kappa)^{-1}\), \(M=2\kappa W/\sqrt{V}\), and \(U=\kappa W\), where \(W\) is the sum of elementary Wilson defects. All positive-frequency matrix elements of the actual homogeneous signed mark equal those of \(M\). Work in the gauge-invariant subspace, with the actual finite-box Gibbs state at period \(B>0\) or the vacuum. Use \(\mu\) for its positive oriented commutator measure. Define \(X=2\nabla W/\sqrt V\), \(d=\mathrm{div}X\), \(S=\nabla X\), and \(D=X\cdot\nabla+d/2\). All three operators \(H,M,D\) preserve the Gauss subspace. The product rule gives \([H,M]=-D\).

**Claim.** For a constant independent of \(\kappa\ge1\), spatial volume and period,
\[
  \int_0^\infty w^3\,\mu(dw)
    \le C\bigl[\langle H\rangle/V+\kappa^{-1}\bigr].
\]
In particular it is bounded in the weak-Wilson vacuum and at \(B\ge c\log(2+\kappa)\) in the same lattice units. No curvature bound or independence assumption is used.

## Second transport derivative on the actual law
On smooth functions \(D\) is skew adjoint. Put \(A=iD\), then \(|A_{ji}|=|E_j-E_i|\,|M_{ji}|\). Pairing the ordered pairs gives
\[
 2\int w^3\mu(dw)
 =\langle[A,[H,A]]\rangle
 =\langle[[H,D],D]\rangle.
\]
This identity can be interpreted directly in eigenvector forms. For fixed finite box \(A\) is first order with smooth coefficients. Elliptic estimates on the compact link space bound its form energy on an eigenvector by a finite-box polynomial in the energy; the positive-time weighted heat trace makes the pairing absolutely convergent. The uniform estimate below is on the final local quadratic form, not on that preliminary polynomial.

Since \(X\) is a gradient, \(S\) is symmetric. The real symmetric operator \([\Delta,D]\) has principal part \(2S\); subtract \(2\,\mathrm{div}(S\nabla)\), then the remaining real formally symmetric operator is multiplication (a real first-order formally symmetric principal coefficient must vanish). Evaluating on \(1\) sets it equal to \(\Delta d/2\). Hence \(T=[H,D]=-2a\,\mathrm{div}(S\nabla)-a\Delta d/2-XU\). For smooth \(f\), integrate \(2\operatorname{Re}\langle Tf,Df\rangle\) by parts. In the gradient form use \(\nabla(Xf)=\nabla_X\nabla f+S\nabla f\); the \(d S\) term from transport by \(X\) cancels against the half-divergence in \(D\). The cross term with \(\nabla d\) becomes a divergence. The multiplication part uses \([b,D]=-Xb\). The exact resulting form is
\[
 2a\!\int (2S^2-\nabla_X S)(\nabla\bar f,\nabla f)
 + \int [X(XU)-a\,\mathrm{div}(S\nabla d)+(a/2)X(\Delta d)] |f|^2 .
\]
No complex gauge phase or sign assumption on the magnetic transition matrix is involved. The [Laurent fixture](verify-wilson-rest-third-moment-2026-12-17.mjs) independently compares the complete operator identity on a flat circle in formal monomials, including nonconstant \(d\), and tests all terms rather than positivity alone.

## Paying the geometry and the UV tail
Derivatives of any fixed order of one plaquette defect are uniformly bounded on its four links. Each link is incident to a bounded number of plaquettes. In block link coordinates \(S\) has a bounded number of nonzero blocks in each row and each block is at most \(C/\sqrt V\). The same locality gives \(\nabla_X S\) blocks at most \(C/V\), because the additional differentiated index belongs to one of the incident plaquettes and \(X_e=O(V^{-1/2})\) on each link. Product covariant derivatives introduce no cross-link terms. Thus the form's tensor norm is at most \(C/V\), and the kinetic term costs \(C\langle-a\Delta\rangle/V\). For the scalar terms, \(\Delta W=12(\#p-W)\) by the exact unit-quaternion trace eigenvalue \(-3\) at each of four incident links. Consequently every component of \(\nabla d\) and of \(\nabla\Delta d\) is \(O(V^{-1/2})\); \(\mathrm{div}(S\nabla d)\) and \(X(\Delta d)\) sum \(O(V)\) terms bounded by \(C/V\). They cost \(O(a)\).

The potential term, for \(\alpha=2/\sqrt V\), is \(X(XU)=2\alpha^2\kappa\,\mathrm{Hess}\,W(\nabla W,\nabla W)\). \(\mathrm{Hess}\,W\) has constant operator norm by row locality, and \(|\nabla W|^2\le32 W\) by the exact local gradient budget. Thus the potential term costs at most \(C\langle\kappa W\rangle/V\), even in nonflat or exceptional configurations. Adding the three estimates proves the claim.

The inverse-fifth tail above \(\Lambda\) is now at most \(C\Lambda^{-8}(\langle H\rangle/V+\kappa^{-1})\), versus the previous \(\Lambda^{-6}\). In the vacuum, Cauchy–Schwarz between the first and third moments also bounds \(\|L M\|^2_{L^2(\psi^2)}=\int w^2\mu(dw)\), where \(L\) is the true ground-state diffusion. This estimates the **combined**, centered drift of the entire mark; it does not discard covariance or assert a pointwise curvature estimate.

## Falsification and remaining obstacle
A gapless positive density \(w^4/\log(1/w)\) near zero passes both positive moment bounds yet fails the inverse fifth. A decoupled gapped extensive spectator need not have small global heat trace to pass a source-only estimate. The proof keeps coherent non-Abelian curvature via exact derivative estimates and all common energies via the trace pairing; neither gives suppression of low-difference neutral weight, which remains unpaid. If \(w_{\rm phys}=c w\) and \(M_{\rm phys}=ZM\), the third moment bound costs \(c^3|Z|^2\); no uniform physical refinement or continuum moment follows. No new mass-gap or priority claim. Next target: an actual low-frequency interacting estimate, not another positive moment.
