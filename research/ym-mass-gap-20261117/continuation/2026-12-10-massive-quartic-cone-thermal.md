# The vacuum light cone removes the first thermal line, not the second

December 10 UTC · Track A D1/C · base b4ce56c980eeaaa9bc458da903bec20ec52337f6.

**Result.** A closed future-cone spectral test keeps every positive-energy reconstructed vacuum state, without assuming a gap. It exactly rejects same-mass one-particle thermal scattering. In a strictly vacuum-gapped massive scalar control, the fixed quartic local mark nevertheless has a positive two-particle channel **inside that cone**. Its exact leading low-temperature, low-frequency density and resolved cooling cost are below. Thus a vacuum-preserving cut can buy substantial phase space, but it cannot substitute for an interacting bound on the surviving channel.

## 1. Preserve the vacuum before trying to remove thermal scattering

Use physical four-momentum \(K=(\omega,\mathbf q)\), \(\omega>0\), on the same joint frequency-momentum measure. The closed selector \(K^2=\omega^2-|\mathbf q|^2\ge0\) is the identity on a relativistic reconstructed vacuum spectrum satisfying the spectrum condition; include the light cone to retain any genuinely massless weight. A strict interior mask may lose such weight. One must prove joint convergence or a controlled cone collar before using the sharp selector on finite bare Wilson pages; the [existing ordered frequency result](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md) alone does not prove this. The test is not a new local cylinder insertion and does not change the actual native normalization.

For equal-mass future on-shell \(p,p'\), \((p'-p)^2=2m^2-2p\cdot p'\le0\), with equality for \(m>0\) only when \(p=p'\). Thus no strict positive-frequency one-particle-to-one-particle transition in a single mass band survives. This is kinematics, independent of the size or spin of a matrix element. It does not exclude transitions within a many-body continuum or different mass species. For the usual free massive harmonic Wilson-like scalar time transfer at spacing \(a\), \(E_a(\mathbf p)=2a^{-1}\operatorname{arsinh}(\sqrt D/2)\), \(D=(am)^2+4\sum_i\sin^2(ap_i/2)\), satisfies
\[
 |\nabla E_a|^2=\frac{\sum_i\sin^2(ap_i)}{D(1+D/4)}<1 .
\]
On each finite mesh with \(m>0\) this rejects all equal-branch one-particle transfers in the same continuum cone, with the shortest momentum lift on the Brillouin torus. It does **not** assert exact finite-mesh vacuum cone support (lattice dispersion differs), nor an interacting Wilson dispersion bound.

## 2. A true normalized cone residual in the massive Gaussian control

Use the original Euclidean period \(B\) in three infinite spatial dimensions, obtained by the thermodynamic limit of the massive scalar Gibbs measure. Use a fixed vacuum Wick mark \(W=:\!\phi^4\!:_0/4!\), not the scalar stress trace. With thermal Wick convention the fixed mark differs by a lower quadratic chaos and a constant. Different Wick chaoses are orthogonal in the actual Gaussian state, the plateau is excluded, and the quadratic's only subthreshold term is same-mass one-particle scattering, rejected above. Consequently the low cone spectrum of the literal fixed \(W\) is exactly that of its quartic chaos. The [earlier literal free trace control](2026-12-09-massive-stress-thermal-clock-threshold.md) in contrast is quadratic and has no soft cone signal at all. Positive thermal cuts of this kind are classical; compare [Weldon 1983](https://doi.org/10.1103/PhysRevD.28.2007) and [Kobes–Semenoff 1985](https://doi.org/10.1016/0550-3213(85)90056-2). The calculation below is a joint scaling comparison, not a new cutting rule.

Set \(E_{\mathbf p}=\sqrt{m^2+|\mathbf p|^2}\), \(d\Pi=d^3p/[(2\pi)^3\,2E_{\mathbf p}]\), \(n_B(E)=(e^{BE}-1)^{-1}\). Use forward initial Gibbs weight and density relative to \(d\omega\,d^3q/(2\pi)^3\). Wick expansion of the connected covariance gives \(D_B^4/4!\). Its \(2\to2\) term has coefficient \(1/4\) and weight
\[
 \int \prod_{i=1}^4 d\Pi_i\ (2\pi)^3\delta^{(4)}(p_3+p_4-p_1-p_2-K)
          n_B(E_1)n_B(E_2)(1+n_B(E_3))(1+n_B(E_4)).
\]
This uses the original period and includes all spectator occupations by exact Gaussian normalization, not a heat trace bound. The two final Bose factors approach one **uniformly** at low temperature, and the initial factors equal \(e^{-B(E_1+E_2)}(1+O(e^{-Bm}))\) uniformly. The labeled two-final-body phase space under this convention is
\[
 \frac{1}{16\pi^2}\sqrt{1-\frac{4m^2}{s_+}},\quad
 s_+=(p_1+p_2+K)^2\ge4m^2
\]
on the future cone. In the rest frame integrate the energy delta using
\(d(2\sqrt{m^2+p^2})/dp=2p/\sqrt{m^2+p^2}\); there is no extra symmetry quotient because the Wick coefficient already counts the two equal labels.

Other quartic terms: \(0\to4\) has frequency at least \(4m\); \(3\to1\) and \(4\to0\) are impossible for a future-timelike or null \(K\). For \(1\to3\), invariant mass conservation implies
\[
 9m^2\le m^2+2(E\omega-\mathbf p\cdot\mathbf q)+K^2
     \le m^2+4E\omega+\omega^2 .
\]
Thus \(E\ge7m^2/(4\omega)\) when \(0<\omega\le m\). The three-body phase space grows at most polynomially: insert the invariant squared mass of one pair and use two bounded two-body phase volumes over an interval of length at most \(s_+\). The initial energy tail is bounded by a polynomial times \(\exp[-c_m B/\omega]\) (one may absorb the polynomial into half of the exponential). This is negligible in the low-temperature scaling below, including arbitrarily small positive \(\omega\). All channels have been included on the cone.

## 3. Exact low-temperature shape without selecting final momenta

Write \(u=B\omega\), and take \(B\to\infty\) uniformly for \(0\le u\le U\), \(|\mathbf q|\le\omega\), for every fixed \(U\). At \(\omega=0\) use the right diffuse density limit, not a diagonal atom. In the initial integral set \(\mathbf p_i=\sqrt{m/B}\,\mathbf v_i\). Then, uniformly along every subsequence of bounded \(u\) and allowed \(\mathbf q\),
\[
 B(E_1+E_2-2m)\to (|\mathbf v_1|^2+|\mathbf v_2|^2)/2,\qquad
 B(s_+-4m^2)\to m\bigl(|\mathbf v_1-\mathbf v_2|^2+4u\bigr).
\]
The \(\mathbf q\) cross term vanishes at this scale since \(B|\mathbf q|\le U\) and the scaled total incoming momentum is \(O(B^{-1/2})\) at each fixed \(\mathbf v_i\). Rationalizing \(E_i-m\) bounds the scaled exponent from below by \(c_m\min(|\mathbf v_i|^2,|\mathbf v_i|)\). For the rescaled final phase space use \(s_+\le(E_1+E_2+\omega)^2\), \(E_i-m\le|\mathbf v_i|^2/(2B)\), and \(s_+\ge4m^2\), yielding an integrable polynomial prefactor against that tail. This justifies dominated convergence and uniformity by the compact-subsequence argument; the \(1\to3\) thermal remainder is uniformly negligible. Hence the full point density of \(W\) in the cone is
\[
 h_B(\omega,\mathbf q)
 =\frac{\sqrt m}{1024\pi^{11/2}} B^{-7/2} e^{-2mB}
                     [\Psi(u)+o(1)],\qquad
 \Psi(u)=\frac{\mathbb E\sqrt{|\mathbf Z_1-\mathbf Z_2|^2+4u}}{4/\sqrt\pi},
\]
where the \(\mathbf Z_i\) are independent standard real 3D Gaussians. In particular \(\Psi(0)=1\). To check the normalization, the two initial phase measures supply \(m B^{-3}/[4(2\pi)^6]\), the square root supplies \(B^{-1/2}/(2\sqrt m)\), and the joint Gaussian integral at zero is \((2\pi)^3(4/\sqrt\pi)\). The remaining phase factor is \(1/(16\pi^2)\) and the Wick factor is \(1/4\). This is the forward convention; the midpoint would multiply the profile by \(e^{-u/2}\).

For a fixed smooth compact spacetime smearing with bounded Fourier–Laplace multiplier \(F\), take \(F(0,\mathbf0)\ne0\). Multiplying by \(|F(\omega,\mathbf q)|^2\) and integrating exactly over \(|\mathbf q|\le\omega\) gives, uniformly in the same regime for positive \(\omega\),
\[
 g_B^{\rm cone}(\omega)
 =\frac{\sqrt m\,|F(0,0)|^2}{6144\pi^{15/2}}
    e^{-2mB} B^{-7/2}\,\omega^3[\Psi(B\omega)+o(1)].
\]
The \(\omega^3/(6\pi^2)\) phase volume is usable gain, not an assumed source derivative. At each fixed \(B>0\) a similar dominated limit in the two-particle integral at \(K=0\) gives \(g_B^{\rm cone}(\omega)\sim c_B\omega^3\), \(c_B>0\): the outgoing threshold surface has initial-product measure zero, and all Bose factors are bounded by constants at that fixed B. The one-to-three part vanishes faster than any power. Thus even the exact cone does not make the fixed-period unregularized inverse-\(q\) moment finite for \(q\ge4\).

## 4. Implication for the target test, and what is not proved

For shells \([\Omega/2,\Omega]\), \(B\Omega\to0\), the resolved inverse-seven statistic from this residual is comparable to \(e^{-2mB}B^{-7/2}\Omega^{-3}\). In particular with \(\Omega_j=2^{-j}\) and
\[
 2mB_j = 3\log(1/\Omega_j)+\gamma\log\log(1/\Omega_j)+O(1)
\]
it is summable exactly when \(\gamma>-5/2\). Neither a fixed finite period nor a theory with gap in its vacuum automatically gives the interacting stress bound. The useful Wilson direction is a joint physical space-time test that preserves the closed vacuum cone and actually pays the surviving nonlocal neutral correlations, rather than trusting an energy-only scalar subtraction. A lattice-to-continuum cone collar, physical normalization, and an interacting bound on that residual are still missing. No native inverse-5/2 moment, mass-gap proof, or manuscript status change follows. In particular do not use the free two-particle threshold as an interacting assumption to prove the mass gap.

[Reproducible internal fixture](verify-massive-quartic-cone-thermal.mjs) checks the independent invariant-mass quadrature and lattice velocity bound. 48 invariant-mass quadrature pages and 4,800 lattice velocity checks passed; the largest high-period relative shape error was about 0.0252%. No separate referee or physical experiment.
