# Actual Wilson static weight at nonzero spatial momentum

December 10, 2026 UTC · Track A C/D1 · base 2f27cc6aab50145f0415dcccd3ea16be4531d29a.

**Result.** In a genuine four-dimensional compact SU(2) Wilson torus, at fixed temporal coupling and sufficiently small **strictly positive** spatial coupling, the same signed one-step action-density mark has (i) positive exactly equal-energy Gibbs weight at a nonzero momentum transfer and (ii) positive vacuum-to-excitation weight at that very momentum transfer. Reflection, not approximate degeneracy, protects the first part. Thus a spatial difference or a momentum-only multiplier cannot remove the entire finite-period plateau while preserving the dynamical weight at the shared momentum. This strengthens the [fixed-area one-cut warning](2026-12-10-wilson-single-cut-holonomy-plateau.md), where the exact mark has *only* static weight. It is not a statement that the fixed native isotropic trace has that plateau in its prescribed continuum limit.

## 1. Actual transfer and actual source

Work on a cubic spatial torus of side \(L\ge5\) (one can take \(L=7\)), a positive integer time period \(N\ge4\), and the full gauge-invariant link Hilbert space with normalized SU(2) Haar measure. Use \(\beta>0\) on every temporal plaquette and \(s>0\) on every spatial plaquette. Write \(T_s=M_sK_\beta M_s\), \(M_s=\exp(sV/2)\), \(V=\sum_p\operatorname{Re}\operatorname{Tr}U_p/2\). Here \(K_\beta\) is the normalized product of the actual temporal relative-link convolutions, followed by projection onto the Gauss space. Its link multipliers are \(r_n=I_{n+1}(\beta)/I_1(\beta)\). This is the ordinary Wilson temporal-gauge transfer, including the full spatial magnetic factor, with only a positive scalar normalization removed; compare [Lüscher, Proposition 1](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf) and [Osterwalder–Seiler](https://doi.org/10.1016/0003-4916(78)90039-8).

Take \(k=2\pi/L\) in the x-direction, \(q=2k\), and \(f(x)=\cos(qx)\) at the center of each spatial edge or face (x in lattice units). Neither \(q\) nor \(2q\) is zero modulo \(2\pi\). Mark a single step by perturbing each temporal plaquette coefficient by \(\epsilon f(x_e)\) and both bounding spatial half-action weights by the corresponding \(\epsilon f(x_p)\). The temporal plaquette center has the spatial midpoint \(x_e\) of its spatial edge. Differentiate at \(\epsilon=0\). If \(D_f\) is the time-convolution derivative and \(V_f=\sum_p f(x_p)\operatorname{Re}\operatorname{Tr}U_p/2\), the real time-reflection-even block is
\[
 B_s=M_sD_fM_s+\tfrac12(V_fT_s+T_sV_f).
\]
Normalizing temporal links individually in the derivative does not change this block compared with holding the original scalar normalization fixed: the extra scalar is proportional to \(\sum_e f(x_e)=0\). Translation invariance also gives an exactly zero one-point expectation for the full signed mark. Thus this is not a residual from imperfect centering of the original Gibbs state. All three temporal orientations and all three spatial orientations appear; this is a signed bare action derivative, not the renormalized native stress. Arbitrary nonzero overall normalization multiplies both weights below by the same squared scale.

Spatial x-reflection \(R\) commutes with \(T_s\) and \(B_s\), sends momentum \(k\) to \(-k\), and preserves the real plaquette character even when it reverses orientation. Translation makes \(B_s\) a sum of operators of momenta \(+q\) and \(-q\), for every \(s\).

## 2. Isolate the original lowest excited cluster, not a truncation

At \(s=0\) let \(\Omega\) be the constant vacuum. The next kinetic eigenvalue is \(\lambda=r_1^4\). Its full space is spanned by the normalized fundamental plaquette characters \(\psi_{\alpha,z}=\chi_1(U_{p_{\alpha,z}})\), one for each spatial orientation \(\alpha\) and origin \(z\). To verify the gap to the rest: in a Gauss spin network, the support of nontrivial link labels has no degree-one vertex. Any nonempty support therefore contains a cycle, of length at least four for \(L\ge5\). Four occupied edges force exactly a plaquette square, bivalent invariants force identical labels, and that intertwiner space is one-dimensional. With at least five occupied links the kinetic eigenvalue is at most \(r_1^5\); the higher-label square has eigenvalue at most \(r_2^4\). Use the strictly decreasing Bessel ratios in the [prior compact proof](2026-12-10-wilson-single-cut-holonomy-plateau.md). The one-dimensional vacuum and whole plaquette cluster are therefore isolated in the full Hilbert space. Distinct plaquette states are orthogonal by the single unmatched-link parity, and each norm is one by Haar pushforward of its holonomy.

Write \(\mathcal V=L^3\) and
\[
 \phi_{\alpha,k}=\mathcal V^{-1/2}\sum_z e^{ikc_x(\alpha,z)}\psi_{\alpha,z}.
\]
The center coordinate \(c_x\) is \(z_x+1/2\) for xy and xz, and \(z_x\) for yz. Thus \(R\phi_{\alpha,k}=\phi_{\alpha,-k}\). The cluster in momentum \(k\) has dimension three. No splitting or simple eigenvalue within it is required.

The compression of \(V_f\) to this cluster is zero: multiplying by one fundamental plaquette toggles the parities on its four edges. Two distinct elementary plaquettes share at most one edge, so the symmetric difference of their supports has six or eight edges, never the four edges of the multiplier. For identical plaquette supports the difference is empty, also impossible. This argument is exact and is unaffected by noncommutation with the transfer at \(s>0\).

On the same cluster \(D_f\) is diagonal in the position/face basis, with diagonal entry \(\lambda u\sum_{e\in p_{\alpha,z}}f(x_e)\), where \(u=\partial_\beta\log r_1>0\) by the previous ratio argument. In an xy or xz face, two links have x-center \(c_x\), and two have \(c_x\pm1/2\). Its sum is \(2(1+\cos k)\cos(2kc_x)\). In yz all four have x-center \(c_x\), giving \(4\cos(2kc_x)\). The discrete sum of \(e^{4ikc_x}\) vanishes. Therefore
\[
 \sum_{\alpha}\langle \phi_{\alpha,-k},B_0\phi_{\alpha,k}\rangle
       = S_0=\lambda u(4+2\cos k)>0.
\]
These are matrix elements between different momenta but identical energies in the original Gauss-projected transfer. Their contribution need not disappear when the magnetic term is on.

## 3. Quantify persistence for a genuine interacting Wilson law

Define \(\delta=\min(1-\lambda,\lambda-\max(r_1^5,r_2^4))>0\) and \(\eta=e^{3\mathcal V s}-1\). Since \(\|V\|,\|V_f\|\le3\mathcal V\), multiplication gives \(\|T_s-T_0\|\le\eta\). Also \(\|D_f\|\le6\mathcal V\): a single normalized convolution derivative has kernel of \(L^1\) norm at most 2 (its mark is centered and in \([-1,1]\) before centering), there are \(3\mathcal V\) links, and all other convolutions and the Gauss projection are contractions. Hence \(\|B_s-B_0\|\le9\mathcal V\eta\).

For \(\eta<\delta/4\), the Riesz projection \(P_s(k)\) of \(T_s\) in the \(\lambda\)-cluster and momentum \(k\) is rank three, and \(\|P_s(k)-P_0(k)\|\le4\eta/\delta\), by the resolvent identity on the circle of radius \(\delta/2\). The difference has rank at most six. It follows that
\[
 |{\rm Tr}(P_s(k) R B_s)-S_0|
     \le 27\mathcal V\eta +24\|B_0\|\eta/\delta .
\]
Choose a positive \(s\) small enough that this is below \(S_0/2\) and \(\eta<\lambda/2\). This is an explicit nonempty anisotropic interval, with the temporal coupling still positive.

In an orthonormal eigenbasis \(v_i\) of this cluster in momentum \(k\), \(Rv_i\) has momentum \(-k\) and **exactly its energy**, including if the \(k\)-sector has degeneracy. The trace is the sum of the three actual matrix elements \(\langle Rv_i,B_sv_i\rangle\). Thus their squared magnitudes sum to at least \(S_0^2/12\). Since the associated transfer eigenvalues are ≥λ/2, the oriented part of the *original* period-N Gibbs plateau at momentum \(-q\) is at least
\[
  \frac{(\lambda/2)^{N-2} S_0^2}{12 Z_s},\qquad Z_s={\rm Tr}(T_s^N).
\]
No high-energy excision appears in this lower bound. The original trace is finite by trace class of the compact product convolution. For an explicit upper bound on its denominator, the nonzero spectrum of \(T_s\) equals that of \(K_\beta^{1/2}M_s^2K_\beta^{1/2}\preceq e^{3\mathcal V s}K_\beta\), so \(Z_s\le e^{3\mathcal V sN}Z_0\). Translation and reflection also give the companion \(+q\) contribution. The spatial volume and original period have not been shrunk when computing these weights.

## 4. The same momentum also has positive-energy weight

The same mark's temporal derivative annihilates the pure kinetic vacuum. Its spatial derivative couples the vacuum to the plaquette cluster:
\[
 P_0 B_0\Omega=\tfrac{1+\lambda}{2}V_f\Omega,\qquad
 \|P_0 B_0\Omega\|^2=\tfrac{3\mathcal V(1+\lambda)^2}{32}.
\]
Here \(V_f\Omega=\frac12\sum_{\alpha,z} f(c_x)\psi_{\alpha,z}\), and \(\sum_z f(c_x)^2=\mathcal V/2\) per orientation. Its entire support is in the \(+q\) and \(-q\) components, with exactly half the displayed weight in each. The vacuum eigenvalue remains simple and separated for small \(s\) by the same isolated spectral perturbation. The \(q\)- and \(-q\)-cluster projections remain norm-continuous, so the corresponding source couplings stay nonzero on a possibly smaller *strictly positive* interval in \(s\). These are strictly positive physical energy differences, not auxiliary update eigenvalues.

Consequently a scalar momentum multiplier that kills the exact static sector at the displayed momentum must kill the dynamical contribution there too. In particular a spatial translation difference that does not vanish at \(q\) passes both. This does **not** contradict the [earlier phase-plateau result](2026-11-30-spatial-trace-difference-removes-plateau.md): the mixture's translation-invariant \(p=0\) phase means can be removed without removing the whole massive shell in that stated continuum argument. It rules out using that maneuver to remove all finite-period equal-energy magnetic weight. Time differences can annihilate exact zero Bohr difference at fixed regulator, but their inverse costs on arbitrarily small nonzero frequencies are not paid by this argument. The old logarithmically soft, Maxwell and near-degenerate gapped thermal controls remain relevant.

## Scope and verification

This is a fixed-regulator, genuine anisotropic Wilson falsification of a momentum-only separation, not a claim at \(s=\beta\), at continuum normalization of the pinned scalar trace, or about uniform volume and period. Thermal weight in the displayed bound may become small as period increases; no mass gap or inverse moment is asserted. Do not optimize this fixed cluster further. It identifies a requirement for an original-period estimate: resolve **physical energy difference within** a selected momentum region, or independently pay the actual interacting equal-energy and near-energy parts in the prescribed limits.

The [verification fixture](verify-wilson-nonzero-momentum-plateau.mjs) rechecks all three link-midpoint Fourier coefficients in the exact cyclotomic quotient, x-reflection of 11,988 actual lattice faces, 599,031 exact face-pair parity exclusions, and 24 independent Fourier and vacuum-intensity checks. The perturbative interval and lower bounds above follow analytically from the full operator, not from a truncated numerical eigensolver. No independent referee or novelty claim.
