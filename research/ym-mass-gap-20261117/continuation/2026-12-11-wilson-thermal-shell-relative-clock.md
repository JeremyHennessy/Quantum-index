# Quadratic near-null leakage under a finite Wilson magnetic comparison

December 11, 2026 UTC · Track A D1/C · base e1838893e99d036ffd48cb9732835c9484c32ef9.

**Result.** A finite relative magnetic change of the actual compact Wilson transfer permits a positive near-null shell comparison at the original period, without any uniform global heat-trace bound. First compare the genuine signed, physically normalized *marked packets* in normalized Schatten norms, then compare the square roots of the positive spectral readouts. Under a relative physical-clock bound \(w\), the amplification cost in shell mass is **quadratic** in \(w/\delta\), not linear. This covers arbitrarily high common thermal energies without individually deleting them. The cost is sharp under these hypotheses, and small *absolute* transfer error fails even when original normalized source norms and partition traces are bounded. This is a comparison theorem; the original Wilson shell is not bounded unless a qualified comparison law and the true source error are paid.

## 1. Actual Wilson midpoint comparison and a bounded log-clock difference

At one fixed compact isotropic regulator geometry, write the positive physical Wilson site transfer as \(T=R^*R\) and its equivalent kinetic midpoint transfer as \(A=RR^*\). See [Lüscher's transfer construction](https://bib-pubdb1.desy.de/record/396349) and the [literal site-mark comparison](2026-12-11-native-site-compressed-regular-magnetic.md). Use the same mesh \(a\), physical period \(B=Na\), translations and Gauss constraints throughout. A bounded real gauge-invariant spatial Wilson action change \(W\) at each slice gives the actual perturbed operator
\[
 A'=R e^{W} R^*,\qquad e^{m}A\le A'\le e^{M}A,
 \quad m\le W\le M.
\]
This is not an additive transfer error in absolute operator norm. The argument is also valid on a common fixed retained support if both actual compressed positive operators and the included mark comparisons have already been identified there. We do not compare unrelated supports or change the temporal kinetic action. To use one momentum-resolved comparison require W translation invariant; a local noninvariant seam only gives a general frequency comparison, not the fixed momentum test below.

Write \(H=-(1/a)\log A\), \(H'=-(1/a)\log A'\). They may be unbounded above. The monotone logarithm, first on \(A+\varepsilon,A'+\varepsilon\), gives in the limit
\[
 H-M/a\le H'\le H-m/a.
\]
For precision, apply the logarithm to \(e^m A+\varepsilon\le A'+\varepsilon\le e^M A+\varepsilon\). Each negative log shifted by a fixed lower bound increases to its corresponding quadratic form; the two inequalities imply equal closed form domains, and their form difference extends to a bounded self-adjoint operator by polarization. This does not assume uniform invertibility of A or a gap. Adding a scalar shell-independent energy shift, center the comparison to obtain \(w=\|H'-H\|\le(M-m)/(2a)\). Any such scalar shift must also rescale its complete marked operator by the matching block length; normalized observations below are exactly invariant under that corresponding rescaling.

More generally the next estimates hold for any two compared physical Hamiltonians on the same Hilbert space with bounded difference \(w\), compact heat at the stated B, and the required marked norms. The trace-class heat condition is at the **one actual period** in each separate law. No cutoff-uniform upper bound on either partition trace is assumed.

## 2. A common Hilbert–Schmidt packet with exact same-period source norms

At positive unmarked durations \(L,R_0\) and the actual marked-block duration \(c>0\), let \(L+c+R_0=B/2\). Use \(M_H\) for the complete signed site mark transported to this physical representation via the exact polar map (or use a common site representation if comparison of \(H,H'\) is justified there). Do not replace it by a plaquette pressure derivative or keep it fixed across different actions without proving that equality. Set
\[
 Z_H=\operatorname{Tr}e^{-BH},\quad K_H=H+B^{-1}\log Z_H,\quad
 Q_H(s)=e^{-sK_H},\quad b_H=Z_H^{-c/B}M_H,\quad
 z_H=Q_H(L)b_H Q_H(R_0).
\]
Thus \(z_H=Z_H^{-1/2} e^{-LH} M_H e^{-R_0H}\) exactly. Write \(S=\max(\|b_H\|_{B/c},\|b_{H'}\|_{B/c})\) and \(d=\|b_{H'}-b_H\|_{B/c}\), with Schatten norms. For \(c=B/4\) these are normalized \(S_4\) marked-block norms, obtainable if the corresponding separated four-copy source budget has been paid. No coincident \(\|M_H\|_\infty\) enters. The source difference \(d\) is an independent obligation, includes its actual normalization and both coordinate realizations, and is **not** assumed paid by order of unmarked transfers.

Minimax for a bounded Hamiltonian change gives \(|\log Z_{H'}-\log Z_H|\le B w\), so \(K_{H'}-K_H\) has norm at most \(2w\). For \(0<s<B\), \(\|Q_H(s)\|_{B/s}=1\) in each law separately. Use the bounded-perturbation Duhamel formula
\[
 Q_{H'}(s)-Q_H(s)
 =-\int_0^s e^{-(s-r)K_{H'}} (K_{H'}-K_H)e^{-rK_H}\,dr .
\]
Schatten Hölder with indices \(B/(s-r)\) and \(B/r\) bounds its \(S_{B/s}\) norm by \(2s w\). One can first integrate on a closed interior time interval and then take the endpoints: the clipped endpoint intervals have norm bounded by their length times \(2w\), and the bounded semigroup Duhamel identity identifies the well-defined Schatten integral. It uses no small s moment of a stand-alone partition. The noncommuting factors have not been reordered. A three-factor telescoping product therefore gives
\[
 \|z_H\|_2,\;\|z_{H'}\|_2\le S,\qquad
 \|z_{H'}-z_H\|_2
 \le d+2(L+R_0)w\,S .
\tag{1}
\]
This is a norm on a single genuinely normalized marked packet, retaining all common hot spectator energy. Gains from canceling extensive spectator factors are not obtained by replacing the normalization with a vacuum trace.

## 3. Modulus for positive forward annular shells with a quadratic leakage debit

On the Hilbert space of Hilbert–Schmidt operators let \(\mathcal D_H X=XH-HX\), the self-adjoint generator of \(X\mapsto e^{-itH}Xe^{itH}\). Its eigenvalue on \(X_{ij}\) is \(E_j-E_i\). Bounded Hamiltonian changes give a bounded difference between the two generators of norm at most \(2w\), with their common domain; this also follows directly by differentiating the bounded-perturbation interaction picture. Shared translations decompose this space into fixed momentum-transfer sectors, permitting a common center \(q=|p|\) in a fixed annulus \(0<q_0\le q\le q_1\). A fixed \(\sqrt{\chi(p)}\) with \(0\le\chi\le1\) can be included in the filtering operator. Allow \(g\in C_c^\infty((0,\infty))\) real, \(0\le g\le1\), equal to one on the compact positive interval to be measured. Define
\[
 J_H(\delta)=\left\|\,g((\mathcal D_H-|p|)/\delta)\sqrt{\chi(p)}\, z_H\,\right\|_2^2.
\]
This is a positive readout of the actual signed mark, including its interference before squaring. It has no exact-null or zero-frequency term, and does not need the reverse image to cancel a signed estimate. On the specified nonzero annulus this forward frequency band corresponds to a squared-mass band of comparable width, since \(\omega^2-q^2=(\omega-q)(\omega+q)\) and \(\omega+q\) is bounded above and below there. For the usual forward anchoring with all unused time on the left, the packet weights differ on this band only by \(e^{-2R_0(E_j-E_i)}\). Choose the genuine right guard \(R_0\) physically bounded if the original period is later grown; then that factor is bounded above and below. This is an exact spectral comparison; use the existing separately qualified Euclidean positive-window construction to access these gates from periodic correlators. They are not new data from a vacuum substitute.

Let \(C_g=(2\pi)^{-1}\int |t\widehat g(t)|\,dt<\infty\), under the usual inverse-Fourier convention. Duhamel for the genuine real-time unitaries bounds the norm difference of the two g filters by \(2C_g w/\delta\), uniformly in the shift \(|p|\) on all sectors. This is the Fourier first-moment operator-Lipschitz estimate (for the wider theory see [Peller](https://arxiv.org/abs/1509.02803)); no hard-projector Lipschitz claim. Use the norm triangle inequality before squaring:
\[
 \big|\sqrt{J_{H'}(\delta)}-\sqrt{J_H(\delta)}\big|
 \le d + 2 S\,w\left(L+R_0+C_g/\delta\right) =:\epsilon .
\tag{2}
\]
In particular \(J_{H'}\le(1+\eta)J_H+(1+\eta^{-1})\epsilon^2\) for any fixed \(\eta>0\). The loss is quadratic in the small relative perturbation when the reference shell is empty, or once its readout has been independently paid.

In the [positive native energy-density route](2026-12-10-native-positive-energy-density-shell.md) a bound \(O(\delta^{1/2+\alpha})\) for the **positive annular energy-density weight in the assessed Lorentz-covariant limit** suffices for the trace inverse-5/2 target. A useful finite comparison criterion is accordingly \(J_H=O(\delta^{1/2+\alpha})\) and \(\epsilon=O(\delta^{1/4+\alpha/2})\), with the same positive enlarged shell, source and declared limit order. With bounded S and \(B=O(\delta^{-1})\), this asks for \(w=O(\delta^{5/4+\alpha/2})\) and the stated actual source difference; for longer cooling the \(Bw\) term must also be paid. Alternatively compare at every fixed \(\delta\) before taking the ordered limit, provided the errors vanish in that order. This computation supplies no comparator or rates for the full magnetic Wilson action by itself. In particular a generic change of \(O(1)\) per step, a new medium, or an unchanged local mark in a different polar chart is not covered at small \(\delta\).

## 4. Sharpness and the high-common-energy falsifier

**Noncommuting exact angle.** In a four-level physical-frequency comparator choose a vacuum, an initial level \(E_0>0\), and two upper levels \(E_0+q+1.5\delta,E_0+q+4\delta\) in the same final momentum. Use a bounded hopping source between the initial level and the *outer* upper level, with the same chronological block \(M=e^{-cH/2}Xe^{-cH/2}\) at each law. Rotate the two upper eigenvectors by \(\theta\) but keep their eigenvalues. Original shell weight is zero if g selects the inner level but not the outer; new shell weight is exactly its fixed positive thermal factor times \(\sin^2\theta\). Here \(w=2.5\delta|\sin\theta|\), with the original spectrum and both partition functions identical. Thus replacing \((w/\delta)^2\) by \(o((w/\delta)^2)\) uniformly would be false. This small finite example is not asserted to be a Wilson cell.

**Absolute transfer closeness fails on hot states with large degeneracy.** Fix the physical period B and a fixed q and set mesh time unit \(a=1\) for the example. Besides the vacuum, take \(\lfloor e^{BE}\rfloor\) pairs with energies \((E,E+q+1.5\delta)\), compared with \((E,E+q+4\delta)\). Give all transitions the same allowed momentum q. The bounded source exchanges each pair and annihilates the vacuum, again with the above genuine time-padded mark. The absolute transfer difference is at most \(2.5\delta e^{-E}\); both partition traces and the normalized \(S_{B/c}\) mark budgets stay bounded. However the original positive shell weight is asymptotic to
\[
 \frac{e^{-(2R_0+c)(q+1.5\delta)}}{2+e^{-B(q+1.5\delta)}}>0
\]
as \(E\to\infty\), and the comparison shell has zero weight. Indeed the degeneracy exactly compensates the common initial Boltzmann factor \(e^{-BE}\). The shell weight remains nonvanishing on any \(\delta\to0\) sequence using these pairs. The energy difference between laws is still of order \(\delta\), not \(o(\delta)\) as the correct comparison would need. No bounded absolute transfer error, vacuum gap, positivity of either transfer or small change of total normalization rescues the wrongly normalized inference. Conversely, tensoring an arbitrary uncoupled spectator with a factorized local mark and zero momentum transfer there leaves the exact normalized readout unchanged; it must not be excluded by demanding a uniformly small *global* heat trace.

A suitable gapless comparator satisfies the same functional comparison, so this does not independently establish mass generation. The native normalized \(d\), an actual interacting reference near-null shell, and any full-strength comparison controlling both terms remain missing. The inverse-5/2 moment, unchanged exterior means, null exclusion and common threshold remain open.

[Verification](verify-wilson-thermal-shell-relative-clock.mjs) checks 480 noncommuting positive sandwiches, 5,760 normalized Schatten heat differences, 20 exact rotation-leakage cases and 18 common-high-energy compensated cases. These are finite-matrix controls, not simulations or an external mathematical referee.
