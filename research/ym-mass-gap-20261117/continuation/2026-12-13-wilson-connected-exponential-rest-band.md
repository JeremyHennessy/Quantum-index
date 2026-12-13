# Connected Wilson rest cancellation down to exponentially soft frequencies

December 13, 2026 UTC · Track A C/D1 · exact base 9496a1b3887cd4ded80757085d82a99c6ab2479a. Actual compact SU(2) ordered time limit on a fixed spatial cubic regulator; original Gauss trace and thermal period. Research only.

**Advance.** The quartic bound for the complete signed Wilson rest weight now reaches a frequency floor exponentially small in the electric-to-magnetic ratio, rather than the earlier quadratic floor. This uses a finite, optimally stopped local charge and controls its **complete connected thermal error** in the actual interacting law. The proof neither bounds the diverging short bridge score of the isolated neutral virtual operator nor discards it. It avoids shrinking the two temporal blocks. The weight below the new floor and the native continuum stress still remain open.

## 1. Statement in original units

Use the original Hamiltonian \(H=\Delta k+gV\), \(k=\sum_e C_e\), \(C_e\) the SU(2) link Casimir with eigenvalues \(j(j+2)\), \(\kappa=1/(2\Delta)\), \(x=g/\Delta>0\). On a finite cubic torus with side lengths at least four, \(V=\sum_p(1-w_p)\) is the actual spatial Wilson magnetic term, \(w_p\) the normalized plaquette trace; \(N\) is the number of plaquettes, also the number of links. Keep the full physical Gauss space, original \(Z_B=\operatorname{Tr}e^{-BH}\), and \(B\ge48\kappa\). Assume \(\kappa g\le10^{-7}\) as in the [ambient thermal bridge theorem](2026-12-12-wilson-thermal-bridge-regeneration.md), and \(x\le x_0\) sufficiently small, with an absolute \(x_0\) specified by the constants of the proof. Neither \(xN\) small nor thermal concentration in finitely many electric labels is required.

The complete signed ordered rest source is \(S=\Delta(k-xV)\), at spatial momentum zero. The norm \(\|\cdot\|_{J,B,*}\) is the genuine balanced norm in the [connected rest theorem](2026-12-13-wilson-connected-rest-band.md#1-actual-setting-and-spectral-norm), with both full original Gibbs legs, on positive Bohr differences in \(J=[\epsilon,\Omega]\subset(0,\Delta/2]\). Let \(\mathcal E\) and \(\Gamma_0=\Delta\Gamma\) be the actual integer \(k\)-grade average and inverse from the [initial finite commutator](2026-12-13-wilson-collective-rest-neutral-virtual.md#2-exact-local-charge-elimination-through-the-neutral-correction). Put \(T=(I-\mathcal E)V,\ A_1=\Gamma_0 V,\ U=\frac12\mathcal E[T,A_1]=\Delta U_2\); \(U\) is the **same** neutral correction in dimensionless units.

There exist volume-independent \(C,c,\gamma>0\) such that
\[
 \left\|\frac{S-2\Delta x^2 U}{\sqrt N}\right\|_{J,B,*}
 \le C\Delta e^{-cB/\kappa}
       \left(x^3+x^2\frac{\Omega}{\Delta}
             +\frac{\Delta}{\epsilon}e^{-\gamma/x}\right),             \tag{1}
\]
and \(\|2\Delta x^2 U/\sqrt N\|_{J,B,*}\le C\Delta x^2e^{-cB/\kappa}\). In particular if \(\epsilon\ge\Delta e^{-\gamma/(2x)}\), the entire signed balanced band weight is \(O(\Delta^2 x^4)e^{-2cB/\kappa}\). On these bands the approximation is smaller than that **absolute** scale in norm when \(x\to0,\ \Omega/\Delta\to0\), not necessarily small relative to the actual neutral weight, which can vanish. For the original oriented norm the same bound is multiplied by \(e^{B\Omega/4}\) (squared weight by \(e^{B\Omega/2}\)). The positive band may contain true thermal lines; this is not a spectral threshold.

## 2. Local factorial normal form: actual charge, no convergent unitary assumption

Perform the algebra upstairs on the full tensor-product rotor space, then restrict all results to Gauss. The maps \(\mathcal E\) and \(\Gamma_0\) preserve each link support and gauge invariance, \(\|\mathcal E\|\le1,\ \|\Gamma_0\|\le b=\pi/2,\ [k,\Gamma_0 F]=(I-\mathcal E)F\). These assertions follow from exact averaging of product rotor rotations, including the Fourier multiplier of the sawtooth. No link is conditioned to be flat. All formal coefficient operations can be computed on the common dense core of finite Peter–Weyl vectors: multiplication by the fundamental plaquette character has finite representation steps on a finite lattice, and the two grade maps preserve finite propagation there.

For the estimate it is useful to keep each interaction decomposition as a multiset of local terms (do not combine coefficients to conceal their costs). Define \(\|F_j\|_{\rm loc}=\max_e\sum_{X\ni e}\|F_{j,X}\|\) for a specified sum of supported terms, with degree \(j\) support a link-connected union of at most \(j\) original plaquettes. The ambient decomposition can use the whole connected containing set even when some factors act trivially. Each support has at most \(4j\) links. In the termwise commutator of degrees \(r,s\ge1\), disjoint supports commute and
\[
 \|[F_r,G_s]\|_{\rm loc}\le 8(r+s)\|F_r\|_{\rm loc}\|G_s\|_{\rm loc}.
\]
For a link in the union choose the factor containing it; sum the other factor over all links of its support, plus the symmetric choice. The output union is connected. Dividing order \(j=r+s\) by \(j!\) turns the same bound into \(8(\|F_r\|_{\rm loc}/r!)(\|G_s\|_{\rm loc}/s!)\), since \(\binom{j}{r}\ge j\). The factorial normalization is for the coefficient bound, not the physical coupling series.

Use a single formal generator \(A(z)=\sum_{j\ge1}z^j A_j\), \(B(z)=\sum_{j\ge1}z^j B_j\), and recursively define \(F(z)\) by
\[
 F=z e^{\operatorname{ad}_A}V
       -\sum_{r\ge1}\frac{\operatorname{ad}_A^r B}{(r+1)!},
 \qquad A_j=\Gamma_0 F_j,\quad B_j=(I-\mathcal E)F_j .
\]
The right side determines \(F_j\) from orders \(<j\). Each \(F_j\) and \(B_j\) is self-adjoint, \(A_j\) is skew; \([k,A]=B\) as a termwise identity. Thus
\(e^{\operatorname{ad}_A}(k+zV)=k+\mathcal EF\) formally, exactly grade-diagonal coefficient by coefficient. In particular no small denominators of the *interacting* Hamiltonian were inverted.

A convergent **scalar majorant** controls this possibly divergent operator series. Take \(v=8\) as an upper bound on the displayed \(V\) local norm and let \(f(w)\) be the analytic germ at zero with \(f(0)=0\) satisfying
\[
 f=w v e^{8 b f}+2f\sum_{r\ge1}\frac{(8b f)^r}{(r+1)!}.
\]
All coefficients are recursively nonnegative, and the derivative in \(f\) of the right side at \(w=f=0\) is zero. The analytic implicit function theorem gives a nonzero radius independent of volume and \(\Delta\). The factorial-normalized commutator bound, \(\|\mathcal E\|\le1\), and the bounds on \(A_j,B_j\) dominate each \(\|F_j\|_{\rm loc}/j!\) by \([w^j]f\). This proves a uniform geometric majorant for those normalized coefficients.

Define the formal dressed charge \(q(z)=e^{-\operatorname{ad}_A}k=k+\sum_{j\ge1}z^j Q_j\). Its bounded part is \(\sum_{r\ge0}(-1)^r\operatorname{ad}_A^r B/(r+1)!\) and is dominated in the same factorial-normalized sense by \(2f\sum_{r\ge0}(8b f)^r/(r+1)!\). Thus the per-link interaction norms of \(Q_j\) are at most \(C_1^j j!\). Each term has support a connected union of at most \(j\) plaquettes. The leading terms are fixed, not chosen later to change the source:
\[
 Q_1=T,\qquad
 F_2=[A_1,\mathcal EV]+\tfrac12[A_1,T],\qquad
 Q_2=[A_1,\mathcal EV]+U .
\]
An independent sign check is \(B_2-\frac12[A_1,B_1]=[A_1,\mathcal EV]+U\) with \(B_1=T\).

There is no use of the infinite unitary at \(z=x\): on the common core, coefficient conjugation is an algebraic automorphism, so \([k+zV,q(z)]=0\) coefficient by coefficient because \([k,k+\mathcal EF]=0\). Stopping at any integer \(m\ge2\) then gives the **exact finite identity**
\[
 q_m=k+\sum_{j=1}^m x^jQ_j,\qquad
 [k+xV,q_m]=x^{m+1}[V,Q_m].                                      \tag{2}
\]
The right side has connected degree \(m+1\). For \(j\ge2\), \([k,Q_j]=-[V,Q_{j-1}]\) on the core is bounded; closure of the rotor generator then extends domain preservation to \(D(k)\). \(Q_1=T\) preserves this domain because smooth compact Wilson multiplication does and \(\mathcal EV\) commutes with \(k\). In the first-order cancellation combine \([k,T]+[V,k]=0\) on the core, without asserting that either first commutator is bounded. Formula (2) is therefore a bounded commutator form on \(D(k)\); it is legitimate between genuine spectral vectors. In fact \(k\psi=(E/\Delta)\psi-xV\psi\) also belongs to \(D(k)\) for a true eigenvector. Both sides preserve Gauss. This construction supplies no convergent rotation of the full Hamiltonian, nor an approximation to dynamics at any claimed time.

## 3. Paying growing supports in the original connected law

This step is needed to stop at \(m\) tending to infinity; a fixed-support covariance constant with unspecified growth is not enough. For one term with support \(X\) of degree \(j\), use only the **nonshrinking** two original blocks of the [exact bounded operator insertion](2026-12-13-wilson-connected-rest-band.md#2-bounded-link-operators-have-exact-local-wilson-bridge-scores), \(\ell/\kappa\in[12,24]\). Conditional surrounding heat is on \(|X|\le4j\) links, bounded above and below by its true product free kernels times \(e^{\pm\ell b_X}\) on each piece, \(b_X\le Cg|X|\). The free compact link ratio comparing the diagonal norms to the off-diagonal two-piece kernel is bounded by a fixed constant per link. The exact normalized score therefore has sup norm at most \(C_2^j\|F_{j,X}\|\). It depends on at most \(C_3j\) actual anchors, exterior seeds and possible gauge-seam coordinates; these remain within the link and plaquette halo of \(X\) and at most a fixed number of adjacent time blocks. This support count follows by finite incidence, two blocks only, and the multiplication terms touching \(X\); it does not count all paths in its enclosing box.

At two opposite midpoint insertions the interiors are disjoint even when \(X,Y\) spatially overlap. The exact product identity from the same bridge theorem uses the original positive law and yields the full centered thermal covariance, including correlated conditional means. For roots \(e\in X,f\in Y\) assign each local term deterministically to one link in its support. Each score is within spatial distance \(C_4j\) of its root. The original Gauss-inclusive Dobrushin bound, [Eq. (3)](2026-12-12-wilson-thermal-bridge-regeneration.md), is at most \(C_5^j\|F_{j,X}\|\|F_{j,Y}\| q_*^d\) with \(q_*=1/8\), using the trivial bound at overlapping score supports. Influence graph distance \(d\) is at least \((M/2-4)_+\) in the time direction and at least \((d_{\rm sp}(e,f)-C_6j)_+/4\) from the spatial embedding. Use half of the sum of both lower bounds. The torus row sum of \(q_*^{(d_{\rm sp}(e,f)-C_6j)_+/8}\) is \(O((1+j)^3)\) with no dependency on volume; count by periodic distance shells, which do not exceed the corresponding Euclidean-volume polynomial. The per-root mass of the assigned terms is bounded by the local norm. Thus summing over all pairs, dividing by \(N\), and taking the square root gives, at any positive band,
\[
 \left\|\frac{F_j}{\sqrt N}\right\|_{J,B,*}
 \le C_7^j e^{-c B/\kappa}\|F_j\|_{\rm loc}.                       \tag{3}
\]
For complex coefficients use the adjoint at the reflected endpoint; scalar centering drops no positive band mass. Constants absorb small \(M\). It suffices that the exponent \(c>0\) of the earlier fixed-support midpoint covariance still holds (e.g. \(c=(\log 8)/192\)); the extra support price is only exponential in degree. No total-variation assertion about short bridges enters (3).

Apply (3) separately to \(Q_j\) and the true commutator in (2). For some absolute \(D\ge1\) absorbing all support/commutator constants, the connected norm of \(Q_j/\sqrt N\) is bounded by \(D^j j!e^{-cB/\kappa}\) and that of \([V,Q_m]/\sqrt N\) by \(D^{m+1}(m+1)!e^{-cB/\kappa}\). Choose \(m=\lfloor1/(4Dx)\rfloor\) with \(x_0\le1/(12D)\) and \(\kappa g\) in the admitted range. The ratios \(Dx(j+1)\) through \(m+1\) are at most \(1/2\). Consequently the sum of the connected terms from \(j=3\) to \(m\) costs \(O(x^3)e^{-cB/\kappa}\) and the connected commutator error in (2) costs at most \(2^{-(m+1)}e^{-cB/\kappa}\le e^{-\gamma/x}e^{-cB/\kappa}\) with \(\gamma=(\log2)/(4D)\). On actual spectral pairs with \(E_m-E_n\ge\epsilon\), restore the factor \(\Delta/\epsilon\) to infer the same bound for \(q_m/\sqrt N\) on the band. This is not an estimate on the unbounded charge at equal energy.

## 4. Keep the whole signed source, including the neutral piece

For \(\omega=E_m-E_n\ne0\), the dimensionless \(h=H/\Delta\) is diagonal and \([h,A_1]_{mn}=(\omega/\Delta)(A_1)_{mn}\). The exact rest identity is
\[
 \big(S/\Delta-2x^2U\big)_{mn}
 =2(q_m)_{mn}
 -2x(\omega/\Delta)(A_1)_{mn}
 +2x^2\big((I-\mathcal E)([V,A_1]-Q_2)\big)_{mn}
 -2\sum_{j=3}^{m}x^j(Q_j)_{mn}.                                \tag{4}
\]
In this display the truncation order \(m\) and an eigenvector subscript \(m\) are independent. The neutral part of \([V,A_1]-Q_2\) equals \(U\): \([V,A_1]-Q_2=[T,A_1]-U\). Thus (4) does not erase surviving neutral fluctuations by grade filtering.

For \(A_1\) and the charged term of (4), reuse the [exact connected charge recurrence](2026-12-13-wilson-connected-rest-band.md#4-charge-the-complete-signed-rest-mark-without-sacrificing-connected-scaling). Its dimensionless factor is \(|\omega/\Delta|\,\|\Gamma_0\|\le\pi/4\); the iterates keep the original support and \([V,\Gamma_0^j W]\) adds a bounded halo only once, so the connected norm of each charged family on the band has the extra factor \(O(x)\) after geometric summation, with constants independent of volume. Multiplying the two marked terms by their factors in (4), and using (2)–(3) on the others, proves (1). The true \(U\) is a fixed degree-two local interaction and its bound is just (3). The physical dynamics and partition were never switched to the grade-diagonal formal model.

## 5. Falsification, precedent and precise next limit

- This does not contradict the [actual short-bridge \(U_2\) failure](2026-12-13-wilson-actual-virtual-short-score.md). The proof never bounds that score as \(\ell\downarrow0\). Its sole growing cost is the **spatial support size** with a fixed positive heat time proportional to \(\kappa\).
- The bound is an **upper on total band weight**, not a frequency power law. The earlier [homogeneous compact positive band](2026-12-13-wilson-homogeneous-quartic-rest.md), [zero-slope hot transitions](2026-12-13-wilson-zero-slope-leading-weight.md), and [protected soft crossing](2026-12-13-wilson-protected-crossing-soft-rest.md) are compatible. Concentrating even a very small nonzero band mass below the exponential floor can defeat an inverse-5/2 estimate. There is no interchanging \(\epsilon\downarrow0\) with \(x\downarrow0\).
- Maxwell has no such compact-Haar regeneration/quantized local homological estimate in this formulation; the result is not a way to infer a gap from gauge neutrality, Ward signs, bounded local scores, heat-trace smallness, or dropping exterior means. Logarithmically soft, hidden low-energy and coherent neutral transmission remain live controls. The ordered weak-magnetic regulator used here is **not** logarithmic-coupling isotropic spatial refinement; \(S\) is its actual zero-momentum rest mark above, not an asserted calibration of the full continuum scalar source.
- Classical inputs: [Kogut–Susskind compact rotor Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395); [Abanin–De Roeck–Ho–Huveneers, Theorems 3.1–3.2](https://arxiv.org/pdf/1509.05386#page=9) for integer-charge prethermal normal forms and nearly conserved dressed charges; [Bravyi–DiVincenzo–Loss, §4.3 Theorem 2](https://arxiv.org/pdf/1105.0675#page=33) for linked-cluster perturbation scope; [Rebeschini–van Handel, Theorem 2.4](https://arxiv.org/pdf/1308.4117#page=8) for the Dobrushin comparison framework. This proof only needs a stopped polynomial commutator, not the stronger convergent conjugation or dynamical approximation of those theorems, so do not compare the two exponents as if the statements were identical. The scoped new application is paying the complete original signed Wilson spectral band with the explicit connected cost for all degrees.
- [Exact-arithmetic checks](verify-wilson-connected-exponential-rest-band-2026-12-13.mjs): two repeated-grade finite controls and an exact single-square character matrix fixture through orders 7–8; 50 true block/adjoint checks, 56 generator and coefficient checks, 178 stopped-commutator checks, 50 independently multiplied conjugation postimages, 12,720 factorial bracket inequalities and 20 cutoff checks. The matrices test the formula, not volume or continuum. Internal review only.
  
**Next decisive estimate:** control actual source weight in the omitted ultra-soft band or develop a physical-scale analogue with the measured normalized source and no small \(\kappa g\) regeneration. Upgrading only the fixed-order perturbation or optimizing this exponential constant cannot establish the all-shell inverse moment.
