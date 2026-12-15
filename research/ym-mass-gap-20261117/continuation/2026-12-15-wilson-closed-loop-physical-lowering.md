# Cooling a closed-loop component by true Wilson energy lowering

December 15, 2026 UTC · Track A C/D1 · base 982cf2aef1b2a5cced496ba769aa79055bdf3bbb. Ordered compact SU(2), fixed spatial mesh, full Gauss Hilbert space. Research only.

**Result.** A local, block-selected part \(J^c\) of the actual electric-diagonal rest mark \(J\) retains its entire \(K=9\) electric compression, including the previously nonzero connected six-loop term. It has a quasi-local dressing \(\widehat J^c\), differing by \(O_{\rm loc}(g^8)\) in every fixed polynomial localization norm. This dressed source has the original-period true positive commutator shell bound
\[
 \mu_{\widehat J^c,B}([\eta,2\eta])
 \le C g^4 e^{-5B/2}(1+g/\eta)^3 .
\]
No \(Bg\) restriction or volume restriction is used. In the bare selected part the explicit error is \(C g^{16}(1+g/\eta)^3\) in addition to that bound. The exponential in the dressed estimate is obtained by **actual physical energy lowering** on the full original Gauss Gibbs state, not by interpreting a low bare electric occupation as an absence of soft physical transitions. Neither the exterior-charged complement nor the remainder of the full signed source is paid by this construction.

## 1. From a local closed singlet to a true lowering operator

Keep exactly the order-five unitary and transformed actual Hamiltonian \(G=K+D+R\) from the [uncut signed rest theorem](2026-12-15-wilson-uncut-submagnetic-rest-bound.md). In that frame \(D\) is finite-range, commutes with \(K\) term by term, and is \(O_{\rm loc}(g)\). The exact \(R\) is \(O_{\rm loc}(g^6)\) with exponential locality; there is no operator-norm bound \(O(g^6)\) independent of the volume on the entire \(R\). Set \(G_d=K+D\) only as a comparison generator.

Fix a bounded-radius link support \(Y\); let \(\phi\) be a normalized nonvacuum \(K_Y\)-eigenvector of eigenvalue \(\lambda\le9\) which is invariant under **all** vertex gauge actions on \(Y\), including its boundary vertex actions. The local ground vector is \(\Omega_Y\). Then \(A=|\Omega_Y\rangle\langle\phi|\otimes I_{Y^c}\) is a bounded, genuinely physical operator, and \([K,A]=-\lambda A\) on the domain. There are only finitely many such local modes in each fixed support (including all intertwiners), independent of total volume. The shortest nonzero closed support has at least four edges, hence \(\lambda\ge6\) in the stated tori. Pick a smooth compactly supported \(f_\lambda\) equal to one on a neighborhood of \(-\lambda\) and supported in \((-\lambda-1,-\lambda+1)\). Define
\[
 A^-=\int \widehat f_\lambda(t)e^{itG}A e^{-itG}\,dt
\]
with Fourier normalization chosen so that \((A^-)_{mn}=f_\lambda(E_m-E_n)A_{mn}\). Thus \(A^-\) lowers the actual finite-volume physical energies by at least 5.

Here is a local proof of the required accuracy. In the \(G_d\) generator, \([K,D]=0\) implies by the repeated bounded commutator identity
\((\mathrm{ad}_{G_d}+\lambda)^6 A=\mathrm{ad}_D^6 A\); the latter is a bounded finite-range operator of norm \(O(g^6)\). We only use electric commutators on exact grade eigenoperators. The multiplier \(h(\omega)=(f_\lambda(\omega)-1)/(\omega+\lambda)^6\) is smooth with all derivatives integrable and decays at infinity; its Fourier transform is integrable with all polynomial time moments. The integral with multiplier \(h\) applied to the sixth commutator therefore gives \(f_\lambda(\mathrm{ad}_{G_d})A-A\) with norm \(O(g^6)\). This identity can be checked as a matrix-element identity in the exact \(G_d\) spectral basis and represented by a bounded Fourier integral; it requires no boundedness of arbitrary powers of the unbounded \(K\).

For the comparison of the two filters, use the exact Duhamel formula for the difference of time automorphisms, consisting of one insertion of \(\mathrm{ad}_R\) between the two evolutions. The following support estimates also establish polynomial localization, not just a global norm comparison:

* Give a rooted observable a seminorm consisting of its norm and the supremum of \((1+r)^m\) times its norm distance to the ball algebra of radius \(r\). An approximant within a fixed factor of this distance can be chosen by the vacuum-product conditional expectation on the outside links (which is contractive and gauge-equivariant). Differences of successive dyadic ball approximants give a shell decomposition with a summable loss of any fixed number of powers.
* Evolution by either generator maps a higher seminorm to a lower one with a polynomial time cost: truncate an input approximant to radius \(r/2\) and evolve it by the interaction restricted to radius \(r\). For \(r>C(1+g|t|)\) the Lieb–Robinson boundary error is bounded by a polynomial in \(r,|t|\) times \(\exp[-c(r-Cg|t|)]\); for smaller \(r\) use norm preservation. The decay of the original support approximation then gives the claim. Unbounded link Casimirs are included only as onsite dynamics and do not propagate support; cf. [Nachtergaele–Sims–Young, §§3, 6.5.1](https://arxiv.org/pdf/1810.02428).
* The commutator with \(R\) maps higher seminorms to lower ones with size \(O(g^6)\). For a supported summand in a ball of radius \(u\), only interactions whose supports intersect that ball contribute. Their norms sum to \(O(g^6(1+u)^3)\), and terms extending distance \(r-u\) beyond the ball give an exponential tail by the weighted interaction norm. Split the shell decomposition at \(u=r/2\) and absorb the cubic factor by starting with a larger seminorm index.

It follows that Duhamel's difference costs \(O(g^6)\) times a polynomial in time in every fixed seminorm. Both filter kernels have every polynomial time moment, so
\[
 \|A^- - A\|_{\mathrm{loc},m}\le C_m g^6
\]
for each fixed \(m\). This conclusion uses the *existing* normal form, not a new higher order approximation to the thermal or physical evolution. It separates the virtual overlap error from the exact frequency support of \(A^-\).

## 2. Preserve the actual closed-loop part of the mark

Decompose the existing electric-diagonal sum \(J\) into local finite-range \(J_X\)'s, each of size \(O(g^2)\). Subtract its local vacuum scalar. This removes only a scalar from the rest source and makes \(J_X\) annihilate the constant vector in \(X\). Enlarge \(X\) by six lattice edges to \(Y\). On \(Y\) let \(P_Y^c\) project to the **entire** nonvacuum all-vertex-invariant subspace with \(0<K_Y\le9\). Form
\[
 J_X^c=P_Y^c J_X P_Y^c=\sum_{\alpha,\beta} j_{\alpha\beta}A_\alpha^*A_\beta,\qquad
 \widehat J_X^c=\sum_{\alpha,\beta} j_{\alpha\beta}(A_\alpha^-)^* A_\beta^- .
\]
The matrix \(j\) is the actual compressed local source, not an assumed positive form. The sum is finite uniformly in volume. Replacing the two factors costs \(O(g^8)\) in each fixed polynomial localization seminorm. It also preserves self-adjointness.

This is not merely an arbitrary plaquette diagnostic. In the full unperturbed \(K=9\) physical shell, the states are normalized simple fundamental six-loops (the [bare shell classification](2026-12-14-wilson-six-loop-opposite-slope-rest.md) proves it on these tori). If a matrix element of \(J_X\) between two such loops is nonzero, both loops must meet \(X\). If neither meets \(X\) the local vacuum annihilation gives zero. If only one meets, the unchanged external electric support would need simultaneously six links and fewer than six links, which is impossible by Peter–Weyl label orthogonality. Thus both loops are fully inside \(Y\) and are invariant at all \(Y\) vertices. Sandwiching with \(P_Y^c\) leaves their matrix element unchanged. Summing gives
\[
 P_{K=9} J^c P_{K=9}=P_{K=9}J P_{K=9}.
\]
That preserves, in particular, the leading nonzero connected six-loop cross-slope coefficient. This is an equality of the **bare electric compression of a source**; it does not assert that the \(K=9\) projection is a true spectral projection for \(G\), nor that \(\widehat J^c\) by itself reproduces the true signed-source thermal measure.

## 3. Exact original-period thermal inequality and the shell

For each true \(A^-\), termwise detailed balance on its negative-frequency support gives
\[
 \langle (A^-)^*A^-\rangle_{B,G}
   \le e^{-5B}\langle A^-(A^-)^*\rangle_{B,G}
   \le C e^{-5B}.
\]
The lower-energy endpoint here is the **output** of \(A^-\). In the zero-temperature state this expectation is exactly zero even if the undressed \(A^*A\) has nonzero virtual occupation. The finite stack \(L:\psi\mapsto (A^-_\alpha\psi)_\alpha\) has uniformly bounded norm. Since \(\widehat J_X^c=L^*jL\), the positive operator inequality \((L^*jL)^2\le\|L\|^2\|j\|^2 L^*L\) gives \(\langle(\widehat J_X^c)^2\rangle_{B,G}\le Cg^4e^{-5B}\). Stationary Cauchy–Schwarz now bounds every commutator expectation between two translated marks by \(C g^4 e^{-5B}\), without a spatial independence assumption.

The independent locality estimate for these quasi-local marked products with fixed-root polynomial tails is \(C_Ng^4(1+(d-Cg|t|)_+)^{-N}\) at any fixed \(N\). One may truncate each mark at radius comparable to the positive distance margin, use exponential locality on the truncated marks, and absorb the polynomial support volumes in the exponential and in a larger chosen tail index. Take the smaller of the two estimates, bounded by their geometric mean. The sum over second roots is then at most \(Cg^4e^{-5B/2}(1+g|t|)^3\) from ball growth and \(N/2>3\), uniformly in box size. The [original positive compact-time shell test](2026-12-15-wilson-finite-ball-magnetic-shell.md) uses \(|t|\le1/(2\eta)\) with bounded Fourier \(L^1\) cost, yielding the headline. Applying just the locality estimate to the \(O(g^8)\) replacement error in both slots yields \(C g^{16}(1+g/\eta)^3\) for its positive shell; the triangle inequality for the array of genuine weighted pairs transfers the two bounds to \(J^c\) up to a fixed constant. No cross term has been deleted without that inequality.

## 4. Exact boundary of this mechanism

On a local support whose occupied links continue across its boundary, the restricted electric vector may carry nontrivial vertex spin, even if the **global** state is a Gauss singlet. For a single edge in a closed Wilson loop, its fundamental end indices furnish nontrivial endpoint representations. A local map from that charged space into the constant link vacuum cannot intertwine its gauge action. Putting a bare rank-one annihilator there into the physical KMS inequality is therefore invalid. The construction above pays the local closed-singlet component, not configurations crossing the support, not the full \(J\), and not high local grades excluded by \(K_Y\le9\). The positive estimate is regulator strong-electric and does not show the physical inverse moment or a continuum gap. The useful next test is whether Gauss-neutral transport of the boundary representation can furnish a genuinely local physical lowering operator for the corresponding open support, without mixing spectral weight from the retained exterior or losing source normalization.

[Independent finite controls](verify-wilson-closed-loop-physical-lowering-2026-12-15.mjs): 11,264 distinct six-loops on an eight-period torus, 317 outside-label-compatible local pairs retained by the collar, 262 partial-loop boundary-charge witnesses, and 720 exact traces in rationally rotated two-level models. The last test contrasts nonzero virtual bare ground occupation with a dressed physical lowering operator that annihilates the true ground state and satisfies exact KMS balance.
