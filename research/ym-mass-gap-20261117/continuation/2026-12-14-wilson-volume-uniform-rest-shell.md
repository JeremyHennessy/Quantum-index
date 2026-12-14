# Volume-uniform original-period Wilson rest stress on weak-magnetic positive frequency shells

December 14, 2026 UTC · Track A C/D1 · exact base 2d7faeda971ebdf8f2daebddd89d9177fdadcd04. Actual homogeneous compact SU(2) after the ordered time limit, fixed spatial spacing, full Gauss space and full Gibbs state.

**Finding.** The original electric-minus-magnetic rest source admits a volume-uniform positive frequency-shell upper bound at every original period, with no globally small magnetic norm and no truncation of the common thermal energies. Two kinetic charge correctors and a necessary neutral counterterm give an exact source identity. Use actual interacting locality on each term and an original-temperature commutator test, not a clustered vacuum or a small partition. In units of the electric spacing the normalized bound is \(O((g/\Delta)^3)\) for \(\omega\asymp g\) at fixed \(B\Delta>0\). It is still small in shells \(\omega/\Delta\asymp (g/\Delta)^{1+\alpha}\) for \(0<\alpha<3/4\). This is a zero-spatial-momentum result in a weak magnetic regime, not a bound on the complete moving-cone source or its inverse-5/2 moment.

## 1. Native law and what is being bounded

Take the same ordered compact Wilson Hamiltonian and signed cell as the [original rest identity](2026-12-12-wilson-opposite-edge-thermal-current.md) and [growing first-shell calculation](2026-12-14-wilson-first-shell-spacelike-stress-weight.md). On a nonaliasing cubic spatial torus \(\Lambda\), \(K=\Delta\sum_e(-\Delta_e)\) with the usual fundamental SU(2) metric: \(j(j+2)\) on highest weight \(j\). We write \(-\Delta_e\) for the dimensionless link Laplacian and \(\Delta>0\) for the electric energy unit. Put \(W=\sum_p (1-\chi_1(U_p)/2)\), \(H=K+gW\), \(g>0\). Each genuine Wilson face term has norm at most two, and all terms preserve the physical Gauss subspace. Finite-volume heat trace \(Z_B=\operatorname{Tr}_{\rm phys} e^{-BH}\) exists at every \(B>0\) by the compact-link heat trace and bounded finite-volume perturbation. We retain \(H\) and its actual eigenpairs throughout.

For any operator \(A_Q=|\Lambda|^{-1/2}A\) whose entries are defined on the actual eigenvectors, let \(\mu_{A_Q}(I)=Z_B^{-1}\sum_{mn:E_m-E_n\in I}e^{-BE_n}|(A_Q)_{mn}|^2\). It uses the lower-energy endpoint when \(I>0\), so bounds the balanced midpoint readout on the same window. At rest the literal symmetric corners and endpoints both give the same coefficient, so
\[
 S_0=|\Lambda|^{-1/2}(K-gW),\qquad
 (S_0)_{mn}=-2g\,|\Lambda|^{-1/2}W_{mn}\quad (E_m\ne E_n).
\]
There is no renormalized stress identification in this calculation. Any additional common physical source multiplier must be squared in the final bound.

For \(0<g\le\Delta,\ B>0,\ \eta>0\), the result for \(I_\eta=[\eta,2\eta]\) is
\[
 \boxed{\quad
 \mu_{S_0}(I_\eta)\le
 \frac{C g^2(1+g/\eta)^3}{1-e^{-B\eta}}
 \left[\,\frac{\eta^2}{\Delta^2}
       +\frac{g^2}{\Delta^2}
       +\frac{g^6}{\eta^2\Delta^4}\,\right].
 \quad}                                                    \tag{1}
\]
\(C\) depends on the bounded-degree geometry, the fixed local stencil and a fixed smooth shell test, not on \(\Lambda,g,\Delta,B,\eta\). Nothing assumes \(g|\Lambda|\ll\Delta\); (1) persists as a bound on the limsup for growing tori. We do not assert convergence of their interacting Gibbs states.

## 2. Bounded, local kinetic grade corrections

All local algebra is done **upstairs** in the link tensor product, then restricted to invariant operators on the physical space. Write
\[
 \mathsf E A={1\over2\pi}\int_0^{2\pi} e^{itK/\Delta} A e^{-itK/\Delta}\,dt,\qquad
 \mathsf I A={i\over2\pi\Delta}\int_0^{2\pi}(t-\pi)
                     e^{itK/\Delta} A e^{-itK/\Delta}\,dt.
\]
These are strong integrals with \(\|\mathsf E A\|\le\|A\|\), \(\|\mathsf I A\|\le \pi\|A\|/(2\Delta)\). Both preserve every support and gauge symmetry since the on-link kinetic summands commute and are invariant. In the \(K\) eigenspaces, the first operation retains equal energy; the second divides each unequal entry by the actual electric eigenvalue difference (and has no zero part). This statement follows by the exact Fourier integral \( (2\pi)^{-1}\int_0^{2\pi}(t-\pi)e^{irt}\,dt=1/(ir)\) for integer \(r\ne0\). Consequently \([K,\mathsf I A]=A-\mathsf E A\) on \(D(K)\). To justify the domain, first check the form against finite kinetic spectral sums. With the bounded commutator on the right, the form identity says \((\mathsf I A)\psi\) lies in the adjoint domain of \(K\) for \(\psi\in D(K)\); the finite spectral sums are a core, and this domain is \(D(K)\). Similarly \(\mathsf E A\) commutes with \(K\) on that domain. No derivative bound on the raw multiplication operator \(W\) is used.

Set \(W_0=\mathsf E W,\ W_1=W-W_0,\ L=\mathsf I W\). Then \(L^*=-L\) and \([K,L]=W_1\). Put
\[
 M=[L,W_0],\quad D=\mathsf E[W_1,L],\quad
 Q_1=-M-\tfrac12D,\qquad Q_2=-\mathsf I[W,Q_1],\qquad
 Q=W_0+gQ_1+g^2 Q_2 .                                  \tag{2}
\]
These \(Q_i,Q\) are self-adjoint. The neutral term \(-D/2\) is essential, not an arbitrary re-centering. In fact, since \(\mathsf E[K,Y]=0\) for the bounded domain-preserving brackets below,
\[
 \mathsf E([W_1,[L,W_0]]+[L,[W_1,W_0]])=0,
\]
by differentiating \([L,[L,W_0]]\) with \([K,\cdot]\). Jacobi gives the difference of the same two terms as \([[W_1,L],W_0]\). Hence
\[
 \mathsf E[W,M]=\tfrac12[D,W_0],\qquad
 \mathsf E[W,Q_1]=-\tfrac12[D,W_0]-\tfrac12[W_0,D]=0 .
\]
Here averaging \([W_0,M]\) gives zero as \(\mathsf E M=0\); averaging \([W,D]\) is \([W_0,D]\). Thus \([K,Q_1]=-[W,W_0]\) and \([K,Q_2]=-[W,Q_1]\), giving the **exact** third-order conservation identity \([H,Q]=g^3[W,Q_2]\). This interpretation does not identify \(Q\) with the physical energy or a positive part of the source.

If \(R=[W,Q_2]\) and \(U=[W,L]+Q_1+gQ_2\), the complete magnetic operator in every **actual** unequal-energy entry is
\[
       W_{mn}=\omega L_{mn}-g U_{mn}
                          + (g^3/\omega) R_{mn},
              \qquad \omega=E_m-E_n\ne0 .                 \tag{3}
\]
It uses \(W_1=[H,L]-g[W,L]\) and \(W_0=Q-gQ_1-g^2Q_2\) only. In particular this is not perturbation theory for the eigenvectors of \(H\), does not split the true spectrum into isolated electric clusters, and has no remainder depending on \(\|W\|\).

Each of \(L,U,R\) can be decomposed into sums anchored at spatial sites with uniformly bounded number of terms, fixed finite support radius and local norm budgets \(C/\Delta,\ C/\Delta,\ C/\Delta^2\), respectively. To see this directly, start with the three plaquette terms per site and their individual rotations. Every commutator of two sums retains only overlapping support pairs, so has a uniformly bounded number of terms anchored at any original site, each supported on the union. Applying \(\mathsf E,\mathsf I\) to the local pieces preserves support, and \(\mathsf I\) adds only the uniform \(C/\Delta\) cost. For the term \(gQ_2\) in \(U\) use \(g\le\Delta\). There is no use of a Gibbs clustering hypothesis to make those local statements.

## 3. Original Gibbs test for any bounded local sum

Let \(A=\sum_x A_x\) have a fixed local support radius and \(\|A_x\|\le a_0\), and put \(A_Q=|\Lambda|^{-1/2}A\). The \(A_x\) need not be self-adjoint. In the interaction picture of \(K\), the Wilson terms are \(g\,e^{itK}W_pe^{-itK}\). Their support and norm stay unchanged, and they are strongly continuous in \(t\), even with unbounded link Laplacians. The bounded-interaction Lieb–Robinson estimate upstairs with exponential distance therefore costs
\[
 \|[A_x^*,A_y(t)]\|\le C a_0^2
             \min\bigl(1,\exp(vg|t|-c\,d(x,y))\bigr)
\]
after absorbing the fixed support radius, overlaps and the trivial bound into \(C\). On a cubic torus the ball count is \(\le C(1+r)^3\) uniformly (including beyond the diameter); sum first inside \(r\asymp1+g|t|\) and bound the exponential tail outside that radius with the shell count. It follows that
\[
 \|[A_Q^*,A_Q(t)]\|\le C a_0^2(1+g|t|)^3.              \tag{4}
\]
This bound holds also on the invariant space: restriction of invariant operators commutes with their product and evolution and contracts norm. Applying a locality argument after artificially factoring the Gauss Gibbs state would not justify (4).

The exact spectral identity in the **unchanged** full Gibbs state is
\[
 \langle[A_Q^*,A_Q(t)]\rangle_B=
 \int e^{it\omega}(1-e^{-B\omega})\,\mu_{A_Q}(d\omega).
\]
It follows by swapping the endpoint indices in the second term. At finite volume both expansions are absolutely summable for bounded \(A_Q\) (each endpoint sum separately has total at most \(\|A_Q\|^2\)). Take a fixed nonnegative smooth \(\phi\) supported in \((1/2,3)\), at least one on \([1,2]\). Test with \(\phi(\omega/\eta)\); this does not interact with negative or zero frequencies, and the weight \(1-e^{-B\omega}\) is at least \(1-e^{-B\eta}\) on \(I_\eta\). With any Fourier convention consistent with the inverse formula, \(\int |\widehat{\phi(\cdot/\eta)}(t)|(1+g|t|)^3dt\le C_\phi(1+g/\eta)^3\). From (4) we obtain
\[
 \mu_{A_Q}(I_\eta)\le
 C_\phi\,a_0^2(1+g/\eta)^3/(1-e^{-B\eta}).                \tag{5}
\]
No centered static variance, total heat trace smallness or independent exterior law was assumed. This controls a physical positive frequency **shell**, not connected equal-time fluctuations. Apply (5) to all three terms of (3), with square inequality \(|a+b+c|^2\le3(|a|^2+|b|^2+|c|^2)\), \(\omega\le2\eta,\ \omega\ge\eta\), and the exact signed rest identity. This proves (1).

## 4. Which physical limit improved, and what did not

At fixed \(\tau=B\Delta>0\) put \(\lambda=g/\Delta\) and \(h=\eta/\Delta\). For \(h=c\lambda^{1+\alpha}\) with fixed \(c>0\) and \(0\le\alpha\le1\), the bracket in (1) is \(O(\lambda^2)\) and the denominator costs \(O_{\tau,c}(\lambda^{-1-\alpha})\). The geometric factor costs \(O_c(\lambda^{-3\alpha})\). Therefore \(\mu_{S_0}(I_\eta)/\Delta^2\le C_{\tau,c}\lambda^{3-4\alpha}\). In particular the estimate is uniform when the number of thermally occupied excitations is extensive and reaches parametrically below \(g\) for every fixed \(\alpha<3/4\). The previous all-hot weak-rest estimate required globally isolated electric clusters; the previous local charge estimate discarded the neutral term. Neither condition enters here. On the other hand (1) degenerates as \(\eta\downarrow0\) at fixed \(g>0\); no small-positive-frequency support exclusion, inverse moment or null-line exclusion follows. This does not qualify the source near a nonzero momentum light cone or at logarithmic coupling in the prescribed four-dimensional limit.

As a negative control on the KMS conversion, a tensor product of \(V\) independent gapped three-level cells at energies \(0,E,E+\epsilon\) has the true gap \(E>0\). For \(A_Q=V^{-1/2}\sum_x(|E+\epsilon\rangle\langle E|+\text{adjoint})_x\), its positive line at \(\epsilon\) has exact weight \(e^{-BE}/(1+e^{-BE}+e^{-B(E+\epsilon)})\), while that line's commutator weight tends to zero by the factor \(1-e^{-B\epsilon}\). The full partition grows exponentially at fixed \(B\); the weight does not. Thus one cannot remove the KMS divisor based on positivity, locality or a vacuum gap alone. This comparator is for (5), not a counterexample to (3) for the actual signed cell. The static sector is not measured by the commutator, and trivial suppression of an exactly conserved rest source at \(g=0\) is compatible with a gapless model. Maxwell, logarithmically improved gapless spectra and hidden states are not excluded by (1). No isolated cube, raw perimeter estimate or independent rare-field approximation was used.

**Methods and attribution.** [Nachtergaele–Sims–Young, Theorem 3.3 (3.57), using Theorem 3.1 (3.23)](https://arxiv.org/pdf/1810.02428#page=25) provide the bounded-interaction estimate in the interaction picture with unbounded on-site terms. [Abanin–De Roeck–Ho–Huveneers, §3.2, Theorem 3.1](https://arxiv.org/pdf/1509.05386#page=9) is precedent for rotating-frame charge normal forms. Their stronger many-body effective Hamiltonian is not assumed here; (2)–(3) are finite, explicit identities on the unbounded compact rotor domain, applied to the original signed source and actual Gibbs response rather than replacement dynamics. Thermal spectral expansion and commutator testing are standard. This is an internally checked contribution to C/D1, not a scientific priority or continuum result.

**Independent algebra audit.** The first-order pullback of the degree-zero second coefficient of \(e^{gL} H e^{-gL}\) gives the same sign: the quadratic coefficient is \(M+\tfrac12[L,W_1]\); its degree-zero piece is \(-D/2\), while pullback of \(W_0\) contributes \(-M\). This check is a formal coefficient check only; (2) used the exact bounded commutator identities. The [rational replay](verify-wilson-rest-shell-local-normal-form-2026-12-14.mjs) verifies 33,348 coefficient and finite matrix entries including the actual source identity at three positive coupling values. Dropping the neutral counterterm leaves a nonzero resonant obstruction in all 40 repeated-grade positive-matrix tests. Two finite character-matrix controls check the same identities (not the infinite rotor trace); 3,276 independent product-cell configurations give 54 exact normalized thermal controls. These computations are corroboration; no continuum or finite-window validity is inferred from sampled matrices.

**Next decisive question:** can one replace the bare operator-norm light-cone volume in (4) by a true source-weighted connected estimate that stays useful as \(\eta/g\downarrow0\) at fixed interaction, or carry the same neutral cancellation to the complete calibrated nonzero-\(q\) observable without dropping its signed current? Additional electric normal-form orders without paying that dependency cannot establish the physical inverse moment.
