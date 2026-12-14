# A positive near-null certificate from exact original-period Wilson measurements

December 14, 2026 UTC · Track A D1/C · exact base 67c5de5a96863ec7a35818ac852b86d579731921. Research only.

**Result.** A finite set of separated Euclidean measurements of the **unchanged, physically normalized** scalar gives an explicit one-sided upper certificate for a prescribed positive Bohr window. This uses the real original Wilson transfer, retains both common thermal energies, kills the actual plateau exactly, and bounds out-of-band pollution by one additional separated measurement. No real-time locality, new source, spectral gap, clock substitution or perturbation of the action is required. It also reveals a precise obstruction: the proposed polynomial's worst-case measurement precision becomes superpolynomial when a physical window shrinks at fixed period. Even exact finitely many paired measurements cannot exclude an arbitrarily close timelike line under positivity and a gapped vacuum alone. The construction below supplies both a usable bounded-window upper and an exact same-Hamiltonian counterexample to promoting it to all-scale summability.

## 1. Fold only the measured differences, not the common energies

Use the original gauge-invariant strictly positive Wilson transfer (\(T=e^{-aH}\) after vacuum normalization) as in [Lüscher's construction](https://bib-pubdb1.desy.de/record/396349). Use the literal centered pinned scalar slab insertion (including its actual \(a^{-4}b_{a,p}\) coefficient), not the bare signed Hamiltonian mark or a scalar improvement. A spatial Fourier packet can be used without assuming its finite-cutoff reflection is itself. Let its slab have physical half-width \(r_{\rm slab}\). Write \(A_{ij}\) for its formal middle matrix entries, obtained by dividing out the endpoint heat factors **entrywise**, not asserting boundedness of any inverse heat operator. Use the reflected adjoint insertion for the paired readout. For a positive period \(B\), define
\[
 d\nu(\omega)=\frac1{Z_B}\sum_{i,j}
            e^{-B(E_i+E_j)/2}|A_{ij}|^2\,\delta_{|E_i-E_j|}(d\omega).
\]
This is a nonnegative measure including the complete zero-difference sector, not only diagonal labels. If the two actual half arcs have lengths \(B/2\pm v\), their free lengths after removing the slabs are \(B/2\pm v-2r_{\rm slab}>0\). At admissible steps, average the two antipodal displacements to get the exact positive readout
\[
 C(v)=\int \cosh(v\omega)\,d\nu(\omega).
\]
At nonzero \(k\) no identification of opposite moving matrix elements is needed: taking both displacement signs acts pairwise in the trace. Neither leg nor any common thermal energy is dropped. This is the same original Gibbs law and source for all measurements, as in the [same-law halo trace setup](2026-12-13-wilson-same-law-stress-halo.md).

## 2. An explicit finite-data upper, with a positive tail guard

Fix a true frequency target \(0<\omega_-\le\omega_+<L\), a permissible positive lag \(h\), and set \(x(\omega)=\cosh(h\omega)\), \(x_\pm=x(\omega_\pm)\). Center and half-width on this axis are \(c=(x_-+x_+)/2\), \(r=(x_+-x_-)/2\). Pick a larger stop separation \(R>r\) with \(D=\max\{(1-c)^2,(x(L)-c)^2\}>R^2\). Let \(T_n(x)=\cosh(n\operatorname{arcosh}x)\) for \(x\ge1\), continued as the [usual degree-\(n\) polynomial](https://dlmf.nist.gov/18.5). Put
\[
 z(x)=\frac{D+R^2-2(x-c)^2}{D-R^2},\quad z_*=\frac{D+R^2-2r^2}{D-R^2},\quad
 Q_n(x)=\left(\frac{x-1}{x_- -1}\frac{T_n(z(x))}{T_n(z_*)}\right)^2.
\]
The polynomial is nonnegative, \(Q_n(1)=0\), and \(Q_n\ge1\) on the target. If \(1\le x\le x(L)\) and \(|x-c|\ge R\), then \(|z(x)|\le1\) and
\[
 Q_n(x)\le \frac{(x(L)-1)^2}{(x_--1)^2 \cosh^2(n\operatorname{arcosh}z_*)}.
\tag{1}
\]
The buffer between target and stop remains part of the measured signal and is not subtracted.

Expand \(Q_n(x)=\sum_{j=0}^{4n+2}a_j T_j(x)\) exactly. For \(J=4n+2\), the literal data thus give the one-sided certificate
\[
 \boxed{\displaystyle
 \nu([\omega_-,\omega_+])
 \le \sum_{j=0}^{J} a_j C(jh)
 \le \sum_{j=0}^{J} a_j \widehat C(jh)+\sum_{j=0}^{J}|a_j|\,\epsilon_j.}
\tag{2}
\]
Here the second inequality assumes certified absolute errors \(|\widehat C(jh)-C(jh)|\le\epsilon_j\) in the **normalized** readouts. Signed coefficients are data weights only; the spectral multiplier before applying noise is nonnegative. There is no fitted inverse spectral measure. Derivation: \(T_j(\cosh(h\omega))=\cosh(jh\omega)\); every sample must have the above positive arc clearance. To bound only positive oriented forward mass, multiply this upper by \(e^{B\omega_+/2}\), which follows leg by leg and keeps all hot states. On a fixed nonzero momentum annulus, target a strip \(s_1\le\omega^2-|k|^2\le s_2\) by using the corresponding two true frequency endpoints. The inverse-weighted mass in this strip is bounded by the forward upper times \(s_1^{-5/2}\), not by a limit at \(s_1=0\).

Unlike a compact-support Fourier filter, \(Q_n\) grows beyond the stop region. If \(Jh<v<B/2-2r_{\rm slab}\) is another admissible lag, let
\[
 A=\max\!\left(1,\frac{D+R^2+2(1+c)^2}{D-R^2}\right),\quad
 K=\frac{(2A)^{2n}}{(x_- -1)^2 T_n(z_*)^2}.
\]
For \(x\ge1\), \(|z(x)|\le Ax^2\), \(|T_n(z)|\le(2\max(1,|z|))^n\), and \(Q_n(\cosh(h\omega))\le K e^{Jh\omega}\). Consequently the actual omitted tail of the **certificate**, not a deletion of tail states, obeys
\[
 \int_{\omega>L}Q_n(x(\omega))\,d\nu
 \le 2K e^{-(v-Jh)L}C(v).\tag{3}
\]
This makes (1) useful for diagnosing what a bounded-window certificate sees. \(K\) and the allowed clearances must be carried. Small error cannot be presumed merely because the stop estimate is small. Compare the [prior Euclidean Bernstein comparison](2026-12-07-positive-resolution-wilson-seam-comparison.md), which estimates a thermal-minus-vacuum cutoff test with separate reflection-image error. Here the collar, folded weights, plateau and full finite-period data are retained in a **one-sided upper** at the original period; no vacuum comparison input is assumed. The [real-time local filter](2026-12-13-source-local-thermal-vacuum-frequency-band.md) pays a different time/precision constraint.

## 3. Two obstacles, one explicit and one information-theoretic

**Precision for this certificate.** Since \(T_j(-1)=(-1)^j\), \(\sum_j|a_j|\ge Q_n(-1)\). For a fixed physical window and cutoff, with \(R\) chosen in the same \(\cosh(h\omega)\) scale, \(D-R^2\asymp h^4,\ x_- -1\asymp h^2\). Hence \(|z(-1)|\asymp h^{-4}\). For fixed \(n\) the required worst-case absolute-error amplification is at least of order \(h^{-(8n+4)}\). More particularly, a window of physical width \(\delta\) about a fixed positive frequency with stop buffer also of order \(\delta\) has \(z_* -1\asymp\delta^2\), with \(L\) fixed sufficiently above the target. The uniform stop bound in (1) asks for \(n\) of order at least \(\delta^{-1}\log(1/\epsilon)\) to obtain leakage factor \(\epsilon\). Fixed original period then forces \(h=O(B/n)\). The estimate \(T_n(z_*)\le e^{C n\delta}\) and \(|T_n(z(-1))|\ge |z(-1)|^n/2\) give a lower bound growing as \(\exp(c_1 n\log n)\) for the coefficient norm in this regime, with fixed \(B\). Thus polynomial mesh precision cannot be inserted into this shrinking-window certificate as though it were precision of the selected band. This is a cost of this specific construction, not a universal lower bound for every correlated inference algorithm.

**Exact sample ambiguity, even at positive vacuum gap.** For any fixed \(d\), choose \(d+2\) distinct \(x_i>1\), in increasing order. Only \(x_0\) lies in the target. The classical [barycentric weights](https://epubs.siam.org/doi/10.1137/S0036144502417715)
\(w_i=\prod_{j\ne i}(x_i-x_j)^{-1}\) obey \(\sum_i w_i p(x_i)=0\) for every polynomial of degree at most \(d\): take the leading coefficient in its Lagrange interpolation of degree \(d+1\). Their alternating positive and negative parts give two positive measures with equal \(C(jh)\) for **all** \(0\le j\le d\), no plateau, and only one containing the tested line. Divide both by the same sum of absolute weights without affecting any equality.

This comparison is realized using **one exact local quantum Hamiltonian**, not an inadmissible signed Gibbs trace. Put a unique vacuum at zero and for each \(i\) an orthogonal hot doublet at \(M,M+\operatorname{arcosh}(x_i)/h\), with \(M>0\). In source \(A_+\) put the real off-diagonal doublet entry \(\big(Z_B e^{B(M+\omega_i/2)}w_i^+/2\big)^{1/2}\); for \(A_-\) use \(w_i^-\) and the same partition, vacuum, period and Hamiltonian. The two orientations give exactly the desired folded measure. Both sources have mean zero and can be rescaled by one common factor to put their norms below one. Add independent copies at spatial sites: Fourier normalization and exact zero cross-site means reproduce the same one-site result at every allowed momentum, with a genuine extensive normalized Gibbs law and a common vacuum gap \(M\). At any fixed nonzero allowed momentum, move the first line to \(|k|\) from above while leaving all other nodes a finite distance away. For fixed \(d\), its positive mass converges to a nonzero number (the weights are continuous at the distinct limiting nodes); the uniform norm rescaling can be fixed in that neighborhood. All matched Euclidean data stay equal pairwise, but the inverse-\(5/2\) contribution of that line diverges in the model which contains it. No site process stands in for physical energy. This is a generic positivity/locality countermodel, **not** a model for the actual Wilson Ward stress. The [genuine conserved gapped-vacuum stress control](2026-12-13-conserved-stress-timelike-thermal-shell.md) separately establishes that the thermal near-null channel is not unphysical simply because the vacuum is gapped.

**Decision.** Use (2) at fixed window and original period once real complete normalized paired covariance data are available, with the explicit precision debit and the tail guard; do not use shrinking-window filtering to replace the actual exterior-source estimate. No measured small Wilson band, inverse-\(5/2\) moment, physical null exclusion or dense threshold is established here. The Maxwell, log-soft, coherent and hidden state controls still stand. The next physical target is an interacting bound on the genuine positive combinations in (2) or a direct source-weighted physical spectral upper, not more polynomial orders.

[Independent checks](verify-wilson-paired-euclidean-band-majorant-2026-12-14.mjs): 182 exact rational coefficient evaluations, 42 majorant and 112 stop checks, 825 exact equal moments across 66 measure pairs, 144 full Gibbs doubled readouts, and 144 precision debits. These corroborate the formulas, not the unavailable interacting Wilson covariance estimates.
