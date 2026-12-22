# Exact thermal near-ties at finite volume and zero spatial momentum

December 22 UTC · Track A C/D1 · A massive scalar **comparator**, not Wilson. The [previous rest thermal floor](2026-12-21-rest-timelike-two-particle-thermal-floor.md) passed to infinite volume first. Here an explicit family of positive lines in the exact finite-volume trace makes the inverse fifth grow along a simultaneous cooling and volume path. No continuum density approximation is used.

## 1. Same source throughout, actual finite Gibbs weights

Use one massive real free field with mass \(1\) (length and time in inverse-mass units) on a spatial torus of side \(L\), \(h=2\pi/L\), one-particle energies \(e(k)=\sqrt{1+|k|^2}\). Use a fixed smooth real even ultraviolet multiplier equal to 1 on \(|k|\le1/2\), zero outside a fixed bounded ball. It makes the equal-time vacuum Wick polynomial a finite-mode operator on the finite torus and does not alter any selected matrix element; the **Hamiltonian and Gibbs ensemble** include all modes. The source is the same, volume-normalized vacuum-normal-ordered readout \(O_L=L^{-3/2}\int_{[0,L]^3}:\phi_\Lambda(x)^4:_0\,dx\) in every trace. It is not the free stress tensor. Its vacuum positive measure is supported above or at energy 4, and the physical comparator Hamiltonian has gap 1 uniformly. Use the standard exact Bose/Fock thermal cuts (e.g. [Brandt et al.](https://arxiv.org/abs/hep-th/0607196)); the discrete family below can instead be obtained without a diagram argument.

Take \(B\ge1\) and \(h\sqrt B\le c_0\), with \(c_0\) a sufficiently small fixed constant. Put \(r=1/(16\sqrt B)\) and choose transverse momenta \(u,v\) from two disjoint rectangles in \(h\mathbb Z^2\), with first component in \([-r,-r/2]\) for \(u\) and in \([r/2,r]\) for \(v\), second component in \([-r,r]\) for both. By choosing \(c_0\le1/256\), each rectangle contains at least \(c(r/h)^2\) points: the shortest width is \(r/2\) and an interval of length \(\ell\ge2h\) has at least \(\ell/(2h)\) grid points. The pairs number at least \(c h^{-4}B^{-2}\).

Use the four distinct modes
\[
 p_1=(0,u),\quad p_2=(0,v),\qquad q_1=(h,u),\quad q_2=(-h,v).
\]
The incoming and outgoing momenta agree **exactly**, though energies differ. The walls separating the two rectangles distinguish the incoming order, so these transition rules are distinct. Energy transfer is
\[
 \omega=\frac{h^2}{e(q_1)+e(p_1)}+\frac{h^2}{e(q_2)+e(p_2)}\in [3h^2/4,h^2] .
\]
The bounds follow from the four energies being between \(1\) and \(4/3\), using the stated \(r,h\). They also give \(B\omega\le B h^2\le c_0^2\) and \(B(e(p_1)+e(p_2)-2)\le B(|u|^2+|v|^2)/2\le 1/128\) (nonsharp). No row is stationary, and common absolute energies stay near \(2\) for these momenta without constraining any spectator excitation.

## 2. Count the physical lines without a global heat-trace penalty

For an occupation vector \(n\) the matrix element moving one quantum from each incoming mode to the respective two outgoing modes has magnitude
\[
 \frac{24 L^{-9/2}}{\sqrt{\prod_{\ell=1,2}(2e(p_\ell))(2e(q_\ell))}}
 \sqrt{n_{p_1}n_{p_2}(1+n_{q_1})(1+n_{q_2})}.
\]
Each allowed ordered assignment in the quartic coefficient has the same sign. Exact momentum gives the volume integral, not an approximate spatial delta. This transition changes four different occupation numbers; no other degree of the fixed source connects the pair, and no second rule in our disjoint rectangles counts that same ordered occupation change. In the true normalized Gibbs state spectator weights sum to one. The four occupation factors average to \(n_B(e(p_1))n_B(e(p_2))(1+n_B(e(q_1)))(1+n_B(e(q_2)))\), with \(n_B(e)=(e^{Be}-1)^{-1}\); this is at least \(c e^{-2B}\) by the common energy bound. The squared normalization contributes \(L^{-9}\). To pass to the dissipative measure \(\mu_{L,B}\) multiply each forward line by \(1-e^{-B\omega}\ge B\omega/2\). This follows directly from the probability ratio of the final and initial Fock states; no sign- or plateau-based deletion can remove these different-energy lines. Therefore
\[
 \mu_{L,B}([3h^2/4,h^2])\ \ge\
 c L^{-9}\,(h^{-4}B^{-2})\,Bh^2e^{-2B}
 \ \ge\ c' L^{-7} B^{-1}e^{-2B}.
\]
Multiplication by the minimum inverse weight \(h^{-10}\) on the interval proves the finite-volume lower bound
\[
 \int_{[3h^2/4,h^2]}\omega^{-5}\,\mu_{L,B}(d\omega)
 \ \ge\ c'' L^3 B^{-1} e^{-2B}. \tag{*}
\]
This is a lower bound from one selected family, not a sharp characterization of the full finite-size thermal sum; other positive channels can add more. No integration of a spatial thermodynamic-limit density occurred. The ultraviolet regulator remains fixed and leaves the mode calculation exact. For a general fixed mass restore dimensionless \(Bm,Lm\) and the corresponding fixed source-unit factor.

## 3. A concrete simultaneous-limit falsifier
At fixed \(B\) the displayed contribution diverges. The same is true on \(B=c\log L\) for any fixed \(0<c<3/2\). Already \(B=(3/2)\log L-(1/2)\log\log L+O(1)\) leaves a positive lower bound. No sufficiency claim is made at or beyond the latter path. The compared vacuum retains its strictly positive source threshold at every \(L\); at any fixed finite \(L\) the finitely many source frequencies have a smallest strictly positive one where the source is nonzero, and cooling first removes these thermal lines. Thus even eliminating the exact zero plateau, retaining actual rest momentum, and replacing infinite-volume thermal densities by **exact** finite-box levels cannot justify taking inverse moments uniformly from such a joint cooling schedule.

The obstruction is not a Wilson construction and not a statement that Wilson has this coefficient or these lines. It does rule out borrowing a generic finite-box regulator or generic logarithmic cooling argument for the full signed Wilson source. To close the real task, estimate its source overlaps at actual low positive Bohr frequencies and justify a cutoff-dependent period limit, or prove a vacuum-first estimate on the actual retained response. Other controls (Maxwell, hidden states, exterior neutral means and rare relative errors) remain necessary.

[Replay](verify-finite-box-rest-thermal-near-ties-2026-12-22.mjs) independently checks the geometry, integer momentum conservation, counting, square-root shell bounds by rational denominator comparison, and the algebraic cutoff exponent. It is not an external referee report.
