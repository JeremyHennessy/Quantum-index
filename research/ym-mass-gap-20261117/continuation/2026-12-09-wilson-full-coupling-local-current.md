# A local magnetic-current bound at full interacting Wilson coupling

December 9, 2026 UTC · Track A C/D1. The [linked logarithm calculation](2026-12-09-wilson-linked-magnetic-log.md) was centered at **zero** spatial interaction. Here a bound holds in the genuine isotropic periodic compact Wilson ensemble at full spatial coupling and **all common endpoint energies**: the squared, symmetrically transfer-relative one-plaquette current costs at most \(C/\beta\), uniformly in spatial volume and the original number of time steps. The local kinetic midpoint tail pays the bound in the actual interacting state, not a free kinetic state. This controls a detuning-weighted bare mark, **not** the surviving unweighted native stress.

## 1. Transport the current exactly, not the physical energies

On the physical gauge-invariant Haar space of a finite nonaliasing spatial cubic torus use the true positive compact SU(2) transfer \(T=MKM\), \(M\) the genuine spatial half-action multiplier and \(K\) the temporal central product Wilson convolution; see [Lüscher, Theorem 1](https://bib-pubdb1.desy.de/record/396349). Normalize each one-link kinetic operator by its constant coefficient at the original coupling; \(K_{\mathbf j}\) is then the product of \(I_{j_e+1}(\beta)/I_1(\beta)\). Gauge projection commutes with \(M\), \(K\) and all selected link-type projections. Put \(R=K^{1/2}M=W T^{1/2}\). The polar factor \(W\) is unitary on the full physical space: both \(R\) and \(R^*\) are injective because \(K\) is strictly positive and \(M\) is boundedly invertible at fixed regulator. It is not a map identifying eigenvalues of \(T\) with eigenvalues of \(K\).

For \(V=V_p=\operatorname{Re}\operatorname{tr}(U_p)/2\), multiplication commutes with \(M\), hence \([T,V]=M[K,V]M\). Use \(C_p=K^{-1/2}[K,V]K^{-1/2}\) **initially on finite link types**, put \(T u_i=\lambda_i u_i\), and write \(E_i=-a^{-1}\log(\lambda_i/\lambda_{\max})\) for actual energies. On these physical eigenvectors the exact matrix identity is
\[
 \langle W u_i,C_p W u_j\rangle
 =\frac{\lambda_i-\lambda_j}{\sqrt{\lambda_i\lambda_j}}\,\langle u_i,V u_j\rangle .
\]
Neither inverse is presumed bounded. The domain is justified by the form and local weight in the next section: \(C_p K^{1/2}\) extends boundedly at every fixed regulator, and \(W u_j=K^{1/2}M u_j/\sqrt{\lambda_j}\). To see the identity rigorously, approximate by finite link-type projections and use \(K^{1/2}C_p K^{1/2}=[K,V]\) first on finite vectors and then as a bounded identity. No cutoff operator is substituted for either physical endpoint.

Use the original period \(N\ge2\), \(Z=\operatorname{Tr}T^N\), \(\rho=T^N/Z\), and \(\widetilde\rho=W\rho W^*=(RR^*)^N/Z\). Thus, with \(2\sinh(a(E_i-E_j)/2)\) taken up to its sign,
\[
 D_{N,p}:=\frac{1}{Z}\sum_{i,j}\lambda_j^N\,4\sinh^2\!\big(a(E_i-E_j)/2\big)
                           |\langle u_i,V_p u_j\rangle|^2
      =\operatorname{Tr}_{\rm form}(\widetilde\rho\,C_p^*C_p).
\]
The trace is the nonnegative sum on the transported actual eigenbasis. The even weight permits replacing \(\lambda_j^N\) with \((\lambda_i^N+\lambda_j^N)/2\) at the same \(Z\), without a ceiling on either endpoint and without a shorter heat trace. Equal-energy blocks vanish identically in this cost. In finite dimensions a separate check is
\[
 D_{N,p}=Z^{-1}\operatorname{Tr}\{T^{N-1}[T,V_p]^*T^{-1}[T,V_p]\}.
\]
The preceding domain argument, rather than cyclicity with an unbounded inverse, justifies the compact-theory version.

## 2. Pay the actual thermal form with four link types

A fundamental plaquette changes the four links of \(p\) by at most one, with at most \(16\) shifts, by Clebsch–Gordan. For fixed shift, distinct incoming tuples go to orthogonal outgoing type spaces. For input tuple \(\mathbf j\) put
\[
 B_{\mathbf j}=\prod_{e\in p}\!\bigl(1+2(j_e+2)/\beta\bigr),\qquad
 S_p=\sum_{e\in p}\frac{j_e(j_e+2)}{\beta+j_e+1}.
\]
The [adjacent Bessel ratio bound](2026-12-09-wilson-linked-magnetic-log.md#3-quantitative-second-magnetic-response-on-a-whole-common-kinetic-band) gives
\(K_{\mathbf j+\eta}/K_{\mathbf j}\in[B_{\mathbf j}^{-1},B_{\mathbf j}]\) on every permitted shift. The squared coefficient of the transported commutator is therefore at most \(B_{\mathbf j}+B_{\mathbf j}^{-1}-2\). The squared norms of the shifted pieces for each fixed input sum to at most the input squared norm (\(\|V_p\|\le1\)). Cauchy–Schwarz across the at most \(16\) shift maps gives the exact local bound
\[
 \|C_p\phi\|^2\le16\big\langle\phi,
          (B_{\mathbf j}-1)^2/B_{\mathbf j}\,\phi\big\rangle .
\]
This extends from finite type vectors to the weighted form domain by truncation. The product \(K^{1/2}\) maps the full Hilbert space to that domain: all four selected link factors decrease factorially in their respective \(j_e\) at fixed \(\beta>0\), by the positive Bessel series, and the normalized spectator factors are at most one. No spectator label restriction appears.

For \(\beta\ge1\), writing \(s=j(j+2)/(\beta+j+1)\) gives \(j^2\le2s(\beta+1)+s^2\) and then \((j+2)^2\le8\beta(1+s)^2\). In particular \((j_e+2)/\beta\le3(1+S_p)/\sqrt{\beta}\) on each selected edge. Expanding the product upper by its largest factor gives \(B_{\mathbf j}-1\le2400(1+S_p)^4/\sqrt{\beta}\). Consequently the form cost is bounded by \(C(1+S_p)^8/\beta\).

Now use the **actual one-cut** estimate from the [positive kinetic-midpoint electric-tail proof](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md#an-operator-priced-selected-electric-tail). For \(P_H=1_{\{S_p\ge H\}}\), that proof gives \(R^*P_HR\le e^{4C\delta-c\delta H}T_+\), where the four selected temporal plaquettes are strengthened from \(\beta\) to \((1+\delta)\beta\), at fixed \(0<\delta\le1/2\), with the **old** overall scalar units. The strengthened link *densities* have \(0\le T_+(x,y)\le T(x,y)\); this is a pointwise, not PSD, order comparison. Keeping the entire original arc,
\[
 \operatorname{Tr}(\widetilde\rho P_H)
 = Z^{-1}\operatorname{Tr}(T^{N-1}R^*P_HR)
 \le e^{4C\delta-c\delta H}\,Z^{-1}\operatorname{Tr}(T^{N-1}T_+)
 \le e^{4C\delta-c\delta H}.
\]
The last trace compares genuine nonnegative kernels, including the same gauge average, not signed denominators. Integrating this tail pays the eighth moment at a universal cost independent of \(\beta,N\) and volume. This proves
\[
                         D_{N,p}\le C_*/\beta .
\]
It holds at \(M\) equal to the actual isotropic half-action, with no expansion in its spatial coupling. For two specified plaquettes the polarized cost is bounded by \(C_*/\beta\) by Cauchy–Schwarz, **not** by a distance-decaying bound. The inferred bare-mark physical *positive* second moment is bounded by \(C_* /(a^2\beta)\), since \(4\sinh^2(a\omega/2)\ge a^2\omega^2\). At logarithmic running this is not a uniform physical derivative estimate.

## 3. Consequence for the magnetic logarithm at nonzero background

Change only this spatial plaquette coupling by a real \(s\), at the same interacting baseline: \(T(s)=e^{sV_p/2}T e^{sV_p/2}\). For any full eigenspace of a positive eigenvalue \(k\) of \(T\), take the second derivative of \(\log(T(s)+\kappa I)\) there, then let \(\kappa\downarrow0\). The same divided difference as at the zero-spatial origin gives, for a unit \(\psi\) in that eigenspace,
\[
 L_p''[\psi]=\sum_i F(\log(\lambda_i/k))\,|\langle u_i,V_p\psi\rangle|^2,\quad
 F(x)=(x/2)\coth^2(x/2)-\coth(x/2),\quad F(0)=0 .
\]
For the regulated coefficient, if \(y=\lambda_i/k\) and \(u=\kappa/k\), replace \(F\) by
\[
 \frac{1+y}{2(1+u)}
 +\frac{(1+y)^2}{2}\,
   \frac{\log[(y+u)/(1+u)]-(y-1)/(1+u)}{(y-1)^2}.
\]
The continuous divided difference is uniformly bounded on \(1/2\le y\le\|T\|/k\), \(0\le u\le1\); at \(y\le1/2\) it is bounded by a constant times \(1+|\log y|\). The exact current bound on the individual rotated eigenvector integrates this majorant; no interchange of a strong unbounded derivative with regulator removal is asserted. By \(|F(x)|\le |x|/2\le |\sinh(x/2)|\) and Cauchy–Schwarz,
\[
 |L_p''[\psi]|\le \tfrac12\|V_p\psi\|\cdot\|C_p W\psi\|,\qquad
 Z^{-1}\sum_j\lambda_j^N\,|L_p''[u_j]|\le \tfrac12\sqrt{C_*/\beta}.
\]
These are magnetic log matrix elements at the **fully interacting** baseline and an actual same-period weighted return estimate. They are not a derivative of the physical gap or of the normalized stress variance. Conversion to \(-a^{-1}\log(T/\lambda_{\max})\) still has the factor \(a^{-1}\) and the separate vacuum scalar, neither of which is suppressed by this bound.

## 4. Two required failure tests

**Disjoint marks do not force zero at nonzero background by this method.** Even if \(C_p\) acts on four specified kinetic links, the **state** \(\widetilde\rho\) is coupled. An exact positive two-coordinate comparator has \(K=K_0\otimes K_0\), \(K_0=\begin{pmatrix}2&1\\1&2\end{pmatrix}\), \(M=\operatorname{diag}(2,1,1,2)\), the disjoint diagonal signs \(V=Z_2\otimes I\), \(G=I\otimes Z_2\), and period two. Both sites have separate kinetic commutators. Let \(J=[K_0,Z_2]\) and \(D=M^2\); the numerator of the mixed cost is \(-\operatorname{Tr}(DKD(J\otimes J))=-120\) and the true partition is \(706\). The mixed cost \(-60/353\) is nonzero; at product \(M\) it vanishes by factorization. This is a strict-positive matrix comparator, **not** a claim that the literal compact Wilson mixed Hessian is nonzero at arbitrary distance. It falsifies converting kinetic operator locality to interacting statistical independence.

**A tiny current does not bound the missing near-zero source.** For an actual positive symmetric two-state transfer with eigenvalues \(1,e^{-a\epsilon}\), use the coordinate sign multiplier in the symmetric/antisymmetric eigenbasis. It has total bare off-diagonal mass one for every period, but \(D_N=4\sinh^2(a\epsilon/2)\) tends to zero as the actual Bohr energy \(\epsilon\downarrow0\). For the older gapless logarithmic control a positive density proportional to \(s^{3/2}/\log(e/s)\) already has finite positive moments while its \(-5/2\) moment diverges. This detuning weighting likewise cannot separate Maxwell, hidden low states or coherent neutral transmission; it imposes no global heat-trace smallness that would wrongly exclude extensive gapped examples. The complete normalized signed source has a multi-step structure and is not a plaquette multiplication operator. Its mark factors, rare-event relative amplitudes, perimeter-normalization effects and both exterior/conditional contributions are unpaid. No claim about mass generation, a physical lower threshold, or scientific priority. The decisive next test should act on the **undifferenced retained source**, e.g. prove what usable part of the complete geometric two-marker packet can actually be measured by the finite combined return rather than putting a vanishing energy difference in front of it.

[Reproducible arithmetic](verify-wilson-full-coupling-local-current.mjs): 15,876 exact rational site/midpoint comparisons; 1,764 factorized zero checks (subset of the first count); independent endpoint-pair evaluation of the nonzero mixed control; 10,260 integer local envelope checks, plus 1,299 floating-point scalar controls. The analytic derivation and prior compact Wilson tail, not the comparator, support the actual Wilson estimate. A first fixture run detected a manual missing factor in the comparator's trace diagonal, correcting its normalizer from 298 to 706; the numerator was unaffected. No external referee or numerical simulation of interacting Wilson spectra.
