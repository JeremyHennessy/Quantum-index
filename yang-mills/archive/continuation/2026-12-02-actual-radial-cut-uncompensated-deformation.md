# True uncompensated radial cut deformations of the original normalized Wilson trace

**2026-12-02 | Research only | Parent 665e478740cfa0680bb646226fe5ddd970435e34.** A radial flow now changes the pure cut spatial action, unlike the [staple-angular class](2026-12-02-actual-staple-angular-cut-deformation.md), while retaining a beta-free aggregate bound on the **actual original signed** cut response. The finite comparison below also removes the half-density compensation from the final conclusion. This is not a representation of the full Wilson cut resampling.

## Actual radius changes and result

On the true balanced bare cuts \(B\), select a packing with no two active edges on one spatial face. Freeze other cut coordinates. For active \(e\) let \(S_e\) be the unit direction of the actual spatial staple sum, with a measurable fallback at zero, as in the angular result. Write \(U_eS_e^{-1}=x+v\), \(x\) real and \(v\) imaginary. Radially dilate the stereographic coordinate \(y=v/(1+x)\) by \(e^{tA_e}\), fixing its axis. Here \(A_e\) is a real coefficient depending only on inactive cut links with deterministic bound \(|A_e|\le b_e\); optionally take it gauge invariant. Put \(V=\sum b_e^2,\ b=\max b_e\). At the poles use the smooth extension. When \(A_e\ne0\) and \(x\notin\{-1,1\}\), its real variation \(x'=-A_e(1-x^2)\) genuinely changes its spatial staple action (unless that staple sum is zero).

Let \(p\) be true cut density relative to product Haar, \(h=E[F\mid B]\) the normalized complete signed source of positive clearance, \(\mu=p\,dH\), and \(M=\max(e,\|F\|_\infty/\|h\|)\) for \(h\ne0\). Define
\[
  \mathcal L=\sqrt{V\log M}+b\log M .
\]
For absolute constants \(C,c>0\) and \(|t|\mathcal L\le c\), the **uncompensated** pullback satisfies
\[
   \|h\circ\phi_t-h\|_{L^2(\mu)}
       \le C |t|\mathcal L\,\|h\| .
\]
The corresponding exact half-density unitary still admits both first and higher generator bounds at scale \(\mathcal L\), and hence a centered second-order budget in that compensated space. No squared budget for the uncompensated family is asserted here. Zero source or zero direction is trivial. For \(V=O(a),b=O(a^2)\) on a dense fixed physical cut and a polynomial bare envelope with a nonzero ordered anchor, \(\mathcal L=O(\sqrt{a\log(1/a)})\). The bound is at the normalized source scale, not its coincident bare norm.

## Imaginary shift and exact Jacobian

Writing \(u=zA_e\) and \(d=\cosh u-x\sinh u\), the Möbius formula is
\[
 x_z=(x\cosh u-\sinh u)/d,\qquad v_z=v/d,\qquad j_e(z)=d^{-3}.
\]
For real \(z\), the Jacobian follows by dilation in the stereographic Haar volume proportional to \(d^3y/(1+|y|^2)^3\); see also the general [sphere conformal factor](https://www.numdam.org/item/10.5802/aif.2659.pdf#page=6). For a fixed small strip \(|\operatorname{Im}z|b<c\), the denominator has positive real part because \(\cosh(\operatorname{Re}u)-x\sinh(\operatorname{Re}u)>0\). This fixes the holomorphic branch \(d^{-3/2}\) that is positive on real \(z\). Put \(J_t=\prod j_e(t)\). The Haar conjugate of the real unitary
\[
 U_t h=\sqrt{r_t}\,h\circ\phi_t,\qquad r_t=J_t(p\circ\phi_t)/p
\]
is \(J_t^{1/2} g\circ\phi_t\), \(g=\sqrt p\,h\). The usual balanced identity \(g=Z^{-1/2}e^{W_B/2}\int F e^{W_L}\) is exact.

At \(z=is\), \(d=\cos(sA_e)-ix\sin(sA_e)\). Directly,
\[
 \operatorname{Re}x_{is}=x/|d|^2,\qquad
 \operatorname{Re}v_{is}=v\cos(sA_e)/|d|^2 .
\]
The first change costs \(C s^2 b_e^2(1-x^2)\) and the second \(C s^2 b_e^2 |v|\). The sum of spatial affected traces pairs just with \(x\). On a normal face orient and cycle to the scalar part of \(U_e V_p=(x+v)S_e V_p\). As in the angular estimate, \(|v|\le C\sqrt{\sum_{\rm sp}h_p}\) and \(|\operatorname{Im}(S_eV_p)|\le C(\sqrt{\sum_{\rm sp}h_p}+\sqrt{h_p})\). The resulting spatial and normal real action costs are therefore bounded by \(s^2\) times a weighted ordinary Wilson energy budget, not by \(\beta s^2 V\). Also \(|J_{is}^{1/2}|\le e^{Cs^2 V}\) because \(|d|^2\ge\cos^2(s A_e)\). Conditional Jensen in the real half amplitude, followed by the [actual fractional weighted face estimate](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md), gives
\[
 \|J_{is}^{1/2} g\circ\phi_{is}\|_{L^2(dH)}
 \le \|F\|_\infty e^{C s^2 V},\qquad |s|b\le c.
\]
The same holds for \(-is\). The [bounded-window analytic spectral argument](2026-12-02-actual-unsmoothed-cut-analytic-deformation.md) gives \(\|\mathcal D^j h\|\le C_j\mathcal L^j\|h\|\) for the skew generator of \(U_t\) and fixed \(j\). In particular \(\|U_t h-h\|\le C|t|\mathcal L\|h\|\).

## Paying the actual change of cut density

Let \(W\) be the full real Wilson log weight on the original torus. The actual full likelihood for the real change of cut coordinates is
\[
 R_t=J_t\exp[W(\phi_t B,L,R)-W(B,L,R)],\quad E R_t=1,\quad r_t=E[R_t\mid B].
\]
Put \(Y=(d/dt)\log R_t|_{0}\) and \(E_0=\sum_e b_e^2(1+\beta H_e+\beta\sum_{p\ {\rm normal}\ni e}h_p)\), where \(H_e\) is the sum of incident spatial face prices and all energies are at the original field. For real \(|t|b\le c\),
\[
   |\log R_t-tY|\le C t^2 E_0.
\]
Indeed \(x'=-A_e(1-x^2), v'=A_e x v\), so \(x''=O(b_e^2(1-x^2))\), \(v''=O(b_e^2|v|)\). Along bounded scaled times, distance from the staple center, \(|v|\), and \(1-x^2\) are bounded by fixed multiples of their initial chord or square. The normal face has fixed \(S_e V_p\); the spatial sum again pairs with just \(x\), and the log-Jacobian second derivative is at most \(C\sum b_e^2\). This proves the same true local-energy Taylor bound without bounding the bare gradient of \(F\). Fractional moments give \(E e^{u E_0}\le e^{CuV}\) for \(u\ge0\) with \(u b^2\) small, since incidence is bounded.

For \(|q|\ge1\), \(|q t|b\le c\), compare \(q\log R_t\le\frac12\log R_{2qt}+C q^2t^2 E_0\). Cauchy–Schwarz and exact real change of variables give
\[
 E r_t^q\le E R_t^q\le \exp(Cq^2 t^2 V).
\]
The marginal comparison is Jensen for \(q\ge1\) or \(q\le-1\). The same argument at first order gives \(E e^{qY}\le e^{Cq^2V}\) for small \(|q|b\); the true marginal logarithmic derivative including Jacobian is \(E[Y|B]\). No unconditional Gaussian moment claim is made outside this range.

Finally, changing variables under the actual cut measure gives exactly
\[
 \|h\circ\phi_t-U_t h\|^2
     =E_\mu\!\left[|h|^2\,|\sqrt{r_{-t}}-1|^2\right].
\]
For nonzero \(t\), take \(q=c_1\log M/(|t|\mathcal L)\ge4\) (with \(|t|\mathcal L\) small enough), and split \(Z_1=\log r_{-t}\) at \(\eta=C_1 |t|\mathcal L\le1\). On \(|Z_1|\le\eta\) the factor is at most \(C\eta^2\). On its complement, \(|e^{Z_1/2}-1|^2\le C Z_1^2e^{|Z_1|}\le C q^{-2}e^{q|Z_1|-q\eta/2}\). The two marginal moments pay \(e^{q|Z_1|}\); \(q^2t^2 V\le c_1^2\log M\), and large fixed \(C_1\) makes the tail cost at most \(C q^{-2}\|h\|^2\) using \(|h|\le\|F\|_\infty\). Thus the difference between ordinary and compensated pullbacks is \(O(|t|\mathcal L\|h\|)\). Combined with the unitary estimate, this proves the displayed actual norm bound without an external density compensation in its statement.

## Limit of this step

The estimate covers genuine action-changing radial deformations, dense if small in the displayed aggregate budget. Generic true cut resampling changes many radii by noninfinitesimal *fractional* amounts and also changes angular and exterior-coupled data. No representation of that kernel by these small maps was proved, nor was strict-left radial dependence of the full source estimated. Thus the true fixed-cut regression loss, surviving neutral physical decay and D1 remain open. The argument is compatible with gapless controls; the radial-flow generator is not a physical transfer energy. No change to the staged research construction.

Independent internal review checked the exact Möbius Jacobian, complex branch, half-source bound, signed real likelihood moments and removal of compensation. [2,400 compact algebra checks](2026-12-02-verify-radial-cut-flow.mjs) test formulas and changes of measure inputs, not Wilson continuum behavior.
