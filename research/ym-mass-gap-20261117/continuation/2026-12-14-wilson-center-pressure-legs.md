# Actual Wilson center pressure: far intermediate energies can be bounded, not discarded

December 14, 2026 UTC · Track A C/D1 · exact base 98e134853d388c51e29afa5055d82aa64c5f6960. Ordered-time compact SU(2) on the unchanged finite spatial lattice. The upper estimate holds at **fixed interaction**, every original Gibbs period and arbitrary common physical energies, without the previous hot-electric assumption. The explicit countertest uses the actual homogeneous open two-square graph (fixed small nonzero magnetic/electric ratio); it is not the periodic four-dimensional continuum.

**Result.** The magnetic part of the literal signed Wilson cell is an exact sum of local changes of the Hamiltonian under a center flip. Its high *intermediate* energy excursions can be paid without a kinetic cutoff or an elliptic heat moment: their momentum-averaged squared original-period contribution is \(O(g^4/R^2)\) for excursion distance \(R\). However, discarding the entire exterior of the selected low-frequency cluster fails. On a genuinely interacting two-square physical transition the complete leading order-\(\Delta(g/\Delta)^4\) source comes from opposite Bohr legs outside the cluster. The contribution retained inside the cluster is only order-\(\Delta(g/\Delta)^8\) for that line. Thus bounding the far tail is not a proof that the remaining source cancels.

## 1. Actual center action gives the unchanged signed magnetic source

Work on the full invariant Hilbert space of the [ordered compact Wilson Hamiltonian](2026-12-12-wilson-opposite-edge-thermal-current.md#1-exact-original-setting-divergence)
\[
 H=\Delta\sum_e C_e+g\sum_p W_p,\qquad
 W_p=1-w_p,\qquad w_p=\tfrac12\operatorname{tr}U_p .
\]
Use the original period \(B>0\), \(Z=\operatorname{Tr}_{\rm G}e^{-BH}\). At one spatial link \(e\), let \(J_e\) be the unitary involution multiplying the configuration argument \(U_e\) by \(-1\). Since it is central, it commutes with Gauss transformations and with every kinetic Casimir, and maps the Hamiltonian graph domain to itself. On a nonaliasing cubic lattice each incident plaquette contains \(e\) once, so the exact bounded **center pressure** is
\[
 D_e=J_eHJ_e-H=2g\sum_{p\ni e}w_p,\qquad
 [H,J_e]=-D_eJ_e,\quad \|[H,J_e]\|=\|D_e\|\le 8g.                   \tag{1}
\]
This does not assert a local center flip is a symmetry: the magnetic term is exactly what fails to commute.

For an arbitrary real source profile \(f\), use the literal endpoint and corner averages \(a_e^f=(f_x+f_y)/2\), \(b_p^f=\frac14\sum_{x\in p}f_x\). Set \(Q_f=\Delta\sum_e a_e^f C_e+g\sum_p b_p^f W_p\) and \(S_f=Q_f-2g\sum_p b_p^f W_p\). The four edge averages on a face sum to four times its corner average. Hence
\[
 S_f=Q_f-2g\sum_p b_p^f I+\tfrac14\sum_e a_e^fD_e
     =Q_f-2g\sum_p b_p^f I+\sum_x f_x\,\mathcal D_x,\qquad
 \mathcal D_x=\tfrac18\sum_{e\ni x}D_e.                              \tag{2}
\]
The identity is on the original source, not a cutoff or a replacement magnetic operator. At strictly positive frequency and constant \(f\), the \(Q_f\) part is a scalar multiple of \(H\) and drops out exactly; at nonzero momentum it remains part of the source. For the open two-square graph both faces meet \(e\), so for the unweighted rest source the *entire* strict-positive matrix element is \(D_e\), not a site-projected insertion.

## 2. Three intermediate bands, including the subtracted conserved energy

For any bounded energy interval \(I\) of width \(w\), let \(P=1_I(H)\), \(Q=1-P\), \(K=PHP\), \(E_c\) its interval midpoint, \(J=J_e\), \(B_0=PJP\), \(L=QJP\). With \(\{,\}\) the anticommutator, \(B_0^2+L^*L=P\), so
\[
 P D_e P
 =-\tfrac12[B_0,[B_0,K]]
 +L^*(H_Q-E_c)L-\tfrac12\{K-E_c,L^*L\}.                            \tag{3}
\]
All operators in the bounded blocks are defined: \(J\) preserves \(D(H)\), and spectral windows lie in that domain. The expression is invariant under a common additive energy shift. On true eigenvectors, a given intermediate state \(k\) contributes
\[
       \left(E_k-\frac{E_m+E_n}{2}\right)J_{mk}J_{kn}.               \tag{4}
\]
The two Bohr legs can be individually large with opposite signs. Holding their sum small does not license bounding either as a small external energy.

Writing \(\alpha=\inf_{s\in\mathbb R}\|B_0-sP\|\) and \(\ell=\|L\|\), the inner-\(I\) term of (3) is at most \(w\alpha^2\). This follows by subtracting a scalar from both factors and using \(\|K-E_c\|\le w/2\). The whole \(Q\) term is at most
\[
                 \ell\|Q[H,J]P\|+w\ell^2 :                       \tag{5}
\]
indeed \((H_Q-E_c)L=Q[H,J]P+L(K-E_c)\), and the anticommutator has norm at most \(w\ell^2/2\). A small value of \(\alpha\) alone is insufficient. Form (5) keeps the actual projected commutator, which could be used if a new source-weighted estimate pays it.

Let \(Q_R\subset Q\) be the spectral projection onto intermediates at distance at least \(R>0\) from \(I\), with upper and lower components \(Q_+,Q_-\). Split \(Q\) into \(Q_R\) and the finite-excursion complement. Its two pressure terms in (3) split exactly, with no cross terms, because these projections commute with \(H\). For \(L_+=Q_+JP\) the true Sylvester equation is \(H_{Q_+}L_+-L_+K=Q_+[H,J]P\). With \(a=\sup I\), the semigroup integral
\[
 L_+=\int_0^\infty
   e^{-t(H_{Q_+}-a)}Q_+[H,J]P\,e^{t(K-a)}\,dt
\]
converges in norm to the solution by direct differentiation; its norm is at most \(\|Q_+[H,J]P\|/R\). The lower side follows with both energy signs reversed; this is the classical one-sided Sylvester bound (see [Bhatia–Rosenthal, §III](https://repository.ias.ac.in/2521/1/2521.pdf)). Orthogonality of output ranges gives \(\|Q_R JP\|\le\sqrt{2}\|[H,J]\|/R\). Reapply (5) with \(Q_R\): its weighted contribution obeys
\[
       \|D_{e,\mathrm{far}}(I,R)\|
       \le C\|[H,J]\|^2(1/R+w/R^2)\le C g^2/R
       \quad (R\ge w).                                             \tag{6}
\]
No claim about the sign, or separate ordering of positive and negative paths, is needed. Unlike the generic signed-source leg budget, this particular bound needs no unbounded electric commutator moment: local center covariance removes the kinetic operator in (1). The *remaining* \(Q-Q_R\) term is not small by (6).

## 3. Original-period near-frequency and momentum-averaged application

Fix an external positive frequency window \(0<E_m-E_n\le h\). For each input eigenstate put its energy in the unique half-open interval \([jh,(j+1)h)\). Every output in the window fits in this interval or its successor. In that column use their union \(I_j\) of width \(2h\), and define the far part by (4) with \(\operatorname{dist}(E_k,I_j)\ge R\), \(R\ge2h\). This is a **specified columnwise splitting**, not a claim of one bounded operator obtained by summing arbitrary spectral projections. The upper bound (6) applies to the common external block \(I_j\) before selecting the legitimate entries. If \(h\) is very small no denominator \(1/h\) occurs.

For normalized plane wave \(f_q(x)=N^{-1/2}e^{iqx}\), \(N\) spatial sites, let \(S_{q,\mathrm{far}}\) denote only the far component deleted from the center term of (2); the energy-density term \(Q_{f_q}\) is untouched. Translation of the bin construction is not needed: the bins and spectral cut projections are the same for every site. Parseval then yields the original-period endpoint estimate
\[
 \frac1N\sum_q\sum_{n,m:\,0<E_m-E_n\le h}
  \frac{e^{-BE_n}}{Z}|(S_{q,\mathrm{far}})_{mn}|^2
 \le C\,g^4/R^2 .                                                  \tag{7}
\]
In detail, for a fixed \(n\) and its unique bin, Parseval turns the momentum sum into \(1/N\) times the sum over \(x\) of the true column squared norms of \(\frac18\sum_{e\ni x}D_{e,\mathrm{far}}(I_j,R)\) after the output test. Each local sum is bounded by (6); thermal weights over **all** inputs sum to one. Positive-window midpoint weights are smaller than the endpoint weights and obey the same upper. The \(1/N\) matters: (7) does not give a volume-uniform bound on a single normalized spatially coherent Fourier mode. A common physical source multiplier would be squared on the right. This is a useful high-intermediate-energy budget at any fixed interaction in the declared geometry, not an upper on the complete source or on its correlations after retaining the middle band.

## 4. Fixed nonzero interaction: the deleted shell complement actually carries a soft line

Use the exact [homogeneous two-square parity calculation](2026-12-13-wilson-center-parity-quadratic-frequency.md#2-actual-homogeneous-two-square-realization) with the shared-edge center \(J\), \(x=g/\Delta\), and dimensionless Hamiltonian \(K_0+xU\) (a scalar shift is irrelevant). The actual kinetic shell of eigenvalue 138 consists of \((1,5,4),(3,3,6),(5,1,4)\), all even under \(J\). The reflection-even part has the two genuine vectors \(a_+,b\). Use its actual Riesz shell continued to this small fixed interaction, respecting reflection, and the polar isometry \(\Omega(x)\) from the previous calculation. Same-parity analyticity makes \(\Omega(x)^*J\Omega(x)\) even in \(x\). More explicitly, its opposite-parity part at first order is \(-x R_0 U P\), where \(R_0=Q_0(K_0-138)^{-1}Q_0\) and \(P\) now denotes the original shell in the expanding expression. Since \(J=I-2P^{\rm center}_{-}\) and \(\Omega^*\Omega=I\),
\[
 \Omega^*J\Omega=I-2x^2 W_2+O(x^4),\qquad W_2=P U R_0^2 U P .
\]
Parity eliminates odd powers, and the quadratic formula keeps the exterior of the true untruncated shell. Both \(W_2\) and the leading energy splitting operator \(-P U R_0 U P\) are diagonal in \((a_+,b)\), because no length-two magnetic path connects their exclusive spin labels. The independent squared-resolvent replay gives \(W_{2,a_+}=813782287/27054027000\) and \(W_{2,b}=23729/35685720\), with mirrored \(a,\bar a\) diagonal values equal. The leading split is simple. Consequently the exact reflection-even eigenbasis differs from this polar basis by \(O(x^2)\), so \(J_{ab}=O(x^4)\) **inside that shell** and \(J_{bb}-J_{aa}=O(x^2)\).

For this pair the odd-reflection intermediate cannot contribute (both \(H\) and \(J\) commute with face exchange). Only the two exact even levels are in the retained inner block. Its off-diagonal source contribution (4) is exactly
\[
 (D_{e,\mathrm{inner}})_{ab}
   =\tfrac{\omega}2 J_{ab}(J_{bb}-J_{aa})=O(\Delta x^8),
 \quad |\omega|=\Delta\frac{138758}{1786785} x^2+O(\Delta x^4).
\]
By contrast the original **full** unequal-energy signed source has magnitude
\[
 |(S_{\rm rest})_{ab}|
   =\Delta\frac{31}{220540320\sqrt{210}}x^4+O(\Delta x^6),
\]
from the exact 20 signed four-step paths, including nine negative terms; the exact entry is \(D_{e,ab}\) by (2) specialized to the shared edge. Thus for every sufficiently small **fixed nonzero** \(x\) the leading soft line is a shell-exterior contribution. All its exterior intermediate states are separated from both true external energies by at least \(\Delta/2\), because the original kinetic spectrum is integral and the bounded perturbation is \(O(\Delta x)\); each nonzero two-leg term has opposite Bohr signs. Removing both large legs changes the original line. This is not a fictitious change of normalization or a comparison between different Hamiltonians. The original Gibbs assigns nonzero input weight to the verified finite graph at any finite period, without changing the transition frequency. The counterexample is to the shell-only mechanism, not to a continuum mass gap.

## 5. Falsifiers, verification and next decision

Equation (7) prices truly far paths at fixed interaction; the compact countertest shows why the finite-excursion middle paths cannot just be omitted or bounded by the external Bohr difference. The upper and lower do not conflict: the known line uses a shell complement at the scale of the kinetic unit, not necessarily arbitrarily far \(R\to\infty\) in the same test. The previous [cutoff product obstruction](2026-12-12-wilson-bohr-leg-filter-obstruction.md) used different bounded-factor observables and high inputs; the present countertest is the literal signed rest source through center pressure. The [hot signed lower](2026-12-14-wilson-hot-positive-stress-band.md) is a distinct volume-uniform positive window result in a changing kinetic regime, not invoked to prove this fixed-coupling upper.

A decoupled logarithmically soft or hidden-state factor leaves the center commutator identities and local far debit intact, and thermal common energies or zero modes were not screened. A matched transverse Maxwell model need not have a compact center flip with (1); generic oscillatory moment information is still compatible with gaplessness, so this construction does not prove a sharp physical cone, vacuum threshold, or exponential ambient connected decay. No physically calibrated stress multiplier, contact or plateau subtraction, physical-scale magnetic covariance, or inverse-\(5/2\) weight is paid by (7). No scientific publication, originality or external review claimed.

**Next:** target the finite-excursion covariance of the actual signed middle core at fixed physical coupling, keeping the conserved-density part at nonzero momentum. Do not remove it by separate single-leg cutoffs or make an assumption of negligible exterior means. A new valid comparison must price the true physical calibration and the signed middle contribution.

[Internal deterministic controls](verify-wilson-center-pressure-legs-2026-12-14.mjs) independently check 128 full and split Hermitian blocks (including large common energy shifts), 128 far-tail bounds, 9,216 input/output bin pairs, and 128 actual corner-to-edge identities. The existing exact two-square Wigner/Schur script was separately replayed with the squared-resolvent diagonals and the signed fourth-order path sum. These are internal checks supporting the two distinct mathematical arguments, not a simulation of the spatial continuum.
