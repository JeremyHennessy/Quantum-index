# Adaptive original-period guard at the weak-coupling electric scale

December 12, 2026 UTC · Track A D1 · base ef117db98fab23363fc96c42a5b45ba38f48584f · research only.

**Result.** In the time-refined compact SU(2) Wilson theory, a guard of length comparable to one *spatial* lattice time bounds the joint local electric labels at their natural scale \(r=(\kappa\gamma)^{1/4}\), uniformly in volume and spatial mesh along the bounded-speed weak-coupling scaling. The guard uses the unchanged Wilson path and original thermal period. This pays a uniform short-distance electric contribution to the weighted source-norm budget; it does not pay the magnetic part of the complete physical stress or the surviving low-energy signal.

## 1. A measured guard, not a changed thermal period

Use the actual [same-period electric guard](2026-12-12-wilson-electric-guard-light-front.md), with the usual single temporal-link coupling \(\kappa/a\), each spatial face coefficient \(a\gamma\), symmetric endpoint weights, and full time-seam Gauss average. In its time limit at fixed finite spatial lattice the Hamiltonian is \(H=\sum_e C_e/(2\kappa)-\gamma\sum_p w_p\), with \(C_e=j_e(j_e+2)\), and \(\rho=e^{-BH}/\operatorname{Tr}_{\rm Gauss} e^{-BH}\). This is the Wilson time-continuum Hamiltonian convention; historically see [Creutz, Transfer matrices and lattice gauge theory](https://doi.org/10.1103/PhysRevD.15.1128). The prior guard had used a slice time in a fixed positive physical interval, which gave constants depending on \(\kappa\) and \(\gamma\); use its full pre-optimization kernel bound instead.

Put \(t_*=\sqrt{\kappa/\gamma}\), \(r=(\kappa\gamma)^{1/4}\ge1\) and assume \(B\ge2t_*\). Take \(k=\lceil B/(2t_*)\rceil\) and \(t=B/(2k)\in[t_*/2,t_*]\). For each *fixed* spatial mesh and B, take the true Wilson time limit with N multiples of \(2k\) and \(a=B/N\), guard \(m=N/(2k)\). This leaves the period and the actual normalized law unchanged. It imposes no uniformity in a simultaneous isotropic \(a=\ell\) limit; two limiting operations must not be exchanged. For any fixed \(B_0>0\), \(B\ge B_0\) meets the period condition once \(t_*\le B_0/2\).

Select an arbitrary finite set \(S\) of distinct ordinary spatial links. Use side lengths at least three so that a physical plaquette never repeats a link and each spatial link belongs to at most four faces. Independently choose a quaternion axis Q_e and an imaginary rotation magnitude \(u_e\ge0\) on each selected link, with the same linear guard profile as before. The rotated m-step kernel has a pointwise modulus ratio at most \(\exp C_a\), where
\[
 C_a =
 \sum_{e\in S} m(\kappa/a)(\cosh(u_e/m)-1)
 +\gamma t\sum_{e\in S}(\cosh(4u_e)-1).
 \tag{1}
\]
Indeed the Haar continuation rotates each kinetic face by just the relative angle \(u_e/m\) along the chosen axis of that link. Spatial rotations can share a face and do **not** commute inside the plaquette word. Expand each quaternion factor as \(\cosh u + iQ\sinh u\), with inverse orientations absorbed into unit quaternion signs and \(0\le u\le u_e\) along the guard. Each real even coefficient has scalar absolute value at most one by quaternion multiplication and the unchanged unit real factors. The real change is thus at most \(\cosh(\sum_{e\in p}u_e)-1\); the odd coefficients are imaginary. Convexity bounds this by \(\frac14\sum_{e\in p}[\cosh(4u_e)-1]\), padding absent selections by zero. Each link occurs in at most four plaquettes per spatial slice. The endpoints' half weights and all intermediate weights sum to m. This proves (1) without neutral-sector postselection, small-field restriction, or an independent-link assumption.

## 2. Joint moments with one denominator

Apply the original even-Schatten proof to that single simultaneous rotation, alternating the gauged kernel and its adjoint in the original law. With any finite product cap in the chosen electric labels, Hölder with the remaining real powers gives the squared Hilbert–Schmidt ratio at most \(\exp(2C_a)\). The sign and complex pointwise modulus argument does not assert PSD order for the rotated kernel. The projection on Gauss singlets is kept in every unrotated guard; raw rotations need not preserve Gauss. Average the squared norm over the independent axes **before removing the cap**. Distinct raw link rotations commute as operators even when the associated plaquette word does not. The capped average is the product of central scalars
\[
 \phi_j(2u)=\frac1{j+1}\sum_{b=0}^{j}\exp(2u(2b-j)).
\]
They commute with Gauss. Trace-norm convergence at fixed volume from the prior guard, then monotone removal of finite caps, yields
\[
 \mathbb E_\rho\prod_{e\in S}\phi_{j_e}(2u_e)
 \le\exp\sum_{e\in S}\left[\frac{\kappa}{t}u_e^2
                 +2\gamma t(\cosh(4u_e)-1)\right].
 \tag{2}
\]
There are no high common energy exclusions. Because \(\kappa/t\le2r^2\), \(\gamma t\le r^2\), and the power series gives \(\cosh(4u)-1\le16(\cosh1-1)u^2\) for \(|u|\le1/4\), the right side is at most \(\exp(20r^2\sum_e u_e^2)\) in that range. The same C=20 works for every permitted S, including adjacent links, all B meeting the condition and all finite spatial volumes.

At least \(\lfloor j/4\rfloor+1\ge(j+1)/4\) of the weights \(2b-j\) are ≥j/2. Hence \(\phi_j(2u)\ge e^{u j}/4\) for \(u\ge0\), with no j-dependent prefactor. Applying (2) with \(u_e=q_e/r,\ 0\le q_e\le r/4\), gives
\[
 \mathbb E_\rho e^{\sum_e q_e j_e/r}\le
 \prod_{e\in S}4e^{20q_e^2}.
 \tag{3}
\]
This is an upper envelope for a joint moment, **not** independence of the underlying electric links. For example, \(q_e=\min(R_e/40,r/4)\) pays simultaneous \(j_e\ge rR_e\) at cost at most \(\prod_e4\exp(-\min\{R_e^2/80,\,rR_e/8\})\) for \(R_e\ge0\). When \(R_e\le10r\) this follows by completing the square. When \(R_e\ge10r\), \(5r^2/4-rR_e/4\le-rR_e/8\). The unstopped formula (2) is available for larger q; an uncapped *Gaussian energy* moment is not inferred.

## 3. A spatially uniform electric debit in the local cell units

Let \(v=\ell\sqrt{\gamma/\kappa}\) and bound v above independently of \(\ell\). Then
\[
 E_e^{\rm cell}=\ell\, C_e/(2\kappa)=\frac v2\,j_e(j_e+2)/r^2.
\]
Equation (3) with single-link \(q=1/4\) bounds every fixed moment of \(E_e^{\rm cell}\), including at weak coupling \(r\to\infty\). In particular
\[
 \|\rho^{1/4}E_e^{\rm cell}\|_4+
 \|E_e^{\rm cell}\rho^{1/4}\|_4\le C,\qquad
 \|\rho^{1/4}E_e^{\rm cell}{\bf1}_{j_e> rR}\|_4+
 \|E_e^{\rm cell}{\bf1}_{j_e>rR}\rho^{1/4}\|_4\le C e^{-R/32}.
\]
To see the last bound, bound the fourth Schatten moment by the original trace of the fourth source power; the polynomial of degree eight in \(j_e/r\) is bounded by a constant times \(\exp(j_e/(8r))\). Use the remaining exponential in the original Gibbs bound on the indicated tail. For finite signed electric stencils of bounded coefficient sum this gives a volume-, mesh- and real-time-uniform balanced S4 bound. With two such stencils, Schatten Hölder pays either high-label leg of a balanced product with the same exponential rate; applying a bounded-external-frequency projector cannot increase that Hilbert norm. This extends one electric **representation-omission** parameter in the earlier [balanced source word](2026-12-12-wilson-balanced-source-word.md). It is not the arbitrary-derivative Bohr debit of the full signed source.

## 4. Controls and exact limit of the inference

The proof does not remove highly correlated exterior means, common thermal energies, or atypical fields. The cell units are \(\ell\) times the electric energy on a link, not a physical energy density divided by spatial volume; no mapping to the complete signed normalized scalar trace is asserted. A free transverse Maxwell lattice already has uniformly bounded scaled ultraviolet oscillator moments while remaining massless. Log-soft and hidden low spectral weights are compatible with (3). Source-normalized rare events, perimeter attenuation, and neutral propagation do not enter the bound, so they are not paid by a small electric tail. No gap inference is possible. A matching local magnetic control, followed by a source-weighted cancellation or actual separated covariance in physical units, remains necessary. In particular, do not substitute this result for a bound on the connected retained source, the inverse-5/2 moment, or a dense positive threshold.

[Reproducible checks](verify-wilson-adaptive-electric-guard.mjs): 2,401 shared-face convexity cases, 2,401 even quaternion coefficient checks, 1,407 character and exact integer top-quarter checks, 252 unchanged-period guard choices and 1,512 scaled debit checks. These independently check the finite scalar inequalities and edge cases, not spectral convergence, novelty or an external referee.
