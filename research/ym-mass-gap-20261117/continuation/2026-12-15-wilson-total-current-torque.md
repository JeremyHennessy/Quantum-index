# The total Wilson energy current has an actual cubic torque

December 15, 2026 UTC · Track A C/D1 · reviewed base dfa5c29e3fad323476db27a561ab83702be6e582. Ordered time-refined compact SU(2) spatial lattice in cell units; research only.

**Result.** The quadratic magnetic commutator of the **total** Wilson energy current vanishes identically at the flat background, on the complete periodic lattice and for all color-linearized variations. Nevertheless the actual total current is not conserved, even in the physical Gauss space. For a three-link configuration its first nonzero term is cubic and has the exact value
\[
 [H,I_y]\mathbf 1
   =[bP,I_y]\mathbf 1
   = 2b\sin^3 t\,(\cos t-\sin t).
\]
The test isolates a complete interacting current sum, not a single local current that could cancel in the sum. A genuinely commuting two-link control first fails at quartic order. This excludes a proposed extension of the energy continuity identity by **exact conservation of its existing total current**. It neither proves a thermal-infrared lower nor bounds a different improved lattice tensor.

## 1. Identify the unmodified current and compute a gauge-invariant multiplication term

Use the [opposite-edge Wilson energy current](2026-12-12-wilson-opposite-edge-thermal-current.md) with \(D_e=-\Delta_e/(2b)\), \(P=\sum_p h_p\), \(h_p=1-\Re U_p\), \(H=\sum_e D_e+bP\). For a direction \(\nu\) and face \(p\) containing it, denote the two edges perpendicular to \(\nu\) on its lower and upper sides by \(e_-,e_+\). Choose the convention
\[
 I_\nu=\sum_{p:\nu\parallel p} [D_{e_-}-D_{e_+},\,b h_p]
 =-\sum_{p:\nu\parallel p}\left(
    \nabla_{e_-}h_p\cdot\nabla_{e_-}-\nabla_{e_+}h_p\cdot\nabla_{e_+}\right).
\]
The scalar Laplacian terms exactly cancel since the traces are linear on each quaternion sphere. This is the zero-wavevector current of the original symmetric site energy, with the overall factor fixed as displayed: in the finite-wavevector divergence, the opposite pair has multiplier \(-\tfrac14(1+e^{ik_\mu})(1-e^{ik_\nu})\), which is \(ik_\nu/2+O(|k|^2)\). This tests whether the leading current can itself be treated as conserved; it does not assert that \(I_\nu\) is the literal conserved total momentum of a continuum theory.

The commutator of a multiplication operator with this first-order derivative is a multiplication operator:
\[
 [bP,I_\nu]=b\,T_\nu,\qquad
 T_\nu=\sum_{e} \big\langle \nabla_e P,\,
     \sum_{p:\nu\parallel p,\,e=e_\pm}\pm\nabla_e h_p\big\rangle .
\]
Here the lower edge has plus sign. The sum includes all plaquettes and all neighboring faces in the magnetic force. In the product Haar vacuum \(\mathbf 1\), the \(K\)-commutator vanishes because both \(I_\nu\mathbf 1\) and \(K\mathbf 1\) vanish. Gauge invariance of \(I_\nu\), \(H\), and \(\mathbf 1\) guarantees the resulting vector is physical. This argument doesn't assume \(\mathbf 1\) is an interacting ground state. At fixed finite box the eigenbasis is elliptically smooth; \(\mathbf1\) has a convergent expansion in every relevant Sobolev domain. Hence a nonzero \([H,I_\nu]\mathbf1\) also precludes all true unequal-energy \(I_\nu\) matrix elements being zero. This is not a bound on their energy location or weight.

## 2. All-link linearized cancellation, not a slice of selected modes

Put each oriented link at its midpoint for Fourier transforms, use \(d_j(k)=2\sin(k_j/2)\), and write one color of its tangent field as \(a_\mu(k)\). At a plaquette center
\(F_{\mu\nu}(k)=i(d_\mu a_\nu-d_\nu a_\mu)\), with the convention that \(\mu\) traverses first. The linearized magnetic force at a link is \(G(k)=(|d|^2 I-dd^\top)a(k)\). For the lower and upper \(\mu\)-links of a \(\mu\nu\) face, the signs of the gradient of the oriented curl are respectively plus and minus. Multiplying these by the lower/upper current signs and translating both plaquette centers to the link midpoint gives \(2\cos(k_\nu/2)F_{\mu\nu}(k)\) for the linearized current coefficient. Reversing the face orientation reverses both the signed curl and its derivatives, leaving the calculation unchanged.

Take the real part of \(\sum_\mu\overline{F_{\mu\nu}}G_\mu\). Its \(a_\nu\) term is zero because \(d^\top G=0\). Its remaining term is \(i d_\nu \overline a^\top G\), purely imaginary since \(G\) is a Hermitian quadratic form of \(a\). The common real cosine factor does not change the zero. Sum all momenta and the three Lie algebra components. This proves \(T_\nu^{(2)}=0\) on the full periodic lattice, including gauge/longitudinal tangent components and the null mode. The exact nonlinear witness below, rather than a Fourier norm, decides whether the interacting extension is conserved.

## 3. Two exact finite-support witnesses

Use a positively oriented quaternion basis \(\mathbf i,\mathbf j,\mathbf k\). On any nonaliasing cubic torus in the stated family, put
\[
 U_x(0)=e^{t\mathbf i},\qquad U_y(0)=e^{t\mathbf j},\qquad
 U_y(\hat x)=e^{t\mathbf k}
\]
and all other links at the identity. To reproduce the contact and orientations, for each plaquette write its ordered product \(U_i(x)U_j(x+\hat i)U_i(x+\hat j)^{-1}U_j(x)^{-1}\). For tangent component \(a\) on a positively traversed link replace \(U\) by \(q_aU\); on a negatively traversed link replace \(U^{-1}\) by \(-U^{-1}q_a\). The component of \(\nabla h_p\) is the negative real part of this replacement. Add it in the magnetic force and also in the current coefficient with the lower/upper sign, before taking their product. Only plaquettes with a nonidentity edge can contribute a gradient; their neighboring shared edges are included. The local support counts stabilize without periodic aliasing.

For example, the nonzero cubic product contributions to \(T_y\), grouped by link direction/location and color, are \((4,2,-2)\) on the x-link at \(0\) and \((2,-2,-2)\) on the x-link at \(\hat y\); their sum is 2. Independently use \(u=\tan(t/2)\) and common denominator \((1+u^2)^8\) for the product of two gradient components (four quaternion factors each). Literal polynomial quaternion multiplication gives numerator \(16u^3(1-2u-u^2)(1+u^2)^4\) after the full current and force sums. Dividing by the denominator gives \(2\sin^3 t(\cos t-\sin t)\). This independently yields coefficient \(2t^3+O(t^4)\). No Abelian second-order or single-plaquette term was mistaken for this noncommuting residual.

For a commuting control, just set \(U_x(0)=e^{\alpha\mathbf i}, U_y(0)=e^{\beta\mathbf i}\). Let \(A=\sin\alpha,\ B=\sin\beta,\ C=\sin(\alpha-\beta)\). Direct incidence gives
\[
 T_x=2B(A-B-C),\quad T_y=2A(B+C-A),\quad T_z=0 .
\]
The common difference \(A-B-C=-4\sin(\alpha/2)\sin(\beta/2)\sin((\alpha-\beta)/2)\). The first nonzero behavior is quartic, and for \((\alpha,\beta)=(\pi/2,-\pi/2)\) the x-value is \(-4\). At the commuting small-field level, \(\sin F-F=O(F^3)\) for a real plaquette-angle lift: the just-proved linear cancellation then leaves a sum controlled by a constant times \(\sum_p|F_p|^4\) when all such angles are small. This last estimate is a commuting local-angle control, not a gauge-covariant Gibbs estimate for all compact non-Abelian fields.

## 4. What this rules out and what might survive

[The real-time lattice energy–momentum study of Boguslavski, Lappi, Peuron and Singh, §3 and Eqs. (51)–(52)](https://link.springer.com/article/10.1140/epjc/s10052-024-12725-6) explicitly distinguishes the multiplicative cube identity from the exact discretized-derivative Bianchi identity that their momentum calculation would need. That is closely related context, not a conservation theorem disproved here or a priority claim for the general lattice obstruction. This calculation identifies the exact quantum-operator multiplication term of the already defined site-energy current and an explicit surviving three-link cubic witness. Adding a periodic spatial divergence to this current's density cannot change its total at \(k=0\); changing to another tensor or subtracting a true source-specific time derivative is a different mechanism and requires an independent bound.

The linearized cancellation alone also holds for Maxwell. The cubic witness is an actual compact Wilson interaction, but its pointwise small-link expansion is not control under the actual thermal measure or at physical source normalization. Log-soft spectra, surviving neutral transmission, rare relative amplification, hidden light states and the genuine thermal near-degeneracy controls still apply. No total-current conservation, extra generic \(k/\omega\) gain, or wider physical momentum estimate follows. Pivot from pure current algebra to a gauge-covariant, source-weighted bound of this surviving torque, or to the unchanged magnetic source: a valid next estimate must pay exceptional fields and connected exterior propagation, not assume all links can be put near identity.

[Exact verification](verify-wilson-total-current-torque-2026-12-15.mjs) reconstructs the full compact polynomial at four torus sizes, with a separate second-degree quaternion jet for the cubic coefficient, and tests 408 exact commuting tangent controls and 408 three-color quadratic controls. The arithmetic supports the finite witness; the Fourier proof gives all-link tangent cancellation.
