# A sharp rescaled neutral tail and the exact signed balance in the original Wilson rotor

December 12, 2026 UTC · Track A C/D1 · base d79becb019de4674199f669c64dbd6b27cc4669e · additive research only.

**Result.** In the complete actual anisotropic compact SU(2) open-square Wilson transfer (fixed physical circle length \(B\)), the genuine temporal and magnetic logarithmic marks have an exactly identifiable surviving sum after time refinement. Its ordered soft-limit spectrum at frequency \(\xi=(E_j-E_i)/\epsilon\) has a positive, nonstatic separatrix tail with sharp form \(C\delta \exp(-2\pi\sqrt{2g}/\delta)\). Despite that rapid *rescaled* decay, its positive unscaled inverse moments diverge as at least \(\epsilon^{-r}\) for every \(r>0\) if the signed balance is mismatched. The tail is in the actual shared cut means, not within-arc covariance. Exact time-scale balance is the unique one-dimensional cancellation in this declared two-mark family. This is a falsification control for converting rescaled or conditional control into an ambient physical estimate; it is not the four-dimensional continuum stress or mass gap.

## 1. Original two-coupling mark, with all thermal levels

Use the [fixed physical magnetic tilt](2026-12-09-wilson-rotor-fixed-magnetic-tilt.md) and [retained magnetic score](2026-12-11-wilson-rotor-retained-magnetic-score.md) in their original open-square geometry. Take \(a=B/N\) (\(N\) even), \(b=2/(a\epsilon^2)\), \(u=ag\) with \(g>0\). The full tree-gauged class transfer on the radial sine basis \(n\ge1\) is
\[
 T=e^{uV/2}K_be^{uV/2},\qquad
 K_b(n)=(I_n(b)/I_1(b))^4,\qquad V(x)=\cos x .
\]
This is the compact Wilson transfer including the magnetic face, not a selected thermal sector. For fixed real \(c=(c_t,c_s)\) put
\[
 J_a(c)=a^{-1}(c_t b\partial_b+c_s u\partial_u)T .
\]
These are actual signed temporal plaquette and symmetric spatial marks differentiated **before** setting \(a,b,u\) on the sequence. Derivatives of the per-slice scalar Haar normalizer add multiples of \(T\), with no effect at unequal energies. One may divide \(T,J_a\) by the same ground eigenvalue; the equivalent normalized energies differ by a constant, irrelevant for thermal probabilities and differences. We keep \(T\) as written. Write \(\alpha_i=e^{-aE_i^a}\). The original-period oriented squared-source weight is \(\alpha_i^{N-2}|(J_a)_{ji}|^2/\operatorname{Tr}T^N\) at \(\omega=E_j^a-E_i^a\). The two replaced single-step cells leave exactly \(N-2\) unmarked steps on the initial side, giving the specified forward anchor; reverse and equal-energy terms may be included in the full ordered measure. No partition is silently replaced by a vacuum amplitude.

At fixed \(\epsilon\), the exact time refinement and its thermal trace-tail bounds give \(T^{\lfloor t/a\rfloor}\to e^{-tH}\), where
\[
 L=-\epsilon^2\partial_x^2-\epsilon^2,\qquad H=L-gV
\]
with Dirichlet ends. Here is the extra derivative control needed to pass the **full** source through that limit. For every \(b\ge1\) put \(r_n=I_n(b)/I_1(b)\). Its positive Haar integral uses \(f_n(\theta)=\chi_{n-1}(\theta)/n\), \(r_n=E_b f_n\). Set \(q_n=1-f_n\ge0\), \(h=1-\cos\theta\). The finite weight average over cosine weights gives \(q_n\le C\min((n^2-1)\theta^2,1)\). For \(2\le n\le M\sqrt b\), integrate on a thermal shell \([\gamma/\sqrt b,2\gamma/\sqrt b]\) with \(2M\gamma<1\); all cosine deficits are comparable there to their quadratic terms, so \(E_bq_n\ge c_M(n^2-1)/b\). For \(n>M\sqrt b\), the shell \([1/(2\sqrt b),1/\sqrt b]\) has probability bounded below and \(|f_n|\le1/(n\sin\theta)\le 1/2\) for large fixed \(M\). Positive-integral Gaussian tails give \(E_bh^k\le C_k b^{-k}\); use \(h\le\theta^2/2\), \(h\ge 2\theta^2/\pi^2\) for the corresponding \(\theta\)-moments. Thus
\[
 1-r_n\asymp\min((n^2-1)/b,1),\qquad
 |b\,\partial_b r_n|=|b\,\operatorname{Cov}_b(h,q_n)|
 \le C(1-r_n).
\]
This includes rare high \(n\), not just the asymptotic fixed-order Bessel expansion. Multiplying by \(4r_n^3\) yields a uniform bound on the diagonal operator \(D_b=(b\partial_bK_b)/(1-K_b)\). Define it to be one on the \(n=1\) zero quotient. For every fixed \(n\ge2\), the [fixed-order expansion](https://dlmf.nist.gov/10.40) and its derivative (or the cosine covariance expansion and \(b^2\operatorname{Var}(\theta^2)\to6\)) give \(D_b(n)\to1\). So \(D_b\to I\) strongly, with bounded norms.

For an actual eigenvector \(\psi_i^a\), let \(\tilde\psi=e^{agV/2}\psi_i^a\). Its exact equation gives
\[
 \frac{1-K_b}{a}\tilde\psi
  =\frac{1-\alpha_i e^{-agV}}a\,\tilde\psi .
\]
For each bounded convergent spectral level this tends strongly to \((E_i+gV)\psi_i\), after choosing the convergent radial eigenvectors. Those levels are simple in the Dirichlet Schrödinger limit. Apply \(D_b\) and the outside half multiplication. The magnetic contribution is exactly \(g(VT+TV)/2\). Therefore \(J_a(c)\psi_i^a\to [c_t H+(c_t+c_s)gV]\psi_i\). The same equation bounds its norm by \(C_c(1+|E_i^a|)\) uniformly at fixed \(\epsilon\). Multiplying by the original \(\alpha_i^{N-2}\) pays this polynomial via the previous Bessel trace-tail bound at a slightly shorter **positive** comparison time; it does not remove the high common levels of the target measure. For each kept \(i\), strong convergence of the marked vector and convergence of all finite energy projections control the remaining \(j\) tail by completeness. This proves weak convergence of the full finite measures in the first, fixed-\(\epsilon\) time-mesh limit, including for real signed mixed marks by polarization. Finite-dimensional eigenvalue compression alone would not justify the conclusion.

For unequal energies the resulting complete source is precisely
\[
  (c_t+c_s)g\,V_{ji}.
\]
For a cross pairing of two marks the multiplier is \((c_t+c_s)(c'_t+c'_s)g^2\), which may be negative. The equal-energy component retains the Hamiltonian terms; it is not reclassified as positive-frequency weight. In particular \(c_s=-c_t\) is the exact cancellation direction in this limit. That balance corresponds to the two anisotropic couplings varying with the time step at fixed \(g,\epsilon\). No identification with the native four-dimensional stress factors is made.

## 2. Ordered normalized soft spectrum

For the literal \(V\) let \(\nu_\epsilon\) be the full signed-frequency **positive** Gibbs measure with mass \(e^{-BE_i}|V_{ji}|^2/\operatorname{Tr}e^{-BH}\) at \((E_j-E_i)/\epsilon\). The constant \(-\epsilon^2\) cancels. Double the radial interval to the \(2\pi\)-circle and restrict to the odd reflection sector; \(V\) preserves that sector. The classical Hamiltonian is \(h(x,p)=p^2-g\cos x\), with flow \(\Phi_t\); \(Z_{\rm cl}=\int e^{-Bh}\,dx\,dp\) over one full circle and all real \(p\). Then \(\nu_\epsilon\) converges weakly to the spectral measure of \(V(x)\) for the classical flow under \(e^{-Bh}/Z_{\rm cl}\). Indeed at each fixed \(t\), the exact characteristic function is the Gibbs trace of \(V\) and its \(e^{\pm itH/\epsilon}\) conjugate (either sign gives the same limiting even classical measure). Apply [fixed-time Egorov and compact functional calculus](https://math.mit.edu/~dyatlov/res/res_final.pdf) to the smooth energy-cutoff trace; the symbols are \(V\) and \(V\circ\Phi_t\), and the normalized trace is their phase space pairing. The odd-sector projection is \((I-R)/2\). For any compact smooth torus Weyl symbol \(s\), the reflection trace is \(\sum_{k\in\mathbb Z}\widehat s_{-2k}(0)=O(1)\), using the Fourier basis and the zero midpoint momentum of reflected modes. Lower symbol terms have the same bound (or trace norm \(O(1)\)). Ordinary trace has leading order \(\epsilon^{-1}\); the halves in numerator and denominator cancel. A smooth energy cutoff can then increase to infinity with uniformly small normalized Gibbs tail by the min-max bounds from the bounded potential and the Dirichlet sine eigenvalues. The trace argument is at fixed scaled time, not a uniform Egorov statement at times increasing in \(\epsilon^{-1}\). This limit inherits a genuine ordered Wilson mesh-to-rotor construction; it does not follow from discarding all hot pairs. In the classical measure the atom at zero is the squared orbit means (or their variance for a centered mark). Remove only that atom below.

## 3. A sharp positive-frequency separatrix tail

The effective \(V\)-period on a libration is half its position period because a half-turn in orbit time sends \(x\) to \(-x\). For a rotation it is its full period. For \(e=|E-g|>0\) near the separatrix the effective periods are
\[
 P_-(e)=\frac{2K(\sqrt{1-e/(2g)})}{\sqrt{2g}},\qquad
 P_+(e)=\frac{2K(\sqrt{2g/(2g+e)})}{\sqrt{2g+e}}.
\]
These follow by substituting \(x/2\) or \(\sin(x/2)=k\sin\phi\) in \(dt=|dx|/(2\sqrt{E+g\cos x})\). The [elliptic-integral endpoint expansion](https://dlmf.nist.gov/19.12.E1) gives both
\[
 P_\pm(e)=\frac{\log(32g/e)+O_g(e\log(1/e))}{\sqrt{2g}}.
\]
The effective periods decrease strictly away from the separatrix (both modulus and prefactor are monotone on the rotation side, and only the modulus varies on the libration side). Away from it \(P_\pm\) are uniformly bounded, including the bottom of the well and large rotations. For \(\delta>0\) small, a positive \(m\)-th harmonic lies in \((0,\delta]\) precisely for \(e\le e_{\pm,m}(\delta)\) on its side, with \(P_\pm(e_{\pm,m})=2\pi m/\delta\) and
\[
 e_{\pm,m}(\delta)=32g\, e^{-2\pi \sqrt{2g}\,m/\delta}(1+o(1))
\]
as \(\delta\downarrow0\), uniformly for integers \(m\ge1\), since the displayed period error is uniformly small on the interval with \(m=1\).

Use phase zero at the bottom crossing. For each fixed \(m\ge1\), if \(v_{\pm,m}\) is the Fourier coefficient of \(V\) in its effective period, then
\[
 P_\pm v_{\pm,m}\longrightarrow I=\int_{-\pi}^{\pi}
     \frac{1+\cos x}{2\sqrt{g(1+\cos x)}}\,dx=\frac4{\sqrt{2g}}.
\]
Subtracting the constant \(-1\) changes no nonzero harmonic. The pulse \(1+\cos x\) has bounded \(L^1(dt)\) uniformly near the separatrix, which also proves \(|v_{\pm,m}|\le C/P_\pm\) for every \(m\). For the limiting integral, the phase tends to one on every compact subinterval away from \(\pm\pi\). In an endpoint strip of angular width \(\eta\), the rotating pulse integral is \(O(\eta^2)\) from \(1+\cos x\asymp (\pi-|x|)^2\). For the librating side change to \(y=\sqrt{g(1+\cos x)}\) where the derivative is bounded above and below; its tail is bounded by \(C\int_{\sqrt e}^{C_g\eta} y^2/\sqrt{y^2-e}\,dy=O_g(\eta^2)\), including the turning singularity. This establishes the pulse convergence without a small fluctuation assumption.

Liouville measure disintegrates as \(dE\,dt\) on each orbit, directly from \(dp=dE/(2p)\) at fixed \(x\). There is one libration orbit of length \(2P_-\) and two rotations of length \(P_+\) at a given energy. Consequently the positive nonstatic weight is exactly
\[
 \nu_{\rm cl}((0,\delta])=
 \frac{2}{Z_{\rm cl}}\sum_{\pm}\sum_{m\ge1}
 \int_0^{e_{\pm,m}(\delta)}
     e^{-B(g\pm e)}P_\pm(e)|v_{\pm,m}(e)|^2\,de .
\]
The \(m\ge2\) terms together are \(O_{g,B}(\delta e^{-4\pi\sqrt{2g}/\delta})\) by the uniform coefficient and edge bound. For \(m=1\) substitute \(e=e_{\pm,1}y\), \(0<y<1\). For each fixed \(y\), \(P_\pm(e)/(2\pi/\delta)\to1\), and its reciprocal scaled ratio is at most one throughout. Dominated convergence and the pulse limit give
\[
 \boxed{\displaystyle
 \nu_{\rm cl}((0,\delta])\sim
  \frac{512\,e^{-Bg}}{\pi Z_{\rm cl}}\,
   \delta\,e^{-2\pi\sqrt{2g}/\delta}.}
\]
The factor 512 here uses full-cylinder \(Z_{\rm cl}\), the positive wing only, and \(V=\frac12\operatorname{Tr}U_p\). The matched source multiplies this formula by \((c_t+c_s)^2g^2\) if nonzero; if matched exactly there is no nonstatic measure. The elliptic period and semiclassical propagation inputs are classical, not discoveries in themselves. The calculation concerns this original Wilson mark, order of limits, and weighted two-branch tail.

## 4. What this pays and what it disproves

* For every fixed \(r>0\) the classical positive rescaled inverse moment is finite. Yet choose a fixed compact positive scaled interval of nonzero limiting mass, avoiding endpoint atoms, and apply weak convergence there. The same original normalized source in physical units retains a nonzero mass in an interval \(\epsilon[k,K]\). Its unscaled positive inverse-\(r\) cost is at least \(c\epsilon^{-r}\) for any fixed nonzero mismatch. With varying coefficient, any bounded budget in that family requires \(|c_t+c_s|=O(\epsilon^{r/2})\) **after** the time-mesh limit. This is necessary only; a finite-\(\epsilon\) uniform inverse moment does not follow. The exponential result is for an ordered limiting spectral measure on the punctured positive line: no interchange with a shrinking \(\delta(\epsilon)\), no assertion that the exact equal-energy atom converges separately, and no continuum Lorentz \(s\) identification on this fixed graph.
* Place the literal two Wilson marks in opposite open arcs with genuine clearances. Conditional on their two complete seams their connected covariance is exactly zero (nearest-time Wilson factorization, marks may span one step). After subtracting expectations their *entire* actual separated correlation is the covariance of those two original conditional means. The ordered nonstatic spectrum just computed survives this decomposition. Positive separation in physical time and exact cancellation of the zero-Bohr term therefore do not make those means small; the residual is not merely an exactly static torus plateau. Earlier [pure magnetic lower-band](2026-12-09-wilson-rotor-fixed-magnetic-tilt.md) and [within-arc thermal response](2026-12-11-wilson-rotor-retained-magnetic-score.md) did not identify the signed scale cancellation or the sharp ordered tail. Do not mistake the fixed-volume time-refinement statement for a growing four-dimensional volume.
* This falsifies both a normalized-to-rescaled frequency substitution and the use of conditional decorrelation plus a plateau notch as a bound on the retained dynamics. Maxwell, logarithmically soft and hidden-state controls remain: even a test that pays all rescaled inverse moments does not establish a physical threshold. At fixed \(g>0\) no vanishing potential, rare-field truncation or coherent-field removal was used. The anisotropic comparison and the source calibration must not be imported into the isotropic stress. No common gap or inverse-5/2 trace moment is asserted.
* **Next mechanism:** estimate the actual signed mismatch of the complete native normalized isotropic source on a fixed physical spatial/momentum block, at the original period and across the retained neutral mixing. A true upper comparison must pay the physical clock and both external means, not infer either from an integrable local shell limit. Do not repeat the open-rotor benchmark to refine these constants.

[Reproducible fixture](verify-wilson-rotor-rescaled-separatrix.mjs): independent stable AGM periods and physical-time quadrature check the branch factors, first-harmonic phase, limiting pulse, and leading two-branch integral across \(g,B\). These are numerical corroboration of the derivation, not exact spectral simulation or independent referee acceptance.
