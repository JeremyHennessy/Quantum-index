# A gapped compact Wilson Hamiltonian-clock sequence has collapsing positive thermal transitions

December 10 UTC · Track A D1 · controlled anisotropic compact SU(2) comparison, not the native isotropic source. The [previous fixed-temporal-coupling three-face calculation](2026-12-09-wilson-source-symbol-bohr-obstruction.md) shows a distinct fundamental-eight interband response at fixed temporal coupling as the magnetic coupling vanishes. That argument does not by itself survive a fixed **physical** clock: temporal-coupling growth makes other electric clusters nearly degenerate, and one must control the original thermal partition. We pay both in a Hamiltonian-clock sequence. The physical vacuum gap stays positive, yet a genuine strict-positive frequency window collapsing to zero retains a nonzero amount of thermal weight of a four-direction gauge-invariant scalar.

## 1. Specify the actual sequence and isolate its real cluster

Retain the spatial periodic side-seven lattice, all its compact gauge variables and physical Gauss subspace. Use the standard [positive Wilson transfer](https://doi.org/10.1007/BF01614090) \(T=M_s K_\beta M_s,\ M_s=e^{s V/2}\) with \(V=\sum_{\rm spatial\,p}\Re U_p\), and \(K_\beta\) the normalized product of true central temporal Wilson convolutions restricted to the Gauss subspace. Set temporal step \(a=\beta^{-1}\), spatial magnetic coupling \(s=\beta^{-8}>0\), \(A=T/\|T\|\), and integer original period \(N\) with \(N/\beta\to B>0\). The spatial regulator stays fixed. No step of the finite ensemble deletes a spatial plaquette. Its limiting Hamiltonian is purely electric; this deliberate anisotropy excludes an inference about the isotropic logarithmic-coupling continuum.

On one-link highest weight j use \(r_j=I_{j+1}(\beta)/I_1(\beta)\) and \(c_j=j(j+2)\). The fixed-j expansion from [DLMF 10.40.1](https://dlmf.nist.gov/10.40.E1), after taking logs and subtracting the j=0 expansion, is
\[
 \log r_j=-\frac{c_j}{2\beta}-\frac{c_j}{4\beta^2}
       +\frac{c_j(2c_j-9)}{48\beta^3}+O_j(\beta^{-4}).     \tag{1}
\]
In particular the first two terms cannot distinguish different tuples with the same total Casimir. For the full fundamental-eight cluster \(k=r_1^8\), \(\sum c=24\), \(\sum c^2=72\). If a different tuple has total 24, it has some \(j\ge2\), so \(\sum c^2>3\sum c=72\). In fact the possible nonzero multisets at total 24 are \((1^8)\), \((2,2,2)\), \((3,1,1,1)\), and \((4)\), before imposing Gauss. Their differences in the third coefficient relative to the first are respectively \(0,5,15/2,21\). The latter tuples need not occur in the physical subspace; excluding them all is safe. A different total Casimir is already separated at order \(\beta^{-1}\).

For a uniform tail, [the integral formula for \(I_\nu\)](https://dlmf.nist.gov/10.32.E2) and integration by parts give \(I_{\nu+1}/I_\nu=\mathbb E_\nu[t]\in(0,1)\) for \(\nu\ge1\), where \(t\in[-1,1]\) has density proportional to \(e^{\beta t}(1-t^2)^{\nu-1/2}\). Thus any product with a link \(j\ge5\) is at most \(r_5\), which has \(c_5=35>24\) and is separated below k at order \(\beta^{-1}\). All remaining tuples form a finite set on this fixed spatial lattice, and (1) applies uniformly to it. Consequently the spectral projection P at k is exactly the full eight-fundamental cluster, not a two-state truncation, and its distance to every other unperturbed spectral value is at least \(g=C\beta^{-3}\), for a fixed \(C>0\) and all sufficiently large β. Gauss reduction cannot introduce new eigenvalues into the kinetic complement.

## 2. Follow the two subbands of the full magnetic transfer

With the fixed regulator, \(T-K_\beta=s\{V,K_\beta\}/2+O(s^2)\) in operator norm with uniform constants. Since \(s\ll g^2\), Riesz projection on the actual k cluster has \(\|P_s-P\|=O(s/g)\) by the resolvent identity on a circle of radius g/2. Use the canonical isometry \(\Omega=P_sP(PP_sP)^{-1/2}\) from P onto \(P_s\). Its orthogonal displacement is \(O(s/g)\). The compression error from \(K_\beta-kI\) is then \(O((s/g)^2)\): that operator has zero cross terms with P, so each external leg costs a displacement. The marked term compression differs from its compression to P by \(O(s^2/g)\). It follows that
\[
  \big\|\Omega^*(T-kI)\Omega-sk\,PVP\big\|
   =O(s^2/g^2)=o(s).
\]
In particular the physical transfer subbands corresponding to the **full** fixed eigenspaces of \(PVP\) at \(+1/8,-1/8\) converge back to those slope projections. No internal degeneracy of either slope space is forbidden.

For the slope values and source overlap one can use two explicit vectors in this full cluster. A is the two fundamental traces around the separated end faces of a three-face strip; B is the single fundamental trace around the outer boundary. Each has eight fundamental occupied edges; every occupied vertex has degree two, hence unique singlet contraction. Only the middle plaquette has two occupied links in either configuration, the necessary parity condition to stay in this cluster upon multiplying by one fundamental plaquette. Its coefficient between A and B is \(1/8\): integrate the three independent Haar face holonomies in the strip tree gauge, giving \(\frac12\int\chi_1(U)\chi_1(V)\chi_1(W)\chi_1(UVW)=1/8\) by character orthogonality. The same unique transition holds for every translated and cubic-rotated support, by the finite nonaliasing geometry. Independently normalize the orbit sums \(A_{\rm sym},B_{\rm sym}\); then \(u_\pm=(A_{\rm sym}\pm B_{\rm sym})/\sqrt2\) belong to the respective slope spaces. Their projected normalized copies converge in norm in the actual bands of \(A=T/\|T\|\), since scalar vacuum division does not change spectral subspaces.

Within either band the physical energy \(-a^{-1}\log\lambda_i(A)\) tends uniformly to 12 by (1) and \(\|T\|=1+O(s)\). Between the higher-transfer band and the lower-transfer band all differences of physical energies are **strictly positive** and equal
\[
       \omega_\beta=\frac{\beta s}{4}(1+o(1))
                 =\frac14\beta^{-7}(1+o(1)).              \tag{2}
\]
This comes from two distinct moving slope clusters, not from an exact zero-frequency diagonal or an identification of electric labels with the interacting energies. The true physical vacuum gap, however, has positive lower limit at least \(3/2\): the kinetic top eigenvalue 1 is simple, all other kinetic states contain a nontrivial link, their eigenvalues are at most \(r_1=1-3/(2\beta)+O(\beta^{-2})\), and the uniform \(O(s)\) transfer perturbation is negligible at scale \(1/\beta\). This bound does not need the sharper minimal gauge-invariant excitation.

## 3. Full temporal normalization and a genuine scalar source

For integer \(\nu\ge2\) the recurrence \(I_{\nu-1}-I_{\nu+1}=2\nu I_\nu/\beta\), with the preceding monotonicity, gives \(I_{\nu+1}/I_{\nu-1}\le(1+2\nu/\beta)^{-1}\). In particular \(r_j^N\le(1+4/\beta)^{-N\lfloor j/2\rfloor}\). Thus \((j+1)^2r_j^N\) is summable with an exponential dominating sequence, uniformly for \(N/\beta\) in a compact positive range. On the finite tensor product all multiplicities are dominated by the product link dimensions, hence on the actual Gauss space
\[
 \operatorname{Tr}K_\beta^N\longrightarrow
 Z_E(B)=\operatorname{Tr}_{\rm Gauss}
        e^{-(B/2)\sum_e c_{j_e}}<\infty .
\]
Vacuum normalization does not change that limit. Indeed the eigenvalues of \(T\) coincide with those of \(K_\beta^{1/2}M_s^2K_\beta^{1/2}\) at positive values, which lies between \(e^{\pm s\|V\|}K_\beta\). Min–max, and the same bounds on \(\|T\|\), squeeze \(\operatorname{Tr}A^N\) between \(e^{\pm 2Ns\|V\|}\operatorname{Tr}K_\beta^N\), with \(Ns\to0\). The physical period is the original B on these pages, not a cold vacuum replacement.

Use the fixed **four-direction** scalar plaquette marking function \(f(r)=(1-r)^2\) and literal one-step symmetric insertion \(J=(\{W_f,T\}/2+M_s L_{f,\beta}M_s)/\|T\|\), where \(W_f=\sum_{\rm spatial\,p}f(\Re U_p)\) and \(L_{f,\beta}\) marks a temporal link convolution at one link, summed over all links. It is the same signed transfer source construction as the [fixed-coupling calculation](2026-12-09-wilson-source-symbol-bohr-obstruction.md), not a switch to a purely spatial test. The normalized one-link temporal kernel has mean \(O(\beta^{-2})\) for f by its Gaussian Laplace bound at the identity (the numerator gains \(\theta^4\) and the normalization is order \(\beta^{-3/2}\) after taking out \(e^\beta\)). Young's integral operator bound gives \(\|L_{f,\beta}\|=O(\beta^{-2})\) on the fixed whole lattice; thus no temporal interband term of hidden order one remains. The magnetic difference of the two orbit-diagonal expectations is \(2\widehat f_2\), where \(\widehat f_2=\int f(\Re U)(4(\Re U)^2-1)dU=1/4\). Each unoccupied-edge face contributes just the unmarked Haar mean; the only fully occupied elementary faces are the two end faces of A. The even f part preserves edge parity and the odd part cannot connect different members of the same orbit because the only one-face parity toggle that stays in the cluster goes to the other orbit. Real symmetry cancels the two cross entries in the \((u_-,u_+)\) matrix element. Therefore on the actual normalized copies \(u_\pm(\beta)\),
\[
        \langle u_-(\beta), J u_+(\beta)\rangle\longrightarrow 1/4 .
\]
The scalar is zero spatial momentum, cubic symmetric and reflection even. It is a specified comparator; it is **not** the fixed signed native stress trace nor a proposed change to that source.

Insert genuine symmetric blank guards \(P_\beta=A^{h_0} J A^{h_0}\) with \(2h_0/\beta\to\tau>0\), \(2\tau<B\), and total block length \(h=2h_0+1\). The physical band energies tend uniformly to 12, so the matrix element of \(P_\beta\) between these unit copies tends to \(e^{-12\tau}/4\). In the full original-period forward positive Bohr measure, count each ordered pair with \(E_j>E_i\) once with weight \(\lambda_i^{N-2h}|(P_\beta)_{ij}|^2/\operatorname{Tr}A^N\), with i the lower-energy endpoint. The actual interband Hilbert–Schmidt norm dominates that single unit-vector matrix element. For the interval \(I_\beta=[\beta^{-7}/8,3\beta^{-7}/8]\), which contains the entire selected interband difference by (2),
\[
   \liminf_{\beta\to\infty} W_\beta(I_\beta)
       \ \ge\ e^{-12B}/(16 Z_E(B))\ >0.                  \tag{3}
\]
The guard factors cancel against the corresponding original thermal exponent, not against an independent reference partition. The interval excludes the exact plateau on **every** large finite page. Yet its support collapses to zero, so an inverse-power sum restricted to positive frequencies has a diverging contribution along these pages, even though a fixed band bounded away from zero would not see this moving contribution. This does not claim a nonzero value of any fixed-period frequency kernel at exactly zero; the zero-frequency atom resulting in a weak limit is a separate object.

## 4. What this calculation rules out

An actual gapped compact Wilson transfer, with original finite physical period, genuinely signed/reflected packet construction, uniformly bounded heat partition and a clear vacuum gap, can still retain strict-positive transitions arbitrarily near zero between two excited states. Lower leg and upper leg have the same limiting common energy, but are never equal at finite sufficiently large β. This is an exact thermal obstruction to using a fixed-window convergence certificate to dismiss all moving positive frequency bands. It is not a claim of a physical low mass, divergence of the scalar continuum inverse invariant moment, failure of the permitted ordered limit, or failure of native stress cancellation. The next positive step must use an actual source-specific interband cancellation or an appropriately resolved thermal estimate beyond a vacuum gap or weak convergence. Frozen manuscript and phase gates untouched.

[Internal fixture](verify-wilson-hamiltonian-clock-detuning.mjs): checks 65 exact expansion coefficients, all four total-24 Casimir multisets, 2,058 translated/oriented actual support pairs with 4,235,364 face checks, exact degree-two Haar quadrature on the strip coefficient, and 12 independent Bessel integral comparisons for the near-cluster separation. These calculations are subordinate to the analytic transfer and partition proof; no independent external referee claim.
