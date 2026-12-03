# Spatial-staple preserving rotations remove the beta loss in the true unsmoothed cut response

**2026-12-02 | Research only | Parent d3690862ab855050c4f10a4de9b052af17b29666.** This improves the [analytic bound on the original signed cut vector](2026-12-02-actual-unsmoothed-cut-analytic-deformation.md) for a specific non-Abelian deformation of the actual SU(2) law. The estimate uses ordinary Wilson face tails after exact preservation of the pure cut action, not a quiet chart, an approximate physical field, or the unknown regression loss.

## Actual adapted cut flow and estimate

On either complete balanced cut, choose active tangential links with **at most one active edge in each spatial plaquette**. Such families can have positive spatial density. All other variables determining the spatial staples of an active link \(U_e\) are then inactive cut data. Let \(S_e\) be the unit direction of the sum of its spatial staple quaternions, choosing any unit quaternion if the sum vanishes. The oriented staple convention is such that the spatial action terms at \(e\) have total linear coupling proportional to \(\operatorname{Re}(U_e S_e^{-1})\). Let \(A_e\) be a pure quaternion direction determined by inactive cut data, with deterministic envelopes \(|A_e|\le b_e\); put \(V=\sum_e b_e^2,\ b=\max_e b_e\). Set
\[
 U_e(z)= e^{zA_e}(U_e S_e^{-1})e^{-zA_e} S_e .
\]
For real \(z=t\) this defines a product Haar-preserving flow on each inactive fiber. Under gauge transformation \(S_e\) transforms as \(U_e\) and \(A_e\) may be chosen covariant at the active tail to obtain a gauge-equivariant flow. A choice at exactly zero staple can harmlessly set the rotation to zero there. The proof does not require lower bounds on staple magnitude.

Let \(h=E[F|B]\) be the **original**, complete, normalized signed trace cut projection with strict interior clearance, \(p\) its true cut density, \(g=\sqrt p\,h\), and \(U_t\) the compensated unitary of this flow as before. For a fixed small absolute \(s b\) the imaginary half-amplitude obeys
\[
  \|g(\phi_{\pm is}\,\cdot\,)\|_{L^2(dH)}
      \le \|F\|_\infty\,\exp(C s^2 V).
\]
In particular the relative flow-generator scale from the analytic argument is
\[
  L_* \le C\bigl[\sqrt{V\log M}+b\log M\bigr],
  \qquad M=\max(e,\|F\|_\infty/\|h\|).
\]
There is **no multiplier \(\beta\)** inside the square-root term in this deformation class. For dense fixed physical cut windows with \(V=O(a), b=O(a^2)\) and the polynomial bare envelope and nonzero balanced anchor, this is \(O(\sqrt{a\log(1/a)})\). The original signed-source centered compensated norm error is correspondingly \(O(t^2 a\log(1/a))\) relative to its exact balanced norm. Multiple fixed admissible centered averages still cost the sum of their individual squared scales; no commuting requirement. If an anchor is vanishing, the absolute spectral-tail method in the preceding note applies.

## Exact preservation and gain from the actual rough field

The pure-cut spatial action is exactly unchanged, including for complex \(z\): each active coupling is the scalar trace of \(U_e S_e^{-1}\), so it is unchanged by this inner conjugation, and no spatial face couples two active variables. Each affected normal face contains exactly one active cut link for the nondegenerate antipodal geometry; everything else in its word is fixed under the flow. If it uses an inverse link, invert the whole face word and cyclically place the link first; the quaternion scalar is unchanged. Thus write the face price using the scalar component of \(U_e V_p\), \(V_p\) a fixed real unit quaternion.

Let \(H_e\) be the sum of spatial face prices incident to \(e\), and \(h_p\) the original normal face price. The real staples are each at chord distance \(\sqrt{2h_q}\) from \(U_e\) for their respective incident face \(q\). With \(\bar S_e\) the average staple, \(|\bar S_e-U_e|\le C\sqrt{H_e}\); normalization to \(S_e\) loses at most a factor two, even with an arbitrary choice at exactly zero by the same triangle bound. Write \(U_e S_e^{-1}=u_0+v\) for real \(u_0\) and imaginary \(v\), so \(|v|\le C\sqrt{H_e}\). Also
\[
  |\operatorname{Im}(S_e V_p)|\le |S_e V_p-1|
    \le C(\sqrt{H_e}+\sqrt{h_p}).
\]

For \(z=is\), quaternion conjugation by \(e^{is A_e}\) fixes the component of \(v\) parallel to \(A_e\); the real component of its action on \(v_\perp\) is \(\cosh(2s|A_e|)v_\perp\). Its remaining component has purely imaginary complex coefficients and does not contribute to the real scalar paired with the real quaternion \(S_e V_p\). Thus the absolute real change of normal trace is bounded by
\[
 (\cosh(2s|A_e|)-1)|v|\,|\operatorname{Im}(S_e V_p)|
     \le C s^2 b_e^2(H_e+h_p)
\]
for \(s b\) small. This is an exact nonlinear estimate on every real exterior. It uses **two factors** vanishing with ordinary Wilson curvature; the previous general face second derivative only used two factors of link velocity.

## Passing to the original signed norm

Write the balanced half-amplitude \(g=Z^{-1/2}e^{W_B/2} L_F\) by exact reflection as before. Imaginary deformation affects only the normal faces in \(W_L\) for this flow. Conditional Jensen in the true left half gives, after the exact balanced cut integration,
\[
 \|g(\phi_{is}\,\cdot\,)\|_2^2
 \le \|F\|_\infty^2 E_{\rm Wilson}\!\left[\exp\!\left(
       2\operatorname{Re}\big(W_L(\phi_{is} B,L)-W_L(B,L)\big)\right)\right].
\]
The expectation is on the **original** periodic bare Wilson law, with no tilted partition function. By the trace estimate its exponent is bounded above by the sum of \(\beta h_p\) with nonnegative deterministic weights, maximum at most \(C s^2 b^2\) and total at most \(C s^2 V\) by finite incidence. The [actual fractional-weight joint energy moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) therefore bounds the right side by \(\|F\|_\infty^2 e^{C s^2 V}\) whenever the maximum weight is below the fixed threshold. The same for \(-is\), followed by the earlier spectral clipping with \(s=\min(c/b,\sqrt{\log M/V})\), proves the result.

Complex continuation is only a test of the true half-amplitude with fixed inactive data; no probability measure at complex fields is introduced. Lattice complex contour methods in broader settings are established, for example [Detmold et al.](https://arxiv.org/abs/2101.12668); no literature-priority claim is made for this inequality.

## What this does not pay

The flow preserves each selected link's scalar response to its spatial staple and explores angular directions in the cut field. It does not implement the actual Wilson cut resampling, which changes those scalar values and couples to both endpoints of a temporal step. The same-period unsmoothed comparison still says nothing about the common-energy remainder in cut regression, correlated neutral conditional means, fixed-distance trace decay, the missing inverse moment, or a mass gap. It is compatible with the massless controls and makes no assumption that neighboring non-Abelian fields are simultaneously flat.

Independent internal review checked the orientation reversal, staple-zero case, exact angular real factor, and fractional moment after conditional Jensen. [6,080 complex quaternion checks](2026-12-02-verify-staple-angular-cut-bound.mjs) cover the direct bound and ancillary two-slice mismatch algebra; they are not a simulation of the Wilson law.
