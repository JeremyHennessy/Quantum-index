# The reconstructed vacuum stress front selects small invariant mass without a gap assumption

December 11, 2026 UTC · Track A D1 · exact base d132461784d114351d6184d2d37911a0096cb53f · research only.

**Result.** In the already assessed Lorentz-covariant vacuum stress representation, every part of the *positive native energy-density* source at fixed positive invariant mass contributes superpolynomially little to its spatial light front, at the actual fixed positive momentum annulus and unchanged source normalization. The estimate is uniform up to high rest masses, includes spin two, and does not require deleting high individual energies or assuming a gap. At a front with width \(D=o(t)\), only squared masses of order \((1+D)/t\) need a new amplitude bound. This separation is sharp even in an explicitly conserved positive log-soft spectral control. The reduction is in the **ordered reconstructed vacuum**; it does not invent any Lorentz form for finite-regulator thermal states or bound the truly soft interacting source.

## 1. The source in the assessed vacuum representation

Use the [qualified positive energy-density reduction](2026-12-10-native-positive-energy-density-shell.md) and its previously fixed nonzero spatial annulus. For the positive-mass part of the Lorentz-covariant continuum vacuum, let \(s>0\) be squared invariant mass, \(q=|p|\), \(E_s(q)=\sqrt{q^2+s}\). Define \(d\nu(s)=s^{-2}(d\rho_0(s)+2d\rho_2(s))\), where \(\rho_0,\rho_2\) are the original positive rest measures of the conserved stress. The \(00,00\) positive spectral factor is \(q^4\,d\nu(s)/3\) times the on-shell volume \(d^3p/(2E_s)\), from the actual tensor projector (see [Karateev, §3.1, Eq. (3.49)](https://link.springer.com/content/pdf/10.1007/JHEP02%282022%29186.pdf#page=22)). Neither positivity nor this formula assumes a scalar threshold. A possible genuine null component is explicitly outside this formula and can be subtracted as an exact spectral restriction for the notched test. This is not proof that it vanishes.

For the base correlation keep a fixed separated energy damping \(e^{-\tau E_s}\), \(\tau>0\), supplied by the qualified original anchor. Take the broader radial momentum bump \(\chi_0\) supported in \(q_0<q<q_1\) and equal to one on the readout annulus. The following uses the finite anchored positive weight
\[
     d\mu_\tau(s)=e^{-\tau\sqrt{s}}(1+s)^{-1/2}\,d\nu(s).
\]
On the annulus its \(s\)-factor is equivalent, uniformly in \(q\), to \(e^{-\tau E_s(q)}/E_s(q)\). Finiteness is exactly the corresponding broad parent anchor for this positive-mass part; it also follows from the assessed local positive stress spectral law with finite low-\(s\) Ward weight and tempered high-\(s\) growth. If finiteness is only known for a smeared source and not this parent, the parent estimate is conditional on its stated anchor. The usual fixed compact space-time smearing of the parent correlation can be restored by convolution with its compact autocorrelation (because the momentum multiplier is \(|\widehat f(E,p)|^2\)); this changes times and spatial shifts only by bounded amounts. This is not a comparison for unrelated, mesh-dependent or nonlocal source replacements.

Up to a fixed normalization factor, the radial identity for the positive-mass unsmeared parent is
\[
 r C_+(t,r)=\int d\nu(s)\int_{q_0}^{q_1}
     A_s(q)e^{it E_s(q)}\sin(qr)dq,\qquad
 A_s(q)=\chi_0(q)q^5 e^{-\tau E_s(q)}/E_s(q) .                 \tag{1}
\]
Here the two angular phases are exact; no angular saddle or single-momentum model is used. The original clock uses the appropriately matched smearing and positive anchor, not an unweighted coincident source.

## 2. Two distinct physical mechanisms: Plancherel at small mass, nonstationarity elsewhere

Put \(v=r-t\), \(b(s)=s/(1+s)\), and \(a(s)=e^{-\tau\sqrt{s}}(1+s)^{-1/2}\). Uniformly on the fixed \(q\)-annulus, \(A_s/a(s)\) and every fixed number of its \(q\)-derivatives are bounded, with a positive lower bound on the subannulus where \(\chi_0>0\). The outgoing phase, with the physical sign in (1), is \(t(E_s(q)-q)-vq\). Its slope deficit is exactly
\[
      1-q/E_s(q)=\frac{s}{E_s(q)(E_s(q)+q)}\asymp b(s).
\]
All higher \(q\)-derivatives of \(E_s(q)-q\) are \(O_k(b(s))\): use the rationalized formula \(s/(E_s+q)\) at small \(s\); at large \(s\) the derivatives are bounded while \(b(s)\) is bounded below. Thus no interaction-dependent group-velocity assertion beyond this **vacuum invariant-mass decomposition** is needed. The other angular phase has slope of order \(t+r\) for \(r\ge0\).

Fix \(1\le D\le t/4\) and \(t\) sufficiently large. On \(|v|\le D\), for \(tb(s)>C(1+D)\) the outgoing slope is bounded below in magnitude by \(c tb(s)\). Integrating by parts in the smooth compact \(q\) window \(k\) times gives \(C_k a(s)(tb(s))^{-k}\), with all phase-derivative ratios controlled. The incoming term pays \(t^{-k}\). The radial \(L^2\) norm in three dimensions is the \(L^2(dv)\) norm of \(rC\) up to fixed constants: the radial volume cancels the explicit \(1/r\). Spend one extra derivative to absorb the \(\sqrt D\) from integrating the nonstationary bound. On the remaining \(s\) use full \(v\)-Plancherel on each angular Fourier integral in (1), **without** a \(\sqrt D\) cost. Minkowski in the actual original positive measure yields
\[
 \|C_+(t,\cdot)\|_{L^2(\{|r-t|\le D\})}
 \le C_k \left(\mu_\tau\{tb(s)\le C(1+D)\}
       +\int_{tb(s)>C(1+D)}(tb(s))^{-k}\,d\mu_\tau(s)\right).  \tag{2}
\]
On the **whole exterior** \(r\ge t\), \(v\ge0\) reinforces rather than cancels the outgoing slope. Pointwise angular integrals pay \((1+v+tb(s))^{-k}\); upon integrating \(v\ge0\), one extra derivative gives
\[
 \|C_+(t,\cdot)\|_{L^2(r\ge t)}
       \le C_k\int (1+tb(s))^{-k}\,d\mu_\tau(s).                \tag{3}
\]
Bounded real translations from a fixed compact source enlarge the two-sided front by a fixed amount; the exterior conclusion also holds after accounting for such an enlarged fixed strip using (2). In particular, for \(D=t^\theta\) and any \(\eta>0\) with \(\theta+\eta<1\), the part \(s\ge t^{-1+\theta+\eta}\) contributes \(O_K(t^{-K})\) to (2) for every \(K\), with the genuine total anchored mass as prefactor. This is a quantitative elimination of a large part of the actual limiting spectrum, not the missing estimate for the rest.

## 3. Pay the wider spatial kernel directly on the vacuum piece

Let \(R_t\) denote the original [radial annulus propagation kernel](2026-12-11-native-light-cone-spatial-cost.md) of the real-time measurement. Its \(L^2\) norm is fixed by Plancherel, and its \(L^2\) tail outside front width \(D\) costs \(O_k((1+D)^{-k})\) uniformly: square the radial formula for \(rR_t\), then integrate the two Schwartz profiles. For each single-shell component of (1), use (2) on \(|r-t|\le c t b(s)\) with sufficiently small \(c>0\), and pair the complement with that rapid kernel tail and the global spatial \(L^2\) bound \(C a(s)\) of this component. If \(tb(s)\) is bounded, the same global bound suffices for the whole space. Cauchy–Schwarz in space followed by Minkowski in the mass weight gives
\[
 \int |R_t(x) C_+(t+j\tau_0,x)|dx
      \le C_k\int (1+|t|b(s))^{-k}\,d\mu_\tau(s),\qquad j=-1,0,1,       \tag{4}
\]
with \(\tau_0\) the fixed clock notch time and with any bounded translations from the original compact smearing paid by enlarging constants. Both incoming and outgoing branches are accounted for. For arbitrary sign of \(t\), conjugation/time reversal gives the same absolute estimate. No estimate requires controlling a volume norm of the vacuum or using an unbounded angular cutoff.

For example, the exact smooth-clock coefficients with bounded \(L^\infty\) and \(L^1\) norms give from (4) a vacuum positive-mass absolute budget
\(\lesssim\int\min(1,\delta/b(s))d\mu_\tau(s)\).
Indeed for \(k>1\) rescaling the coefficient integral gives the \(\delta/b(s)\) branch and its \(L^1\) norm gives the other. Its weighted dyadic sum costs \(\int b(s)^{-1/2}d\mu_\tau(s)\), since the two sides of \(\delta=b(s)\) are summable geometric tails. This stronger sufficient condition includes spin two; it is not identified with the scalar inverse-5/2 moment. It makes precise why one cannot turn an already-known finite Ward budget into a stronger source magnitude merely by using real-time spatial dispersion.

## 4. Sharpness and the first unpaid contribution

Even an exactly radial, smooth positive vacuum source can saturate the moving front. For a unit single-shell \(s\), the outgoing profile has full \(v\)-norm comparable to \(a(s)\) by Plancherel. Its second position moment is bounded by \(C a(s)^2(1+tb(s))^2\), by differentiating the \(q\)-amplitude once and applying Plancherel. Most of its norm therefore sits within \(D\ge C'(1+tb(s))\) by the second-moment inequality. For \(D=o(t)\) the incoming branch there is negligible. This is an exact scale control, not a conclusion about the density of such states in Wilson theory.

A stronger no-gap/non-implication check takes the **positive Ward-compatible two-point tensors** \(\rho_0=s^2\nu,\rho_2=0\), with
\(d\nu(s)=\mathbf1_{(0,e^{-2})}ds/[s\log^2(1/s)]\), and the same radial anchor. Its Ward mass is finite and there is no atom at zero. The positive two-point tensor and conservation do not themselves assert a full stress-generating interacting field; the existing translation-generating countercontrols remain separate. Uniformly at \(0\le v\le v_0\) for a sufficiently small fixed \(v_0\), the real part of the outgoing \(q\)-integral from \(s\le \epsilon/t\) is bounded below by the original positive \(q\) mass times \(c>0\): both phases \(t(E_s-q)\) and \(vq\) are uniformly small. Its size is comparable to \(1/\log t\). For the rest, use the exterior nonstationary bound, and split at \(s=t^{-1/2}\). In the first part \(u=ts\) gives a bound
\(C(\log t)^{-2}\int_\epsilon^\infty(1+u)^{-k}du/u\); the rest is \(O(t^{-k/2})\) times the finite Ward weight. The incoming branch is smaller still. Thus the exterior-front \(L^2\) norm is bounded below by \(c/\log t\) on the fixed-width strip, with matching upper there from (3), despite exact exclusion of a null atom. This confirms that the low-positive-mass amplitude, not the front geometry, is the unpaid step. A gapped scalar vacuum has superpolynomial front decay by (2); free Maxwell can satisfy a stronger tube bound while gapless. No one of these comparisons supplies physical Yang–Mills mass generation.

At finite temperature and finite regulator one must prove a separate source-relative estimate for the same-period remainder; the known same-mass scattering rejection does not reject interacting or multiparticle thermal transitions. The present argument does not exchange the order of volume, refinement or cooling, control lattice dispersion on a growing cone, or infer the complete stress or a dense-family gap. **Next:** estimate the original small-\(s\) stress weight and the original-period thermal remainder without appealing to vacuum kinematics before the reconstruction.

The [internal numerical checks](verify-native-vacuum-invariant-mass-front.mjs) corroborate 45 velocity-deficit checks, 36 independently integrated angular identities, nine fixed-mass exterior controls, four co-moving \(s=1/t\) controls and five logarithmically soft controls. The proof and limitations above are analytic; no interacting Wilson amplitude was measured.
