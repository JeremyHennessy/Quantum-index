# The balanced retiming estimate survives genuine interacting Wilson faces

December 15, 2026 UTC · Track A D1 · base 64e12c9cc48f2353804c29e960cbdabd819c59cf · research only.

**Result.** For the actual compact SU(2) Wilson transfer on a finite three-dimensional spatial lattice, a common **global** retiming of all electric and magnetic action terms has an \(O(a\,M^2)\) finite-step error in the original-period Gibbs amplitude, for \(aM\) bounded as specified below, where \(M\) counts links and faces. This keeps the entire Gauss-invariant interacting transfer and both thermal legs; it is not a sum of isolated rotors. The quadratic temporal defect itself has an absolute, volume-independent constant. The \(M^2\) loss in the full source prevents an isotropic refinement claim. A spatially varying or physically calibrated scalar stress is not licensed to equal this global retiming.

## 1. Exact finite Wilson geometry and statement

Take a finite nonaliasing cubic spatial lattice with full spatial plaquette interactions, bounded number of faces per link, and spatial spacing held fixed. Write \(M=\max(1,\#\text{links}+\#\text{faces})\), \(V=\gamma\sum_f w_f\) with normalized fundamental plaquette trace \(w_f\) and fixed \(\gamma>0\). Use the [actual time-refined Wilson convention](2026-12-12-wilson-electric-guard-light-front.md) before taking any limit: \(a=B/N\), original fixed period \(B>0\), even \(N\), electric coupling \(b=\kappa/a\) with fixed \(\kappa>0\), and spatial half multiplier \(A=e^{aV/2}\). In the full Gauss-invariant Hilbert space let \(T=AKA\), where \(K\) has product eigenvalues \(\prod_e r_{m_e}\) with \(r_m=I_m(b)/I_1(b)\), \(m_e=j_e+1\). This is the compact link character formula, not a replacement of the magnetic transfer by the commuting electric product. The tensor link convolution and \(A\) each commute with the exact gauge projector. See [Lüscher's original transfer construction](https://bib-pubdb1.desy.de/record/396349).

On this very transfer use the exact two-coupling mark
\[
 J=a^{-1}b A(\partial_b K)A-\tfrac12\{V,T\},\qquad
 Z=\operatorname{Tr}T^N,\qquad p=N/2-1 .
\]
This is the pre-specialization derivative in the global \(b\partial_b-u\partial_u\) direction (\(u=a\gamma\) only after differentiating), equivalently the negative step derivative along the declared couplings. A scalar normalization derivative adds a multiple of \(T\), irrelevant for strict positive-frequency weight. Set \(Y=I-T\). For all sufficiently small \(a\) with \(aM\le c_B\),
\[
 \boxed{\quad \|(J-Y/a)T^p\|_{2}/\sqrt Z\le C_{B,\kappa,\gamma}\,aM^2 .\quad} \tag{1}
\]
The constant does not depend on the finite graph size within the declared degree bound. \(Y/a\) is exactly energy-diagonal, not a continuum replacement of the source. For the actual positive-frequency mass the upper is \(C a^2M^4\), and the absolute strict nonstatic covariance contribution at any admissible Euclidean separation in the original period is at most twice that, by the two orientation factors. Equal energy is **not** controlled by that conclusion.

## 2. An exact simultaneous temporal quadratic defect

The [compact one-link calculation underlying the rotor estimate](2026-12-15-wilson-rotor-balanced-native-rate.md#2-a-uniform-quadratic-temporal-defect-and-a-relative-one-shift-bound) was proved first for \(r_m\) itself: \(d_e=1-r_{m_e}\in[0,1]\) and \(b\partial_b r_{m_e}=d_e+\epsilon_e\), \(|\epsilon_e|\le C d_e^2\) uniformly. Positivity of the Bessel ratios and the classical [Bessel recurrence](https://dlmf.nist.gov/10.29.E1) are used in that proof. Put \(D=I-K\), diagonal in the same joint label resolution. Then
\[
 R_b=b\partial_b K-D,\qquad |R_b|\le C' D^2 .
 \tag{2}
\]
Indeed \(D=1-\prod_e(1-d_e)\) and \(\sum_e d_e\prod_{f\ne e}(1-d_f)\) are, respectively, the formal probabilities of at least one and exactly one success for parameters \(d_e\). This is a scalar identity, **not** independence of link labels in the physical Gibbs law. For \(s=\sum_e d_e\le1\), the probability of two or more is at most \(s^2/2\); the sum of the remainders is at most \(Cs^2\), and \(D\ge1-e^{-s}\ge c s\). For \(s\ge1\), the probability of two or more is at most one, and the sum of absolute remainder prices is at most C times the probability of exactly one. Now \(D\ge1-e^{-1}\). Thus no graph-size factor is lost in (2). Conversely set all \(d_e=c/M\) to see why the at-least-two term is not bounded by a universal constant times \(\sum_e d_e^2\): the first has a nonzero fixed limit while the second goes to zero. This shows the danger of pricing the finite product by isolated single-link quadratic errors.

For a fundamental face, multiplication changes the reps of just its four incident links by at most one in each coordinate, by the ordinary spin-\(1/2\) Clebsch–Gordan rule. For each of the at most 16 relative shifts it is a bounded block operator, since domain and range labels at fixed shift are respectively orthogonal; each block norm is at most one. The [adjacent ratio argument](2026-12-15-wilson-rotor-balanced-native-rate.md#2-a-uniform-quadratic-temporal-defect-and-a-relative-one-shift-bound) actually gives the bound \(C(b^{-1/2}\sqrt{1-r_m}+b^{-1})\) on the one-link change in \(r_m\). The change of a product in \([0,1]^M\) is bounded by the sum of the up to four changes, and \(1-r_{m_e}\le D\) at the input label. Thus for any Hilbert–Schmidt \(X\) on the physical space,
\[
 \|[D,V]X\|_2\le C\gamma M\big(b^{-1/2}\|D^{1/2}X\|_2+b^{-1}\|X\|_2\big).
 \tag{3}
\]
This retains the actual non-Abelian face multiplier; it needs neither independence of magnetic signs nor a bound on intertwiner multiplicities.

## 3. An extensive logarithmic moment, not the full heat trace as a small number

Let \(Z_a(t)=\operatorname{Tr}_{\mathrm{phys}}T^{t/a}\) at the same a and couplings. For \(t\in[B/2,3B/2]\) one has \(|\log Z_a(t)|\le C M\), uniformly at small a. Congruence min-max puts the ordered \(\tau_i(T)\) between \(e^{-a\|V\|}\tau_i(K)\) and \(e^{a\|V\|}\tau_i(K)\): use singular values of \(AK^{1/2}\) and the bounds on \(A^{\pm1}\). The lower trace is at least \(e^{-t\|V\|}\) since the trivial invariant kinetic state has eigenvalue one. The upper is bounded by \(e^{t\|V\|}\) times the unprojected electric product trace. Its one-link trace \(\sum_{m\ge1}m^2r_m^{t/a}\) is bounded independently of a. To see this, use \(1-r_m\gtrsim\min((m^2-1)/b,1)\) from the actual Haar proof. In \(m\le\sqrt b\) the product power is dominated by a fixed Gaussian in m. Between \(\sqrt b\) and \(C_0\sqrt b\) the trace is \(O(b^{3/2}e^{-c b})\). Beyond \(C_0\sqrt b\), \(|\phi_m|\le1/(m\sin\theta)\) gives \(r_m\le C\sqrt b/m\) from the tilted Haar integral: the numerator for \(E_b(1/\sin\theta)\) is at most \(1/b\) before normalization and its denominator is \(\gtrsim b^{-3/2}\). Choose \(C_0>2C\) and sum the power tail, bounded by \(C' b^{3/2}2^{-c' b}\). The unprojected product is only a pressure upper, not an alteration of \(Z\) in (1).

The log trace is convex in t, so its slopes in the interior \([3B/4,5B/4]\) have absolute value \(\le C_B M\) by the two outer secants. In particular comparing original time B with \(B-O(a+M^{-1})\) costs only \(e^{C_B(1+aM)}\), even when both traces themselves are exponentially large. More explicitly, for fixed \(0<s\le B/32\) and \(a\le B/32\), \(\mathcal E_i=-a^{-1}\log\tau_i\ge-\|V\|\) gives
\[
 Z^{-1}\sum_i e^{-(B-2a+2aj)\mathcal E_i} e^{s|\mathcal E_i|/M}\le C_{s,B}
 \quad(j=0,1;\ aM\le c_B),
\]
by replacing \(|\mathcal E_i|\) by \(\mathcal E_i+2\|V\|\) and using the slope bound at \(B-2a+2aj-s/M\). It follows that
\(\|Y^kT^{p+j}\|_2/\sqrt Z\le C_k(aM)^k\) for \(k=0,1,2\), since \(|1-e^{-a\mathcal E_i}|\le e^{a\|V\|}a|\mathcal E_i|\). This relative budget does not require small absolute heat traces, no common energy band is removed, and no energy parameter is identified with an individual link label.

## 4. Pay the complete source

In this paragraph weighted orders are Hilbert–Schmidt norms divided by \(\sqrt Z\). Since \(aM\le c_B\), \(A^{\pm1}\) are uniformly bounded and \(A-A^{-1}=O(aM)\). Then \(DA=A-A^{-1}T=(A-A^{-1})+A^{-1}Y\) gives \(D A T^{p+j},D T^{p+j}=O(aM)\) and \(D^{1/2} A T^{p+j},D^{1/2} T^{p+j}=O(\sqrt{aM})\) by interpolation and \(A-I=O(aM)\). Equation (3) costs \(O(a M^{3/2})\) on both \(T^{p+j}\) and \(A T^{p+j}\). Next,
\[
 D^2 A T^p=DA\,Y T^p+D(A-A^{-1})T^{p+1}.
\]
The first term costs \(O((aM)^2)\) by the two heat-polynomial bounds. In the second commute \(D\) across \(A-A^{-1}=aV+O((aM)^3)\); use (3), \(D T^{p+1}\) and boundedness of D. Both terms cost \(O((aM)^2)\). By (2), \(A R_b A T^p/a\) therefore costs \(O(aM^2)\). The full exact signed cancellation is
\[
 J-Y/a=A R_b A/a+(e^{aV}-I-aV)/a+\tfrac12\{V,Y\}.
\]
The first term was just paid. The second has operator norm \(O(aM^2)\). For the anticommutator use \(\|V\|=O(M)\), \(YT^p=O(aM)\), and \([T,V]=A[K,V]A\) with (3) for moving V across Y. This pays the third term by the same order, proving (1).

## 5. Interpretation, falsification, and next mechanism

For \(E_j>E_i\), the term \(Y/a\) drops out without touching the measured transfer; the original source amplitude carries \(\tau_i^{N/2-1}/\sqrt Z\). Moving the two step insertions apart adds a factor \((\tau_j/\tau_i)^\ell\le1\) on the positive branch and the reflected factor on the negative branch. Thus the nonstatic covariance is paid on this **global signed direction** even across fixed physical time separation in the ordered time-first limit. It says nothing about the equal-energy block or the covariance of exterior means for the calibrated spatial trace. A fixed support contrast with the opposite electric/magnetic sign does not enter the uniform retiming family, and a spatially modulated clock does not uniformly rescale \(H\). Even a gapped extensive model can have large thermal trace and an exactly conserved global energy; Maxwell and logarithmically improved gapless spectra pass global conservation too. This proof supplies no physical inverse moment, no uniform spatial refinement with \(M\propto\ell^{-3}\), and no hidden-neutral, rare-field, or common positive threshold control. Coherent quadratic accumulation is explicitly retained in (2).

**Checks.** [Exact algebra fixtures](verify-wilson-interacting-lattice-balanced-clock-2026-12-15.mjs): 130 independently enumerated finite product cases, six extensive product contrasts and 12 noncommuting matrix congruence/mark tests. The finite matrix fixtures are only algebra checks, not numerical reconstructions of a spatial gauge spectrum. The analytic statements above use the entire compact interacting transfer. No separate referee.

**Decision.** Do not try to identify the spatial stress mark with this global scalar rescaling. The next decisive step is to isolate the actual near-zero physical remainder of a **spatially modulated** energy insertion, with its exact local current on the original Wilson lattice and the unbalanced scalar source kept. The finite-size bound pays only the retiming piece in its stated order of limits.
