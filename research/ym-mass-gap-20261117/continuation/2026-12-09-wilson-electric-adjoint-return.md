# The electric Wilson score reaches the band only through an adjoint return

December 9 UTC · Track A C/D1. The [bare magnetic virtual return](2026-12-09-wilson-magnetic-virtual-detuning.md) gave a linear detuning amplitude between two collapsing **physical** transfer bands in a compact Wilson strip test. Here change the actual temporal plaquette coupling instead. The electric mark has **quadratic**, not linear, detuning in the same bands, and its coefficient comes entirely from conversions through link representation 2. The pure fundamental terms cancel exactly in the sharp coefficient. This characterizes two actual bare action marks in this anisotropic finite test. It does not identify either native terminal stress component or prove a bound at isotropic logarithmic coupling.

## 1. Exact temporal derivative and moving spectral spaces

Use the very same complete compact physical transfer \(T(s,b)=\exp(sV/2)K_b\exp(sV/2)\) on the side-seven cubic torus, with V summing the spatial plaquette half traces. The temporal Wilson derivative mark is \(T_b=\exp(sV/2)(\partial_b K_b)\exp(sV/2)\); if using the unnormalized product of temporal Wilson factors instead, differentiating their common scalar normalizer only adds a multiple of T. The genuine positive transfer construction is [Lüscher](https://bib-pubdb1.desy.de/record/396349). In the fixed small positive b range of the [eight-fundamental cluster](2026-12-08-full-wilson-force-collapsing-bohr-band.md), put \(r=k_1(b)\), \(h=k_2(b)\), \(k=r^8\), and let P be that full isolated kinetic projection. Importantly P is the same representation subspace throughout this range of b. It is not a physical spectral projection when s>0. On the true moving cluster use the same analytic Kato isometry U(s,b) and normalized effective transfer \(A(s,b)=P U^*TU P/k\) as in the previous proof. With \(V_P=PVP\) and
\[
 S(b)=PVQ (k+K_Q)(k-K_Q)^{-1}QVP ,
 \quad Q=1-P,
\]
the expansion is \(A=I+sV_P+s^2(V_P^2+S(b))/2+O_b(s^3)\).

At fixed b>0 all these expansions are jointly analytic locally in s,b: choose an isolating Riesz contour at that b and use the same contour on a sufficiently small neighborhood, with positive local spectral separations. Thus the b derivative of the remainder is still \(O_b(s^3)\). The cluster block of the connection \(P U^*(\partial_b U)P\) is \(O_b(s^2)\): U(0,b)=I for all admitted b, and the first-order generator of the projection unitary has zero diagonal cluster block, also after differentiating in b. Since the effective transfer divided by k is \(I+O_b(s)\), the connection commutator contributes only \(O_b(s^3)\) to the derivative. The true mark \(T_b\), after subtracting the scalar multiple \((k'/k)T\) which never has an off-band element, therefore satisfies
\[
 P U^*(T_b-(k'/k)T)UP/k
       = \frac{s^2}{2}S'(b)+O_b(s^3).
\]
For the complete moving first-order bands R_±(s,b) that start at the eigenvalues ±1/8 of \(V_P\), this proves a quadratic bound on the entire off-band block, allowing internal degeneracies. It is neither inferred by setting \(K_b'\) equal to a scalar off P nor a fictitious time difference on the measured source. At fixed a,b the physical energy difference is \(s/(4a)+O_b(s^2/a)\), where the common top normalization cancels. The original-period Bohr weight of this block is \(O_b(s^4)\) for the actual normalized insertion at each fixed period; constants can depend on the period and the finite geometry. A genuine nonzero coefficient is established next.

## 2. The compact returns can be compared at every small b

Use localized real strip states A (two disjoint fundamental unit characters on end faces p,q) and B (the fundamental character on the outside perimeter of p,r,q). As before \(u_\pm=(A\pm B)/\sqrt2\). The calculation is on these supported gauge-invariant states, not a claim about their zero-momentum averages. For \(D(b)=S_{AA}-S_{BB}\), different inserted faces have different center parities in each fixed diagonal calculation, so their contributions are orthogonal in the exact K-basis. Set \(x=r^2\), \(y=h\), and \(G(z)=(1+z)/(1-z)\), where z is the intermediate kinetic eigenvalue divided by k (with the P channel omitted).

Each support has eight links, each meeting four spatial faces. The middle face r has two common links; the two end faces p,q have four common links in A and three in B. Every other face has at most one. Relative to B, A therefore has **two more disjoint faces and two fewer single-hit faces**. The contributions per face outside the middle are exactly:

| face | retained weights by representation after fusing shared links | contribution |
|---|---|---|
| 0 common links | norm 1/4, all four new edges fundamental | G(x²)/4 |
| 1 common link | norm 1/16 for link 0; 3/16 for link 2 | G(x)/16 + 3G(xy)/16 |
| End of A | norm 1/4 for all four shared links 0; 1/4 for all four 2 | G(x^−2)/4 + G(y^4/x²)/4 |
| End of B | norm 1/16 for the three shared links all 0; 3/16 for all 2 | G(x^−1)/16 + 3G(y³/x)/16 |

For the single-hit row, conditioning over the shared Haar link reduces the product of the two traces to one fused loop with factor 1/4 by the quaternion second moment (with an untouched normalized spectator trace for A). Its norm squared is 1/16. The total was 1/4 by a Haar average of the *square* on an unoccupied edge; the rest is the representation-2 channel. On an A end face use \(\chi_1^2=1+\chi_2\). On a B end face the three shared links are successive and the interior vertices have exactly two nontrivial incident links within the product, so the labels must agree. Their common Haar subpath gives the same 1/16 and 3/16 norms as the single-hit calculation.

For the middle face the two shared edges are distinct. The projection onto both trivial shared labels is exactly the excluded P term of squared norm 1/64 by the prior exact 1/8 overlap. Projecting either shared edge alone onto the trivial label gives norm 1/16 in both A and B. In A, after fusing with one end loop the product still includes the other end loop; each of the two loops has an independent unique edge, so the product has unit squared norm before its factor 1/4. In B, the fused loop can traverse the second shared edge twice, but it has an independent unique edge appearing just once; integrating over that one edge gives unit squared norm for the single trace. These facts do not replace a repeated shared-edge occurrence by its mean. Orthogonality of the two link-wise representation decompositions gives 3/64 in each one-adjoint sector and 9/64 in the both-adjoint sector for both states. Their kinetic ratios also coincide (y and y² respectively), so the entire middle-face term cancels in D for **every** admitted b, not only to leading order.

The two extra disjoint faces, two fewer single hits, and two changed end faces then give
\[
\begin{split}
 D(b)=2\big[&G(x^2)/4-G(x)/16-3G(xy)/16\\
            &+G(x^{-2})/4+G(y^4/x^2)/4
                -G(x^{-1})/16-3G(y^3/x)/16\big]\\
       &= \tfrac12 G(y^4/x^2)-\tfrac38[G(xy)+G(y^3/x)] .
\end{split}
\]
The second equality is the exact \(G(z^{-1})=-G(z)\) cancellation of all **pure fundamental** ratios. This argument uses compact character recoupling at vertices and virtual denominators from the true transfer, not Gaussian approximation.

## 3. Sharp electric and mixed bare marks

The standard [Bessel series, equation 10.25.2](https://dlmf.nist.gov/10.25.E2) gives \(r=b/4+O(b^3)\), \(h=b^2/24+O(b^4)\). The three remaining arguments of G start respectively at \(b^4/1296\), \(b^4/384\), \(b^4/864\). As real-analytic even series at b=0 (the apparent denominators divide out),
\[
 D(b)=-\tfrac14-\frac{85}{41472}b^4+O(b^6),\qquad
 D'(b)=-\frac{85}{10368}b^3+O(b^5).
\]
By real self-adjointness, \(\langle u_-,S'(b)u_+\rangle=D'(b)/2\) even if S' has real off-diagonal A/B entries. On the transported norms tending to one, the exact electric off-band amplitude divided by k is therefore
\[
 \frac{s^2}{4}D'(b)+O_b(s^3)
     =s^2[-85b^3/41472+O(b^5)]+O_b(s^3).
\]
For each sufficiently small fixed b this is nonzero at order s²; the positive original-period weight is then bounded above and below by constants times s⁴ on the complete band pair. The order of limits matters: s tends to zero at fixed b,a,period before the small-b coefficient is examined. If one chooses the **bare log-coupling combination** \(sT_s\pm bT_b\), its leading amplitude divided by k is \(s^2[D(b)\pm bD'(b)]/4\) by the actual previous magnetic identity, which tends to \(-s^2/16\) in the leading coefficient as b goes down. Neither sign relabels this as the physical normalized trace.

The two marks therefore have distinguishable mechanisms and sizes. This goes beyond a projection that simply discards the slow states: both true transfer bands remain, and the non-Abelian representation conversion is what pays the temporal coefficient in this restricted test. Do not infer decay of the complete gauge-invariant source, isotropic running, a zero-momentum result, any high-common-energy cutoff, the inverse-5/2 moment, or a common mass gap. Maxwell, log-soft spectra, hidden states, coherent and rare amplification controls remain necessary. The next real bridge is the source-specific physical relation between these bare couplings and the actual signed terminal mark, or an interacting estimate that does not rely on them.

[Arithmetic fixture](verify-wilson-electric-adjoint-return.mjs): exhaustive 2,058 wrapped placements, 4,235,364 incidence checks, 272 quaternion moments verified on the exact scaled 24-cell design, and 560 rational cancellations in two independent forms. The sharp coefficients and spectral scope follow from the analytic proof; no simulation or separate mathematical referee is claimed.
