# Linked magnetic returns for the physical logarithm, at arbitrary kinetic energy

December 9 UTC · Track A C/D1. Pivot from generic endpoint changes to actual Wilson plaquette multiplication. A second-order return for the physical **logarithm** of the kinetic-plus-magnetic transfer has an explicit bounded-at-resonance signed coefficient. On a whole common kinetic band every link-disjoint face pair cancels exactly, and the overlapping pairs obey a local-mark bound without a global electric bound or volume factor. More generally disjoint link components cancel to every fixed derivative order in the arbitrary-band *regulated logarithm*. This differs from the existing [first-plaquette-band normalized Kato cluster](2026-12-03-isotropic-plaquette-linked-cluster-at-all-fixed-orders.md) and from the [moving-band magnetic return](2026-12-09-wilson-magnetic-virtual-detuning.md); none of these identifies the selected native trace or proves long-distance decay.

## 1. Physical gauge space and a carefully ordered definition

Use the genuine finite compact SU(2) transfer construction [Lüscher](https://bib-pubdb1.desy.de/record/396349) on a nonaliasing cubic spatial torus. The temporal Wilson coupling is \(\beta>0\); allow independent real spatial face couplings \(\mathbf s\) near zero about the pure temporal kinetic step. Write \(V_p=\operatorname{Re}\operatorname{tr}U_p/2\), \(K=\bigotimes_e K_{\beta,e}\) restricted to Gauss singlets, and
\[
 T(\mathbf s)=\exp(\tfrac12\sum_p s_p V_p)\,K\,
              \exp(\tfrac12\sum_p s_p V_p).
\]
The single-link normalization is the usual \(k_j=I_{j+1}(\beta)/I_1(\beta)>0\) for highest weight \(j\); any overall positive scalar only shifts the log at zero and does not affect the ratio calculations. Plaquette multiplication commutes with the gauge projection. The kinetic Peter–Weyl projection on each edge label also commutes with it. The complete physical space need not itself factor across link components sharing a vertex.

For \(\kappa>0\) take derivatives at \(\mathbf s=0\) of \(\log(T(\mathbf s)+\kappa I)\), then take \(\kappa\downarrow0\) in any fixed pair of finite edge-type vectors. Each coefficient at fixed order uses only finitely many nearby types: every multiplication \(V_p\) changes the four affected highest weights by at most one, by multiplicity-one Clebsch–Gordan for the fundamental representation. In the resolvent integral
\[
 \log(T+\kappa I)=\int_0^\infty[(1+t)^{-1}I-(T+\kappa I+t)^{-1}]\,dt
\]
the unperturbed resolvents are diagonal in type. Differentiating at fixed positive \(\kappa\) is legitimate in operator norm (bounded derivatives and integrable resolvent tails). The finitely reachable types have strictly positive eigenvalues, giving an integrable dominating bound for these matrix elements as \(\kappa\downarrow0\). This is the ordered **regulated** magnetic coefficient; we have not interchanged differentiation with removal of the regulator for the full unbounded logarithm or claimed convergence of a power series in physical volume.

The same coefficient is obtained by first taking a finite, product per-edge highest-weight cutoff large enough to contain these reachable types, using \(K_{\rm cut}\) and the cutoff plaquette generators in the exponential, then differentiating the ordinary \(\log T_{\rm cut}\) at zero without \(\kappa\). This equality concerns the finite coefficient only: the matrix-function derivative depends on the same finite paths and eigenvalues, not on the finite approximation at nonzero spatial coupling. It gives a second way to distinguish the regulated limit from a full derivative.

## 2. Exact linked support, at every fixed order and between arbitrary finite types

Given the monomial of spatial couplings whose coefficient is being taken, set every other spatial coupling to zero. Partition its support into components connected by **shared links** (shared vertices alone do not join components). On the unprojected finite product cutoff space, for this restricted family \(T_{\rm cut}=\bigotimes_C T_C\) times the unused link factors, since \(K_{\rm cut}\) is a product and the spatial factors in different components act on disjoint links. The gauge subspace is reducing: all these operators commute with the full gauge transformations, and a gauge-invariant plaquette component also commutes with the restriction of these transformations at any common vertex. The proof does not replace that space by a product of local singlet subspaces. On the whole finite product space one has
\[
 \log \bigotimes_C T_C = \sum_C (\log T_C)\otimes I_{\ne C}.
\]
Thus every mixed Taylor coefficient involving more than one link component vanishes exactly, including matrix elements between *different* kinetic energies. Restrict to physical vectors and use the finite-path equivalence from section 1. This proves a connected-support identity for the actual regulated logarithm at any fixed derivative order, any temporal \(\beta\), and any finite initial/final spin types. No uniform analyticity radius, coefficient summation or sector-location conclusion follows. This assertion is about the physical log operator, not a derivative of eigenvectors in an arbitrary endpoint rotation or the in-band Kato effective transfer.

For the vacuum-relative physical Hamiltonian \(-a^{-1}\log(T/\Lambda)\), the scalar \((\log\Lambda)/a\) makes no unequal-eigenvector entry. Accordingly all matrix-element assertions below are for the nonscalar part or the raw log as explicitly noted, not an identification of a physical excitation energy with a magnetic Taylor coefficient. In particular we do not subtract a bounded but unknown vacuum amplitude from an operator-norm bound as if it were zero.

## 3. Quantitative second magnetic response on a whole common kinetic band

Choose \(V=\sum_p v_p V_p\), real weights. At \(\mathbf s=s\mathbf v\) read the second derivative \(\mathcal L''\) in the above convention. On the complete physical kinetic eigenspace \(P_k\) of value \(k>0\), the contribution of an intermediate eigenspace of value \(l\) comes with the explicit odd kernel
\[
 P_k\mathcal L'' P_k = P_k V F(\log(K/k)) V P_k,\qquad
 F(s)=\tfrac{s}{2}\coth^2(s/2)-\coth(s/2),\quad F(0)=0 .
\]
Indeed \(T'(0)=\{V,K\}/2\) and \(T''(0)=\{V^2,K\}/4+VKV/2\). For \(x=l/k\ne1\), derivative of the log itself gives the coefficient \((1+x)/2\). The second divided difference \(\log[k,l,k]=[\log x-(x-1)]/[k^2(x-1)^2]\) in the two first-derivative insertions therefore adds \((1+x)^2[\log x-(x-1)]/[2(x-1)^2]\). The sum is \(F(\log x)\). At equality the continuous value is exactly zero (the two terms cancel), so no near-resonance denominator remains. This is the usual second Fréchet differentiation from the resolvent, independently obtained here by differentiating the resolvent twice; see also [Higham–Relton, higher Fréchet derivatives of matrix functions](https://eprints.maths.manchester.ac.uk/2160/). The kernel is not the moving-band \(G(x)=(1+x)/(1-x)\); inserting the latter would retain a spurious resonance pole for this question.

For \(s>0\) write \(u=s/2\). The inequality \(u\coth u\ge1\) proves \(F(s)\ge0\). Since \(u\le \sinh u\cosh u\), \(F(s)-s/2=u\,\mathrm{csch}^2u-\coth u\le0\). Thus \(|F(s)|\le |s|/2\) at all real \(s\). Link-disjoint pairs already vanish by section 2. In this block one can also see the cancellation directly: for each allowed initial and final edge-type tuple of value \(k\), intermediate ratios for the two orders of disjoint face multiplications are reciprocal, because the kinetic energies multiply per edge and the final ratio is one. At fixed types the two tensor products of matrix entries are equal (with the common gauge projection unchanged), and \(F\) is odd. All shared-link pairs must therefore be retained; cancellation cannot be asserted entrywise for each ordered path.

Take a projection \(E_L\) imposing \(j_e\le L\) only on the union of supports of the actual nonzero \(v_p\). It commutes with \(K\), is not a cut on physical energy, and does not restrict spectator labels. The exact recurrence [DLMF 10.29.1](https://dlmf.nist.gov/10.29.E1) gives \(I_\nu/I_{\nu+1}=2(\nu+1)/\beta+I_{\nu+2}/I_{\nu+1}\). The second ratio is strictly between zero and one: use the positive integral representation [DLMF 10.32.2](https://dlmf.nist.gov/10.32.E2) and one integration by parts to write the adjacent ratio as the mean of \(x\in[-1,1]\) against its tilted \((1-x^2)^{\nu+1/2}\) density. Hence any permitted one-step label change from \(\le L\) pays at most \(\log(1+2(L+2)/\beta)\le2(L+2)/\beta\) in absolute log ratio. Each intermediate following \(V_q\) can change only four links, and \(|V_p|\le1\); no amplification by the size or rank of any common kinetic band is required. Every spatial face on the cubic lattice has at most 13 link-overlapping faces including itself. With \(2|v_p v_q|\le v_p^2+v_q^2\) the resulting operator-norm estimate is
\[
 \big\|E_LP_k\,\mathcal L''\,P_kE_L\big\|
 \le 52(L+2)\,\beta^{-1}\sum_p v_p^2.
\]
It applies uniformly in volume, kinetic eigenvalue \(k>0\) and unrestricted spectator labels, but **at the specified unmixed spatial baseline**.

One can avoid a hard selected-link cutoff in a diagonal form. For \(\psi\in P_k\), split \(V_p\) into at most 16 shift maps on the four adjacent label coordinates. At each input edge-type tuple the squared norms of the distinct shifted outputs sum to \(\|V_p P_{\mathbf j}\psi\|^2\le\|P_{\mathbf j}\psi\|^2\), and for each fixed shift distinct tuples go to orthogonal output types. Cauchy–Schwarz over the at most 16 shifts and the preceding log-ratio bound give
\[
 \|\,|F(\log(K/k))|^{1/2}V_p\psi\|^2
 \le 8\left\langle\psi,
       \sum_{e\in p}\log(1+2(j_e+2)/\beta)\,\psi\right\rangle .
\]
Apply Cauchy–Schwarz to each now link-overlapping pair and then sum with \(2|v_pv_q|u_pu_q\le v_p^2u_p^2+v_q^2u_q^2\), with \(u_p\) the displayed norm. This yields
\[
 |\langle\psi,\mathcal L''\psi\rangle|
 \le104\sum_p v_p^2
 \left\langle\psi,\sum_{e\in p}\log(1+2(j_e+2)/\beta)\,\psi\right\rangle .
\]
The logarithmic cost is a local link-type form, not a physical mass or free heat estimate. This permits asking for genuinely local energy-cost estimates rather than bounding the largest spectator irrep.

## 4. Controls and precise limits

An overlapping self-return does not vanish. In the genuine pure-kinetic physical vacuum \(1\), the insertion \(V_p1\) on one nonaliasing face lies entirely in its four fundamental labels, of kinetic value \(k_1^4<1\), and has squared norm \(1/4\) by Haar character orthogonality. Thus the **raw** logarithmic quadratic response at this vector is exactly \(F(4\log k_1)/4<0\); it is not claimed to be a vacuum-relative energy shift. Signed linked paths must be retained rather than setting every return to zero. The zero at exact intermediate resonance and the cancellation between inverse ratios are not positive estimates on individual histories.

In physical units division by \(a\) remains. In particular a typical local \(L\) of order \(\sqrt\beta\) in the hard-cut bound, combined with logarithmic running, does **not** give a finite \(a^{-1}\) estimate without additional cancellations. Spatial couplings of order \(\beta\), the actual full native source, original nonzero interacting propagation, correlated exterior means and the inverse-5/2 response have not been controlled. The generic connected algebra is compatible with Maxwell or other gapless tensor/spectator controls. Neither finite coefficient locality, small local electric cost, nor removal of a divided-difference pole locates a physical threshold. The next meaningful question is whether the connected **shared-link** response can be integrated or resummed for the actual logarithmically coupled Wilson law, not another narrow-cluster perturbative check.

[Verification](verify-wilson-linked-magnetic-log.mjs): 3,872 exact symbolic coefficient relations; 3,861 nonaliasing faces and overlap-degree checks; 90,829 exact reciprocal disjoint-path controls; separately 1,200 scalar analytic and 608 Bessel-ratio numerical checks. The latter are not proof, a simulated Wilson spectrum, or external referee review.
