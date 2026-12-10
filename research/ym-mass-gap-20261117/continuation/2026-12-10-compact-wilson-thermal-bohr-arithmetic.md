# Physical thermal Bohr arithmetic in a vacuum-gapped compact Wilson comparator

December 10, 2026 UTC · Track A D1, finite-period physical-window control · exact base 8ed4cc7256b92795c1f23a2c95fd5ca08fdbd0f5.

**Result.** In the ordered continuum limit of two genuine two-dimensional periodic SU(2) Wilson tori with a common bare coupling and fixed unequal spatial circumferences, a bounded gauge-invariant center-even source has a **physical**, plateau-free near-zero Bohr response determined by the arithmetic of the circumference ratio. With ratio \(\sqrt2\), the normalized low-window weight is between \(\exp(-C/\Omega^2)\) and \(\exp(-c/\Omega^2)\) up to constants. With one other fixed ratio in \((1,2)\), **every positive inverse-frequency moment diverges at every finite physical thermal period**, and the low-window weight violates every positive-power bound as \(\Omega\downarrow0\). The vacuum gap is positive in both models. Purely additive marks on the same model do not have any weight in that low window; arbitrarily small nonzero mixed source components reintroduce the divergence in the latter model. This is an exact original-transfer control, not an auxiliary update eigenvalue, a Gaussian approximation, or a result for the four-dimensional stress trace.

## 1. Geometry, normalization and selection

Use the same periodic compact law and gauge-projected one-step transfer of the [single-circle comparison](2026-12-10-compact-wilson-slow-band-bohr-separation.md), on the disjoint union of two spatial circles with even lengths \(m_1(a),m_2(a)\ge4\) in links; \(m_1a\to1\) and \(m_2a\to r>1\). Both components use the **same** bare \(\beta=a^{-2}\). Choose a common even time period \(N\) with \(Na\to T>2\), and an even positive guarded block length \(h\) with \(ah=1\). For instance take \(a=1/h\) and round \(N\) and \(m_i\) to nearby even integers. Each component uses its actual Haar measure and plaquette action. The product is exact because the components are disconnected; there is no magnetic bond between them. This construction is not the four-dimensional logarithmic-coupling regime.

On one circle the physical label \(j\ge0\) is a highest weight and the normalized transfer eigenvalue is \((I_{j+1}(\beta)/I_1(\beta))^{m_i}\), by the gauge and character integration in the single-circle report. See also [Diakonov–Petrov, eq. (11) and §4, eq. (21)](https://arxiv.org/pdf/hep-th/9912268#page=9) for the established 2D Wilson character sum. The [fixed-order Bessel expansion](https://dlmf.nist.gov/10.40) gives the limiting one-component energies \(j(j+2)/2\) and \(r k(k+2)/2\), respectively. Denote the sum by \(E_{j,k}\). The finite mesh energies have a uniform linear-in-label lower bound for small \(a\) by the ordered Bessel ratio estimate in the single-circle report, hence the actual normalized sector partition trace \(Z_{a,N}\) converges to \(Z_T=\sum_{j,k\ge0}e^{-T E_{j,k}}\) by geometric domination. This does not assume an a priori upper energy cutoff. The full vacuum gap in both examples is \(3/2\) in the limit.

Let \(B=\chi_2(g_1)\chi_2(g_2)\), a real bounded source (absolute value at most 9) at the midpoint of the unit block, made of the two spatial winding holonomies. It is invariant under either center flip. For \(\chi_2\) on one circle, exact character multiplication allows changes \(j\mapsto j\pm2\) or \(j\mapsto j\) when admissible, with all nonzero entries 1; for \(j=0\) only 2, and for \(j=1\) only 1 and 3. The original insertion for the source is \(A^{h/2} B A^{h/2}\) with \(A\) the genuine normalized transfer on the product. Thus for an ordered continuum pair \(E_i<E_j\) with nonzero source entry the forward physical weight is
\[
 \frac{\exp[-(T-1)E_i-E_j]}{Z_T}|B_{ij}|^2
 =\frac{\exp[-T E_i-(E_j-E_i)]}{Z_T}|B_{ij}|^2 .
 \tag{1}
\]
This is the original positive ordered spectral weight obtained by expanding \(Z_{a,N}^{-1}\operatorname{Tr}(A^{N-2h}L^\dagger L)\) with \(L=A^{h/2}BA^{h/2}\), then retaining forward off-diagonal pairs. The reverse image (if included) is a separate nonnegative weight with the same large-energy leading cost. Exact zero differences, including the source diagonal, are excluded, not charged as low positive frequencies. No source subtraction or integration by parts contributes an extra frequency factor. Vacuum separation alone does not exclude excited-to-excited transitions.

## 2. Compute the entire positive infrared window

Consider \(0<\omega\le1/2\). A single nonzero spin change costs at least \(4\min(1,r)>1/2\); changes in the same direction cost at least as much. The only possible pair is opposite changes in the two components. Parameterize the unordered pair as \((p-2,q),(p,q-2)\) for integers \(p,q\ge2\). The exact energies are
\[
 E_{p-2,q}=E_*(p,q)-d,\quad E_{p,q-2}=E_*(p,q)+d,\quad
 E_*=(p^2+r q^2)/2,\quad d=p-rq.
\]
The frequency is \(\omega=2|d|\). In this window \(p\) is necessarily the unique nearest integer to \(rq\). For irrational \(r\), the pair is genuinely off-diagonal and has no plateau ambiguity. Its complete weight is
\[
 w_{p,q}(T)= Z_T^{-1}\exp[-T E_*+(T-2)|d|].
 \tag{2}
\]
There is only one such ordered forward pair for each admissible \((p,q)\) (the low endpoint determines the order); multiple pairs with the same frequency would still be added positively. These formulas allow arbitrarily high common energies; they do not condition onto a selected finite low-energy band. For center-even *states* as well as the center-even source one can restrict to even \(p,q\); the divergent construction below survives by doubling them, at the stated quadratic and higher scales.

Define \(d_q=p(q)-rq\), \(c_r=(r^2+r)/2\), and the quadratic approximation exponent
\[
 \Lambda(r)=\limsup_{q\to\infty}\frac{-\log|d_q|}{q^2}.
\]
For \(b>0\), the physical inverse moment \(I_b(T)=\int_{(0,1/2]}\omega^{-b}\,d\mu_T^{+}(\omega)\) obeys the strict criterion
\[
 b\Lambda(r)<Tc_r \Longrightarrow I_b(T)<\infty,
 \qquad
 b\Lambda(r)>Tc_r \Longrightarrow I_b(T)=\infty.
 \tag{3}
\]
Indeed when \(|d_q|\le1/4\), \(E_*=c_rq^2+rq\,d_q+d_q^2/2=c_rq^2+O(q)\). If the first inequality holds, the series of weighted terms in (2) has a Gaussian majorant after choosing a strict margin in the limsup. In the second case, infinitely many \(q\) have a strict exponential-in-\(q^2\) advantage for \(|d_q|^{-b}\), making the corresponding positive summands fail even to tend to zero. For the critical case there is an exact usable test: the terms with \(|d_q|\ge e^{-q}\) are summable by (2), whereas on the remainder the corrections to \(Tc_rq^2\) are uniformly bounded. Thus convergence is equivalent to that of \(\sum_{q:\,0<|d_q|<e^{-q}}\exp[-Tc_r q^2+b\log(1/|d_q|)]\) (finite small-\(q\) differences do not matter). Classification of the critical case from \(\Lambda\) alone is not claimed.

## 3. Same positive vacuum gap, opposite bounds

**Quadratic irrational.** Take \(r=\sqrt2\). The nonzero integer \(p^2-2q^2\) gives \(|d_q|\ge1/(p+\sqrt2 q)\gtrsim 1/q\) in the stated window. Thus \(\omega\le\Omega\) requires \(q\ge c/\Omega\); summing (2) with its Gaussian upper bound proves
\[
             \mu_T^{+}((0,\Omega])\ \le\ C_T e^{-c_T/\Omega^2}.
\]
In fact the exponent \(2\) is sharp up to constants. Take the positive Pell sequence \(p+q\sqrt2=(1+\sqrt2)^j\) with \(j\ge2\). Its norm is \((-1)^j\), \(q\) increases with successive ratio less than 3, and the positive frequencies \(2/(p+\sqrt2 q)\) strictly decrease, each comparably to \(1/q\). The first hitting denominator for any sufficiently small \(\Omega\) is therefore \(\le C/\Omega\). Its one contribution in (2) is at least \(c_T' e^{-C_T'/\Omega^2}\). No lower clipping of positive weight is made.

**Super-quadratic approximation.** Set
\[
   r=1+\sum_{n\ge1}10^{-b_n},\qquad b_1=1,\quad b_{n+1}=10^{3b_n}.
\]
This decimal is irrational by its arbitrarily long zero gaps separated by nonzero digits. With \(q_n=10^{b_n}\) and \(p_n/q_n\) the partial decimal below \(r\),
\[
 0<r q_n-p_n\le 2q_n\,10^{-b_{n+1}},
 \qquad b_{n+1}=q_n^3 .
\]
This gives the actual **nonzero** positive Bohr frequencies at most \(4q_n\exp[-(\log 10)q_n^3]\). For each fixed \(T\), their actual weight (2) is at least \(Z_T^{-1}e^{-C_T q_n^2}\) because \(p_n<2q_n\). Hence \(\omega_n^{-b} w_{p_n,q_n}(T)\to\infty\) for every \(b>0\). More strongly \(\mu_T^+((0,\Omega_n])/\Omega_n^b\to\infty\) along \(\Omega_n=\omega_n\); any positive power window estimate fails. The same proof with \(2p_n,2q_n\) gives the divergent signal in the individually even state sector. Both Wilson problems have the same normalized vacuum energy threshold \(3/2\); it never disappears in this construction.

**Source control.** Let \(B_{\rm add}=\chi_2(g_1)\otimes I+I\otimes\chi_2(g_2)\) in the product Hilbert space notation. It does not change both labels, so the whole positive infrared window is empty for it for either ratio. For \(B_{\rm add}+\lambda B\) and any fixed \(\lambda\ne0\), each contribution (2) is instead multiplied by precisely \(\lambda^2\): the additive entries vanish on those pairs. Therefore the failure can persist for arbitrarily small, but nonzero, mixed source overlap, even with exact positivity and exact plateau subtraction. This rules out substituting a bounded absolute source-approximation error for a bound in the inverse-moment norm.

## 4. Actual lattice limit and order-of-limits obstruction

For each fixed excited pair, the actual finite-mesh Bohr difference and the weight (1) converge to the displayed continuum values under common-coupling refinement. In the irrational example each selected pair has a nonzero continuum difference, so it is eventually positive with the correct order and in the requested near-origin window. Apply nonnegativity to any finite subset of the selected pairs, then increase that subset: the **liminf of the finite-mesh inverse moments** is infinite in the super-quadratic case. This statement does not require classifying all fine-mesh coincidences, extrapolating a finite-label expansion to labels depending on \(a\), or a claim of a finite mesh-independent moment bound for the quadratic irrational case.

For each fixed low window, cooling does remove its total continuum weight: every contributing incoming energy is at least the fixed positive vacuum gap, so for \(T\ge T_0>2\), (1) yields an upper bound \( (Z_{T_0}/Z_T)e^{-(T-T_0)3/2}\) times the same window at \(T_0\). The vacuum response is zero there, but in the super-quadratic comparator the weighted integral stays infinite at every finite \(T\). This is a precise failure of interchanging cooling with the unbounded inverse-frequency weight. It differs from the [gapped quartic continuum thermal control](2026-12-10-native-positive-shell-and-thermal-sign.md): here small positive frequencies are actual, discrete, center-neutral, and have an arithmetically adjustable tail in a fixed finite physical volume, at exactly one common Wilson coupling. It also differs from the [earlier sweep obstruction](2026-12-10-compact-wilson-slow-band-bohr-separation.md), which had **no** small physical frequencies for one circle; the present obstruction is inside the physical small-frequency window.

**Decision and limits.** A genuine vacuum gap, exact measurement positivity, exact removal of equal energies, a bounded source and a local-in-time guard cannot jointly justify uniform finite-period inverse-frequency bounds. In the favorable compact comparator a physical-window estimate is possible because an explicit relation between near-resonance and occupied energy was proved. For the actual four-dimensional problem, seek a bound on the literal source-weighted excited-to-excited shell or a uniform way to cool it before applying the unbounded moment. Do not attribute the arithmetic law to the true stress, infer an invariant-mass statement for the 4D \(\sigma\) from this time-frequency sum, or claim either a common gap or the inverse-5/2 stress milestone. The source winds around both components and no connected four-dimensional source, volume limit, generic control of coherent curvature, or substitute for existing Maxwell/log-soft controls is supplied.

[Fixture](verify-compact-wilson-thermal-bohr-arithmetic.js): independent Laurent character multiplication, opposite-transition and complete low-window checks, exact-integer approximation and Pell arithmetic, and common-\(\beta\) Bessel convergence illustrations. 207,336 exact integer/coefficient checks and 2,205 numerical comparisons. The arithmetic estimates above are analytic; there is no Monte Carlo inference, external review or priority claim.
