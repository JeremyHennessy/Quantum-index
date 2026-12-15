# The actual balanced Wilson rotor mark has a linear finite-time-mesh error

December 15, 2026 UTC · Track A D1 · base ccebdcd9c77b80bba967a8069e809319214ac3dc · research only.

**Result.** The exact two-action balance of the time-refined compact Wilson rotor is not exact at any nonzero mesh, but its error is \(O(a)\) in the **complete original-period Gibbs source amplitude**, including every common thermal energy. Its strict nonstatic covariance contribution is \(O(a^2)\) uniformly at all admitted original Euclidean separations. This gives a source-specific physical-time estimate for the full signed action mark in the specified anisotropic model. It does not bound the zero-energy block, a mismatched trace mark, a small physical spectral window after continuum/spatial scaling, or the four-dimensional scalar inverse moment.

## 1. Original normalized Wilson source, no change of period

Use the compact SU(2) open spatial square with all four Gauss averages in the [original signed rotor construction](2026-12-12-wilson-rotor-rescaled-separatrix.md). Write the physical sine/character indices \(m\ge1\), \(V(x)=\cos x\), \(B=Na>0\) with even \(N\ge4\), \(b=2/(a\epsilon^2)\), \(u=ag\), and fix \(\epsilon,g>0\). Constants can depend on these fixed physical parameters and B. The exact site transfer and balanced mark are
\[
 A=e^{agV/2},\quad K_m=[I_m(b)/I_1(b)]^4,\quad T=AKA,\quad Z=\operatorname{Tr}T^N,\quad
 J=a^{-1}(b\partial_b-u\partial_u)T=A(b\partial_b K)A/a-(g/2)\{V,T\}.
\]
The derivatives act on the Wilson transfer before the couplings are specialized. This is the action-retiming direction whose limiting source is the physical Hamiltonian. The [finite-step obstruction](2026-12-15-wilson-one-plaquette-retiming-obstruction.md) still precludes exact stationarity at any \(a>0\). We compare with the exact energy-diagonal function \((I-T)/a\), not an assumed Markov generator or a fitted source.

For \(p=N/2-1\), the claim is
\[
 \boxed{\quad Z^{-1/2}\left\|\big[J-(I-T)/a\big]T^p\right\|_{\mathrm{HS}}\le C_{B,\epsilon,g}\,a. \quad} \tag{1}
\]
Cyclicity/adjointness identify this with the other orientation of the genuine one-sided path readout. No spectral window or vacuum selection is made.

## 2. A uniform quadratic temporal defect and a relative one-shift bound

Put \(D=I-K\). The sharper temporal estimate is
\[
 |b\partial_b K_m-(1-K_m)|\le C(1-K_m)^2,\qquad
 |K_{m\pm1}-K_m|\le C\left(b^{-1/2}\sqrt{1-K_m}+b^{-1}\right), \tag{2}
\]
where only positive indices occur. These constants are absolute for \(b\ge1\). Here is why the second-order defect does not require a fixed representation expansion.

Let \(h=1-\cos\theta\) and \(\phi_m=\sin(m\theta)/(m\sin\theta)\); \(r_m=I_m/I_1=E_b\phi_m\) under the exact normalized Haar tilt \(e^{b\cos\theta}\). This identity follows by [Bessel recurrence](https://dlmf.nist.gov/10.29.E1) and the angular Haar formula. The \(y=bh\) density is proportional to \(y^{1/2}e^{-y}(1-y/(2b))^{1/2}\) on \([0,2b]\). Its fixed-degree moments differ from the shape-3/2 Gamma moments by \(O(b^{-1})\): use \(|1-\sqrt{1-t}|\le t\) on \([0,1]\), and bound the omitted Gamma tail by its next moment divided by \(2b\). Thus \(E_bh=3/(2b)+O(b^{-2})\), \(b\operatorname{Var}_b(h)=3/(2b)+O(b^{-2})\), and \(E_bh^k=O_k(b^{-k})\). Since \(\theta^2=2h+O(h^2)\) uniformly (extend the bounded ratio to the far endpoint), \(E_b\theta^2=3/b+O(b^{-2})\) and \(b\operatorname{Cov}_b(\theta^2,h)=3/b+O(b^{-2})\).

Set \(q_m=1-\phi_m\), \(\delta_m=1-r_m\). The finite weight average of cosines gives \(q_m=(m^2-1)\theta^2/6+O(m^4\theta^4)\), uniformly as an inequality with remainder, and \(b\partial_b r_m=b\operatorname{Cov}_b(q_m,h)\). The moment estimates bound \(|b\partial_b r_m-\delta_m|\) by \(C(m^4+m^2)/b^2\). For \(2\le m\le\sqrt b\), the actual thermal interval \(\theta\in[c/\sqrt b,2c/\sqrt b]\) has uniformly positive mass; the cosine deficits there give \(\delta_m\gtrsim(m^2-1)/b\). The same argument extends to \(2\le m\le M\sqrt b\) using a fixed smaller interval depending only on fixed M. Above \(M\sqrt b\), \(|\phi_m|\le1/(m\sin\theta)\le1/2\) on the ordinary interval \([1/(2\sqrt b),1/\sqrt b]\) by taking M absolute and large. Thus \(\delta_m\asymp \min((m^2-1)/b,1)\) as previously noted, with no cutoff in the conclusion. When \(m\ge\sqrt b\), the bounded \(q_m\) and \(bE_bh\) also give \(|b\partial_b r_m-\delta_m|\le C\), so in all cases the defect is \(O(\delta_m^2)\) (the \(m=1\) term vanishes identically). Use \(K_m=r_m^4\), \(0<r_m\le1\), and \(4r_m^3(1-r_m)-(1-r_m^4)=O((1-r_m)^2)\) for the first claim.

For the second, \(\phi_{m+1}\) equals the real part of a weight average with the old phase weights all shifted by \(+\theta\) and one extra phase \(e^{-im\theta}\). The elementary complex phase difference and the bounded weights give \(|\phi_{m+1}-\phi_m|\le C\theta\). Taking the real part explicitly gives \((m/(m+1))(\cos\theta-1)\phi_m+(\cos(m\theta)-\phi_m)/(m+1)\), bounded by \(C(m+1)\theta^2\). Integration and the derivative bound of the fourth power on \([0,1]\) give \(C\min(b^{-1/2},(m+1)/b)\). The backward shift follows from the neighboring pair, with the same bound relative to m. Use the lower bound on \(\delta_m\) just proved, including the \(b^{-1}\) allowance at \(m=1\). Since \(V\) is exactly half the sum of the two nearest shifts, (2) gives on any Hilbert–Schmidt \(X\)
\[
  \|[D,V]X\|_2\le C\big(b^{-1/2}\|D^{1/2}X\|_2+b^{-1}\|X\|_2\big). \tag{3}
\]

## 3. Same-period weighted proof, including high common energies

Write \(O_{\mathrm{Gibbs}}(a^q)\) for a vector's Hilbert–Schmidt norm divided by \(\sqrt Z\). From the fixed-\(\epsilon\) Wilson time-limit trace-tail control pinned in the [two-source rotor derivation](2026-12-12-wilson-rotor-rescaled-separatrix.md#1-original-two-coupling-mark-with-all-thermal-levels), the heat-polynomial estimate at original anchor is
\[
 \|(I-T)^k T^{p+j}\|_2/\sqrt Z\le C_k a^k
 \quad (k=0,1,2;\ j=0,1).
\]
Indeed \(T\le e^{ag}\) so \(E_i^a=-a^{-1}\log\tau_i\ge-g\), and \(|1-e^{-aE_i^a}|\le Ca(1+|E_i^a|)\). Pay the polynomial against a fixed shorter positive trace period (e.g. \(B/2\)), whose trace is uniformly bounded at fixed \(\epsilon,g\) by that established tail estimate; the same-period \(Z\) is bounded below by \(e^{-Bg}\) via the trivial kinetic vector and min-max for the invertible congruence. The shorter period is a domination argument, not a new observable law. No uniform bound of this kind in growing spatial volume is claimed.

The exact identity \(DA=A-A^{-1}T=(A-A^{-1})+A^{-1}(I-T)\) gives \(DA T^{p+j}=O_{\mathrm{Gibbs}}(a)\), and then \(D T^{p+j}=O_{\mathrm{Gibbs}}(a)\) since \(A-I=O(a)\) in operator norm and \(0\le D\le I\). Cauchy–Schwarz gives \(D^{1/2}T^{p+j}\) and \(D^{1/2}A T^{p+j}\) at cost \(O_{\mathrm{Gibbs}}(\sqrt a)\). As \(b^{-1}=O(a)\), (3) now pays both \([D,V]T^{p+j}\) and \([D,V]A T^{p+j}\) by \(O_{\mathrm{Gibbs}}(a)\).

A second use of the exact identity gives
\[
 D^2 A T^p= DA(I-T)T^p+D(A-A^{-1})T^{p+1}.
\]
The first term costs \(O_{\mathrm{Gibbs}}(a^2)\) from the two heat-polynomial orders. In the second term commute \(D\) across \(A-A^{-1}=agV+O(a^3)\). The commutator costs \(a\,O_{\mathrm{Gibbs}}(a)+O_{\mathrm{Gibbs}}(a^3)\) by (3); the other term costs \(O_{\mathrm{Gibbs}}(a^2)\) by \(D T^{p+1}\) and the bounded multiplier. This is the extra whole-band estimate; a uniform bound on \(b\partial_bK/(1-K)\) alone does not pay it. Hence if \(R_b=b\partial_bK-D\), (2) gives \(A R_b A T^p=O_{\mathrm{Gibbs}}(a^2)\), without dividing by \(D\) or \(K\).

Finally,
\[
 J-(I-T)/a= A R_b A/a + [e^{agV}-I-agV]/a + (g/2)\{V,I-T\}.
\]
The middle term costs \(O(a)\) in operator norm. For the anticommutator, move \(V\) across \(I-T\) on the second leg, using \([T,V]=A[K,V]A\) with (3); its entire original-period cost is \(O_{\mathrm{Gibbs}}(a)\). This proves (1) on the full physical Hilbert space.

## 4. Physical scope and falsification

The strict positive-frequency mass \(\sum_{E_j>E_i} Z^{-1}\tau_i^{N-2}|J_{ij}|^2\) is at most \(C^2a^2\): the energy-diagonal comparison disappears exactly. At any two disjoint steps separated by \(\ell\) blank steps with \(0\le\ell\le N-2\), all strict positive-energy Euclidean weights have the additional factor \((\tau_j/\tau_i)^\ell\le1\); opposite orientation is bounded by interchanging the two legs and using \(N-2-\ell\). The total nonstatic contribution is at most \(2C^2a^2\) at all these separations including fixed physical time. No conditioning discards a surviving collective contribution. By contrast the equal-energy block is merely compared with \((I-T)/a\); even after ordinary centering it can have nonzero thermal variance. A nonzero mismatch carries a nonvanishing \(V\) mark in the limit and the established separatrix control still applies. The exact nonzero finite-step spectral mass and its vanishing upper bound are compatible.

This uses exact retiming balance in one anisotropic rotor, not hypothetical cancellation of the complete calibrated stress for the isotropic Wilson theory. Maxwell, gapless-log spectra and hidden low energy cannot be excluded by an unweighted mesh-small error. The weighted inverse moment cannot be bounded by (1) before the order of limits is justified; coherent non-Abelian accumulation, rare normalized fields, perimeter loss, neutral exterior means, and extensive hot energy costs in the four-dimensional geometry are unpaid. Do not optimize the rotor constants unless needed for a physical-scale bridge.

**Verification:** [Separate numerical check](verify-wilson-rotor-balanced-native-rate-2026-12-15.mjs) uses Haar quadrature for \(K\) and its differentiated normalized expectation, not the abstract bound to construct either quantity. It checks 1,254 representation defects and 1,254 adjacent differences; three parameter sets, four actual time meshes, two representation truncations, same-period oriented norms, and a nonzero mismatched commutator control. The operator proof, not the numeric truncation, supplies (1). No separate referee.

**Next decisive step:** look for the same relative quadratic defect for the **actual calibrated and spatially distributed** marked source and check if its physical coefficients have a genuine retiming component. Isolate that component only with the original source norm and retain the unbalanced part and exterior covariance.
