# The mixed Wilson log-transfer response is a crossed real-time commutator

December 11, 2026 UTC · Track A C/D1 · base 27593b3b6e05044cd94efe086d8c4248b2b19545.

**Result.** For two commuting real spatial Wilson marks, the genuine mixed logarithmic transfer derivative is a convergent real-time average of their **crossed commutators**, with the original heat weights and both mark normalizations intact. It therefore cancels separated dynamical factors exactly, even when an uncontracted absolute estimate would charge both, and converts a short-real-time crossed bound to a connected log response with a controlled long-time tail. There is a spatially decaying estimate in the actual temporal Hamiltonian comparison. Neither locality of the logarithm of the isotropic finite Wilson step nor decay of the normalized stress has been assumed. In the repeated-period susceptibility an additional Kubo–Mori covariance survives, even when this entire log response is zero.

## 1. Exact finite-strength coordinates and the mixed resolvent

Let \(T\) be the original positive compact site transfer on the physical support at a finite periodic Wilson regulator, normalized by a common constant so \(\|T\|\le1\); \(L=\log T\). Take \(F,G\) bounded smooth, real gauge-invariant spatial multipliers. They commute, with no independence condition. For real \(s,t\) use
\[
 X(s,t)=T^{1/2}e^{sF+tG}T^{1/2},\qquad
 D_{FG}=\left.\partial_s\partial_t\log X(s,t)\right|_{0,0}.
\]
The alternate congruence \(e^{(sF+tG)/2}T e^{(sF+tG)/2}\) has the same positive spectrum by the physical polar map, so the perturbation is a genuine spatial variation; we keep the stated coordinates for the logarithmic operator. The required variance normalization is always that of the unperturbed original \(N\)-step heat.

For \(q>0\) let \(V_q=T^{1/2}(T+q)^{-1}\) and \(A_q=T(T+q)^{-1}\). Relative resolvent expansion as in [the earlier real magnetic comparison](2026-12-11-wilson-log-kinetic-magnetic-remainder.md) gives
\[
 D_{FG}=\int_0^\infty V_q(FG-F A_q G-G A_q F)V_q\,dq
       =\int_0^\infty V_q[F,[G,A_q]]V_q\,dq .
 \tag{1}
\]
For clarity, in the first integral the linear part of \(e^{sF+tG}-I\) supplies the two cross terms, and its genuine mixed derivative is \(FG\), not zero. The relative sandwich makes the log difference analytic locally as a bounded form since every Neumann integrand is bounded between the two \(V_q\)'s and \(\int V_q^2dq=I\). For the second equality, the LHS contribution of \(FG\) equals that of \(A_q FG+FG A_q\) **after integration**, not pointwise. Indeed for original eigenvalues \(t_i,t_j\), \(b(q)=(V_q)_{ii}(V_q)_{jj}\) satisfies \(b(q)[(A_q)_{ii}+(A_q)_{jj}]=2b(q)+q b'(q)\), and the endpoint \(q b(q)\) vanishes. Commutativity of \(F,G\) finishes (1). Fréchet-log resolvents are standard (cf. [Higham–Relton](https://epubs.siam.org/doi/10.1137/130945259)); the extra cancellation in (1) is essential for the crossed form below.

## 2. Put the cancellation before taking a positive norm

Let \(\alpha_t(B)=e^{itL}B e^{-itL}\) and let \(\Phi_L\) be conjugation average with density \((\pi/2)\operatorname{sech}^2(\pi t)\), equivalently the multiplier \(\phi(x)=x/(2\sinh(x/2))\). Then
\[
\boxed{\displaystyle
 D_{FG}=\frac{\pi}{4i}\Phi_L
    \int_0^\infty\!\frac{dt}{\sinh^2(\pi t)}
    \int_{-t}^{t}
       \bigl([\alpha_{(h+t)/2}(F),\alpha_{(h-t)/2}(G)]
          -[\alpha_{(h-t)/2}(F),\alpha_{(h+t)/2}(G)]\bigr)\,dh .}
\tag{2}
\]
Here \(t\) is dimensionless real time of the original log transfer. In a Hamiltonian comparison \(L=-aH\) it means real physical time \(at\) up to sign. There is no link-update clock.

One derivation keeps the signed scalar coefficient exact. For a matrix path \(i,k,j\) let \(w=\ell_i-\ell_k,\ z=\ell_k-\ell_j,\ u=(w+z)/2,\ v=(w-z)/2\). Multiplying \(T\) by a scalar changes none of these. Center the outside logs to \(u,-u\), so the intermediate log is \(-v\), and put \(y=\log q\). Replacing the \(FG\) term in (1) by the equally valid half coefficient on each of \(F_{ik}G_{kj},G_{ik}F_{kj}\) gives the common factor
\[
 g(w,z)=\int_{\mathbb R}\frac{\tanh((y+v)/2)}{4(\cosh y+\cosh u)}\,dy .
\]
It is odd under exchanging \(w,z\), not simply a factor of \(w+z\). Expand \(\tfrac12\tanh(x/2)=\int_0^\infty\sin(tx)/\sinh(\pi t)\,dt\) (the geometric series and the elementary partial fractions of \(\tanh\)), and use
\[
 \int_{\mathbb R}\frac{e^{ity}}{2(\cosh y+\cosh u)}dy
       =\frac{\pi\sin(tu)}{\sinh u\,\sinh(\pi t)} .
\]
The latter follows by translating the contour by \(2\pi i\) and taking the residues at \(y=\pm u+i\pi\), with \(u=0\) obtained by continuity. Then
\(g=\int_0^\infty \pi\sin(tu)\sin(tv)/[\sinh u\,\sinh^2(\pi t)]\,dt\).
Writing \(\sin(tu)/u=\frac12\int_{-t}^{t}e^{ihu}\,dh\), and \(\phi(2u)=u/\sinh u\), produces precisely the two crossed commutators in (2) with the stated sign and constants. This avoids bounding the innovation product \((F-\alpha_tF)(G-\alpha_tG)\) before its cancellation. That product need not vanish on disjoint factors, while (2) vanishes there exactly.

**Finite-regulator domains.** Formula (1) holds on the true compact space without replacing \(\log T\) by a bounded clock. For (2) one can first truncate the logarithm from below at \(\log\epsilon\) by \(T_\epsilon=\max(T,\epsilon I)\), keeping \(F,G\) commuting and unchanged. Its bounded-log formula follows by absolute time integration and scalar spectral summation. The resolvent forms converge weakly: \(V_{q,\epsilon}u\to V_qu\) strongly pointwise and in \(L^2(dq;\mathcal H)\), using equal integrated squares \(\|u\|^2\), while \(A_{q,\epsilon}\to A_q\) strongly and uniformly bounded.

The exact Wilson transfer also gives the small-time control needed to pass the weighted real-time integral. On the fixed compact regulator \(T=MKM\) is smoothing and in every Schatten class \(S_p,\ p>0\), by the Wilson Bessel multipliers of \(K\) and bounded \(M,M^{-1}\). For each original normalized eigenvector use Sobolev interpolation in \(\|u_i\|_{H^j}\le C_j/t_i\) at arbitrarily large \(j\). This makes \(T^\eta\) Hilbert–Schmidt into any postulated fixed finite Sobolev order for each \(\eta>0\). Also \(L:H^k\to L^2\) is bounded at sufficiently large \(k\): approximate \(g\in H^k\) by \(g_b=M P_b M^{-1}g\), with \(P_b\) the kinetic irrep cutoff. Its error is \(O(b^{-k})\|g\|_{H^k}\) and the inverse form has \(\|T^{-1/2}g_b\|=\|K^{-1/2}P_b M^{-1}g\|\le e^{C b\log(b+2)}\|g\|\), from the lowest retained Bessel coefficients (constants at the fixed regulator). The spectral tail of \(g\) for \(-L>z\) is therefore bounded by \(C z^{-k/2}\|g\|_{H^k}\) on choosing \(b=\lfloor\sqrt z\rfloor\), up to an exponentially small term. Integrating its square with \(2z\,dz\) proves the bound for \(k>2\). This is a domain argument, not a volume- or mesh-uniform estimate.

For \(\rho>0\) the identity \(F(t)-F=(e^{itL}-I)F+e^{itL}F(e^{-itL}-I)\) applied to \(G T^\rho\) or \(T^\rho\) gives an \(O(|t|)\) weighted Hilbert–Schmidt bound for \([F(t),G]\) since \([F,G]=0\), by the preceding Sobolev estimates. The same holds uniformly for \(L_\epsilon\) since \(\|L_\epsilon u\|\le\|Lu\|\). If only the left heat weight is positive use the adjoint. Thus for the weights below the right side of (2) converges in the genuine thermal Hilbert–Schmidt norm: at zero its norm integrand is bounded, at infinity the kernel decays exponentially, and spectral truncation can be removed by dominated convergence in that norm. No free fractional survival hypothesis was needed to justify the finite-regulator identity.

## 3. Source-normalized transfer bound with a real-time guard

Let \(2(\lambda+\rho)=N\) be original, with \(\lambda,\rho\ge0\), and denote \(\|A\|_{\lambda,\rho}=\|T^\lambda A T^\rho\|_2/\sqrt{\operatorname{Tr}T^N}\). Unit conjugations and \(\Phi_L\) preserve or contract this norm because they commute with the original \(T\). Each commutator in (2) is a common translate of \([\alpha_{\pm t}(F),G]\). Consequently
\[
 \|D_{FG}\|_{\lambda,\rho}
     \le \pi\int_0^\infty \frac{t}{\sinh^2(\pi t)}
       \max_\pm \|[\alpha_{\pm t}(F),G]\|_{\lambda,\rho}\,dt.
 \tag{3}
\]
One may project onto a genuine shell afterwards with no increase. The source amplitudes and both original blanks appear inside the commutator norm, not as an assumed independent cut factor. The estimate is exact zero for disjoint dynamical factors. More quantitatively, if a proved short-time crossed bound is \(\min(A t,\delta)\) up to \(R\ge1\), and the full amplitude bound is \(M_*\), then the result is at most \(C\{\delta[1+\log_+(A/\delta)]+M_*(1+R)e^{-2\pi R}\}\) by splitting at \(t=\delta/A\) and \(1\). This gives a usable criterion on the genuine clock. The old one-tilt bound on \(\log X-\log T\) does not supply the missing short-time crossed decay by itself.

**Actual Hamiltonian comparator, not the isotropic step.** In the [fixed-spatial-regulator Wilson Hamiltonian passage](2026-12-09-wilson-four-mode-real-time-locality.md#3-pay-only-magnetic-faces-crossing-a-declared-block-partition), use the actual \(H\) with all on-block electric and magnetic terms kept, and the bounded crossings graph \(W_{BD}=2\sum_{p:\,|S_p|\ge2,\,B,D\in S_p}|g_p|\) with maximum row sum \(\gamma\). For disjoint block supports \(X,Y\) separated by graph distance \(d\ge1\), the established interaction-picture [Lieb–Robinson path expansion, Thm. 3.1](https://arxiv.org/pdf/1410.8174#page=10) bounds their physical real-time commutator at \(|a t|\) by \(2\|F\|\|G\|\min(|X|,|Y|)\sum_{n\ge d}(a\gamma t)^n/n!\). Unbounded on-block electric energies cause no new factor. With \(L=-aH\), the thermal norm is no larger than that operator norm, and each term in (3) integrates exactly:
\[
 \frac{\pi}{n!}\int_0^\infty\frac{t^{n+1}}{\sinh^2(\pi t)}\,dt
           =\frac{(n+1)\zeta(n+1)}{\pi(2\pi)^n},\qquad n\ge1 .
\]
Thus for \(x=a\gamma/(2\pi)<1\),
\[
 \|D_{FG}\|_{\lambda,\rho}\le
 C\|F\|\|G\|\min(|X|,|Y|)\,
 x^d\left(\frac{d+1}{1-x}+\frac{x}{(1-x)^2}\right).
\]
The coefficient also stays exactly zero if no crossing path exists. This is a mixed-log spatial estimate in a genuine temporal Hamiltonian comparison and requires its locality; it is not available merely by setting \(H=-a^{-1}\log T\) for the actual isotropic finite step. No inference of a continuum decay follows.

## 4. What can still transmit, including the exact thermal term

At the original finite \(N\), \(\operatorname{Tr}X(s,t)^N\) is the ordinary repeated spatially perturbed Wilson trace, with no period change. Differentiating its log yields the actual susceptibility of the summed site marks. Write \(\omega=\omega_N\), \(\varrho=T^N/\operatorname{Tr}T^N\), \(D_F=\Phi_L(F)\), \(D_G=\Phi_L(G)\), and use superscript \(c\) for centering by \(\omega\). The exact log/trace split is
\[
 \left.\partial_s\partial_t\log\operatorname{Tr}X(s,t)^N\right|_0
 =N\omega(D_{FG})+
 N^2\int_0^1\operatorname{Tr}\bigl(\varrho^{1-u}D_F^c\varrho^u D_G^c\bigr)\,du .
 \tag{4}
\]
This is Duhamel differentiation at the unchanged Gibbs state, with bounded log derivatives. The second term is the Kubo–Mori covariance; it can contain a true correlated retained mean. The crossed estimate (3) pays only the first term. Equation (4) should not be identified with a signed time-spanning native stress measurement.

- In a positive definite four-state diagonal transfer with weight \(e^{J z_1z_2}\) for two binary positions and \(J>0\), the disjoint continuous marks \(F=z_1,G=z_2\) commute with the transfer, giving exactly \(D_{FG}=0\), while the original covariance is \(\tanh(NJ)\). The diagonal example has a degenerate top; a small diagonal bias lifts it at fixed finite volume, and a sufficiently small strictly positive entry perturbation preserves the covariance by continuity while the mixed-log term stays arbitrarily small. The exact equality at zero did not assume a vacuum gap.
- For a near-resonant control, let \(T_0=rI+(1-r)|b\rangle\langle b|\) on three positions, \(0<r<1\), \(b=(1,1,1)/\sqrt3\), and \(F,G\) the disjoint first and second position projections. In the degenerate \(r\) band, the intermediate top state contributes \(g(\log r,-\log r)\) times the restriction of \(F|b\rangle\langle b|G+G|b\rangle\langle b|F\), with distinct diagonal entries \(-1/3,1/9\) in the normalized \((1,-1,0),(1,1,-2)\) basis. The scalar is nonzero by its odd, strictly monotone shift \(v\) in the preceding integral. Rotate that basis by \(45^\circ\) then split its two eigenvalues by an arbitrarily small positive amount. All heat entries remain positive, the vacuum gap stays nonzero, and the mixed operator has a nonzero limiting off-diagonal at collapsing physical Bohr frequency. Spatially disjoint supports or vanishing detuning alone do not pay (3).
- A Gaussian Maxwell or massive comparator with propagated nontrivial commutators can satisfy the finite-time locality estimate without a gap conclusion. Hidden low-energy states, a center-even retained covariance, coherent curvature, source normalization, and logarithmically improved spectra all remain uncontrolled by the exact connected-log formula. There is no claim of an interacting inverse-\(5/2\) moment, null exclusion, or common dense threshold.

[Reproduction](verify-wilson-mixed-log-crossed-commutator.mjs): 48 double-kernel comparisons, 21 full-matrix mixed logarithm finite differences, ten tensor null controls, four near-null controls and four classical covariance controls. The resolvent, weighting and finite-regulator convergence claims are analytic. No separate referee, final originality determination, or publication claim.
