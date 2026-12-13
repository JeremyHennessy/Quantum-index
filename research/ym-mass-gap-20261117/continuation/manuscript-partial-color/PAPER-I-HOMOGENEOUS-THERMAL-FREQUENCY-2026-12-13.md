# Paper I: original-temperature frequency comparison for a homogeneous Wilson proper-color deletion

December 13, 2026 UTC · Track B1 · exact base 81fb3827fbee1263b630af7fc5201d0e7e69f716. Additive internal proof and priority audit. Not an external referee report, a physical gap claim, or a change to the frozen manuscript.

**Result and scope.** The qualified compact Wilson proper-color defect pays the entire *midpoint-balanced* finite-temperature two-source spectrum after the **same cut at every original step**. Both spectra use their own actual partition at the same original period. No lower bound on the positive transfer eigenvalues, no removal of common high energies, no additional time guard for bounded site operators, and no entrywise positivity of the edited kernel are needed. We give the exact Hilbert–Schmidt constant, a sharp resolution obstruction even for hard deletion, and precise attribution. The complete calibrated Wilson stress packet is not a bounded site insertion under this argument.

## 1. Actual Wilson input and exact comparison

Use the compatible isotropic compact Wilson regulator and genuine isolated, singly exposed, face-disjoint witness lists in the [compact site theorem](PAPER-I-COMPACT-SITE-DYNAMICS-2026-12-13.md#1-the-exact-compact-group-input-and-its-consequences). These hypotheses are not rededuced here. In its notation let \(A=S^*S\) be the original positive site transfer normalized by its top eigenvalue and \(C=S^*(I-P)S\) the actual site transfer with the same admitted orthogonal cut \(P\) at each step, using the original reference scale. Both live on the full complex physical Gauss Hilbert space. Let \(N=2n\) be a compatible even period and \(a>0\) the original physical time step. Write
\[
 Z_A=\operatorname{Tr} A^{2n},\quad Z_C=\operatorname{Tr} C^{2n},\quad
 \delta=\frac{\|A-C\|_{S_{2n}}}{Z_A^{1/(2n)}}\le b_{2n}(P).
\]
The repeated-seam input pays this particular \(\delta\) with \(b_{2n}(P)=C_0^{m}\prod_j\min\{1,D(r_j)(H_{2n}/\beta)^{d/2}\}\), using the actual period factor \(H_{2n}\). This is a bound for the **admitted list projector**, not a product bound for deleting the union of unrelated sectors. Use \(Z_C>0\), ensured in particular by \(2n\delta<1\). Since \(0\le C\le A\), the min–max principle on the individual operators gives \(\|C\|_{S_{2n}}\le\|A\|_{S_{2n}}\), not order for an interlaced complex trace.

For any bounded physical site operators \(F,G\) on the same Hilbert space, define at real physical time \(t\), with \(u=t/a\),
\[
 W_X(t;F,G)=Z_X^{-1}\operatorname{Tr}(X^{n+iu}F X^{n-iu}G),\qquad X=A,C.
\]
A complex power with positive real part is zero at zero. In particular the edited kernel can be nontrivial. Then
\[
 |W_A-W_C|
 \le \|F\|\|G\|\min\{2,\;2\delta(\sqrt{n^2+u^2}+n)\}.                 \tag{1}
\]
At \(t=0\) this is the usual bounded two-mark same-period comparison. There is no norm estimate for \(\log A-\log C\) and no hidden minimum eigenvalue in (1).

For \(G=F^*\) the measure \(\nu_X\) is positive with weights \(Z_X^{-1}(\lambda_i\lambda_j)^n|F_{ij}|^2\) at \((\log\lambda_i-\log\lambda_j)/a\) over all positive eigenvalue pairs, and characteristic function \(W_X\). For self-adjoint \(F\) it is symmetric. All shifts of the absolute Hamiltonian origin cancel both from these differences and from the normalized weights. For \(f(\omega)=\int e^{it\omega}\widehat f(t)\,dt\) with \(\int(1+|t|)|\widehat f(t)|dt<\infty\),
\[
 |\nu_A(f)-\nu_C(f)|
 \le 2\delta\|F\|^2\int(\sqrt{n^2+(t/a)^2}+n)|\widehat f(t)|dt.       \tag{2}
\]
Writing the original physical period \(B=Na\), the bound for a fixed smooth template at bandwidth \(\eta\) is \(O(\delta\|F\|^2(B+\eta^{-1})/a)\). Absence of a guard is for a **bounded site** operator. An arbitrary time-extended path mark or unbounded stress packet cannot be declared such a site operator.

### Proof without a short-window or small-spectrum approximation

On the nonnegative line \(f_\gamma(x)=x^{1+i\gamma}\), \(f_\gamma(0)=0\), is Lipschitz with constant \(\sqrt{1+\gamma^2}\). This follows by integrating the derivative, of exactly that modulus on \(x>0\); its integral from zero converges absolutely. For positive compact \(U,V\) with Hilbert–Schmidt difference, choose complete orthonormal eigenbases \((e_i),(g_j)\), including their null spaces. In the mixed bases the entry of \(f_\gamma(U)-f_\gamma(V)\) is \((f_\gamma(u_i)-f_\gamma(v_j))\langle e_i,g_j\rangle\); the entry for \(U-V\) is identical with the ordinary difference. Thus the squared sums give the classical Hilbert–Schmidt Lipschitz inequality with exactly this constant, valid also for complex values. Take \(U=A^n,V=C^n,\gamma=u/n\), with both \(U,V\) in \(S_2\). Telescoping the integer power and applying Schatten Hölder gives
\[
 \|A^n-C^n\|_2\le n\|A-C\|_{S_{2n}}\|A\|_{S_{2n}}^{n-1}
                    =n\delta Z_A^{1/2}.
\]
Consequently \(\|A^{n+iu}-C^{n+iu}\|_2\le\delta\sqrt{n^2+u^2}\,Z_A^{1/2}\). Each undifferenced factor costs only \(Z_A^{1/2}\) or \(Z_C^{1/2}\). Telescoping the two numerator factors and using trace duality bounds the normalized difference with denominator \(Z_A\) by \(2\delta\sqrt{n^2+u^2}\,\|F\|\|G\|\). The positive individual trace powers obey \(0\le1-Z_C/Z_A\le 2n\delta\), by the original \(2n\)-power telescoping in \(S_1\). Because the edited unnormalized numerator is at most \(Z_C\|F\|\|G\|\) in modulus, changing its denominator costs at most \((1-Z_C/Z_A)\|F\|\|G\|\), without a reciprocal \(Z_C/Z_A\) penalty. This proves (1). Absolute convergence of the finite total mass and Fourier integral gives (2). No Gaussian clipping, positive square-root position kernel, or borrowed shorter partition was used.

## 2. Hard-deletion control at moving frequency and at the zero atom

This is an exact **abstract positive-transfer** control in the same hard-cut operator geometry, not a claim that this four-dimensional matrix is an actual Wilson plaquette. Fix \(a,B=2na>0\) and a positive physical vacuum gap \(E\), set \(\lambda=e^{-aE}\), and write \(v=0\) or \(1\). For \(\eta\downarrow0\), let
\[
 A=\operatorname{diag}(1,\lambda,x,\mu),\quad x=\lambda e^{-a v\eta},\quad
 c=\lambda e^{-a(v+1)\eta},\quad \mu=\lambda(a\eta)^2,\quad p=\frac{x-c}{x-\mu}.
\]
For small \(\eta\), \(0<p<1\). Let \(P\) project onto \(\sqrt p\,e_3+\sqrt{1-p}\,e_4\), and \(C=A^{1/2}(I-P)A^{1/2}\). Its spectrum is \(1,\lambda,c,0\); the \(c\)-vector on the last two coordinates is \((\sqrt{x(1-p)},-\sqrt{\mu p})/\sqrt c\). The actual rank-one defect has sole nonzero eigenvalue \(x+\mu-c\). Thus \(\delta/(a\eta)\to\lambda/(1+2\lambda^{2n})^{1/(2n)}>0\), and the physical vacuum gap stays \(E\) on both pages. Choose the same bounded self-adjoint \(F\) swapping \(e_2,e_3\) and zero elsewhere. Its original two oriented lines are at \(\pm v\eta\), with weight \((\lambda x)^n/Z_A\) per oriented term. The edited ones are at \(\pm(v+1)\eta\), with weight \([x(1-p)/c](\lambda c)^n/Z_C\) each. Both weights converge to \(\lambda^{2n}/(1+2\lambda^{2n})>0\); the edited zero eigenvalue contributes nothing.

For \(v=1\) a fixed smooth window \(f(\omega/\eta)\) equal to one at \(+1\) and supported inside \((1/2,3/2)\) loses a nonvanishing original line in the edit. For \(v=0\) a nonvanishing positive edited line comes entirely from an initially exact zero-frequency block. At real time \(t=\pi/\eta\) the two cosines have opposite signs and the characteristics differ by a nonvanishing amount. Therefore no factor \(o(\eta^{-1})\) can replace the resolution cost in a uniform linear-in-\(\delta/a\) estimate using only the hard-defect and norm hypotheses. Equal-energy removal, exact window edges, and the inverse moment must be controlled separately. The positive vacuum gap here is deliberately retained; that gap does not protect finite-temperature excited-to-excited differences. The scalar derivative's exact Lipschitz constant is sharp as \(x\) and \(y\) coalesce, but we do not claim that the global prefactor in (1) is optimal.

## 3. Prior-art decision and physical boundary

| Compared result | Exact overlap and nonimplication |
|---|---|
| [Birman–Solomyak; Bach–ter Elst–Rehberg, Theorem 1.1 and Proposition 2.4, pp. 2 and 4–5](https://www.wias-berlin.de/preprint/3231/wias_preprints_3231.pdf#page=3) | The Hilbert–Schmidt functional Lipschitz principle and pure-point Parseval proof are prior. Our complex power is a direct special case (the mixed-basis proof keeps the single complex Lipschitz constant). Integer telescoping and ordinary trace Hölder are also standard. No originality is claimed on this operator principle or its direct balanced specialization. |
| [Draper–Gupta, v1 §§3.1–3.4, Eq. (47c)](https://arxiv.org/html/2610.23681v1#S3) | Exact split Wilson kinetic projector seams and their local irrep/site-singlet measurements are established. Evaluating a marked probability or its ground-state limit does not itself give a repeated-defect Schatten bound at the original Gibbs period. Conversely (1) does not determine their relative occupation probabilities. The mathematical Wilson input here remains the evaluated proper-cut defect in its explicit geometry, not the use of a projector. |
| [Liang–Qian, v3 Theorem 1 and §5.1](https://arxiv.org/html/2611.14188v3#S2); [Fang–Tong, v1 Theorems 1–2](https://arxiv.org/html/2611.26720v1#S3) | High electric-flux truncation for compact Abelian Hamiltonian spectral subspaces and their real-time dynamics are prior. Their dynamical estimates use states in a declared excitation window. They do not provide the repeated proper-color Wilson \(S_{2n}\) input, or an original-period two-site Gibbs characteristic with all common energies retained. Our comparison does not reproduce their cutoff thresholds, Hamiltonian accuracy or whole-band identification. |
| [Dec 6 exact original-clock comparison](../2026-12-06-native-original-period-schatten-bohr-comparison.md) and [Dec 9 native kinetic hybrid](../2026-12-09-native-kinetic-hybrid-smooth-bohr.md) | Our program already paid complex powers at original period and all common energies, including a genuine signed guarded source. The latter has an exponentially accurate **high-kinetic** cut in two selected arcs with unchanged original source and blank factors. This note does not re-claim that. It isolates a simple explicit constant and no extra guard for bounded site marks on two **fully homogeneous low proper-color** pages, each with its own true period normalization. A full signed stress packet still needs its separate source estimate. |

**Manuscript role.** Classify the balanced comparison as a direct established-operator-theory deduction using the existing actual Wilson input, not a separate original theorem. The homogeneous scope and hard-cut controls make a concise dependency/limitations paragraph for Paper I. The originality of the actual geometric repeated-defect estimate and its nearest precedents is still unresolved. Readiness B; preserve frozen bytes.

**Physical accounting.** At fixed physical \(B\) and bandwidth \(\eta\), (2) requires sufficient smallness of the actual \(\delta\|F\|^2/a\); for a shrinking bandwidth it also costs \(\eta^{-1}\). A fixed list's known inverse powers of a logarithmic coupling do not by themselves meet this requirement. No assumed improvement of spatial coverage, source norms or infrared shells is used. The measure compared is the two-site Bohr spectrum, not automatically the physical stress measure \(\sigma\). Maxwell, logarithmically soft spectra and hidden neutral hot states are compatible with this operator comparison. Absolute interacting stress signal, the missing inverse-5/2 moment, exact nonstatic exclusion in a physical limit, the correlated exterior and a dense-family gap are all still open.

**Reproducibility.** [Portable fixture](verify-paper-i-homogeneous-thermal-frequency-2026-12-13.mjs): 1,080 noncommuting mixed-basis power comparisons, 3,240 trace and independent spectral readbacks with signed/distinct site marks, 18 genuinely singular compressed matrices before varying clocks, and 72 small hard-cut frequency controls with explicit positive smooth windows and included/excluded zero atoms. Analytic proofs certify the estimates; the numerics are internal falsification only.
