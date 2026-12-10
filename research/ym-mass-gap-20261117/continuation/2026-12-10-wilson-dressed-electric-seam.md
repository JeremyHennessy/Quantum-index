# Dressed electric-label bounds for normalized angular Wilson seam sources

December 10 UTC · Track A C/D1 · exact compact SU(2), original isotropic Wilson period.
Changing the coupling of **one** temporal plaquette gives a volume-, mesh- and period-independent exponential moment for its electric representation label in the **magnetically dressed physical Gibbs state**. This pays the entire squared thermal amplitude, including its high common-energy contributions and an exponentially small electric-label tail, for a finite polynomial of normalized angular curvature components on one temporal seam. No pointwise replacement of the action, conditioning on a flat exterior or global heat-trace estimate is involved. It does not pay the low-Bohr weight of the retained complete stress source.

## 1. One exact local probe in the dressed physical transfer

Use probability Haar measure, a finite periodic spatial graph with the usual compact Wilson gauge projection \(P_{\rm g}\), and finite periodic clock \(N\). The physical transfer is \(T=MKM\) on the invariant subspace, where \(M\) is the strictly positive multiplication by the original magnetic half-weight and \(K\) is the product of temporal link convolutions, restricted to that subspace. Credit [Lüscher's physical transfer construction](https://bib-pubdb1.desy.de/record/396349). In the chosen convention the temporal density is \(\exp[-\beta(1-r(g))]\), \(r(g)=\Re g\), for \(g\in SU(2)\). The one-link convolution coefficient on highest weight \(n\ge0\) is
\[
\kappa_n(\beta)=2e^{-\beta}\,I_{n+1}(\beta)/\beta>0.
\]
Indeed, integrate the character \(\sin((n+1)\theta)/\sin\theta\) against the conjugacy-class density \((2/\pi)\sin^2\theta\), divide by \(n+1\), and apply the [standard recurrence](https://dlmf.nist.gov/10.29). Thus \(K\) is scalar on each joint link-label space, including all its intertwiners; \(M\) need not preserve any of those spaces.

Write \(A=T/\|T\|\), \(Z=\operatorname{Tr}A^N\), \(L=K^{1/2}M/\sqrt{\|T\|}=W A^{1/2}\). The polar map \(W\) is unitary here, because \(L\) is injective with dense range (the magnetic multiplier is bounded and invertible on each finite graph). No bounded inverse of \(A\) is required. Define the actual dressed-state weights
\[
 \pi(\mathbf n)=Z^{-1}\operatorname{Tr}(\Pi_{\mathbf n}WA^NW^*),
\]
where \(\Pi_{\mathbf n}\) are the orthogonal electric label projections on the physical slice. Equivalently these are the probabilities of marking one time step by \(L^*\Pi_{\mathbf n} L\) in the original positive transfer. This is an auxiliary label distribution, **not** the physical energy distribution.

Change just link \(e\)'s temporal plaquette coupling at this one seam to \(2\beta\), with the normalized action convention maintained and every other coupling and \(M\) unchanged. In the resulting **comparison numerator** the step replacement is \(L^*[\kappa_{n_e}(2\beta)/\kappa_{n_e}(\beta)]L\), using the original \(\|T\|\). Taking the original thermal trace gives exactly
\[
 \mathbb E_\pi \frac{\kappa_{n_e}(2\beta)}{\kappa_{n_e}(\beta)}
 =\mathbb E_{\rm Wilson}\exp[-\beta(1-r(U_{p_e}))]\le1.       \tag{1}
\]
In particular no normalization by \(Z(2\beta)\), and no independent links, partial gauge constraints, source-suppressed exterior weights or known vacuum fraction are used.

For completeness let \(\nu=n+1\), \(\rho_\nu=I_{\nu+1}/I_\nu\). Use the elementary [Amos-type bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC4047631/) \(x/(\nu+1+\sqrt{(\nu+1)^2+x^2})\le\rho_\nu(x)<1\). The lower comparison can be checked directly: \(\rho'=1-\rho^2-(2\nu+1)\rho/x\); with \(a=\nu+1\) the proposed lower curve \(v\) has \(1-v^2-2av/x=0\) and \(v'=(a/\sqrt{a^2+x^2})v/x<v/x\). The power series gives \(\rho>v\) at small positive \(x\) (the respective cubic coefficients are \(-1/[8a^2(a+1)]\) and \(-1/(8a^3)\)); no downward crossing is possible. The upper comparator \(1\) follows by the same ODE. Therefore
\[
 \begin{split}
 \log\frac{\kappa_n(2\beta)}{\kappa_n(\beta)}
 &\ge -2\log2 +\int_\beta^{2\beta}\left(\sqrt{1+(\nu+1)^2/x^2}-1\right)\,dx\\
 &\ge -\log4 +\frac{n^2}{8(\beta+n)} .
 \end{split}
\]
For the last line use \(x\le2\beta\), \(\sqrt{1+y^2}\le1+y\), and monotonicity of \(z^2/(8\beta+2z)\) at \(z=\nu+1\ge n\). Thus for every link and every original period
\[
 q(n)=n^2/(\beta+n),\qquad \mathbb E_\pi \exp(q(n_e)/8)\le4.    \tag{2}
\]
The estimate owes its scale to the exact local action probe rather than to replacing the magnetic law by a free law. It does not require a trace *ratio* across global volumes or a joint independent-label bound.

## 2. Joint angular marks and two explicit curvature checks

At a specified common temporal layer set temporal links to identity in the one-step kernel, as in the gauge-projected transfer. At link \(e\) the relative argument is \(g_e=U_e V_e^{-1}\) (choose both links based at the desired endpoint). Write \(g=r+\sum_i u_i e_i\) in unit quaternion coordinates, with \(e_i e_j=-\delta_{ij}+\sum_k\varepsilon_{ijk}e_k\). Use a finite sum of products, at a fixed number of links, of marks
\[
 r^k\beta^{m/2} u_{i_1}\cdots u_{i_m},\qquad k,m\in\mathbb N_0 .
\]
Coefficient tensors are fixed and norm-bounded in this assertion. Require the physical mark to be gauge invariant, or use its simultaneous endpoint-gauge invariant average. For example \(\beta\sum_i u_i(g_e)u_i(g_f)\) is a genuine two-electric-slot scalar for two outgoing spatial links based at the same site, with the temporal transport restored by the gauge integration. The formula follows by integrating one temporal gauge field and changing the input endpoint by site gauge transformations; physical endpoint vectors are invariant. It does not identify a link \(n_e\) with a Hamiltonian energy or a source angular index. Path-dependent coefficients which transport to a different spatial root are not assumed to be fixed coefficients.

Let \(F_{m,k}\) be the matrix Fourier transform of this one-link polynomial times its original temporal density divided by \(\kappa_n\). The one-link derivative \(D_i f(g)=\partial_t f(e^{t e_i}g)|_{t=0}\) gives \(D_i r=-u_i\) and \(D_i u_j=r\delta_{ij}+\sum_\ell\varepsilon_{i\ell j}u_\ell\). With transform \(\int f(g)\pi_n(g)^*\,dg\), \(\widehat{D_i f}=\widehat f J_i\), where \(J_i=d\pi_n(e_i)\) has norm \(n\). Integrating the product derivative, a normalized \(F_{m,k}\) is a sum of:
* \(-F_{m-1,k}J_i/\sqrt\beta\);
* terms \(F_{m-2,k+1}\) from the \(r\delta\) part and \(\beta^{-1/2}F_{m-1,k}\) with alternate coordinates from the other part;
* \(-k F_{m,k-1}/\beta\) from differentiating \(r^k\).
Omit terms with no such product factor. This is a well-founded recursion in \((m,k)\).

For the base \(m=0\), the ratio is \(c_n^{(k)}/c_n\), \(c_n=2 I_{n+1}/\beta\), because the common \(e^{-\beta}\) in the density is not differentiated in the mark. With \(\lambda=n(n+2)\) and \(d_n=c'_n/c_n=n/\beta+\rho_{n+1}(\beta)\),
\[
 c''_n=(1+\lambda/\beta^2)c_n-3c'_n/\beta.
\]
Write any derivative as \(a_k c_n+b_k c'_n\). The recurrence uses differentiation, multiplication by \(1+\lambda/\beta^2\) for the term \(b_k\) entering \(a_{k+1}\), and \(a_k+b'_k-3b_k/\beta\) for \(b_{k+1}\). Assign weight 2 to \(\lambda/\beta^2\) and 0 to \(1/\beta\); differentiation does not increase weight. The maximum weights of \(a_k,b_k\) are respectively \(k,k-1\). Since \(\lambda\le3n^2\) for \(n\ge1\) and \(\beta\ge1\), this gives \(|c_n^{(k)}/c_n|\le C_k(1+n/\beta)^k\), including \(n=0\). Induction in the angular recursion now yields
\[
 \|F_{m,k}\|\le C_{m,k}(1+n/\sqrt\beta)^{m+k}.                \tag{3}
\]
For \(\beta\ge1\), \(n/\sqrt\beta\le2(1+q(n))\) by separating \(n\le\beta\) and \(n>\beta\). Consequently (2) controls all fixed moments needed in (3), uniformly, for finite collections of links by Hölder, without assuming their joint independence.

In particular the true curvature \(u=(g-g^{-1})/2\) has the normalized one-link radial norm coefficients
\[
 \begin{split}
 \beta\|u\|^2 &: \quad 3d_n-\lambda/\beta,\\
 \beta^2\|u\|^4 &: \quad
 15+\lambda(\lambda+27)/\beta^2-10(\lambda+6)d_n/\beta.
 \end{split}                                                \tag{4}
\]
These follow by applying \(\beta(1-\partial_\beta^2)\) or \(\beta^2(1-\partial_\beta^2)^2\) to \(c_n\) and using its ODE; the prefactor in the second calculation is outside the operator. Direct angular checks are \(F_{1,0}=-J_i/\sqrt\beta\) and \(F_{2,0}=\delta_{ij}d_n+(J_iJ_j+J_jJ_i)/(2\beta)\). Neither an absolute Taylor-wire reweighting nor coincident continuum thermodynamic convergence is required. Equations (3)–(4) are allowed to be signed. For instance the first coefficient in (4) is unbounded below at fixed \(\beta\) as \(n\to\infty\). On a graph with a plaquette, actual invariant loop characters realize arbitrarily high \(n\) on one selected link. The original transfer therefore does not admit a *uniform pointwise-to-relative-operator* bound on this bounded finite-cutoff path mark, even after the same blank factors are placed around both the marked and unmarked steps. Indeed test the unpadded relative form on the inverse magnetic multiplier applied to a fixed-label loop, and cancel shared blank factors by density of the range of the injective transfer. The weighted bound below is different.

## 3. All common-energy pairs for this exact signed source, with the original clock

Let \(K_F\) be the marked product convolution, with the physical gauge projection on both sides. Convolution preserves each full joint label projection, as does the gauge projection. Its ratio to \(K\) on each such block is an operator \(C_{\mathbf n}\), with no assumption of being scalar in angular labels. The preceding bound gives \(\|C_{\mathbf n}\|\le C_F \prod_{e\in S}(1+q(n_e))^{d_F}\) for a finite marked set \(S\) and fixed degree \(d_F\). Outside a threshold \(D\) delete exactly the blocks with any \(q(n_e)>D\); write \(C_>\) for those pieces. Both \(C_>^*C_>\) and \(C_>C_>^*\) are bounded by the same blockwise scalar square \(b_>^2\). Equation (2), a union bound, Cauchy–Schwarz and then Hölder over \(S\) give
\[
 \mathbb E_\pi b_>^2\le C_F'\exp(-D/16).                       \tag{5}
\]
Here and below constants depend on the fixed polynomial and number of active links, not on the size of the rest of the lattice. Without deletion the same estimate with no exponential factor follows.

The literal one-seam normalized marked transfer is
\[
 R=L^* C L=A^{1/2}B A^{1/2},\qquad B=W^* C W.
\]
All identities hold first on finite label blocks, and in the resulting marked operator limit: at each finite graph the factorial Bessel tails dominate all fixed powers of the labels, so \(K^{1/2} C K^{1/2}\) converges in trace norm through finite block sums. Congruence by the actual finite-graph \(M\) preserves this convergence. This domain argument does not enter a uniform constant.

Pad the source with \(g\) genuinely blank steps per end, \(P=A^g R A^g\), \(h=2g+1\), and take \(N\ge2h\). On the original two-block clock the unmasked forward thermal amplitude is \(S=Z^{-1/2}A^{N/2-h}P\). In the *true physical* eigenbasis of \(A\),
\[
 Z\|S\|_2^2=\sum_{ij}\lambda_i^{N-h}\lambda_j^h|B_{ij}|^2
 \le (1-h/N)\operatorname{Tr}(A^N BB^*)+(h/N)\operatorname{Tr}(A^N B^*B).
\]
The inequality is weighted arithmetic–geometric means of \(\lambda_i^N,\lambda_j^N\); the two traces correspond to the two sums of row and column squares. Both are bounded by \(Z\mathbb E_\pi b^2\). This proves the uniform thermal \(S_2\) bound and (5) for the difference of the true original amplitudes. No commutation of the label projection with \(A\), physical band selection or a source-side projector is asserted. The auxiliary hard cut is taken **in the exact marked representation**, not by discarding entries in the physical energy basis. A physical positive-frequency mask can then only decrease the \(S_2\) norm.

For the existing [original-clock four-mode weight](2026-12-09-native-four-mode-weighted-geometric-cut.md), with compatible packet sampling of the reflection-even source (or its adjoint-paired amplitude) and \(\sup K\le C\mathcal T^7\) at physical period \(\mathcal T=Na\), the normalized weighted amplitude difference has squared bound \(C_F'\mathcal T^7e^{-D/16}\). For the change of the full quadratic response, use the two amplitudes and Cauchy–Schwarz, not subtraction of squared blocks through a noncommuting cut. This gives \(C_F''\mathcal T^7e^{-D/32}\); a log-period label threshold suffices for a summable deletion error on dyadic periods. Both the retained two-source response and any cross term with a source outside the declared class still require separate control. No small vacuum fraction, altered partition or claim about the energy of an electric representation is used.

## 4. Compose adjacent marked seams without allocating a long thermal guard to each

There is a stronger useful estimate for a **finite exact factorized word**, with its marks allowed on successive time steps. For each touched link use the positive ratio in (1) before taking a trace, defining the block-scalar
\[
 D_S=\prod_{e\in S}\kappa_{n_e}(2\beta)/\kappa_{n_e}(\beta).
\]
Then \(X=D_S^{-1/2} C D_S^{-1/2}\) is a bounded block operator: its norm is at most \(C_F\), because the lower bound \(4^{-|S|}\exp[(\sum_{e\in S} q(n_e))/8]\) absorbs every fixed polynomial. The same ratio pays the high-label difference with \(\|X_>\|\le C_F e^{-D/16}\); allocate half the exponential to the polynomial and use \(\sum q\ge D\) on the excluded blocks. On finite label blocks and then by the same trace convergence as above, \(R=(D_S^{1/2}L)^* X(D_S^{1/2}L)=A_S^{1/2}Y A_S^{1/2}\) with \(\|Y\|\le\|X\|\), using polar factorization. Here \(A_S\) is the actual one-step comparison transfer with those temporal couplings doubled and the same original normalization. Only for the estimate, repeat this positive **comparison step** \(N\) times. Its trace is at most \(Z\): relative to the original Wilson path density, the factor is exactly \(\exp[-\sum Q_p]\le1\) over the repeated changed faces. Consequently
\[
   \|R\|_N\le C_F Z^{1/N},\qquad
   \|R_>\|_N\le C_F e^{-D/16} Z^{1/N}.                       \tag{6}
\]
There is no use of a small heat trace or interpretation of the comparison action as the experiment's dynamics.

One can also put separately gauge-invariant spatial multipliers \(G_-,G_+\) on the two ends of this same step. Suppose their moduli are bounded by a fixed polynomial in \(1+Q_p\) on a fixed finite set of endpoint spatial faces, \(Q_p=\beta(1-r(U_p))\), as for products of normalized spatial curvature norms. On their union weaken the magnetic half-weight to \(M'\) by changing the corresponding spatial couplings to \((1-\delta)\beta\), with fixed small \(\delta>0\). Then \(G_\pm M/M'\) are bounded, since \(M/M'=\exp[-(\delta/2)\sum Q_p]\). Factor the marked step exactly as these bounded outside multipliers around \(M' (K')^{1/2} X (K')^{1/2} M'/\|T\|\), where \(K'\) has the same doubled temporal couplings as above. Under the [existing unshifted repeated-face moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times), on its compatible periodic grids with \(\log(2+\beta)/N\) bounded, the trace of the comparison step to the power \(N\), divided by \(Z\), is at most \(C^N\). Indeed drop the damping from the doubled temporal terms and use the marked exponential moment on the \(N\) copies of each weakened spatial face; these are distinct faces. The \(N\)-th root is thus a fixed factor, not a volume or period penalty. This proves (6) for these endpoint-spatial and seam-angular products, including a spatial-only source with an adjacent unmarked temporal factor. Bounded invariant spatial multipliers do not need any weakening.

For an actual time-ordered word of \(m\) such marked steps \(R_j\) and \(h-m\) native blank steps, in its original \(N\)-period with \(N\ge2h\), use Schatten Hölder on \(Z^{-1/2}A^{N/2-h}P\). Each marked step contributes \(1/N\) to the reciprocal exponent, and a blank run of \(r\) steps contributes \(r/N\); the total is exactly \(1/2\). Equation (6) gives a constant \(\prod_j C_{F_j}\) and no extra \(Z\). A telescoped high-label restriction has amplitude error at most \(e^{-D/16}\) times a fixed sum of products of those constants. This works for adjacent marks and for a finite linear combination of such words with uniformly bounded coefficient sum, even if their support changes during refinement. The weaker single-seam bound (5) makes the actual Gibbs/probe mechanism transparent; (6) supplies product closure and a stronger tail. In the four-mode quadratic response the latter yields a discrepancy \(C\mathcal T^7 e^{-D/16}\), again summably small at a log-period label cutoff. \(N\ge2h\) applies to this requested two-block clock; use the four-mode test only on its separately specified compatible clock.

In this argument the neutral transfer applies only to separately invariant steps. Color transported across several slices requires the actual intermediate channels below, not a vacuum gauge projector between open indices.

## 5. Correct intermediate Gauss channels for transported color

There is no need to set an open color to zero at an intermediate slice. Keep a specified finite unitary gauge representation \(V_\alpha\) of the site gauge group for the open lines at that slice, with \(\dim V_\alpha=d_\alpha\). Use orbit covariance in the convention \(\psi(g\cdot U)=D_\alpha(g)\psi(U)\), and let \(P_\alpha\) be the Haar projector for that equivariant subspace of the link Hilbert space tensored by \(V_\alpha\). The unprojected unmarked step \(T'\) (native or the positive comparison above) has a nonnegative ambient kernel, commutes with site gauge transformations, and is positive as an operator. Thus the transfer in the charged subspace is again positive. Its original-period trace obeys the **charge trace comparison**
\[
 \operatorname{Tr}_{\alpha}(T'_\alpha)^N
  =\int \operatorname{Tr}_{\rm links}[(T')^N U(g)]\,\chi_\alpha(g)\,dg
  \ \le\ d_\alpha\,\operatorname{Tr}_{0}(T'_0)^N.              \tag{7}
\]
Depending on the dual convention use \(\overline{\chi_\alpha(g)}\), which has the same bound. The link trace in this integral is nonnegative: it integrates the continuous nonnegative kernel at the gauge-twisted closing pair. Integrate it without the character to obtain the exact neutral trace. The charged trace on the left is real and nonnegative by positivity. All comparisons use the *same gauge group*, same one-step kernels and period; the factor is \(d_\alpha\), not \(d_\alpha^N\) or a ratio of separately normalized ensembles. The formula follows from \(P_\alpha=\int U(g)\otimes D_\alpha(g)\,dg\); it is a color trace bound, not a claim about the charged spectrum.

A matrix-valued polynomial seam source may map \(V_\gamma\to V_\alpha\), as long as its kernel is equivariant under simultaneous endpoint site gauges. In its matrix entries use the same finite angular recursions (3). The block ratios \(D_S\) are scalar on the link labels and commute with both charge projectors. Thus each marked step admits a rectangular factorization \(R_{\alpha\gamma}=(L'_\alpha)^* X_{\alpha\gamma}L'_\gamma\), with (6)'s operator bound on \(X_{\alpha\gamma}\), including the high-label tail. Here \(L'_\alpha=(K')^{1/2}M P_\alpha/\sqrt{\|T\|}\); \(L_\alpha'^* L'_\alpha\) is the comparison transfer in sector \(\alpha\). If finite polynomial spatial endpoint factors are used, first factor their bounded covariant multiplier times the weakened \(M'\) as in Section 4; each such factor is a bounded map between the appropriate charge sectors. The invariant square roots preserve these sectors. Applying Schatten Hölder and (7) gives
\[
 \|R_{\alpha\gamma}\|_N
 \le C (d_\alpha d_\gamma)^{1/(2N)} Z^{1/N},
\]
and the same with the exponential tail. An intervening charged blank of length \(r\) costs at most \(d_\alpha^{r/N}Z^{r/N}\) in Schatten \(N/r\). If a word begins and ends in the neutral sector and all its indicated charges have dimensions at most \(d_*\), the same reciprocal-exponent sum now bounds the squared original-clock amplitude by \(d_*\) times the squared product of the mark constants. Matrix entries may be multiplied against equivariant spatial transport matrices at an intermediate slice, of norm one for an actual group parallel transport. An inserted bounded multiplier consumes no reciprocal exponent and no extra clock step. No extra factor per unmarked propagation step is needed.

Example: two angular temporal plaquette components at one spatial base, normalized by \(\sqrt\beta\) each, contracted through an adjoint temporal line. In temporal gauge on the packet the first angular vector maps \(V_0\) into the adjoint sector at that site, every interior step carries that three-dimensional representation, and the final angular covector closes it back into \(V_0\). One way to check the exact identification is to change gauges to set the actual temporal links to identity within the finite open packet; on restoring them, simultaneous gauge equivariance inserts the correct adjoint matrices along the line into the contraction. The ambient convolution with the angular vector transforms under left-base conjugation by that adjoint, so it maps the equivariant Hilbert spaces specified above. Inserting any \(P_\alpha\) for those actual charges does not change the gauge-fixed word. A spatial move of the root uses the corresponding group transport multiplier with its two appropriate endpoint representations. This is a genuine interacting, time-spanning normalized electric source for which both the original amplitude norm and a log-period label-tail estimate hold, including coincident refinement of the two marked layers. It does not identify the selected stress packet with this example or prove decay of the color-neutral return signal.

**Finite selected-section consequence, not a uniform certificate.** A genuinely finite polynomial in transported curvature slots on an open time packet can be cut exactly into such charged words. To see the finite factorization, expand curvature and transports into fundamental or adjoint matrix entries and retain their tensor-index contractions. A spatial edge matrix works at its single slice; a plaquette meeting one time step is a relative-link angular factor in that step's temporal gauge. Along an open packet all temporal links can individually be set to identity. The matrix indices whose contractions cross a cut still form finite tensor products of site representations (use duals for reversed lines); orient these indices across the cut and leave the identity pairing on each unmarked continuation. At each slice the ordinary tensor contraction is an equivariant map on precisely those site representations, because the original local transport/corner identities transform by endpoint gauges. Matrix sums are finite and introducing the matching charged gauge projection leaves these equivariant maps unchanged. Restoring the temporal links restores their actual representation matrices. This argument does not impose an even sector on a single part of a time-spanning invariant word.

With coefficients \(c_j\) in any such exact expansion using the step normalizations above, the original unmasked thermal amplitude is bounded by
\[
 \mathcal B=\sum_j |c_j|\,d_{*,j}^{1/2}\prod_i C_{ij}.
\]
The sum for the high-label tail inserts an additional factor no larger than \(m_j e^{-D/16}\) per term with \(m_j\) marked steps. The fixed selected SectionData has finite slot-polynomial realizations by its existing certificate, and its terminal readout is linear, so this gives a **finite-regulator conditional upper estimate for the literal packet** with its exact normalizations carried in \(\mathcal B\), not an asserted uniform bound on that budget. In particular the \(a^{-4}\) cylinder factor is real: it cannot be dropped, and termwise absolute estimates can lose the cancellations that compensate it. A useful application needs either an independent uniformly priced expansion or a bound on the full signed sum that avoids paying those absolute coefficients. The argument has not established either.

## 6. What advanced and what remains unpaid

The actual magnetically dressed link marginal and the full one-seam angular-source norm have been priced in the original interacting law, including all common thermal energies. The estimate survives arbitrary refinement for a fixed normalized finite one-seam polynomial with bounded coefficients, on any declared physical volume and clock admitting that representation. For bounded-order factorized words the norm survives arbitrarily adjacent genuine marked steps, and the earlier spatial face moment permits certain normalized magnetic endpoint factors, and the exact charged trace comparison retains transported open color for explicitly factored words. It also shows why bounding a relative marked operator by an absolute path supremum is the wrong mechanism. This is not an estimate for a guessed complete stress trace. The [pinned cylinder and Based push](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L76-L111) apply the exact terminal inverse, physical normalization and full selected section, which still may have configuration-dependent transport coefficients, spatial insertions, and several time slices. No claim that its full normalization is the \(\beta^{m/2}\) used here follows from the finite section certificates. Nor can one take a quotient by the exterior or remove low electric labels from the physical spectral problem.

Next test the full fixed section for an exact finite factorization with the correct intermediate Gauss channels and a uniform bound on the sum of physically normalized terminal coefficients (or an actual-law replacement bound). Then bind the complete selected source and bound its **retained** normalized positive near-degenerate physical contribution, including exterior means. At a transition \(\omega\) of order \(1/\mathcal T\) the four-mode weight is still order \(\mathcal T^7\). Uniform unweighted source size, or a proof that all such transitions lie below every label cutoff, does not yield the missing moment. Exponential label tails are compatible with a massless comparator, with logarithmically soft or hidden physical states, and with broad neutral coherent curvature. Signed angular products, perimeter attenuation, and rare-event relative amplification do not authorize any rescaling of the complete scalar. There is no inverse-\(5/2\) moment, physical threshold, common gap, priority, manuscript change or release claim. The [separate symbolic, group-quadrature and interacting-square numerical fixture](verify-wilson-dressed-electric-seam.py) checks the radial and angular identities, original padded thermal and adjacent word bounds in an interacting square, and the independent charged trace comparison in exact finite non-Abelian arithmetic. It does not certify the full selected section's price; separate proof referee and external review are still pending.
