# The cost of actual magnetic crossings on a Wilson separator

December 10 UTC · Track A C/D1 · fully interacting components of a compact SU(2) Wilson subcomplex. A true spatial crossing need not have a conserved edge label. For an explicit nonzero weak crossing budget, the **complete ambient law** still admits a relative bound at the original period, with no heat-trace ratio of the two interacting sides. The new magnetic cost is quadratic in the crossing strengths divided by the one-step connector damping. An elementary genuine Wilson face attains that order. A nonseparable neutral term also survives two full-strength pulses, after the entire-wrap charge has disappeared. This mechanism cannot justify deleting all isotropic magnetic crossings.

## 1. Exact conditioned connector law, with arbitrary retained coordinates

Use the ordinary [positive finite-period compact Wilson construction](https://bib-pubdb1.desy.de/record/396349) at integer time period \(N\), spacing \(a\), and \(\beta>0\) on the temporal faces of a finite set \(\mathcal C\) of selected spatial links. All other temporal and spatial couplings can be arbitrary fixed Wilson couplings on the remaining graph \(\mathcal G_0\). Retain their **actual gauge field paths**, without assuming small curvature or independence on either side of a cut. Every spatial plaquette using a selected link is put into the crossing action at its time:
\[
 W_t(x)=\sum_{p:\,p\cap\mathcal C\ne\varnothing}s_{p,t}\operatorname{Re}\operatorname{tr}(U_p(x))/2,\quad
 v_t=\sum_{p:\,p\cap\mathcal C\ne\varnothing}|s_{p,t}| .
\]
Here \(x\in SU(2)^{\mathcal C}\) are just the selected link values at time \(t\); all other arguments of the plaquettes are the fixed retained paths. Require nonaliasing elementary plaquettes, so each crossed face has a selected link occurring just once. Constants in the usual action convention \(s(V-1)\) may be removed identically from both normalized laws.

Choose temporal tree gauge with the actual wrap holonomies retained. On the connector-coordinate Hilbert space with probability Haar let \(K\) be the product of normalized central Wilson convolutions on the selected links, each with trivial eigenvalue one and higher eigenvalues \(k_j=I_{j+1}(\beta)/I_1(\beta)>0\). The wrap is a unitary \(U\) of left/right translations of the connector arguments at their retained endpoints. It fixes constants and commutes with \(K\), and no omission or averaging of that wrap is required for the bound. Set
\[
 P=|1\rangle\langle1|,\quad Q=1-P,\quad q=k_1,\quad d=1-q,\quad
 z_\alpha=\operatorname{Tr}(Q K^\alpha).
\]
Every nonconstant product label has eigenvalue at most \(q\) (the Bessel sequence decreases in highest weight). For a fixed retained path, its exact factor from integrating the selected coordinates is
\[
 J=\operatorname{Tr}\big(U S_{N-1}\cdots S_0\big),\qquad
 S_t=K^{1/2} e^{W_t} K^{1/2}.
\]
Indeed the original path has one positive kinetic convolution between consecutive \(x_t\), one multiplication by \(e^{W_t}\) at each time, and the last endpoint is twisted by the arbitrary connector endpoint wraps. Cyclicity and commutation of \(U\) with \(K\) identify the symmetrized trace above. Every integrand before taking the trace is nonnegative even though representation components can have signs. This is a conditional integration formula, not a comparison between auxiliary electric labels and physical Hamiltonian energies.

The reference law on the remaining graph is the original period with the selected links and their incident spatial plaquettes removed, still with all other genuine interactions and Gauss projections. Its gauge-fixed joint path law includes the active wrap holonomies. The actual marginal on those paths has density proportional to \(J\) relative to that reference law. In particular the following **pointwise** estimates transfer to the full marginal over every retained coordinate.

## 2. A quadratic cost for genuine nonconserved crossings

Suppose \(v_t\le d/4\) for every \(t\). Then for all retained paths and all wraps,
\[
 \boxed{1-z_N\ \le\ J\ \le\
       (1+z_{N/2})\exp\!\big(9d^{-1}\sum_{t=0}^{N-1} v_t^2\big).}       \tag{1}
\]
The lower bound is useful when \(z_N<1\). In the bare connector path with the **same** retained wraps, simultaneously flip the center sign of a selected link at all its times. The kinetic and wrap factors remain unchanged. For each fundamental crossing term choose one selected link of that face; its sign changes under this flip, so its bare expectation is zero, irrespective of other exterior coordinates. Jensen applied to the sum of the \(W_t\) then gives \(J\ge\operatorname{Tr}(U K^N)\ge1-z_N\). This does not require the \(W_t\) to be independent. In particular, do not apply this bound assuming that adjoint or repeated-link faces have the same sign property.

For the upper bound write \(M_t=e^{W_t}\). Since \(P W_tP=0\) also under independent Haar in one time layer,
\[
 \|P S_t P\|\le 1+v_t^2,\qquad
 \|Q S_tP\|\le2v_t,\qquad
 \|Q S_tQ\|\le q e^{v_t}\le 1-d/2 .
\]
For the first, expand \(e^x-1-x\) with absolute remainder \(e^{v_t}v_t^2/2\le v_t^2\); for the second use \(M_t-I\). For the last, use \(e^v\le(1-v)^{-1}\) and \(v_t\le d/4\). The scalar two-block quadratic-form bound gives the largest eigenvalue at most \(1+v_t^2+8v_t^2/d\le1+9v_t^2/d\): compare to the two-by-two matrix with entries \(1+v_t^2,2v_t,1-d/2\), and note its diagonal separation is at least \(d/2\). Self-adjointness and positivity of \(S_t\) are exact.

Also \(0\le S_t\le e^{v_t}K\). By the compact positive min–max principle each eigenvalue after the top is at most \(e^{v_t}\lambda_i(K)\le\sqrt{\lambda_i(K)}\), because \(\lambda_i(K)\le q\) and \(v_t\le -\tfrac12\log q\). Thus
\[
 \|S_t\|_N^N\le (1+9v_t^2/d)^N+z_{N/2} .
\]
Taking the Schatten trace bound for the **whole** twisted product, with \(\|U\|_\infty=1\) and every factor in \(S_N\), proves (1). All remaining interactions were only conditioned to evaluate \(J\); they are then integrated under the true relative density. No commuting of different \(M_t\), norm for a global magnetic generator, or positivity of signed transfer coefficients was used.

For example \(z_\alpha=\prod_{e\in\mathcal C}(1+\sum_{j\ge1}(j+1)^2 k_j^\alpha)-1\) exactly. The Bessel estimate in the [bare-interface theorem](2026-12-10-wilson-bare-interface-screen.md) implies an exponentially small charge tail in \(N/\beta\) when the number of selected links grows polynomially and \(N/\beta\) beats its logarithm. There is now a **second**, in general non-exponential cost \(\sum v_t^2/d\). At fixed physical period \(L=Na\), \(\beta=O(\log(1/a))\) and \(s_{p,t}=a\,g_{p,t}\) with \(\sup_t\sum_p|g_{p,t}|\le G\), the latter is \(O(L a\beta G^2)\). This admits nonzero physical magnetic strength in this anisotropic crossing regime. With actual unscaled isotropic \(s_{p,t}=\beta\) even one such face per time violates \(v_t\le d/4\). This is not an estimate for that regime.

## 3. A real neutral return prevents a pure wrap-length price

Take one genuine crossing plaquette with precisely two opposing selected links \(u,v\) and one retained edge on each side, with values \(L_t,R_t\). The conditional mark is
\[
 V_t(u,v)=\tfrac12\operatorname{tr}(u R_t v^{-1} L_t^{-1}).
\]
Take identity wrap for the following **conditional comparison**; this is an admissible exterior point of the actual compact path kernel, not a statement that the ambient exterior is flat. Each \(V_t\) has Haar mean zero and carries the fundamental type in both connector links; in particular \(K V_t=r V_t\), \(r=q^2\). Straight matrix-element Haar orthogonality gives
\[
 \langle V_t,V_s\rangle
 =\tfrac14\,\big[\tfrac12\operatorname{tr}(L_t^{-1}L_s)\big]\,
               \big[\tfrac12\operatorname{tr}(R_s^{-1}R_t)\big].            \tag{2}
\]
To check it, integrate \(u\) first using \(\int \operatorname{tr}(uA)\overline{\operatorname{tr}(uB)}\,du=\operatorname{tr}(AB^*)/2\), then use the Haar conjugacy average of \(v^{-1}L_t^{-1}L_s v\). When returning from temporal gauge the two trace factors are the corresponding sided path holonomies with their temporal connectors restored. Neither is an open color charge.

For two independent pulse coefficients \(s_t,s_s\) at distinct times, with separation \(k\) along the original clock, the mixed second derivative of \(\log J\) at zero is
\[
 { r^k+r^{N-k}\over Z_{\rm cut}}\langle V_t,V_s\rangle + R,\qquad
 |R|\le z_{N/2}/Z_{\rm cut},\quad Z_{\rm cut}=\operatorname{Tr}K^N .
\]
The two leading terms in the exact transfer pair have one endpoint equal to the connector Haar state. The terms with both endpoints in \(Q\) are bounded in trace absolute value by the \(Q\)-trace on whichever arc is at least \(N/2\) steps, using the norm-one bound on each \(V\). Center parities give zero means. There is no substitution of separate periods. In particular changing independently \(L_s\) and \(R_s\), each from identity to a nonconstant small-angle rotation with half traces \(\cos\theta_L,\cos\theta_R\), gives a mixed exterior difference with leading positive factor \((1-\cos\theta_L)(1-\cos\theta_R)/4\), multiplied by \((r^k+r^{N-k})/Z_{\rm cut}\). Its error is at most \(4z_{N/2}/Z_{\rm cut}\). This does not disappear by multiplying the reference law by separate one-side factors. The excitation need only last the interval between its creation and removal; it does not have to survive the entire original wrap. If \(kd=O(1)\) and \(Nd\to\infty\) in this fixed two-link comparison, this mixed-return coefficient is not bounded by an amount tending to zero exponentially in \(Nd\). At logarithmic \(\beta\) the tested \(k\)-scale is still physically shrinking.

There is also a nonperturbative lower check of the scale in (1). Take identity wraps and constant \(L_t=R_t=1\); activate the same crossing strength \(s>0\) at all times. In the exact span of \(1,\phi=2V\), \(\|\phi\|_2=1\), \(K\phi=q^2\phi\). The Rayleigh compression of \(S=K^{1/2}e^{sV}K^{1/2}\) has first diagonal at least 1, second at least \(q^2\) by Haar evenness, and off-diagonal at least \(q s/2\) by \(x\sinh(sx)\ge sx^2\). For \(q\ge1/2\) and \(0<s\le d/4\), the larger eigenvalue of the comparison two-by-two matrix is at least \(1+s^2/(64d)\). This uses a positive trial vector, not an entrywise estimate of the true Wilson spin-network transfer. Consequently
\[
 J(s)/J(0)\ge (1+s^2/(64d))^N/(1+z_N).
\]
This checks the nonzero quadratic price for a real compact face. On its own this constant-exterior calculation would not prove any dependence between the retained sides; (2) supplies the separate varying-exterior test. These admissible pointwise controls do not show how often the tested paths occur under the fully active isotropic law.


### Two full-strength pulses: the neutral coupling survives beyond the derivative

One can remove the small-\(s\) qualification for this **two-pulse** comparison. Let \(M_1,M_2\) be the two actual multiplication factors \(e^{s_1V_t},e^{s_2V_u}\), and let \(\zeta(s)=\int_{SU(2)}e^{s\,\operatorname{Re}(g)}\,dg\). Each pulse has exactly this Haar integral, independent of its sided frames. Still use identity wrap and two selected links. In the trace \(K^{N-k} M_1 K^k M_2\), resolve the longer forward arc into its Haar part plus \(QK^{N-k}\). The normalized result is
\[
 {J\over \zeta(s_1)\zeta(s_2)}
 =\sum_{j\ge0} c_j\chi_j(L_t^{-1}L_u)\chi_j(R_u^{-1}R_t)+\mathcal R,\qquad
 c_j=k_j(\beta)^{2k}k_j(s_1)k_j(s_2).
                                                                    \tag{4}
\]
Indeed \(e^{sV}/\zeta(s)\) has the character expansion \(\sum_j (j+1)k_j(s)\chi_j(u R v^{-1} L^{-1})\). That character, as a function of the two selected links, is in type \(j\) on both. Two integrations by Schur orthogonality give the two sided characters divided by \((j+1)^2\) for matching labels, zero for different labels. These factors cancel those of the two expansions. Both statements also follow in finite sums and pass to the limit by the absolutely convergent compact Bessel character series. The remainder is bounded by
\[
 |\mathcal R|\le C(1+s_1)^{3/2}(1+s_2)^{3/2} z_{N-k}.
\]
Use the trace of \(QK^{N-k}\) and the two multiplier sup norms; the radial Haar cap \(\theta\le(1+s)^{-1/2}\) gives \(\zeta(s)\ge c e^s/(1+s)^{3/2}\). No small-angle approximation is used for the crossing interaction.

For both sides choose the pair of relative holonomies \(1,g\), with \(0<\theta=\arccos \operatorname{Re}g\) as small as desired but fixed. In the \(2\times2\) table of the four retained paths, the leading term in (4) is the Gram matrix with weights \(c_j\ge0\). Its determinant is at least \(c_0 c_1(\chi_1(g)-2)^2=4c_1(1-\cos\theta)^2\) by the two-column Gram determinant expansion. Unlike a bound on a simple four-way additive difference, this proves that the leading conditional multiplier is **not a product** of one-sided factors. At the actual full pulse strengths \(s_1=s_2=\beta\), take \(k/\beta\) in a fixed compact subinterval of \((0,\infty)\) and \((N-k)/\beta\gg\log\beta\). The Bessel upper and lower one-step bounds used in the [dressed seam note](2026-12-10-wilson-dressed-electric-seam.md) give a bounded positive lower for \(c_1\) and a uniform upper for the whole Gram table from \(\sum (j+1)^2 q^{2kj}\). The remainder tends to zero. The determinant of the actual table therefore stays positive, even though the entire-wrap charged weight vanishes. This is a full-strength, explicitly neutral **conditional** obstruction to a pure wrap-exponential deletion principle. It is not an estimate on the probability of these exterior histories or a proof of nonzero long-distance scalar covariance. Only two pulses are active here: the homogeneous lattice has all crossing interactions active and requires an actual resummation, not multiplication of unrelated two-pulse bounds.

## 4. Preserve complete signed source estimates in the allowed regime

If \(z_N<1\), let \(U_*= (1+z_{N/2})\exp(9d^{-1}\sum v_t^2)\), \(L_*=1-z_N\), \(B_*=U_*/L_*-1\). Then the marginal relative to the remaining-graph law \(Q_0\) has \(\|dP_*/dQ_0-1\|_\infty\le B_*\). If removing the indicated links and incident faces separates two sides, the reference factors across them. For complete signed marks \(F,G\) on opposite sides with finite reference second moments,
\[
 |\operatorname{Cov}_{P_*}(F,G)|
 \le (B_*+B_*^2)\sqrt{\operatorname{Var}_{Q_0}F\operatorname{Var}_{Q_0}G}.
\]
This is the **ambient** connected error; no second covariance of exterior means has been omitted. It is relative to the actual source sizes. In particular the bound does not divide by a perimeter-attenuated signed Wilson-loop expectation or discard exceptional fields.

There is a spectral-use consequence under **time-translation invariant** couplings and the earlier [four-mode exact signed-source test](2026-12-04-native-four-frequency-inverse-seven-certificate.md). Keep the full same normalized mark and its reflected partner in both laws, with all links of both packets in \(\mathcal G_0\). On a compatible \(M\ge16\) block clock of width \(b\) and \(L=Mb\), the third divided difference kills contacts at \(m=0,\pm1,\pm2\): the corresponding cosines are polynomials of degree at most two in the squared lattice frequency. For all other \(m\), the actual normalized off-contact products differ by at most \(B_* \mathbb E_{Q_0}|F_0 F_m^{\rm ref}|\). The total absolute coefficient bound in the earlier certificate uses \(bM=L\) and the inverse node spacings; hence
\[
 |I_{b,M}(P_*)-I_{b,M}(Q_0)|
 \le {4\over315\cdot16^3} L^7 B_*
       \max_{3\le m\le M-3}\mathbb E_{Q_0}|F_0 F_m^{\rm ref}|.           \tag{3}
\]
Both tests are the true original-period nonnegative repeated/reflected source test, and other signed mixed marks follow by bilinearity in the pair products. The formula needs no common-energy cutoff and cancels exactly equal energies in **each actual transfer**. It controls this positive spectral test, not total variation in an arbitrary sharp Bohr window after the magnetic crossing has changed the transfer. A uniform separated envelope for the physically normalized literal source remains an independent requirement, unlike a coincident norm that the [ultraviolet test](2026-12-10-native-ultraviolet-forward-cost.md) has already excluded. No temporal clock is extended, accelerated, or re-fitted.

## 5. Scientific boundary

The mechanism is now precise. Persistent charge costs an entire wrap when there are no spatial crossings. Genuine magnetic regeneration replaces that price with short charged excursions and a nonzero gauge-neutral contribution on the retained paths. Small enough crossing activity can be paid on the full original-period covariance and a source-weighted spectral test; strongly coupled crossings in the intact torus cannot be estimated by inserting \(\beta\) into (1). Any next coarse-interface argument must derive a justified effective crossing activity and keep the neutral return (2), rather than enforce bare charge conservation, sign positivity of magnetic coefficients, or a local clipping approximation. Maxwell, hidden or logarithmically soft modes and the gapped near-resonance control can all live within the unchanged components; neither estimate implies any common threshold or closes the inverse-5/2 moment.

Supporting checks: exact rational upper/lower block matrices, exact Haar cubature for (2) and the first three character sectors of (4), noncommuting twisted-path finite fixtures, and numerical four-mode cancellations. The path fixtures are finite compact-spin arithmetic checks, not simulations of the complete interacting isotropic Wilson law. Separate proof referee pending. No manuscript or authorization change.
