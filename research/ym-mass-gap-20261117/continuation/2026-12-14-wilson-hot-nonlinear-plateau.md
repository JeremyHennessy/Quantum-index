# The actual hot Wilson rest plateau survives every fixed polynomial energy subtraction

December 14, 2026 UTC · Track A C/D1 · base 3655b3f3f0f14f6ff749e4b48ba7beb8e4c1f0fb. Actual compact SU(2) Wilson theory after the ordered time limit at one fixed, nonaliasing spatial cubic torus, original finite thermal period, full Gauss law. Internal derivation and exact algebra controls; not a fixed-physical-scale continuum statement.

**Result.** Even removing the optimal affine function of the true Hamiltonian does **not** remove the whole thermal equal-energy block of the literal signed rest source. The same conclusion holds for every fixed degree of Hamiltonian polynomial. For the genuine reduced Wilson Gibbs law, the nonlinear energy-conditional part has an explicit strictly positive leading \(z^4\) squared weight at small magnetic strength after the hot limit. Its coefficient for each subtraction degree is a closed Gamma/Laguerre tail. The result is a lower bound for the **exact quantum** equal-Bohr projection, not an assumption that the classical zero atom is a limit of quantum zero atoms. Positive frequencies are unchanged by these rest subtractions. This separates an unpaid thermal component from the vacuum mass-gap question.

## 1. Native normalization and a projection that cannot mistake a collapsing soft line for zero

Use the same notation and actual law as the [hot Gauss clock](2026-12-14-wilson-hot-gauss-dynamics.md): \(h=\sqrt{B\Delta}\), \(z=Bg>0\) fixed while \(h\downarrow0\), \(A_h=BH=h^2K+zW\), and \(N=L^3\). The literal signed rest cell in dimensionless source units is
\[
 S_h=N^{-1/2}(A_h-2zW).
\]
The thermal inner product is \(\langle X,Y\rangle_h=\operatorname{Tr}_{\rm G}(e^{-A_h}X^*Y)/Z_h\), where \(Z_h\) is the original complete Gauss trace. Let \(P_{0,h}\) denote the actual equal-energy block in this Hilbert space. If \(P_{p,h}\) is the orthogonal projection onto \(1,A_h,\ldots,A_h^p\), then \(P_{p,h}\le P_{0,h}\), without a simplicity assumption on energy levels. For every \(q>p\),
\[
 \|P_{0,h}(S_h-P_{p,h}S_h)\|_h^2
       \ge\|(P_{q,h}-P_{p,h})S_h\|_h^2.                    \tag{1}
\]
The left side is the smallest complete equal-Bohr weight after subtracting any polynomial of degree \(\le p\), even with \(h,z\)-dependent coefficients. At exact zero the balanced midpoint and forward endpoint norms agree. Every Hamiltonian polynomial has zero off-block matrix elements: no positive transition is edited. This is the classical Mazur projection idea applied to the original quantum Hilbert space, not the use of weak convergence to determine an atom.

At fixed \(z>0,N,p,q\), each Gram entry and source cross entry on the right of (1) converges to its classical reduced Gibbs value. To pay the actual entries, source cross moments are exactly a sum of \(\operatorname{Tr}_{\rm G}(e^{-A_h}A_h^j)\) and \(\operatorname{Tr}_{\rm G}(e^{-A_h} A_h^{j-1} W)\), up to constants, directly from the displayed identity; no source commutator is needed. With a smooth compact-energy cutoff they are the equivariant Schrödinger trace tests used in the hot clock [Küster–Ramacher, theorem 3.1/remark 3.2](https://arxiv.org/pdf/1508.03540#page=14), on the exact zero-Gauss-charge reduction. Remove that auxiliary cutoff at the fixed graph using the same original-denominator comparison \(\operatorname{Tr}_{\rm G} e^{-cA_h}/Z_h=O_{N,z,c}(1)\) for every fixed \(c>0\), bounded \(W\), and \((1+x)^{2q+2}e^{-x/2}\) bounded. Thus both the mixed moments and unmarked Gram involve the entire original thermal spectrum. Each limiting Gram is nonsingular (the energy law has a density positive on an interval), so (1) has a valid limit inferior with the classical polynomial projections on the right.

## 2. Exact thermal energy regression in the actual quotient

Write \(\nu_0\) for the normalized principal quotient configuration volume, \(T=|p|^2\sim{\rm Gamma}(\alpha,1)\), \(\alpha=d_{\rm red}/2=3N>2\) for the full cubic torus. Conditional on each configuration the momentum lives in the actual horizontal fiber with isotropic Gaussian, so \(T\) is independent of the quotient configuration under the Gibbs law. Let \(W_z\) denote \(W\) with configuration law \(d\nu_z=e^{-zW}d\nu_0/\int e^{-zW}d\nu_0\). Then the actual limiting energy and source are
\[
 A=T+zW_z,\qquad S=N^{-1/2}(A-2zW_z).
\]
No product assumption about plaquettes or exterior fields is made. \(W\) is bounded by a fixed graph-dependent \(M\), is nonnegative, and takes different values on positive \(\nu_0\) sets. For the last assertion, varying a link off the identity visibly changes its incident Wilson terms. Continuity gives distinct open value bands and the dense principal quotient locus intersects both. The essential infimum is zero by neighborhoods of the identity and the same dense regular locus. Put \(\mu_0=\mathbb E_{\nu_0}W\), \(V_0=\operatorname{Var}_{\nu_0}W>0\).

Conditioning at exact energy \(a>0\) gives the posterior mean of the magnetic energy
\[
 m_z(a)=\mathbb E[zW_z\mid A=a]
 =z\,\frac{\int W(a-zW)_+^{\alpha-1}\nu_0(dW)}
               {\int (a-zW)_+^{\alpha-1}\nu_0(dW)}.            \tag{2}
\]
The original factors \(e^{-T}\) and \(e^{-zW}\) combine to \(e^{-a}\) and cancel in the *conditional* ratio only; neither is removed from the original marginal energy. The law of \(A\) has positive density on the entire positive half-line. The posterior satisfies \(0\le m_z(a)\le\min(a,zM)\); it tends to zero as \(a\downarrow0\) and to \(z\mu_0>0\) as \(a\to\infty\) (divide both weights by \(a^{\alpha-1}\)). Thus \(m_z\) cannot agree with any polynomial almost everywhere on that half-line: a bounded polynomial there must be constant, and the small/large energy intervals force distinct bounds. For \(p\ge1\), after subtracting the optimal \(p\)-degree polynomial the energy-only conserved signal in the classical law is precisely
\[
 D_p(z)=\frac4N\|(I-P_p)m_z(A)\|^2_{L^2}.
\]
It is strictly positive at every fixed \(z>0\). Here \(P_p\) is projection in the true \(A\) marginal, not in the kinetic Gamma law.

Polynomials are dense in this marginal \(L^2\) because it has a positive exponential moment: for an orthogonal \(F\), \(\int e^{sa}F\,d\mu_A\) is analytic on a half-plane containing the imaginary axis by Cauchy–Schwarz, has all derivatives zero at zero, and hence its Fourier restriction vanishes. Uniqueness for finite measures gives \(F=0\). We may therefore first take the fixed-\(q\) limit inferior of (1) and *then* increase \(q\), without a semiclassical estimate uniform in polynomial degree:
\[
  \boxed{\quad \liminf_{h\downarrow0}
        \|P_{0,h}(S_h-P_{p,h}S_h)\|_h^2\ \ge\ D_p(z)>0
        \qquad(z>0,\ p\ge1\ \text{fixed}).\quad}              \tag{3}
\]
The argument only lower bounds the genuine energy-only piece; other degenerate-block degrees of freedom need not vanish. In particular it does not infer a lower bound on the quantum zero atom just from convergence of real-time correlation functions.

## 3. Quantitative low magnetic debit by a complete Gamma tail

Keep the graph and \(p\ge1\) fixed. For \(a\ge2zM\), the elementary uniform fixed-\(\alpha\) Taylor expansion of (2) yields
\[
 m_z(a)=z\mu_0-(\alpha-1)z^2V_0/a+O_{N,M}(z^3/a^2).
\]
For all \(a>0\), \(|m_z(a)-z\mu_0|/z^2\le C_{N,M}/a\): this follows in the preceding expansion region, and in \(a<2zM\) from the trivial \(O(zM)\) numerator bound. Under the coupling \(A=T+zW_z\) one has \(a\ge T\), and \(T^{-2}\) is integrable for \(\alpha>2\). For each fixed \(T>0\) convergence is uniform over \(W_z\in[0,M]\), so dominated convergence yields, in the original enlarged product probability with a common \(T\),
\[
 z^{-2}\{m_z(A)-\mathbb E_{\nu_z}zW_z\}
     \longrightarrow
         V_0\bigl[1-(\alpha-1)/T\bigr]\quad\text{in }L^2 .
\]
Here \(\mathbb E_{\nu_z}zW_z=z\mu_0-z^2 V_0+O_{N,M}(z^3)\). To state the convergence with varying \(z\), its squared error expectation in each law \({\rm Gamma}(\alpha,1)\otimes\nu_z\) goes to zero; uniformity over the bounded \(W_z\) interval suffices. Also \(A^j\to T^j\) in \(L^2\) for every fixed \(j\), so the finite projection via its Gram inverse converges. No absolute-error estimate on a rare normalized observable is substituted for this explicitly scaled \(z^{-2}\) estimate.

With \(\ell_n=L_n^{(\alpha-1)}\) in normalized Gamma measure, \(\|\ell_n\|^2=(\alpha)_n/n!\). For \(n\ge1\), the coefficient \(\langle 1-(\alpha-1)/T,\ell_n(T)\rangle=-1\). Indeed the generating identity \(\sum_{n\ge0}\ell_n(t)s^n=(1-s)^{-\alpha}\exp[-ts/(1-s)]\) integrates against \(1/t\) to \((\alpha-1)^{-1}(1-s)^{-1}\), and all positive-degree \(\ell_n\) have zero mean. Integrability of \(T^{-2}\) and density of polynomials justify the orthogonal expansion. Hence the **exact leading coefficient of the conserved energy-only lower** is
\[
 D_p(z)=\frac{4 V_0^2}{N}\,z^4
    (\alpha-1)\,{\rm B}(p+2,\alpha-2)+o_{N,p}(z^4),
 \qquad
 \sum_{n\ge p+1}\frac{n!}{(\alpha)_n}
         =(\alpha-1)\,{\rm B}(p+2,\alpha-2).
\]
The tail follows by writing each term as \((\alpha-1){\rm B}(n+1,\alpha-1)\) and summing a nonnegative geometric series under the beta integral. In particular \(p=1\) leaves \(8 V_0^2 z^4/[N\alpha(\alpha-2)]+o_N(z^4)\). For a simpler finite test the first surviving Laguerre coefficient alone replaces the tail by \((p+1)!/(\alpha)_{p+1}\). These quantities describe the ordered \(h\downarrow0\) bound followed by \(z\downarrow0\) at fixed graph. They are not an asymptotic equality for the whole quantum plateau.

**A three-moment thermal diagnostic at arbitrary fixed \(z\).** Put \(Y=zW_z\), \(v=\kappa_2(Y)\), \(w=\kappa_3(Y)\), and \(\widetilde A=A-\mathbb EA\). The quadratic detector orthogonal to \(1,A\) is
\[
 R_2=\widetilde A^2-(\alpha+v)
                    -\frac{2\alpha+w}{\alpha+v}\widetilde A,\qquad
 \langle S,R_2\rangle
        =-\frac{2\alpha}{\sqrt N}\frac{w-2v}{\alpha+v}.
\]
This follows from independent Gamma and \(Y\) cumulants; \(\langle Y,\widetilde A^2\rangle-\mathbb EY\,\mathbb E\widetilde A^2=w\). Its strictly positive squared norm is \(6\alpha+\kappa_4(Y)+2(\alpha+v)^2-(2\alpha+w)^2/(\alpha+v)\). Thus the first nonlinear projection can be bounded using actual thermal cumulants, even without tail integration. If \(0<z(\sup W-\inf W)<2\), then \(w\le z(\sup W-\inf W)v<2v\) and this single detector has strictly nonzero overlap. If it vanishes at any other coupling the full result (3) still holds. This is distinct from imposing that the *linear* overlap \((\alpha-v)/\sqrt N\) vanish. 

## 4. Falsification, comparators and dependency changed

The free \(z=0\) control is exactly canceled by the linear energy subtraction. If the magnetic potential is constant then \(V_0=0\) and all of the higher regression obstruction is genuinely absent; this is why nonconstant magnetic curvature in the actual Gauss law is necessary. A bounded two- or three-value magnetic-energy spectrum independent of kinetic Gamma variables reproduces the nonlinear regression, so the result does not imply mass generation, dynamical mixing or gaplessness. The [thermal hopping control](2026-12-14-wilson-moving-thermal-energy.md#5-adversarial-controls-and-known-precedence) has a gapped vacuum and positive moving soft lines, separate from this exact rest plateau. The [actual hot Wilson positive annulus](2026-12-14-wilson-hot-gauss-dynamics.md) likewise survives these rest subtractions because the added polynomials are exactly diagonal in energy. Maxwell, logarithmically improved gapless spectra, hidden states, neutral transmission, coherent curvature, relative source normalization, perimeter attenuation, and magnetic sign cycles continue to constrain extrapolation; the argument does not replace the signed source by an unsigned one or control its positive low-frequency tail.

Powers of the Hamiltonian in the Mazur/Suzuki decomposition are established; see [Dhar–Kundu–Saito, §II and §IV](https://arxiv.org/pdf/2007.04562#page=5). [Meyer, §3 and §3.1](https://arxiv.org/pdf/1002.3343#page=9) explains the ordinary thermal bulk-channel energy subtraction in its continuum thermodynamic setup. The project-specific addition here is the exact compact Gauss conditional Gamma calculation, its all-fixed-degree sharp energy-only leading term and the quantum lower via projections. It is not a claim that Meyer's thermodynamic limit leaves this particular finite-volume regression. Compared with the earlier [isotropic strong-coupling neutral plateau](2026-12-11-wilson-neutral-energy-plateau.md), the present regime is the ordered hot limit, no center restriction is imposed, and the lower **after** the best energy subtraction is the result.

The [independent fixture](verify-wilson-hot-nonlinear-plateau-2026-12-14.mjs) checks 847 exact integer Laguerre Gram pairs, 91 inverse-energy pairings, 98 exact tail identities, 64 independent raw-moment tests of the quadratic detector and 16 direct posterior-density quadratures on bounded toy magnetic laws. The proof uses the actual quotient and actual source; these tests are arithmetic and controls, not a referee verdict or an actual lattice spectral computation.

**Remaining obstacle.** At fixed graph the linear calibration test from the moving analysis cannot certify complete plateau removal, even if the linear overlap is exactly canceled. At increasing volume the shown coefficient may shrink, and \(V_0\), the original period, the normalization and both limiting orders still need control. No positive inelastic upper, physical inverse-5/2 moment, null exclusion, or dense common threshold is proved. A productive next test is an upper bound on the thermodynamic nonlinear *energy-only* share in physical source units (including actual variance/cumulant growth and ensemble-equivalence error), followed by the unresolved orthogonal equal-energy and positive soft sectors. Do not subtract a moving energy field or convert the fixed-box residual into a continuum claim.
