# Original-period Wilson rest stress below arbitrary prescribed algebraic frequency scales

December 14, 2026 UTC · Track A C/D1 · exact base 710f83710898344b224656fd37ef280bea4fada8. Actual homogeneous compact SU(2) Hamiltonian after the ordered time limit, fully filled even cubic spatial torus \(L\ge6\), fixed electric spacing, full Gauss space. This is not the simultaneous four-dimensional continuum limit.

**Results.** In an explicit dilute electric, weak magnetic regime, the exact Gauss-projected Gibbs state has exponentially bounded **connected** correlations of bounded gauge-invariant local insertions, at all imaginary-time placements on the same original circle. This pays the full spatial covariance, not just the covariance conditional on an exterior. It gives a volume-uniform all-energy bound for the original signed rest source. For every fixed integer \(r\ge2\), the complete positive frequency window \(\lambda^{r-1}\le \omega/\Delta\le\lambda\) has weight \(O_r(\Delta^2\lambda^4)\), where \(\lambda=g/\Delta\). This reaches arbitrary prescribed polynomial scales by increasing \(r\); it is not a small-frequency power at fixed coupling or a physical mass gap. No heat-partition approximation, kinetic spectral cutoff or globally small magnetic norm is used.

## 1. Actual Gauss trace and the small parameters

Write \(\mathcal H=K_0+\lambda W\) with \(K_0=\sum_\ell(-\Delta_\ell)\), \(K=\Delta K_0\), \(H=\Delta\mathcal H\), positive \(\Delta\), and \(W=\sum_p(1-\chi_1(U_p)/2)\). The original physical period \(B\) becomes \(\beta=B\Delta\). In units of \(K_0\) the one-link nonvacuum heat trace is
\[
 u(\beta)=\sum_{j\ge1}(j+1)^2e^{-\beta j(j+2)} .
\]
On the full link tensor product the Gauss projector is the Haar integral of the product gauge action. At fixed vertex gauge elements \(a_v\) this is the tensor product of unitaries \(G_\ell(a_x,a_y)\) on oriented links. They preserve \(K_{0,\ell}\) and the one-dimensional constant state \(p_\ell\), acting identically on it. Positivity of the full Gibbs functional on the invariant subspace and heat trace existence follow from bounded perturbation at each finite torus; we never assume the partition is near one.

For definiteness take \(d_0=18\), the upper bound for the number of elementary link/plaquette types incident on a vertex, and \(D_0=72\), a bound for the degree of their vertex-overlap graph. The argument below applies when
\[
 t_*=\max\!\left\{e^3 u,\ e^5(1+u)^4(e^{2\beta\lambda}-1)\right\}
 \le \frac{1}{16(d_0+D_0^2)} .                                   \tag{1}
\]
These constants are deliberately not optimized. This holds at fixed sufficiently large \(\beta\) and sufficiently small positive \(\lambda\). In particular the original period does not have to grow with spatial volume. Keep (1) also when discussing uniformity in \(B\); it is not true for arbitrary temperatures.

## 2. Exact vertex polymers, including Gauss averaging and both time legs

For two source-local bounded gauge-invariant operators \(A,B_1\) with link supports \(X,Y\), insert \(e^{hA},e^{kB_1}\) at any two specified positions on the time circle, using split semigroup traces rather than an operator-norm assertion for imaginary-time evolution. Equivalently their generating trace is \(\operatorname{Tr}(P_G e^{-(\beta-\tau)\mathcal H} e^{hA} e^{-\tau\mathcal H}e^{kB_1})\) for \(0\le\tau\le\beta\). Use distinct complex \(h,k\), with the specified product order also at coincident times. Expand \(e^{-\beta\mathcal H}\) by Duhamel with all face times, and the two insertions by their power series. At each unhit link, expand its exact trace at fixed gauge as
\[
 \operatorname{Tr}(G_\ell e^{-\beta K_{0,\ell}})
  =1+\operatorname{Tr}(G_\ell(e^{-\beta K_{0,\ell}}-p_\ell)).
\]
The second term is bounded by \(u\). It supplies one thermal atom on that link, not a cutoff of its representation content. A hit link is not expanded in this way. A face with one or more time insertions gives one face atom; each marked support present gives one mark atom. Atoms connect when their **vertex** sets overlap. Atoms that only touch at a vertex cannot be silently factored, even though their link operators may commute.

At fixed gauge, disconnected vertex components act on disjoint link factors. Importantly the time integrals also factor: organize them as integrations over unrestricted face times, time ordered in the word and divided by \(\prod_p n_p!\) for repeated times of each distinct face. Since times at different components commute and their heat operators act on separate link factors, the integrands factor after time ordering. The inserted marks have fixed times and fixed order. The gauge integrals then separate because the component vertex sets are disjoint, including the integrals at boundary vertices. A link between components with neither an insertion nor a thermal flag contributes its vacuum value 1, independent of the gauge elements at both endpoints. This yields the **exact** hard-core polymer gas, with one activity per nonempty connected atom set, internally summing all multiplicities and allowed times. Polymer incompatibility is vertex overlap. The rule excluding thermal atoms on hit links is local within each component and does not couple disconnected components. At fixed finite volume, all rearrangements are absolutely convergent by the bounded interaction and trace Hölder estimates below.

For the link set \(J\) hit by a chosen word, use Schatten Hölder on its heat factors: for a time segment of length \(s\), the Schatten exponent is \(\beta/s\), giving a power \(s/\beta\) of \(\operatorname{Tr}e^{-\beta K_{0,J}}\). The powers over all segments sum to one; zero-time segments use the operator norm. The fixed-gauge unitary has norm one; every face or marker costs its operator norm. Thus the hit part costs at most \((1+u)^{|J|}\) times the product of the word norms, **even when two consecutive times nearly collide**. Bounding \(|J|\) by four per active face plus the sizes of used marks gives the following envelopes for activities as products of elementary atom weights:
\[
 b_{\rm link}=u,\qquad
 b_{\rm face}=(1+u)^4(e^{2\beta\lambda}-1),\qquad
 b_X=(1+u)^{|X|}\big(e^{|h|\|A\|}-1\big)
\]
and similarly for the other mark. We have retained the actual gauge average, original period, all electric labels and all magnetic terms.

## 3. Volume-uniform connected bound with arbitrary fixed markers

For a polymer \(\gamma\), write \(V_\gamma\) for its vertex union and \(N_\gamma\) for its atom count. Put a factor \(e^{N_\gamma}\) on its absolute activity and use the Kotecký–Preiss weight \(a(\gamma)=|V_\gamma|\). A connected set of \(m\) ordinary atoms meeting a fixed site is bounded in number by \(d_0D_0^{2m-2}\): fix a root at the site and use a deterministic depth-first walk of a spanning tree in the atom graph. The visited atoms recover the set. An ordinary atom contributes at most \(t_*\) to the activity including \(e^{|V_\gamma|+N_\gamma}\). The ordinary sum at a site is therefore at most \(d_0 t_*/(1-D_0^2t_*)\le1/15\).

The two marked supports may be large but fixed. To include them without tightening (1), use the following bound. For any nonempty set \(M\) of present marks, remove the mark atoms from a connected polymer. Every remaining ordinary component touches at least one mark. Dropping restrictions between these components bounds the sum by a product over all allowed ordinary connected sets touching the marked vertices. The product is bounded by the exponential of their summed weighted activities, at most \(\exp(\sum_{X\in M}|V_X|/15)\) by the site bound. Choose each normalized mark radius \(|h|\|A\|\le\rho_X\) so that its activity including \(e^{|V_X|+1}\) and \(e^{|V_X|/15}\) is at most \(1/8\). This is possible with a positive radius depending only on support size and an upper bound on \(u\) in (1). The total marked sum at any site, even without restricting to polymers meeting that site, is at most \(1/8+1/8+1/64\). Therefore the required KP incompatibility sum is at most \(|V_\gamma|\) for every polymer; the same holds for a ghost single-vertex pin of zero activity.

Apply the [standard connected and pinned bounds, Theorem 1 and (5) of Ueltschi](https://arxiv.org/pdf/math-ph/0304003#page=2) to the absolute activities with the \(e^{N_\gamma}\) factors. The mixed \(hk\) coefficient of the log uses only clusters containing both marks; the other clusters cancel in the mixed log difference. The absolute sum of such clusters is pinned to any vertex of \(X\), since the whole first mark atom is present. A connected cluster reaching \(Y\) must contain ordinary atoms bridging the distance between the marked vertex sets. On a chain from the first to last mark their intervening diameters are at most two, so \(d(V_X,V_Y)\le2\sum_\gamma N_\gamma\). This remains valid even if polymers repeat in the cluster expansion; take the subchain after the last first mark and before the first second mark. Thus the excess \(e^{N_\gamma}\) factors pay at least \(e^{d(V_X,V_Y)/2}\). Cauchy in the two normalized mark radii proves
\[
 \left|\langle A(\tau) B_1\rangle_\beta
            -\langle A\rangle_\beta\langle B_1\rangle_\beta\right|
 \le C_{X,Y}\|A\|\|B_1\| e^{-d(V_X,V_Y)/2}.
                                                               \tag{2}
\]
The constant depends only on the bounded supports, not the positions, volume, period inside (1), or time split. This is the **ambient** connected estimate; no factorization of a conditioned exterior state was needed. For the normalized local sum \(A_Q=V^{-1/2}\sum_x A_x\) with uniformly finite stencil and bounded local norm, sum (2) at \(\tau=0\) with \(A_1=A_x^*,A_2=A_y\). It gives a uniform bound on \(\langle (A_Q-\langle A_Q\rangle)^*(A_Q-\langle A_Q\rangle)\rangle\). Every actual positive Bohr measure of these bounded operators, using lower-endpoint original Gibbs weights, is dominated by this centered variance. In particular there is **no KMS-frequency divisor** or light-cone volume factor here. The balanced weight is no larger.

## 4. Exact local conservation identity and arbitrarily low algebraic bands

In units of \(K_0\), use the [local kinetic-grade averaging and inverse](2026-12-14-wilson-volume-uniform-rest-shell.md) and the [finite linked off-grade normal form](2026-12-14-wilson-submagnetic-low-shells.md). Let \(L\) be the local skew inverse of \([K_0,\cdot]\) on \(W_\ne\). For any fixed \(r\ge2\), the grade correction generators are bounded sums of finite-support, gauge-invariant operators (constant anchored density); all commutators with \(K_0\) used to construct them are bounded on finite volume. Their formal conjugation of \(\mathcal H\) commutes with \(K_0\) through degree \(r\). Pulling \(K_0\) back and keeping those coefficients produces
\[
 Q_r=K_0+\sum_{j=1}^r\lambda^j Q^{[j]},\quad Q^{[1]}=[K_0,L],\quad
 [\mathcal H,Q_r]=\lambda^{r+1}[W,Q^{[r]}].
\]
The last equation is exact as a form on \(D(K_0)\): its lower coefficients vanish by construction and there is no higher power in this polynomial commutator. The \([K_0,K_0]\) form cancels before any use of \(K_0^2\). Although the original formal construction also has a real-unitary remainder estimate, the present calculation needs **no** small-global-norm or vacuum-contour condition. Only the exact coefficients are used. Each \(Q^{[j]}\) is a finite local sum: iterated commutators start with a bounded \([K_0,A]\) term, retain only overlapping link supports, and the kinetic time average and inverse preserve support. At each fixed \(r\) this yields uniform local budgets, not estimates uniform as \(r\to\infty\).

For an actual unequal-energy pair let \(w=(E_m-E_n)/\Delta\). Since \(Q^{[1]}=[\mathcal H,L]-\lambda[W,L]\), the identity gives
\[
 (K_0)_{mn}
 =-\lambda w L_{mn}
   +\lambda^2\left([W,L]-\sum_{j=2}^r\lambda^{j-2}Q^{[j]}\right)_{mn}
   +\frac{\lambda^{r+1}}{w}[W,Q^{[r]}]_{mn}.
\]
The three bounded corrections satisfy (2) after spatial normalization, uniformly in \(0<\lambda\le1\). The literal signed ordered rest source has \(S_{0,mn}=2\Delta (K_0)_{mn}/\sqrt V\) for these pairs. With \(0<h_-\le h_+\le1\), the centered variance bounds therefore imply
\[
 \frac{\mu_{S_0}([\Delta h_-,\Delta h_+])}{\Delta^2}
 \le C_r\left[\lambda^2 h_+^2+\lambda^4+\lambda^{2r+2}/h_-^2\right].
                                                               \tag{3}
\]
This tests the whole positive interval in one application; there is no dyadic multiplicity penalty. Taking \(h_-=\lambda^{r-1}\), \(h_+=\lambda\) gives the stated quartic upper. At arbitrarily smaller scales one always has the cruder \(O(\lambda^2)\) all-positive upper by using \(S_{0,mn}=-2g W_{mn}/\sqrt V\) and the connected variance of \(W\) directly. That fallback is **not** a bound decaying with the frequency. Neither inequality assumes that the volume times the heat tail tends to zero.

## 5. Checks, controls, and exactly what changed

The [exact fixture](verify-wilson-gauss-heat-rest-window-2026-12-14.mjs) independently replays 12,000 rational local-normal-form entries with 48 nonzero highest commutator remainders, checks the actual compact SU(2) free heat coefficient for two vertex-touching fundamental loops (2, versus the false factorized value 1), and compares 30 fixed-time full Gauss-projected traces with their thermal-atom component factorizations in a finite noncommuting \(\mathbb Z_2\) control. The latter tests the factorization logic, not a replacement of compact SU(2) by a finite group. The compact proof uses exact Haar, trace Hölder, the nonvacuum link heat trace, and the standard complex polymer theorem. [Osterwalder–Seiler](https://www.sciencedirect.com/science/article/abs/pii/0003491678900398) are precedent for Euclidean lattice strong-coupling arguments. Here the result concerns this original-period ordered Hamiltonian trace, all thermal energies, and its signed source correction; no novelty or continuum claim follows from that difference.

At an original period satisfying (1) the previous commutator shell proof lost both its KMS divisor and time-cone factor; replacing it by the actual connected Gibbs variance is the substantive change. A gapped product of thermal doublets can carry an arbitrarily soft nonstatic line with order-one ordinary variance; we do not claim to rule it out by static clustering. Likewise a spatially local scalar can be dark to a gapless channel; Maxwell, log-soft spectra, hidden neutral states and source-normalization obstructions are still binding. The small \(u\) and \(\beta\lambda\) hypotheses are not justified along the prescribed isotropic weak-field limit; the local support radius and constants grow with correction order; (3) has no fixed-coupling positive-frequency decay. Therefore the physical inverse-5/2, null exclusion, complete moving-cone calibrated source, and a dense-family positive threshold remain open.

**Next decisive test:** obtain source-specific low-frequency decay within an actual supported regime or carry a connected bound to the prescribed physical scaling without the dilute electric link assumption. Do not optimize the number of algebraic charge corrections if it does not improve that barrier.
