# The genuine Wilson bright window is sixth-order in fixed-period time-seam contrast

December 22 UTC · A1/A2/C/D1 · actual connected compact SU(2) Wilson **Hamiltonian** strip, ordered time, fixed spatial regulator. This gives an original-law precision test for two-slice comparisons, not another proposed source or a weak-bare continuum theorem.

**Result.** At sufficiently large fixed finite \(B\), the genuine populated window \([a_B g,b_B g]\) identified for the full signed scalar contributes an amount of order \(g^6(B/2-\tau)^2\) to its Euclidean \(\tau\)-versus-midpoint contrast, uniformly in strip length and \(0\le\tau\le B\). Yet the same window contributes at least a strictly positive constant to the dissipative inverse fifth. At a fixed strip length the complete center-even path law, as well as conditional comparisons of center-even seam data, are relatively \(O(g^2)\) close to the electric law. Such closeness, even for the entire even path and not merely a one-slice marginal, does not pay the required singular source control on this window.

## 1. Use the same full stress operator, with no zero-frequency contribution

On the [connected strip with actual crossing magnetic faces](2026-12-21-wilson-crossing-face-bright-resonance.md), write \(H(g)=K+gV\), \(S_g=(K-gV)/\sqrt N\) with the same number \(N\) of chambers used in the [populated-window proof](2026-12-21-wilson-joint-strip-bright-window.md), all Gauss constraints enforced. \(g>0\) is the sign convention of that proof; the center symmetry below also gives the bound for the opposite sign with the source transformed consistently. Write \(p_i=e^{-BE_i}/Z_B(g)\).

Let \(G_g(\tau)=Z_B(g)^{-1}\operatorname{Tr}(e^{-(B-\tau)H}S_g e^{-\tau H}S_g)\). The potentially unbounded stationary energy terms in \(S_g=H/\sqrt N-2gV/\sqrt N\) are independent of \(\tau\), including the cross term, since \(H\) commutes with both heat arcs. Their traces are finite by heat trace and boundedness of \(V\) at fixed finite strip; endpoint kinetic moments are finite. Thus the centered-time difference \(D_g(\tau)=G_g(\tau)-G_g(B/2)\) equals exactly
\[
 \frac{4g^2}{N}\big[\langle V(U_0)V(U_\tau)\rangle_g-
                           \langle V(U_0)V(U_{B/2})\rangle_g\big].
\]
The last bracket is evaluated under the genuine periodic path law for the unchanged Hamiltonian via the gauge-averaged Feynman–Kac kernel. This step is legitimate for the **homogeneous rest sum**; it is not the same identity for arbitrary local signed electric stencils. No term proportional to a stationary block survives, including arbitrary exact degeneracies. No vacuum replacement or label selection is made.

In the energy representation the exact nonnegative kernel of this contrast on a forward line is
\[
 2e^{-B\omega/2}\,[\cosh((B/2-\tau)\omega)-1],
 \qquad \omega=E_j-E_i>0.
\]
The forward line weight is \(p_i|S_{ij}|^2\); reversing the pair supplies the factor \(p_j/p_i=e^{-B\omega}\). The contrast kernel is quadratic in \(\omega\) at the origin; this quadratic *loss of sensitivity*, not a gain in the source, is the relevant clock precision.

## 2. The bright-window estimate in the exact frequency scale

Keep \(\mathcal I_g=[a_B g,b_B g]\) and the actual full source from [the populated strip result](2026-12-21-wilson-joint-strip-bright-window.md). It gives \(\mu_{\rm fwd,S_g}(\mathcal I_g)\ge h_B g^4\) and the corresponding dissipative mass \(\ge B a_B h_B g^5/2\) at small \(g\). The matching forward upper \(C_B g^4\) on this same compact interior window follows from the proof's original-frame source comparison: on \(a_B g\le\omega\le b_Bg\), the \(J\) fluctuation costs \(O(g^2)\) in the forward norm, the \(X\) term multiplied by \(\omega^2\) costs \(O(g^3)\), the \(Q\) term by its exact commutator divided by \(\omega\) costs \(O(g^6)\), and \(E_i\) cost \(O(g^6)\) or smaller. The covariance density bounds are uniform in \(N\) and apply to the indicator of any such window, since the forward spectral norm of each centered term on a subset is at most its full fluctuation norm. No passage through a limit or smoothing is necessary for this **upper**. For the lower use the certified positive interior test.

With \(t=B/2-\tau\) and \(b_B g B/2\le1\), the kernel is bounded above and below by positive constant multiples of \(t^2 \omega^2\), and hence
\[
 c_B\,t^2 g^6\ \le\ D_g^{\mathcal I_g}(\tau)\
                 \le C_B\,t^2 g^6,\qquad
 \int_{\mathcal I_g}\omega^{-5}\mu_{{\rm diss},S_g}(d\omega)
                 \ge B a_B h_B/(2b_B^5).
\]
In particular the normalized magnetic time-seam contrast on the window can be uniformly extremely small. If one instead retains an uncentered Euclidean two-point function, the same window contributes order \(g^4\), leading as a seemingly static term. Actual zero-frequency weight has not been inserted to get either scaling. The \(2k\)-th Euclidean time derivative of the window contribution at the midpoint is of order \(g^{4+2k}\) for every fixed \(k\ge1\), by the positive differentiated kernel on the band. Taking temporal derivatives within a fixed original period does not resolve this loss of precision.

## 3. Exactly what the rest data and retained exterior can hide

Make one fixed link-center change \(Z\): in each chamber choose an exclusive (not the shared edge of its two plaquettes) edge of each original face, avoiding the rim edge used by crossing faces. Flip those two edges and one longitudinal edge of each interface. Each actual face, including every crossing, changes sign once. \(K\) and the Gauss action are unchanged. Thus \(Z H(g) Z^*=H(-g)\), \(ZVZ^*=-V\), and the \(g=0\) compact gauge heat-loop law is invariant under \(Z\) at every time.

At a fixed strip length let \(A=\int_0^B V(U_s)ds\). Bounded \(V\) gives the exact gauge-quotient Feynman–Kac likelihood \(e^{-gA}/\mathbb E_0 e^{-gA}\). If \(\mathscr F_0\subset\mathscr F_1\) are any two sigma-fields generated by pointwise \(Z\)-invariant readouts of the original loop, the relative density of the finer readout given the coarser one equals
\[
 \frac{\mathbb E_0[\cosh(gA)\mid\mathscr F_1]}
      {\mathbb E_0[\cosh(gA)\mid\mathscr F_0]} .
\]
The formula follows first by averaging \(e^{-gA}\) with its transform against every invariant test, then dividing conditional likelihoods. It applies regardless of any statistical dependence of the retained variables and includes full invariant shared exterior conditioning. The ratio lies in \([L^{-1},L]\) with \(L=\cosh(|g|B\|V\|)\). At fixed \(N,B\) it is uniformly \(1+O(g^2)\) even for rare retained values; no claim of a uniform whole-path likelihood in \(N\) is made. The map \(Z\) is the specified global sign reversal of all plaquettes, not quotienting every link on its own or asserting that the original \(g\ne0\) Gibbs law has this symmetry. The numerator of the rest magnetic pair is itself \(Z\)-even; the full signed source is accounted for by the stationary cancellation above, not by retaining only some of its electric marks.

For comparison, an actually **volume-uniform** statement for the complete normalized contrast follows from the existing [Gauss loop expansion](2026-12-15-wilson-gauss-polymer-source-shell.md) with its time placement made explicit. Use
\[
 \frac1N\log \operatorname{Tr}_{\rm phys}
       (e^{-(B-\tau)H(g)}e^{uV}e^{-\tau H(g)}e^{vV}).
\]
In the loop expansion use two fixed-time insertion species instead of its one endpoint species. Dyson insertions can be ordered on the full interval cut at the deterministic tag times; combining the simplexes for the two arcs returns the same full-period factorial bound. Separate vertex components commute, so interleavings in each fixed-time species factor their factorials separately. Each active edge has total heat time \(B\) irrespective of placements; inactive heat defects and the original vertex gauge integrations remain. The rooted activity criterion ([Ueltschi, Theorem 1](https://arxiv.org/pdf/math-ph/0304003#page=2)) therefore gives the same joint analytic log per chamber near \((g,u,v)=0\), on disks independent of \(\tau,N\) for fixed sufficiently large \(B\) in this bounded-degree strip. At \(\tau=0\) or \(B\) the original two ordered marks coincide and the two exponential series are still kept in cyclic order. Cauchy gives uniform analyticity of the connected per-chamber pair \(C_g(\tau)=N^{-1}\operatorname{Cov}_g(V_0,V_\tau)\). Conjugacy sends \((g,u,v)\) to \((-g,-u,-v)\), so \(C_g(\tau)\) is even in \(g\) and \(C_g(\tau)-C_0(\tau)=O_B(g^2)\) uniformly. Taking the original signed contrast gives the explicit estimate
\[
 D_g(\tau)=4g^2[C_0(\tau)-C_0(B/2)]+O_B(g^4)
\]
uniformly in \(N\) and \(\tau\). This analytic, unconditional estimate preserves the connected term, rather than ignoring the correlated retained means. It is useful precision, but it cannot resolve the \(g^6\) contribution of the populated soft band with a singular inverse-fifth weight.

**Decision.** The actual opposing effects coexist in the same Wilson strip: excellent even two-slice/conditional absolute precision and a bright thermal inverse-fifth contribution. This is a nonuniformity warning for using seam comparison alone. It gives no lower bound or obstruction along the physical weak-bare continuum trajectory, and does not prove divergent full measure at a fixed \(g\), a mass gap, or failure of one. Maxwell, log-soft vacuum spectra and hidden/coherent neutral transmission remain separate tests. Pivot away from more strong-electric precision coefficients: seek source-specific infrared control of the unchanged, physically normalized signal, or a resolution-dependent cooling argument that removes the populated band in the prescribed order.

[Exact internal controls](verify-wilson-bright-seam-precision-2026-12-22.mjs) check the open connected-strip sign assignment, exact conditional even likelihood in rational toy path data, and the symbolic quadratic kernel scaling. The interacting claims use the proofs and the existing full Gauss bright-window result, not the arithmetic fixture.
