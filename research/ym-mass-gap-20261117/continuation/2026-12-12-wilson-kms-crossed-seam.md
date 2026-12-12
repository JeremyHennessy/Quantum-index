# A same-period KMS identity removes the hot energy cutoff from the Wilson clock locality test

December 12, 2026 UTC · Track A C/D1 · base d15c142d054d225a1c44aebb56b5d550ef48cfde · research only.

**Result.** At the actual original Wilson period, for a bounded signed instantaneous slice mark, the seam-clock contraction is exactly an integral of **two local real-time commutators with the source**. The separate commutators with thermal heat cancel. The kernels have only logarithmic short-guard cost, include the full zero-Bohr block, and need no cutoff on either endpoint's absolute energy. In the connected compact SU(2) temporal Hamiltonian limit this proves a spectator-free clock bound for a spatially averaged magnetic seam tilt and a normalized Fourier mode, including all hot near-degenerate pairs. The cutoff-free identity itself is exact for the original finite Wilson transfer. A cyclic extension treats literal time-spanning words of bounded slice insertions. No isotropic real-time locality estimate, bound for the full mixed electric–magnetic native stress, or absolute infrared decay is proved.

## 1. Actual period, positions, and the crossed pairing

At a finite compact spatial Wilson regulator let \(H\) be the physical logarithm of the actual positive transfer, in the units of [Lüscher's transfer](https://bib-pubdb1.desy.de/record/396349), and \(Q_t=e^{-tH}\). A common scalar shift is harmless. Use the true period \(B=4\tau\), \(Z=\operatorname{Tr}_{\rm ph}Q_B\), and actual positive blank durations \(s,r>0\) with \(s+r=B/2=:S\). For two bounded signed marks \(F_i\) at a single physical site slice, write \(Y_i=Z^{-1/2}Q_s F_i Q_r\). A mark at an interior genuine slice of a finite cell is included by absorbing its already-present adjacent blank transfer into \(s,r\). No guard is moved to establish the identity. \(F_i\) can be non-self-adjoint (for example a complex spatial Fourier component), and in the clock calculation both will be true real-time translates of the same signed \(F\). The proof works for bounded operators on the physical space, but locality will be used only for operators with an actual local lift to the link tensor space.

For bounded \(W\) in the seam coordinates, let
\[
 {\cal C}(W;F_1,F_2)=\langle Y_1,[W,Y_2]\rangle_2
 =Z^{-1}\operatorname{Tr} W
  \big(Q_s F_2 Q_{2r}F_1^* Q_s-Q_r F_1^*Q_{2s}F_2 Q_r\big),     \tag{1}
\]
with \(\langle X,Y\rangle_2=\operatorname{Tr}X^*Y\). This is the **crossed** term in the [exact Wilson seam derivative](2026-12-11-wilson-seam-response-spectator.md), not a norm of two independent ends. It is not legitimate to bound both terms separately and then infer spatial locality. Let \(\alpha_v(W)=e^{ivH}W e^{-ivH}\) and define genuine normalized traces
\[
 \begin{split}
 L_1(v)&=Z^{-1}\operatorname{Tr}[\alpha_v(W),F_1^*]\,Q_{2s}F_2Q_{2r},\\
 L_2(v)&=Z^{-1}\operatorname{Tr}[\alpha_v(W),F_2]\,Q_{2r}F_1^*Q_{2s}.
 \end{split}
\]
The heat gaps in these expressions still sum to \(B\), not a shorter or fitted reference period.

## 2. Exact KMS cancellation before any spectral cutoff

Put \(b=(s-r)/2\) and
\[
 k_b(v)=\frac{1}{2S}\operatorname{sech}\!\left(\frac{\pi(v+i b)}{S}\right).
\]
The following is an exact finite-period source identity:
\[
 \boxed{\qquad {\cal C}(W;F_1,F_2)
    =\int_{\mathbb R}\big(k_b(v)L_2(v)-k_{-b}(v)L_1(v)\big)\,dv .\qquad}       \tag{2}
\]
The kernels need not be real: this is a signed pairing. No probabilistic positivity of the Fourier multipliers is assumed. For comparison with general original-period cyclic KMS identities, see [Haehl, Loganayagam, Narayan, Nizami and Rangamani, §2–3](https://arxiv.org/abs/1706.08956); the present paired midpoint calculation uses the two actual blank gaps.

To see the cancellation, isolate a seam matrix entry \(W_\omega\) with \(\alpha_t(W_\omega)=e^{it\omega}W_\omega\) so \(W_\omega Q_t=e^{t\omega}Q_tW_\omega\). Denote the individual midpoint traces in (1) by \(C_s,C_r\) for this entry, and write \(A=e^{s\omega},D=e^{r\omega}\). Moving the actual heat across this entry gives exactly
\[
 L_1=D^{-1}C_r-A C_s,\qquad L_2=A^{-1}C_s-D C_r.
\]
Multiply and combine **without dividing by a frequency**:
\[
 C_s-C_r=\frac{A L_2-D L_1}{1+AD}.                              \tag{3}
\]
This keeps equal energies, including degenerate blocks. The two multipliers are \(e^{\pm b\omega}/(2\cosh(S\omega/2))\). With \(m(\omega)=\int e^{iv\omega}k(v)\,dv\), the real \(\operatorname{sech}\) transform gives \(k_0\); shifting its inverse Fourier argument within the pole-free strip \(|b|<S/2\) gives \(k_{\pm b}\). Equivalently the transform follows from the scalar beta integral after \(e^{S\omega}=u\). At \(\omega=0\) (3) has the two weights \(1/2\) and requires no plateau subtraction.

For the actual compact transfer, one may prove (2) on finite spectral projections containing entire desired eigenspaces, compressing all bounded marks. As the projections tend strongly to identity, traces converge by Schatten Hölder and strong convergence against the fixed positive heats; the two traces in (1) also have exactly \(B\) total heat. On the right use \( |L_i(v)|\le 2\|W\|\|F_1\|\|F_2\|\), uniform for the unnormalized-numerator/\(Z\) conventions, and the integrable kernels below. Then pass by dominated convergence and restore the entire physical Hilbert space. No tail claim about the discarded entries is used to take the limit.

### Actual cost of a short guard

Let \(d=\min(s,r)\), \(c=\cos(\pi b/S)=\sin(\pi d/S)>0\). The exact modulus is
\[
 |k_{\pm b}(v)|=
 [2S\sqrt{\sinh^2(\pi v/S)+c^2}]^{-1}.
\]
Using \(\sinh x\ge x\) on \(0<x<1\) and \(\sinh x\ge(1-e^{-2})e^x/2\) for \(x\ge1\) gives
\[
 \|k_{\pm b}\|_1\le C[1+\log(S/d)],\qquad
 \int |v|^j |k_{\pm b}(v)|\,dv\le C_j S^j\quad(j>0).              \tag{4}
\]
For \(U\ge S/\pi\) the mass outside \([-U,U]\) is bounded by \(C e^{-\pi U/S}\). The zeroth absolute kernel norm really can grow logarithmically: integrate \(c<x<1\) using \(\sinh x\le2x\). Formula (2) is not extended to a zero guard by an unproved limiting absolute bound.

The useful weighted version preserves one original separated source norm. For example,
\[
 |L_1(v)|\le\|Y_2\|_2\,Z^{-1/2}
       \|Q_r[\alpha_v(W),F_1^*]Q_s\|_2
   \le \|Y_2\|_2\,\|[\alpha_v(W),F_1^*]\|.
                                                                    \tag{5}
\]
Use \(Q_r[\cdots]Q_s\) and \(Q_sF_2Q_r\) inside the same signed trace for the first inequality and exact heat allocation \(r+s=B/2\) for the second. For \(L_2\) exchange orientations. The first inequality is an available source-weighted target even if the raw commutator norm estimate is too strong. No coincident square of the source, conditional Gibbs rarity or extensive source-free heat factor is introduced.

### Exact extension to a time-spanning word of slice insertions

The same cancellation uses only that the two seam probe slots are separated by a half period. It extends to any **literal bounded site word**, not only one instantaneous mark. List all insertions \(G_i\) along the full thermal circle at actual times \(0<t_i<B\), distinct and away from the two probe slots \(0,S\); adjacent same-time insertions may be grouped. Keep its exact original heat gaps (sum \(B\)) and let \(C(t;\omega)\) be the normalized trace of the cyclic word with \(W_\omega\) inserted at the slot \(t\). Define \(L_i(v)\) as the trace of the same word with \(G_i\) replaced by \([\alpha_v(W),G_i]\), but with no other insertion of \(W\). From the trace, moving the probe past blank heat of length \(\ell\) multiplies \(C\) by \(e^{-\ell\omega}\), and crossing \(G_i\) changes \(C(t_i^-)\) to \(C(t_i^-)-L_i(0;\omega)\). In a half-period:
\[
 C(S)=q C(0)-\sum_{t_i<S}e^{-(S-t_i)\omega}L_i(0;\omega),\qquad
 C(0)=q C(S)-\sum_{t_i>S}e^{-(B-t_i)\omega}L_i(0;\omega),
 \quad q=e^{-S\omega}.
\]
Subtract, divide by \(1+q\), and invert Fourier. If \(u_i=t_i\) in the first half and \(u_i=t_i-S\) in the second, the resulting formula is
\[
 C(0)-C(S)=
 \sum_i \epsilon_i\int_{\mathbb R}
    k_{u_i-S/2}(v)L_i(v)\,dv,\qquad
 \epsilon_i=1\ (t_i<S),\quad \epsilon_i=-1\ (t_i>S).
\]
Each guard is the true distance of that insertion to its nearest probe slot. The proof includes every full zero-frequency block and only uses finite spectral compression plus the same trace-ideal limit for bounded \(G_i\). For two adjoining half packets, \(|L_i(v)|\) is bounded by the original other packet's Hilbert–Schmidt norm times the original changed packet's norm with that single source occurrence replaced by its commutator. No overlap between the two physical half packets is required. The triangle estimate does **not** automatically preserve the cancellation of a large signed sum of words; for a normalized sum keep its linear combinations in the corresponding original trace. A time-link kinetic insertion is not admitted as a bounded slice multiplier merely because it occurs in the original lattice action.

## 3. Clock at the unmodified physical Wilson law, all common energies

Use the true four homologous seam variation \(T_\theta=Q_{\tau/2} e^{\theta W} Q_{\tau/2}\) at \(\theta=0\), not an additive model perturbation of \(H\). At this point \(U_0=I\) in its polar seam coordinates. The [exact physical log derivative](2026-12-12-wilson-microscopic-source-clock.md) gives
\[
 \dot H= -\tau^{-1}\int_{\mathbb R}\frac{\pi}{2\cosh^2(\pi u)}
                       \alpha_{\tau u}(W)\,du
\]
up to the harmless choice of orientation \(u\mapsto-u\). Scalar thermal shifts drop from \(\dot{\mathscr D}\) for \(\mathscr D=R_H-L_H\). Write the original test \(J=\langle Y,g((\mathscr D-\omega_*)/\delta)Y\rangle_2\) for \(\delta>0\), a real smooth compactly supported nonnegative \(g\), and the literal \(Y=Z^{-1/2}Q_s F Q_r\). Take \(\omega_*\) to be a fixed real center, including \(|p|\) for one exact momentum sector when \(W\) is translation invariant and \(F=F_p\) has definite momentum.

In the derivative with \(Y\) held fixed, Fourier Duhamel expresses the integrand as (1) with \(W\) changed to \(\alpha_{\tau u}(W)\) and \(F_1,F_2\) two real translates of \(F\). Specifically \(e^{it\mathscr D}\) acts by \(F\mapsto\alpha_{-t}(F)\); for total physical real duration \(t\) both shifts have magnitude at most \(|t|\), since the Duhamel integration is over the interval from \(0\) to \(t\). Negative \(t\) only changes orientation. The \(e^{-it\omega_*}\) phase is harmless. Thus (2) converts the entire clock term, *including every hot common energy*, to two true real-time commutators. It is not necessary to **take** a hot projector, which could itself destroy locality. Nothing in this step bounds the distinct derivative of the normalized marked anchor under the same variation; a surviving thermal covariance may live there.

## 4. Actual connected application and quantified volume/clock dependence

There is a real locality input in the time-refined Wilson limit at fixed spatial mesh, not just in a disconnected model. Use
\(H_{\rm KS}=\sum_e C_e/(2\kappa)-\sum_p \gamma_p\operatorname{ReTr}(U_p)/2\)
on the full compact link tensor space, followed by restriction of gauge-invariant operators to the physical subspace. Finite \(\sup_p|\gamma_p|\) may be nonzero and the plaquette network connected. This is the [Kogut–Susskind Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395) of the qualified [actual temporal Wilson limit](2026-12-09-wilson-four-mode-real-time-locality.md). The one-link electric terms may be unbounded, but their interaction-picture evolutions preserve single-link supports, and the finite-range plaquette interactions are bounded. The usual short-range [Nachtergaele–Sims bound for unbounded on-site terms](https://arxiv.org/abs/1410.8174) applies on the link tensor space (equivalently use the linked path estimate in the cited Wilson four-mode work); restricting an invariant commutator cannot increase its operator norm. This makes no locality assertion about \(-a^{-1}\log T\) at the finite isotropic steps.

Let \(V\) count spatial sites on the periodic cubic lattice; \(|{\cal P}|\asymp V\). Let \(W=|{\cal P}|^{-1}\sum_{p\in{\cal P}}W_p\), \(W_p\) gauge-invariant plaquette products with real self-adjoint \(W_p\) and \(\|W_p\|\le w\). Let \(F_x\) be translates of one supported bounded signed mark \(F_0\) in \(|X|\) link variables. Use the usual normalized Fourier source \(F=F_p=V^{-1/2}\sum_x e^{ip\cdot x}F_x\) at one lattice momentum (for definite momentum choose translation-invariant seam coefficients).
The commutator bound for each face, combined with the trivial \(2w\|F_0\|\) bound, has the form
\(\|[\alpha_\eta(W_p),F_x]\|\le Cw\|F_0\|\sum_{y\in X+x}\min(1,e^{-\mu\,\mathrm{dist}(p,y)+v_0|\eta|})\).
Summing over faces costs \(C|X|(1+v|\eta|)^3\) for a fixed mesh; split into a ball of radius \(2v_0|\eta|/\mu+1\) and an exponentially summable exterior. The periodic ball count is bounded by the lattice ball count. Together the two normalized sums give
\[
 \|[\alpha_\eta(W),\alpha_\zeta(F_p)]\|
 \le C w\|F_0\|\, |X|\,V^{-1/2}(1+v|\eta-\zeta|)^3 .            \tag{6}
\]
If \(F\) is just one local \(F_x\), the factor is \(V^{-1}\) instead. No global \(\|F_p\|\) is used for the other source factor in (5).

Combining (2), (4)–(6), the integrable logistic distribution, and \(\int (1+|t|)^4|\widehat g(t)|\,dt<\infty\) gives the bound
\[
 \boxed{\displaystyle
  |\partial_\theta J|_{\rm clock,\ \theta=0}
   \ \le\ \frac{C_g\, w\|F_0\|\, |X|\,\|Y\|_2}{\sqrt V\ \tau\delta}
       [1+\log(B/d)]\,[1+v(B+\delta^{-1})]^3 .\ }                \tag{7}
\]
Here \(\|\cdot\|\) on \(F_0\) is the local operator norm, while \(\|Y\|_2\) is the actual normalized positive two-source anchor of the complete Fourier mark. Constants depend on the fixed spatial metric/range, coupling bound and chosen filter, not the volume or absolute Gibbs energies. For clarity about the powers, at a real Fourier argument \(t/\delta\) the combined time in (6) is bounded by \(|t|/\delta+\tau|u|+|v'|\), where \(v'\) is the KMS integration variable. Cubic expansion, (4) and the logistic moments bound the integrations by the displayed polynomial, and the real-time Duhamel interval contributes \(|t|/\delta\) and the log-clock prefactor \(\tau^{-1}\). This is a genuine interacting volume estimate at fixed period and filter if the original separated source norm is bounded. For \(\delta\asymp\tau^{-1}\) and increasing \(B\), the declared joint bound must be paid; volume-first behavior does not justify a different limit. A full continuum scalar may not have a bounded local single-slice norm or the single-slice form at all. Equation (5), not substitution of a bare magnetic mark, is the appropriate source-weighted target then.

## 5. Falsification and limits

- **Exactly disconnected compact Wilson spectator.** If the changed \(W\) and the source lie in disjoint interacting components, both true local commutators in (2) vanish on every real-time argument. This remains true if the global energy moves above any previous absolute cutoff because of many gapped spectator copies. Equation (7) also works for a connected finite-range Hamiltonian, without deleting any interacting plaquette during the comparison. It accounts for the interactions through actual real-time propagation, not subtraction of the spectator partition by assumption.
- **Real thermal reweighting remains.** In conserved blocks with block-dependent seam prices the crossed clock can vanish, while the normalized source is reweighted (the existing two-block control). Common exterior means and neutral propagation cannot be discarded. A massless Maxwell/log-soft sector or a hidden low-energy sector can be unchanged by the perturbation and still invalidate a gap claim. The mechanism produces no absolute small-frequency mass bound.
- **Rare marks and coherent sources.** The prior rare-site seam and guard counterexample uses overlapping source/seam support and an increasing raw coincident norm; (7) offers no small bound for that case. The exact identity only prices actual commutators, and a divergent normalized or local source factor is charged. No bare loop perimeter factor, magnetic sign truncation, or typical-field replacement has been assumed.
- **Precise unresolved bridge.** For the **actual time-spanning native signed stress**, prove a representation with the same period and source-weighted versions of the commutators in (5), including time-link insertions and any momentum preprocessing. Establish true real-time locality or crossed decay for the isotropic physical Wilson logarithm, not the auxiliary factor or Hamiltonian limit alone. At \(\theta\ne0\), the same KMS algebra applies to that changed law for a genuine slice word and its exact polar seam multiplier, but no locality of either changed object is asserted. Separately pay the original marked-anchor covariance and the absolute timelike response. The inverse-5/2 moment, null exclusion, dense-family threshold and continuum construction are still open.

[Reproduction](verify-wilson-kms-crossed-seam.mjs): 7,425 exact rational matrix-entry identities including 2,805 zero-frequency rows, an additional 1,440 multi-insertion identities, 81 independent complex Fourier integrals, and 45 kernel moment/guard checks. The bounds on the interacting Hamiltonian use the cited analytic locality theorem, not a finite-lattice simulation. No external review or priority claim.
