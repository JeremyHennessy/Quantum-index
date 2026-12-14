# The original signed Wilson cell carries a spacelike first-shell signal on growing tori

December 14, 2026 UTC · Track A, D1/C · exact base e719b5e0cab52a72bc94021b896185f7ffe5ca58 · actual ordered compact SU(2) Hamiltonian; fixed spatial spacing, all couplings homogeneous on the lattice.

**Result.** The zero-source-momentum exclusion proved last cycle cannot be promoted to a small-energy-difference bound that drops the momentum transfer. For the existing symmetric corner-weighted **complete electric-minus-magnetic** Wilson cell, at \(u=L^{-8}\) on the growing even \(L^3\) spatial tori, a specified lowest-plaquette-shell pair at momentum transfer \((2\pi/L,0,0)\) has true positive frequency \(\sim (4\pi^2/126)L^{-18}\). At the original period \(B_L=\tfrac12\log L+b\) its exact Fourier-normalized Gibbs line weight is \(\sim36e^{-6b-3e^{-6b}}L^{-6}\), with both thermal endpoints and the full partition. Open Bloch patches give weight of order \(L^{-3}\) on \(\omega\asymp L^{-16}\); the complete positive first-shell measure has an explicit scaled limit and total coefficient \((27/2)e^{-6b-3e^{-6b}}\). Every such line is spacelike. In fact every sufficiently low-frequency pair involving this shell is strictly spacelike at nonzero transfer; at zero transfer the previous exclusion below its own rest threshold still holds. Nothing here bounds high-frequency near-null or higher-shell contributions, or the renormalized four-dimensional mass gap.

## 1. Keep the actual existing source and true spectral cluster

Use \(V=L^3\), \(Q_f=3V\), \(K=-\frac12\sum_e\Delta_e\), \(A_p=\chi_1(U_p)\), \(W=\frac12\sum_p A_p\), and \(H=K+u(Q_f-W)\) on the entire Gauss-invariant SU(2) space. The magnetic action is \(u\sum_p h_p\) with \(h_p=1-A_p/2\), nonnegative face by face. All spacetime limits in this note are ordered: time is refined first at each fixed \(L,u,B\), with the Hamiltonian and local stencil of [the native ordered limit](2026-12-12-wilson-electric-guard-light-front.md#3-identify-the-original-signed-one-step-source). The spatial spacing is one, not a refinement parameter. Use the exact cell from the [opposite-edge current identity](2026-12-12-wilson-opposite-edge-thermal-current.md):
\[
 S(f)=\sum_e\bar f_e K_e-u\sum_p\bar f_p h_p,\qquad
 f_q(x)=V^{-1/2}e^{iq\cdot x}.
\]
The bars really are endpoint and corner averages, not center samples or complex conjugates. Any scalar constant in a spatially modulated sum is irrelevant to a distinct-energy entry. \(S(f_q)^*=S(f_{-q})\); use the original positive pair weight \(Z_B^{-1}e^{-B(E_a+E_b)/2}|\langle b,S(f_q)a\rangle|^2\) for \(E_b>E_a\). The additional momentum average is \(V^{-1}\sum_q\), as in the current bound; it is not included in the single-mode matrix element.

The [exact homogeneous first-shell result](2026-12-14-wilson-even-torus-rest-window.md) isolates the full true continuation \(P(u)\) of \(K=6\) and constructs \(J(u):P\to P(u)\). In the whole actual shell it gives
\[
 J^*(H-uQ_f)J=6I+u^2\!\left(\alpha_L I-\Gamma^*\Gamma/168\right)
                +R,\quad \|R\|\le C u^4V^4,\quad
 \|J-P\|\le C uV .
\]
Here \(P\) is the inclusion on the right in the second estimate, and \(uV\) is sufficiently small. There is one plaquette state for each of the three normal orientations in each true momentum fiber. The expansion, the absence of a third-order term on even tori, and intercluster separation at least \(1/4\) are from the actual compact law, not a finite Fourier model assumed to be the full Hamiltonian. The unsigned incidence \(\Gamma\) and its center-coordinate Fourier conventions are exactly those of that result.

## 2. Literal corner averages give a nonvanishing transfer matrix

Within \(P\), one fundamental plaquette loop has electric energy \(3/2\) on each of its four edges and zero on other edges. Thus \(P K(f_q)P\) is diagonal on literal loop locations. Every corner appears in two edge averages, so \(\sum_{e\subset p}\bar f_e=4\bar f_p\). If \(c_p\) is the center of face \(p\) with normal \(i\), and \(j,\ell\) are its spanning axes, this gives
\[
 \langle A_p,K(f_q)A_p\rangle
  = 6 V^{-1/2}e^{iq\cdot c_p}\cos(q_j/2)\cos(q_\ell/2).
\]
In the center-based momentum states this transfers \(k\) to \(k+q\) by \(V^{-1/2}F(q)\), with
\(F_{ii}(q)=6\prod_{j\ne i}\cos(q_j/2)\) and no off-diagonal orientation entries. Wraps at the spatial boundary do not affect the allowed Fourier phases. In particular all three entries approach 6 at small transfer. This is an **intraband** readout between two thermally occupied states, not the previous [vacuum-to-band energy-density selection](2026-12-11-wilson-calibrated-local-energy-line.md).

One must still control the exact *unbounded* mark on the true states. Write \(\mathcal K_q=\sqrt V\,K(f_q)\). The link operators commute and are nonnegative, with modulus of every averaged coefficient at most one, so \(\|\mathcal K_q v\|\le\|Kv\|\) on \(D(K)\), also on the Gauss space. The shell equation
\[
 KJ=J\,J^*(H-uQ_f)J+u WJ
\]
gives \(\|K(J-P)\|\le C uV\) from the preceding exact compression and the \(K=6\) identity. Therefore
\(\|J^*\mathcal K_qJ-P\mathcal K_qP\|\le C uV\) by expanding one correction on each side and using the fixed bound on \(\|KJ\|\). The complete signed magnetic term, after multiplication by \(\sqrt V\), has norm at most \(2uQ_f\). Consequently the actual fiber-to-fiber operator of \(\sqrt V\,S(f_q)\) on the true shell equals \(F(q)+O(uV)\) in norm, uniformly for all grid \(q\). The magnetic part has not been omitted to manufacture a large transition. The same argument proves the full-shell operator bound \(\|P(u)S(f_q)P(u)\|\le C/\sqrt V\).

## 3. One explicit true frequency and its exact line asymptotics

For \(q=\theta e_1\), \(\theta=2\pi/L\), take the eigenstate on the largest eigenvalue branch of the quadratic incidence at \(k=0\) and its continuation on that branch at \(k=q\). In the plane invariant under interchanging the two transverse orientations, the cubic symbol \(\Gamma^*\Gamma\) has block
\[
 \begin{pmatrix} 8&2\sqrt{2}\sqrt a\\2\sqrt{2}\sqrt a&8+a\end{pmatrix},
 \qquad a=4\cos^2(\theta/2).
\]
The remaining transverse odd eigenvalue is \(a\). The principal value is
\[
 \lambda_+(a)=8+\tfrac12\left(a+\sqrt{a^2+32a}\right),\quad
 \lambda_+(4)=16,\quad \lambda_+'(4)=4/3 .
\]
The derivative also follows by differentiating \((\lambda-8)(\lambda-a-8)-8a=0\). The branch is simple with a uniform quadratic gap near \(q=0\). By eigenvalue comparison with the full Riesz remainder and the negative coefficient \(-1/168\), outgoing energy is higher by
\[
 \omega_L=\frac{u^2}{168}\big(16-\lambda_+(a)\big)+O(u^4V^4)
          =\frac{u^2\theta^2}{126}+O(u^2\theta^4+u^4V^4).
\]
With \(u=L^{-8}\) both error terms are \(O(L^{-20})\), strictly smaller than the positive term \(L^{-18}\). The exact principal eigenvector at the origin is the cubic singlet. The one at \(q\) differs from \((1,1,1)/\sqrt3\) in the continued coordinates by \(O(\theta^2+u^2V^4)\): use the bounded isolated quadratic principal gap and the operator-norm remainder divided by \(u^2\). Between the normalized eigenvectors the signed source is therefore
\[
 \langle b,S(f_q)a\rangle
   =V^{-1/2}\big[6+O(\theta^2+uV+u^2 V^4)\big].
\]
Signs of individual eigenvectors can be chosen to realize the displayed positive limit; spectral weight is invariant under their reversal. No claim that the whole weight at that line comes from just this one transition.

## 4. Exact full thermal normalization and the extensive patch

For low temperature the [previous full Gauss heat trace expansion](2026-12-03-gauge-projected-temporal-wilson-heat-trace.md) gives the pressure coefficients; here the static one-link weights are exactly \(e^{-B j(j+2)/2}\). To see the needed first coefficient independently, set \(r=e^{-3B/2}\). Peter–Weyl gives the weight product over occupied edges times the product of actual vertex intertwiner multiplicities. Degree-one occupied vertices cannot contribute. Bounding each vertex dimension by the ambient tensor dimension gives an edge cost \(w=\sum_{j\ge1}(j+1)^2 e^{-B j(j+2)/2}=O(r)\). Each connected occupied graph can be traversed by a walk of twice its edge count, hence for \(m\) edges there are at most \(V\,6^{2m}\) supports. This bounds all polymers of size \(m\ge5\) by \(O(Vr^5)\) for small \(r\). The entire size-four contribution is the \(3V\) elementary plaquettes with activity \(r^4+O(r^8)\); bivalent Gauss constraints force a common label and multiplicity one. Ignoring exclusions supplies the upper bound on their pressure. For the lower keep only plaquette polymers; adding them in deterministic order costs \(\log(1+z\,\Pr(\text{compatible}))\) with \(z=r^4+O(r^8)\). Deleting any particular occupied plaquette shows its probability is at most \(z\). Each new plaquette conflicts with at most a bounded number of earlier plaquettes, so compatibility costs only \(O(z)\). Thus
\(\log Z_K(B)=3V e^{-6B}+O(Ve^{-15B/2})\).
The earlier temporal polymer analysis has a stronger next coefficient; this first term is not claimed as new. For the general low-temperature precedent see [Langelage–Münster–Philipsen on glueball-gas pressure](https://iopscience.iop.org/article/10.1088/1126-6708/2008/07/036).

With \(B_L=\tfrac12\log L+b\), any fixed real \(b\), \(Z_K(B_L)\to\exp(3e^{-6b})\). Since \(0\le H-K\le 2uQ_f\), minmax puts the entire original partition in \([e^{-2B_LuQ_f}Z_K(B_L),Z_K(B_L)]\). Here \(B_L uQ_f=o(1)\); the exact same limit holds for \(Z_H\). Both true line energies are \(6+O(uV)\), so their balanced weight is \(L^{-3}e^{-6b-3e^{-6b}}(1+o(1))\) before the source square. The line of §3 contributes
\[
 36e^{-6b-3e^{-6b}}L^{-6}(1+o(1))
\]
at its original \(q\). Summing **all** remaining frequencies without absolute moment weights within this shell costs at most \(C L^{-3}\) at each \(q\): sum exact column squares \(\le C/V\), each input's Gibbs weight \(\le C/V\), and there are \(3V\) input states. Balanced positive weights are no greater than the corresponding forward weights. No atom at another energy changes these bounds, and no factor is lost by replacing a hot endpoint with the vacuum.

There is also a genuine **open patch**, not just this one point. At \(k_*=(\pi/3,0,0)\) the quadratic principal value is simple and has strictly negative \(\partial_{k_1}\lambda_+\), by the explicit axial formula at \(a=3\). Choose small fixed \(\epsilon>0\), an input neighborhood \(U\) of \(k_*\), and a transfer neighborhood \(D\) of \(\epsilon e_1\) with disjoint translated endpoints from \(U\), so that the branch is simple and
\(0<c\le\lambda_+(k)-\lambda_+(k+q)\le C\) on the compact closures, \(k\in U,\ q\in D\). Existence follows by the derivative and continuity, first along the line and then in a small neighborhood. The exact quadratic principal vectors can be chosen positive there (\(\Gamma^*\Gamma\) has positive off-diagonals). Their \(F(q)\) overlap is bounded below, by continuity from \(F(0)=6I\). The full remainder divided by \(u^2\) is \(O(L^{-4})\), preserving both the separations and this positive overlap for the true branch. Each of \(\asymp V\) input and transfer grid points gives a distinct ordered true transition with \(c'u^2\le\omega\le C'u^2\) and weight at least \(c''/V^2\). Positivity permits summing them concurrently, even if energy differences coincide. After the independent \(1/V\) momentum average, this band has weight bounded above and below by constants times \(L^{-3}\). At \(u=L^{-8}\) a purely frequency-weighted moment of order \(p>3/16\) from that window alone grows at least as \(L^{16p-3}\). This is an actual volume- and source-normalized obstruction, not a large norm on an unmatched auxiliary link generator.

## 5. The entire scaled spectral measure has an exact limit

The same compression gives more than the preceding particular lines. For \(a\in\{1,2,3\}\) write \(\lambda_a(k)\) for the eigenvalues of \(A(k)=\Gamma(k)^*\Gamma(k)\), with orthonormal eigenvectors \(v_a(k)\) on its simple fibers. The \(k+q\) argument in centered coordinates can be left unfolded; a reciprocal translation of either basis contributes only its known diagonal orientation signs and does not change the absolute squares. On the original thermal sequence define the momentum average of the positive within-shell measure as \(\bar\mu_L^+\). Then under \(\nu=\omega/u^2\),
\[
 V\,\bar\mu_L^+(u^2\,d\nu)
 \ \Longrightarrow\ 
 e^{-6b-3e^{-6b}}\!\int_{\mathbb T^3\times\mathbb T^3}\!
  \sum_{i,j}
  |\langle v_j(k+q),F(q)v_i(k)\rangle|^2
  \mathbf1_{\Omega_{ij}(k,q)>0}\,
  \delta_{\Omega_{ij}(k,q)}(d\nu)\,dk\,dq ,
 \qquad
 \Omega_{ij}(k,q)=\frac{\lambda_i(k)-\lambda_j(k+q)}{168}.
\]
The torus measures here are Haar probability. The claim is weak convergence of bounded finite measures in this \(\nu\)-variable, **not** interchange with an inverse-frequency test. To justify it, the exceptional degeneracy and reciprocal-boundary fibers have measure zero. Moreover for every real \(\ell\),
\[
 \det(\ell I-A(k))=\ell(\ell-T(k))^2-4P_a(k)
\]
is not an identically zero trigonometric polynomial: at the all-zero \(a_i\) corner it is \(\ell^3\) if \(\ell\ne0\), and for \(\ell=0\) it is nonzero at the origin. Its zeros have Haar measure zero. By Fubini, the union of pair-equality sets \(\Omega_{ij}=0\) is therefore null. On the compact good regions avoiding those sets, full true eigenvalue and eigenspace convergence is uniform after dividing the energy difference by \(u^2\), by the operator-norm remainder and fixed quadratic gaps. The normalized Gibbs factors converge uniformly on the full shell after multiplication by \(V\), and all matrix elements after multiplication by \(\sqrt V\) are bounded. The elementary Riemann-sum result for bounded functions continuous off a null set, or shrinking compact covers of the bad sets, gives the limit, including strict positive selection. It uses no physical dispersion-in-the-continuum assumption.

The exact total limiting mass is \((27/2)e^{-6b-3e^{-6b}}\). On simple fibers the sum over all \(i,j\) of both frequency signs is \(\|F(q)\|_{\rm HS}^2\). The positive half is exactly half after integration, by exchanging the two state momenta and conjugating the Fourier source; the equality set has measure zero. Then \(\int \|F(q)\|_{\rm HS}^2dq=3\cdot36\cdot(1/2)^2=27\). Thus this formula gives the coefficient of \(L^{-3}\), not merely a lower bound on a singled-out line. There is also linear positive limiting mass next to \(\nu=0\): near \(k=k_*=(\pi/3,0,0)\), \(q=0\), use the same principal branch at both endpoints and take \(q_1\) as a local coordinate for \(\Omega\), because \(-\partial_{k_1}\lambda_+(k_*)/168>0\). The positive source square is bounded below there. Keeping a fixed small set of the other coordinates gives mass at least \(c h\) in \(0<\nu<h\) for small \(h\). In particular the limiting scaled measure has no atom at zero but its inverse-\(\nu\) moment already diverges. These are nonzero-momentum spacelike transfers; this calculation again cannot be inserted into the positive timelike stress sum.

## 6. Why this does not reach the timelike obstruction

In the entire one-plaquette shell the second-order incidence norm is at most 16 (the incidence symbol has row and column sums at most 4), and the true remainder when \(u\le cL^{-7}\) is at most \(C u^2 L^{-2}\). Hence all within-shell frequencies have size \(O(u^2)\). Any nonzero transfer has \(d(q)=(\sum_j|1-e^{iq_j}|^2)^{1/2}\ge4/L\); therefore the whole shell lies strictly below the light front at every nonzero transfer. Within the comparison region \(\omega<1/4\), no pair with just one endpoint in the shell can come from another cluster or change this. At zero transfer the earlier exact symmetry theorem remains, with its separate cutoff \(u^2/(1050 L^2)\). In particular no spacelike divergence here can be used as an obstruction to the **positive** \(s=\omega^2-d(q)^2\) near-null moment. Conversely rest exclusion cannot be reused for small \(\omega\) disregarding \(q\).

At every **fixed** \(B>0\), pack \(V/8\) xy plaquettes on even bases, edge disjoint. For any subset their products are orthogonal true kinetic eigenvectors of energy six per occupied tile, so \(Z_K(B)\ge(1+e^{-6B})^{V/8}\). Together with the same minmax bound and \(u=L^{-8}\), this makes this single-shell contribution exponentially small at fixed \(B\) in the growing box, despite an actual vacuum gap \(\ge6-2uQ_f\). The logarithmically cooled example is not a fixed-temperature limit. A fixed-temperature test must estimate many occupied common-energy sectors, rather than demand a globally small full heat trace. Nor is any statement here a spatial continuum limit; \(u\to0\) prematurely and all energies are in fixed-spacing Hamiltonian units. The earlier [isotropic strong-coupling transfer spacelike floor](2026-12-11-wilson-local-coupling-spacelike-floor.md) already rules out the generic frequency-only inference in another regulator, source and thermal scaling. The new specific result is the complete signed corner stencil in the ordered Hamiltonian with an exact growing-volume original Gibbs weight, a matching momentum-averaged order, and its side-of-cone diagnosis. Maxwell/gapped thermal scattering and the [actual timelike thermal stress control](2026-12-13-conserved-stress-timelike-thermal-shell.md) remain consistent; no trace inverse-\(5/2\) or dense physical threshold is paid.

**Independent checks.** [Reproduction](verify-wilson-first-shell-spacelike-weight-2026-12-14.mjs) checks four exact slope identities, 225 integer polynomial identities, 1,296 actual corner averages and electric stencils each (including wraps), nine finite \(L\) Bloch scaling probes, 917 distinct packed plaquettes, 27 normalization scales, 216 principal-patch controls, and seven Fourier-square normalization checks. The sampled continuous patch is corroboration; the derivative/continuity proof, physical operator remainder and full positive heat-trace estimates are what certify the result. This is internal work, without external priority or review claims.
