# Removing exact scalar returns leaves a slow thermal kernel on an actual Wilson control

December 10, 2026 UTC · Track A C/D1 · base cd444bffe17eaa2ada418a38e604945b2d0a2ecb.

**Result.** When one complete original-period source has positive weight in two separated soft Bohr bands at scale \(\varepsilon\), exact rank-one Schur removal of every return through that source still leaves complementary first-return weight of order \(\varepsilon^2\) below \(C\varepsilon\). The quantitative statement places no restriction on the remaining common-energy spectrum or on spectral multiplicities. Two actual Wilson plaquette derivatives realize the hypothesis on a compact interacting control with a vacuum gap bounded away from zero. This excludes a scalar-resummation shortcut; it does not rule out a physically qualified, channel-resolved irreducible magnetic kernel or establish the native mass gap.

## 1. A quantitative two-window theorem for exact source elimination

Let \(L\) be a bounded positive self-adjoint operator on a Hilbert space with no zero eigenvector, \(v\) a unit vector, \(\mu\) its probability spectral measure for \(L\), and \(Q=1-|v\rangle\langle v|\). No lower spectral bound is assumed. Let \(C=QLQ|_{Q\mathcal H}\), \(c=QLv\), and \(\nu\) the spectral measure of \(c\) for \(C\). The positive \(C\) also has no zero eigenvector since \(\langle x,Cx\rangle=\langle x,Lx\rangle\) for \(x\in Q\mathcal H\). With \(G(z)=\langle v,(L+z)^{-1}v\rangle\), exact Schur elimination for \(z>0\) gives
\[
 \frac1{G(z)}=z+\langle v,Lv\rangle-\int\frac{\nu(dx)}{z+x}.
\]
The integral is the contribution that leaves the source direction and returns without an intervening return through that direction. This is a first-return/source-reduction notion, not the diagrammatic two-particle irreducibility of [Misumi §VI](https://arxiv.org/pdf/2612.00849v1#page=31). The Schur and renewal identities are classical; compare [the Feshbach projection method, Theorem II.1](https://www.math.toronto.edu/sigal/publications/54.pdf#page=17) and [Grünbaum et al., arXiv:1302.7286](https://arxiv.org/abs/1302.7286) for renewal with a unitary clock. What is needed here is a quantitative lower bound in this positive Laplace clock, and a realization by the original Wilson thermal source.

Write \(m_j=\int(z+x)^{-j}\mu(dx)\), \(r_x=(z+x)^{-1}\), and \(s_j=\int(z+x)^{-j}\nu(dx)\). Differentiating the exact Schur identity twice gives, for the same \(z\),
\[
 s_2=\frac{m_2}{m_1^2}-1,\qquad
 s_3=\frac{m_1m_3-m_2^2}{m_1^3},\qquad
 m_1m_3-m_2^2=\frac12\iint r_x r_y(r_x-r_y)^2\,\mu(dx)\mu(dy).
\]
The last expression is nonnegative across all physical frequencies. The double integral is not evaluated only on the two windows; those give a lower bound independent of all other overlaps.

Suppose \(\mu([a_1\varepsilon,b_1\varepsilon])\ge p_1>0\) and \(\mu([a_2\varepsilon,b_2\varepsilon])\ge p_2>0\), with \(0\le a_1<b_1<a_2<b_2\) fixed and \(0<\varepsilon\). Set \(z=\varepsilon,\ \delta=a_2-b_1,\ \gamma=p_1p_2\delta^2/(1+b_2)^6,\ M=(1+b_1)/p_1\). On opposite windows \(r_x,r_y\ge[(1+b_2)\varepsilon]^{-1}\) and \(|r_x-r_y|\ge\delta/[(1+b_2)^2\varepsilon]\). Also \(m_1\le1/\varepsilon\), \(m_2\le m_1/\varepsilon\), and \(m_1\ge p_1/[(1+b_1)\varepsilon]\). Therefore
\[
 s_3\ge\gamma/\varepsilon,\qquad s_2\le M .
\]
For \(K\ge \max(1,2M/\gamma)\), the part of \(s_3\) from \(x>K\varepsilon\) is bounded by \(s_2/[(1+K)\varepsilon]\), at most \(\gamma/(2\varepsilon)\). The low region receives the rest, and has no atom at zero. In particular
\[
 \frac{\gamma}{2}\varepsilon^2
 \ \le \ \nu((0,K\varepsilon])
 \ \le \ M(1+K)^2\varepsilon^2 .
\]
The upper bound uses \(s_2\) on the same window. For every fixed \(q>2\), the unsoftened inverse-\(q\) moment of \(\nu\) is at least \(\tfrac12\gamma K^{-q}\varepsilon^{2-q}\). This is strong enough to rule out uniform inverse-\(q\) control of the proposed irreducible source kernel in this setting. It is not the native continuum inverse mass-*squared* moment, and \(C\) eigenvalues are not physical Hamiltonian energies.

## 2. Two separated soft bands from one actual compact Wilson mark

Use the compact Gauss-invariant spatial torus of side seven and [previous actual one-plaquette transfer comparison](2026-12-10-wilson-magnetic-derivative-low-band.md), with one change: apply finite temporal tilt coefficients \(d_x=1,d_y=3,d_z=0\), setting \(\beta_i=\beta+d_i\beta^2s\) at \(s=\beta^{-8}\), usual spatial plaquette multiplier \(M_s=e^{sV/2}\) with all spatial faces, and \(a=\beta^{-1}\). Thus \(T=M_s K M_s\) is the actual anisotropic Wilson transfer, \(A=T/\|T\|\), not a pair of decoupled finite-dimensional spin models. Keep the original period \(N_ta\to B>0\).

The full isotropic reference \(P_8\) has eight fundamental link labels and admits the already qualified kinetic separation \(g\gtrsim\beta^{-3}\). With the extra y tilt the one-link derivative bound still gives \(\|K(s)-K(0)\|=O(\beta s)=o(g)\); there are finitely many links of either orientation. On \(P_8\) the fixed-label Bessel derivative yields \(P_8K(s)P_8=k[P_8+sD+O(s/\beta)]\), \(k=r_1(\beta)^8\) and \(D=(3/2)(n_x+3n_y)\), where \(n_i\) counts fundamental occupied links along direction \(i\). The magnetic perturbation \(T-K\) is \(s\{V,K\}/2+O(s^2)\) in norm. The isolated full cluster moves by \(O(s/g)\) in projection norm; in polar coordinates the exterior displacement affects the kinetic expectation by \(O((s/g)^2)\) since \(P_8\) exactly reduces the tilted kinetic transfer. After dividing the whole cluster difference by \(ks\), the error tends to zero (\(s/g^2=O(\beta^{-2})\)); the slope matrix is \(D+P_8VP_8\). Hence all of its fixed distinct slopes define true moving whole spectral bands, including any degeneracy. Physical Bohr gaps across them are \(\beta s\) times the corresponding slope differences up to relative \(o(1)\). The top transfer normalization cancels in each gap, and the actual finite-volume vacuum gap retains the earlier positive lower limit (the leading one-link \(r_1\) bound is unchanged by \(O(\beta^{-6})\) changes in the temporal couplings).

Choose disjoint three-face straight strips, length along x in the xy and xz planes respectively, with central plaquettes \(p_1,p_2\). For each strip use the pair of normalized Gauss singlets consisting of the two end fundamental loops and the whole strip perimeter. On either support the **only** face that can remain in the full eight-fundamental cluster after multiplication is the central face: it shares exactly two occupied edges, and all resulting occupied vertices have degree two. Each pair is consequently a reducing subspace of the full slope matrix, regardless of other, unretained states. Its sole off-diagonal coefficient is \(v_0=1/8\) by the exact SU(2) Haar integral in the earlier strip result. The other marked face is disjoint and its \(P_8\) compression kills this pair. The D-slope difference between end and perimeter states is \(-6\) on the xy strip and \(+3\) on xz: the length-direction occupancy moves \(4\to6\), the transverse-direction occupancy \(4\to2\). The two gap coefficients are therefore \(\sqrt{577}/4\) and \(\sqrt{145}/4\), respectively.

Vary both central plaquette couplings in their sum direction and use the **one** actual bounded derivative insertion \(J=\{v_{p_1}+v_{p_2},A\}/2\), \(\|J\|\le2\). The derivative of the vacuum divisor is diagonal and has no positive-frequency entries. On the two slope pairs its squared off-diagonal elements are \(v_0^2\Delta^2/(\Delta^2+4v_0^2)=9/577,9/580\), respectively. Projection onto each moving whole band preserves these witness overlaps up to \(o(1)\); it does not replace the thermal trace by a two-state trace.

## 3. Carry the complete original-period normalization and both common energies

Use the strict forward thermal vector with entries
\[
 \widetilde v_{ij}=Z_{N_t}^{-1/2}\lambda_i^{(N_t-2)/2}
     e^{-h_0a\omega_{ij}}J_{ij},\qquad
 \omega_{ij}=a^{-1}\log(\lambda_i/\lambda_j)>0,\quad Z_{N_t}=\operatorname{Tr}A^{N_t}.
\]
Only exactly equal frequencies are excluded plus the redundant orientation; all pairs in this orientation count, including excited-to-excited transitions of any common energy. Fix guards \(2h_0a\to\tau>0\) with \(2\tau<B\). The guard factor and normalization are exactly those of the [previous original-period identity](2026-12-10-wilson-magnetic-derivative-low-band.md#full-original-period-weights-and-uniform-derivative-moments). The usual Bessel domination on the fixed spatial torus gives \(Z_{N_t-2}/Z_{N_t}\to1\) and \(Z_{N_t}\to Z_E(B)>0\) equally with these finite tilt coefficients. Thus \(\|\widetilde v\|^2\le \|J\|^2Z_{N_t-2}/Z_{N_t}\) is bounded. Both relevant endpoint energies tend to 12. Each pair of whole bands contributes a limiting inferior of at least \(9e^{-12B}/(577Z_E(B))\) or \(9e^{-12B}/(580Z_E(B))\), using its Hilbert–Schmidt block norm to dominate the witness. The overall norm is also bounded below.

Take \(v=\widetilde v/\|\widetilde v\|\) and let \(L\) be multiplication by \(1-e^{-\omega}\) on these **physical paired frequencies**, with one fixed physical time unit in the exponential. It is bounded positive and injective. The new projection \(Q\) eliminates exactly the entire normalized source direction, not an arbitrarily chosen subset of its modes. Set \(\varepsilon=\beta s\). The intervals \([2\varepsilon,4\varepsilon]\) and \([5\varepsilon,7\varepsilon]\) each have original guarded weight uniformly bounded below for \(L\); the map \(1-e^{-\omega}=\omega+O(\omega^2)\) does not collapse either band. Section 1 applies with fixed positive \(p_1,p_2\). Multiplying the result back by \(\|\widetilde v\|^2\) leaves its two-sided order unchanged. No cutoff of high common energies, near-zero frequency matching assumption, a posteriori signed cancellation or flat replacement of the interacting transfer occurs.

## 4. Decision

A rank-one raw-source return subtraction cannot by itself justify faster decay of the surviving original-period neutral response, even in this actually interacting control with a positive vacuum gap. If trying a genuine channel-resolved subtraction, both resolved low families have to be tracked **before** compression, and the relationship to the fixed normalized stress must actually be proved. The result is consistent with Maxwell and log-soft controls, and adds an example in a vacuum-gapped regulator where common excited energies remain essential. It is not a result for the native isotropic stress, not a failure of the specific twisted two-particle resummation, and not a claim about whether Yang–Mills has a mass gap. No manuscript or external-review gate changes.

[Exact computational checks](verify-wilson-two-band-source-return.mjs) reconstruct compact strip supports and slope gaps, then verify the Schur derivatives against direct projected resolvent inversion with independent weighted rational arithmetic, including arbitrary extra frequencies. Internal verification passed 4,116 exact face-toggle cases on two strip witnesses, 192 rational resolvent fixtures, 1,792 cross pairs and 32 closed two-atom checks. This is not a separate mathematical referee.
