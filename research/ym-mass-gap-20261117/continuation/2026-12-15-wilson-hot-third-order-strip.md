# Three individually fast Wilson plaquettes generate a cubic strip resonance

December 15, 2026 UTC · Track A C/D1 · base 1625bcfe0b8bd646f8be983dbb2e9fabc1d1b3c1. Same \(8^3\) fixed spatial torus, compact SU(2) Gauss dynamics, and original-period ordered hot law as the [exact secondary windows](2026-12-15-wilson-hot-secondary-exact-window.md). The [canonical Lie transform](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/9579/sicm_edition_2.zip/chapter006.html) is standard; the actual compact coefficient, guards and signed-source cancellation test are at issue.

**Result.** A regular compact Gauss chart has all nonzero primary and generated secondary detunings bounded away from zero, but an exact three-face strip resonance has nonzero cubic Hamiltonian coefficient. At the aligned reference the coefficient is \(-1/(2a^2c^2)\) for successive detunings \(a,b,c\ne0,\ a+b+c=0\); in the *complete signed observable after subtraction of conserved energy* it is \(3/(a^2c^2)\). The cubic free corrector is singular even on the complement of both preceding resonance families. This is a coefficient and free-inverse obstruction, not a true cubic spectral-window lower or upper.

## 1. Positive scalar current, exact compact continuation and simultaneous lower-order guards

Let \(u,v,w\) be the positively oriented elementary \(xy\) face characters along a straight three-square strip, so \(u\cdot v=v\cdot w=-1\), \(u\cdot w=0\), \(k=u+v+w\) with eight nonzero outline edges. At a common-axis scalar prototype take lengths 10 on all three top edges and four vertical edges, and bottom lengths \(10+1/2,\ 11,\ 10-3/2\). Hence \((a,b,c)=(1,2,-3)\) and \(\lambda_k=0\). Each of the ten protected edges has its own perpendicular witness loop through no other protected edge. Complete the scalar flow as in the [secondary guard theorem](2026-12-15-wilson-hot-secondary-band.md): add nonnegative winding flows to make every other stored current positive without moving a protected edge. For any unprotected horizontal edge in the plane, leave that plane with the positive vertical direction after traversing that edge, complete its winding in the shifted plane, then return through the rest of the vertical winding; other edges admit straight windings.

The exact integer fixture tests the signatures of each of 24,576 one-face characters and of each pair of signed characters on equal or link-sharing faces. Signatures are pairings with all elementary directed cycles and all straight winding cycles. The signature of \(k\) is nonzero; none of the primary signatures and no secondary signature of a nonzero character is proportional to it. Thus an actual divergence-free perturbation can vary each such detuning independently of the constraint \(k\cdot I=0\) in the sense needed here: for each excluded hyperplane there is a linear combination of tested circulations annihilating \(k\) but not that character. Avoid the finite union of those hyperplanes by perturbing the positive prototype within \(k\cdot I=0\). The target \(a,b,c\) and their pair sums stay nonzero. Zero character terms are retained, not divided.

To get a positive-measure regular compact chart, represent the scalar flow by finitely many simple witness loops. At nearby commuting links take each witness holonomy noncentral; this excludes only finitely many proper phase constraints in a sufficiently small chart. Make two based holonomy axes noncollinear by a small noncommuting perturbation, and transport the witness currents on their actual axes. This gives exact Gauss flux conservation. Restore \(k\cdot I=0\) with the amplitude of one protected-edge witness, whose derivative is nonzero at the aligned point and stays nonzero. All strict guard inequalities persist. Axial rotations preserve those margins, and \(\lambda_k\) is a transverse coordinate with smooth positive local Gibbs density. This is not a perturbation on a commuting subset of probability zero.

## 2. A geometric check that prevents a hidden third-order cancellation

Bracket first in the full cotangent space using gauge-invariant modes, then reduce. Disjoint link supports have zero canonical bracket; each third-order nested term is supported on a connected multiset of three elementary faces in the link adjacency graph. Modulo two, every signed character on a face has that face's edge boundary. Thus the parity of the eight target outline edges is a necessary condition for a contributing triple, *including repeats and faces outside the strip*. Exact enumeration on this torus checks all 100,864 connected sorted triples allowing repeated faces; only the indicated three adjacent squares have the required boundary. The enumeration generates each connected triple from a neighbor of its least-index face and then a neighbor of their union. At the common-axis point global conjugation by the circle fixes the stratum and makes transverse derivatives of invariant functions zero; on the diagonal cotangent summand the only surviving fundamental face harmonics are the physical oriented pair with coefficient \(-1/2\) in \(V=-P\). The same applies to derivatives of the Fourier coefficients in scalar directions. Among those signs only \(u,v,w\) yield the desired \(k\). This justifies the following scalar calculation of the full bracket's coefficient at alignment; smooth continuation makes it nonzero on the real regular chart.

## 3. Explicit cubic normal form and the complete signed readout

Write \(\chi=V/L_0\) by nonzero guarded Fourier modes (\(L_0F=\{F,K\}\)), more explicitly \(\chi_\nu=V_\nu/(\mathrm i\lambda_\nu)\). The first canonical pullback of \(K+zV\) is
\[
 K+z^2H_2+z^3H_3+O(z^4),\qquad
 H_2=\{V,\chi\}/2,\quad H_3=\{\{V,\chi\},\chi\}/3.
\]
A second generator \(\chi_2\) solves \(L_0\chi_2=H_2-H_{2,0}\) on the secondary guard. Its pullback has time \(z^2\) and changes neither \(H_3\) nor the canonical identity of the full conserved \(H\); it replaces \(H_2\) by \(H_{2,0}\). Both are local smooth transforms with invariant cutoffs equal to one on an enclosing guard.

For a neighboring inner pair \(i,j\) write \(g_{ij}=\tfrac12(\lambda_i^{-2}+\lambda_j^{-2})\) for the coefficient of \(\{V,\chi\}\) at \(i+j\), counting the two inner orderings. The outer bracket with \(\chi_l\), \(V_l=-1/2\), has coefficient
\[
 T_{ij,l}
 =\frac{((i+j)\cdot l)g_{ij}}{\lambda_l^2}
   +\frac{D_lg_{ij}}{2\lambda_l},\qquad
 D_lg_{ij}=-2[(l\cdot i)\lambda_i^{-3}+(l\cdot j)\lambda_j^{-3}] .
\]
No \(u,w\) inner bracket occurs. Consequently \(T_{uv,w}=-(a^{-2}+b^{-2})/(2c^2)+1/(cb^3)\) and \(T_{vw,u}=-(b^{-2}+c^{-2})/(2a^2)+1/(ab^3)\). Using \(a+c=-b\), their sum simplifies exactly to \(-3/(2a^2 c^2)\). Division by 3 gives the stated cubic coefficient, \(-1/18\) at \((1,2,-3)\).

The original exact observable satisfies \(B=S_{\rm rest}-H+\mathrm{const}=-2zV\). After **both** transforms its cubic part is
\[
 -3z^3 H_3-2z^3\{V,\chi_2\}.
\]
At the resonance \(\lambda_{i+j}=-\lambda_l\). The \(k\) coefficient of \(\{V_l,(\chi_2)_{i+j}\}\) is therefore \(T_{ij,l}/2\), found by differentiating \(g_{ij}/(2\mathrm i\lambda_{i+j})\) before imposing the resonance. Hence \(\{V,\chi_2\}_k=3(H_3)_k/2\) there in the aligned calculation. The complete signed coefficient is \(-6(H_3)_k\), equal to \(+1/3\) at the indicated point; keeping only the first-transform observable gives the wrong coefficient. No claim that this ratio is invariant under arbitrary reorganization of the normal form is made. Both nonzero values persist independently on a smaller regular compact transversal.

## 4. What fails, and the actual next estimate

On this chart \(\|(i\eta-A_0)^{-1}(H_3)_k\|_2^2\ge c_\Lambda/\eta\) for small \(\eta>0\), by smooth positive transverse density and the nonzero coefficient. In particular the specified procedure cannot continue with a third global square-integrable **free** corrector just by discarding every primary and secondary slab. Fixed-volume geometry reveals a possible cascade; it does not prove all higher orders are nonzero. To infer weight on the actual cubic interacting clock, classify all remaining cubic coincidences; control the order-\(z^2\) surviving zero harmonic on times \(z^{-3/2}\); pay lower-order terms of the complete signed source with adequate fast primitives and prove the required tail budget. Such a true bound has not been established here.

No conclusion about ambient exterior means, thermodynamic robustness, physical transfer weights, the inverse-5/2 moment or a continuum mass gap. The Maxwell control does not produce this magnetic interaction but remains massless; log-soft and hidden states can still occur. No perimeter estimates, rare-event deletions, or relation between auxiliary and physical energies are invoked. [Exact fixture](verify-wilson-hot-third-order-strip-2026-12-15.mjs): 2,777,088 lower-order guard checks, 100,864 cubic geometry checks and 552 exact rational detuning tests of the sign and magnitude. Internal review only, no external referee or priority claim.
