# No Ward-only null zero for thermal trace scattering: two exact Born-order tests

December 14, 2026 UTC · Track A C/D1 · exact base a10fc802b15e145b025ac26641f293090063fbb5. Research only. This is a perturbative structural rejection, **not** a claim about the nonperturbative Wilson Gibbs law, its continuum existence or a vacuum mass gap.

**Result.** The literal gauge trace-anomaly insertion has a nonzero hard, null, two-to-two tree form factor even after both perturbative SU(2) pairs are projected onto their normalized color singlets. In the color-decomposition normalization below the exact reduced value is \(40\). In a different, single-species massive scalar model the ordinary conserved Hilbert stress, with only its standard scalar improvement, also has a nonzero null trace at first interaction order: no mixed-species tensor improvement is needed. Its complete two-to-two Born cut has a strictly positive, finite density down to \(s=0^+\), with a uniform two-particle cooling law on the specified nonzero momentum annulus. The two computations invalidate a kinematic/algebraic strategy: neither gauge Ward identities plus neutral pair color nor ordinary stress conservation plus massive external particles forces a null zero. Actual physical color-neutral Wilson states and their normalized infrared weight are still unproved.

## 1. Exact hard, projected gauge form factor

Use \(+---\), \(K=(\omega,\mathbf k)\), \(s=K^2\) and all four gluon legs outgoing, with \(K=\sum r_i\) the injected momentum (the external scalar leg in an amplitude has momentum \(-K\)). This is the formal continuum hard-parton calculation. A linear probe \(\xi(x)\operatorname{Tr}F^2(x)\) gives the same amputated single-insertion tree vertex as the colorless scalar coupling in [Dixon, Glover and Khoze, equations (2.1), (2.4), (2.11), (3.25), (A.1)–(A.3)](https://arxiv.org/pdf/hep-th/0411092). No physical Higgs, matter or supersymmetry is added. Equation (3.25) already supplies the sum of the two duality terms, not a separately observable chiral trace, and is valid on the regular \(s=0\) kinematics used here. The gauge trace anomaly coefficient is nonzero at leading order in pure SU(\(N\)); we use the conventional on-shell form \(\Theta=(\beta(g)/2g)[F^a_{\mu\nu}F^{a\mu\nu}]_R\), with equation-of-motion/BRST and contact qualifications, from the [trace-anomaly analysis](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.16.438). This does not fix the Wilson stress normalization.

Strip the common nonzero source coefficient and \(ig^2\) as in (A.1), with \(\operatorname{Tr}(T^aT^b)=\delta^{ab}\). On all-outgoing helicities \(1^-,2^-,3^+,4^+\), for each cyclic ordering \(\pi\), use
\[
 A(\pi)=
 \frac{\langle12\rangle^4}{\prod_j\langle\pi_j\,\pi_{j+1}\rangle}
 +\frac{[34]^4}{\prod_j[\pi_j\,\pi_{j+1}]}.
\]
The helicities are attached to the *labels*, not their slots after permuting. In crossed kinematics, let
\[
 p_1=(1,1,0,0),\quad p_2=(1,-1,0,0),\quad
 p_3=(2,0,0,2),\quad p_4=(1,0,0,-1),\qquad
 (r_1,r_2,r_3,r_4)=(-p_1,-p_2,p_3,p_4).
\]
All actual parton energies are positive, their mutual pair products are nonzero, and \(K=(1,0,0,1)\) is genuinely null with positive frequency. Both total incoming and outgoing momenta are timelike. In the real planar spinor chart for future \(p_i\) take \((1,1),(1,-1),(2,0),(0,\sqrt2)\) as both undotted and dotted spinors; multiply both by \(i\) on each crossed leg to reconstruct the negative momenta. The square-bracket sign convention is immaterial here, as it appears to fourth power in the numerator and as four factors below. The adjacent products in order \(1324\) multiply to \(-8\). Numerator powers are \(16\) and \(64\); thus \(A(1324)=-10\). Directly the six orders \(1234,1243,1324,1342,1423,1432\) are \(5,5,-10,5,-10,5\), summing to zero as required by the dual color Ward identity. All denominators are regular. A small angular move also separates \(p_3\) from \(K\) itself if desired.

Project both pairs with \(\delta^{a_1a_2}/\sqrt{N^2-1}\) and \(\delta^{a_3a_4}/\sqrt{N^2-1}\). The six color weights are of two types. Adjacent paired colors give \((N^2-1)/N\), since \(\sum_a T^aT^a=(N^2-1)I/N\). Alternation gives \(-1/N\) by \(\sum_a T^a T^b T^a=-T^b/N\), from the fundamental completeness relation with the same trace convention. Four orders are adjacent, two are alternating. The total reduced vertex is therefore
\[
 ( -1/N-(N^2-1)/N)\,[A(1324)+A(1423)]=20N.
\]
For SU(2) this is \(40\); the absolute result is invariant under crossing phase choices. The surviving contraction uses **both** normalized global adjoint-color singlets, not one color component that could average to zero. It is not proof that this partonic pair basis describes Gauss-invariant propagating states of compact Wilson theory. The older helicity formula and anomaly coefficient are used as published inputs, with no priority claim.

To test infrared consequences *at this order*, put a fixed nonnegative smooth phase-space cutoff supported in a small hard neighborhood of the displayed physical momenta, positive on a smaller neighborhood, and keep a fixed positive original inverse temperature \(B\). It excludes soft and collinear individual legs, not small \(s\). For fixed nearby \(K\), integrate incoming \(d\Pi_1d\Pi_2\), and the outgoing two-body angles at \(p_1+p_2+K\); here the invariant outgoing mass and outgoing energies are bounded away from zero, so the level-set Jacobian and the Bose factors are finite and strictly positive. This gives a continuous positive cutoff Born density near \(s=0\) against \(d\omega\,d^3\mathbf k\), hence also against \(ds\,d^3\mathbf k\), since \(2\omega\) is bounded above and below. For the conventional anomaly normalization its order is \(g^8\) in weight, since the anomaly starts at \(g^2\) and this four-leg form factor at \(g^2\). At fixed \(B\), \(0<\epsilon\le s\le2\epsilon\) therefore contributes \(\asymp_B g^8\epsilon^{-3/2}\) to the inverse-\(5/2\) integral of this explicit hard-cut functional. Its pushforward is not the project's vacuum \(\sigma\). Midpoint and forward forms differ only by \(e^{-B\omega/2}\) here; neither is a zero-frequency atom. The conclusion is about perturbative hard kinematics. It makes no claim about a resummed thermal gas, numerical prefactors in the full interacting spectral measure, nonperturbative color projection or what happens when the theory confines.

## 2. Single-species massive check, with the ordinary conserved stress

Work with \(\mathcal L=(\partial\phi)^2/2-m^2\phi^2/2-\lambda\phi^4/4!\), \(m>0\), at the first tree order. Use \(T_{\mu\nu}=\partial_\mu\phi\,\partial_\nu\phi-\eta_{\mu\nu}\mathcal L +(\eta_{\mu\nu}\Box-\partial_\mu\partial_\nu)\phi^2/6\), the ordinary [scalar improvement](https://doi.org/10.1016/0003-4916(70)90394-5). This conventional translation-generating metric tensor preserves the single field's exact \(\mathbb{Z}_2\) symmetry. There is no tensor improvement, second species or extra source. The four-dimensional tree trace is \(m^2\phi^2\) modulo the equation of motion, but the following direct derivation checks the four-point contact explicitly instead of dropping it.

The two-line \(T^{\mu\nu}\) vertex for momenta \(r,t\) going out of the insertion, \(r+t=K\), is
\[
 V^{\mu\nu}(r,t)
 =-r^\mu t^\nu-t^\mu r^\nu
   +\eta^{\mu\nu}(r\cdot t+m^2)
   +\tfrac13(K^\mu K^\nu-\eta^{\mu\nu}s).
\]
With \(r_i^2=m^2\) put \(D_i=(K-r_i)^2-m^2=s-2K\cdot r_i\). Multiplying the quartic interaction vertex and the internal propagator gives the relative plus sign between the four exchange graphs and the literal \(+\lambda\eta^{\mu\nu}\) contact. In common amplitude normalization the complete insertion is
\[
 {\cal T}^{\mu\nu}=\lambda\left(\eta^{\mu\nu}+\sum_{i=1}^4\frac{V^{\mu\nu}(r_i,K-r_i)}{D_i}\right).
\]
Each quadratic vertex contracts to \(K_\mu V^{\mu\nu}=-D_i r_i^\nu\), and its trace is \(2m^2-D_i\). Therefore the full vertex is conserved, and
\[
 \Theta_{\rm Born}=2\lambda m^2\sum_{i=1}^4 D_i^{-1}.
\]
This calculation retains the contact needed by Ward; its trace \(4\lambda\) precisely cancels the four constant exchange terms. Varying the coefficient of the usual scalar improvement changes the trace only by a multiple of \(s\sum_i D_i^{-1}\), and cannot change its regular null value.

As before use \(r=(-p_1,-p_2,p_3,p_4)\). For \(K=(k,0,0,k)\) and both incoming particles at rest, \(p_{1,2}=(m,0,0,0)\), the outgoing pair in its own center-of-mass system has speed \(v=\sqrt{k/(m+k)}\). At polar cosine \(x\), the two outgoing products with \(K\) are \(mk(1\mp v x)\), since in that center-of-mass system \(K^0=|\mathbf K|\) and \(K\cdot(p_3+p_4)=2mk\). Thus
\[
 \frac{\Theta_{\rm Born}}{\lambda}
 =-\frac{2m x^2}{m+k-kx^2}.
\]
For example \(m=1,k=1/3,x^2=1\) gives \(-2\) exactly; the outgoing four-vectors are \((5/4,0,0,3/4)\) and \((13/12,0,0,-5/12)\). Choose any closed angular subinterval of \(0<|x|<1\) for a positive-measure channel; the proof does not rely on the isolated exact example.

## 3. Full Born two-to-two soft shell with all common energies

Keep \(k\in[m/4,m/2]\), \(0\le s\le m^2/16\), \(\omega=\sqrt{k^2+s}\). Define \(d\Pi=d^3p/((2\pi)^3\,2E)\), \(n_B(E)=(e^{BE}-1)^{-1}\), and take the usual forward explicit cut
\[
 h_{22}(K)=\frac{1}{2!\,2!}\int\prod_{i=1}^4d\Pi_i\, (2\pi)^4\delta^{(4)}(p_3+p_4-p_1-p_2-K)\,
  n_B(E_1)n_B(E_2)(1+n_B(E_3))(1+n_B(E_4))\,|\Theta_{\rm Born}|^2 .
\]
The \(2!2!\) convention counts unlabeled identical incoming and outgoing particles; \(h\) is taken against \(d\omega\,d^3\mathbf k\). The statistical weighting is the ordinary [thermal cutting convention](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.28.2007); the statement here is a proof about this displayed integral, not any nonperturbative thermal expansion.

There are no internal poles in the indicated domain. For a future on-shell \(p\), \(K\cdot p\ge m\sqrt{s}\) and \(K\cdot p\ge k(E-|\mathbf p|)\ge k m^2/(2E)\). Incoming denominators are \(s+2K\cdot p\); outgoing absolute denominators are \(2K\cdot p-s\ge K\cdot p\) by \(\sqrt{s}\le m\). Hence \(|\Theta_{\rm Born}/\lambda|\le C_m(1+E_1+E_2)\) using energy balance. In the outgoing rest frame the labeled two-body phase space has total \(\Phi_2(M^2)=\sqrt{1-4m^2/M^2}/(8\pi)\), obtained by the radial delta, and is uniform in outgoing angle. The final Bose factors are bounded by constants at each fixed \(B\). The incoming Bose factors give an exponential envelope dominating the polynomial above. This pays **all** common energies, not just the compact lower test. It implies finite continuous \(h_{22}\) up to \(s=0\) by dominated convergence, uniformly on the stated compact \(k\)-annulus. Continuity and a compact neighborhood of the two rest inputs and the nonzero outgoing angle interval prove a uniform strictly positive lower density there at each fixed \(B\) and sufficiently small \(s\). No \(0\leftrightarrow4\) or \(3\to1\) has this kinematics; one-to-one at equal mass is spacelike. The crossed one-to-three four-leg cut needs \(2K\cdot p\ge 8m^2-s\) on the incoming particle. As \(\omega+k<9m/8\), its incoming energy is at least \(127m/36>3m\). The same form-factor bound and \(\Phi_3(M^2)\le C M^2\) by factorizing into sequential two-body phase spaces give \(O_m(\lambda^2 e^{-3mB})\) on this annulus for \(B\) bounded below and large. This is for the connected four-leg Born terms, not for all orders of the dynamical thermal trace.

Quantitatively, in the two-to-two integral the outgoing angular average of \(|\Theta_{\rm Born}/\lambda|^2\) with incoming momenta at rest is \(G(k,s)\), positive near \(s=0\), with
\[
 G(k,0)=4m^2\int_0^1\frac{x^4}{(m+k-kx^2)^2}\,dx.
\]
The original incoming weights are \(e^{-BE_i}(1+O(e^{-Bm}))\) and outgoing weights \(1+O(e^{-Bm})\), uniformly relative. Changing incoming momenta to \(\sqrt{m/B}\,v_i\), dominated convergence by the massive kinetic-energy bound gives, uniformly for \(k\) in the annulus and small \(s\),
\[
 h_{22}(K)=\frac{\lambda^2 m}{16(2\pi)^3}\,
      \Phi_2(4m^2+4m\omega+s)\,G(k,s)\, B^{-3}e^{-2mB}(1+o(1)).
\]
For each factor the rest integral under \(d\Pi\) is \(\sqrt m/[2(2\pi)^{3/2}]\,B^{-3/2}e^{-Bm}(1+o(1))\). To justify domination uniformly, for \(B\ge B_0>0\) rationalize \(B(E-m)\) after the rescaling; it is bounded below by a constant times \(\min(|v|^2,|v|)\), and all form-factor prefactors have fixed polynomial growth. The outgoing rest-mass argument stays strictly above \(4m^2\). The smooth \(ds/(2\omega)\) conversion on the annulus proves that the inverse-\(5/2\) Born shell has order \(\lambda^2 B^{-3}e^{-2mB}\epsilon^{-3/2}\) at large \(B\), uniformly in a sufficiently small \(\epsilon\); the positive finite-\(B\) lower density already gives divergence of the sum over all shells for this functional. This is the forward convention. Midpoint weighting adds the stated frequency-dependent factor, not the same large-\(B\) activation constant. Every fixed lower window cools, but not uniformly for an unbounded inverse-shell sum.

## 4. Consequence for the Wilson route

The [prior exact free comparator](2026-12-13-conserved-stress-timelike-thermal-shell.md) made a null mixed one-to-one transition by a non-scalar improvement and different masses. The [prior Wick-quartic comparator](2026-12-11-massive-quartic-fixed-annulus.md) exhibited multiparticle weight for an arbitrary scalar mark, not the canonical trace of an interacting action. The new independent obstructions are the **ordinary single-species interacting trace vertex** and a **gauge-anomaly vertex with two explicit neutral color projectors** at Born order. They do not replace the stronger status of the exact earlier comparator. Stress conservation, contact subtraction, ordinary scalar improvement, a massive one-particle dispersion, or abstract perturbative singlet selection cannot be used as algebraic reasons to set the surviving thermal null form factor to zero. Nor can the small coupling of the hard partonic functional by itself control its divergent lower-end weighting. Maxwell, logarithmically soft spectra, hidden states, rare source amplification and coherent geometry remain separate controls. These examples do not refute a dynamical physical Wilson bound or the vacuum problem.

**Decisive next dependency.** Pay the surviving both-thermally-occupied neutral contribution using actual interacting normalized Wilson source dynamics, or prove, in the prescribed order of limits, a bound justifying fixed-window vacuum projection and the subsequent inverse moment without assuming the desired threshold. Do not replace the Wilson trace by parton states, the scalar surrogate or a kinematic sign. The positive inverse-\(5/2\) moment, null exclusion and dense common mass threshold remain open. No continuum interpretation or originality claim is made here.

[Independent arithmetic](verify-null-trace-color-neutral-born-2026-12-14.mjs) uses rational scalar kinematics, explicit quadratic and quartic stress vertices, independent on-shell spinor brackets and literal Pauli matrix traces. It passed 80 scalar configurations (20 null), 1,600 Ward components, 320 scalar improvement checks, 17 angular integrations and all 54 color traces; the two anchor values were \(-2\) and \(40\). This is internal algebraic verification, not external review.
