# A genuine Wilson plaquette can carry a neighboring physical spectral line

December 11, 2026 UTC · Track A D1/C · base 74e50c710f42abbbae76b575602d0fc30063e5c0.

**Result.** A connected compact SU(2) Wilson cylinder has an exact neutral transmission mechanism that is absent in the [disjoint-spectator cancellation](2026-12-11-wilson-seam-response-spectator.md). A new rail with Haar-reset temporal links can have a genuine local **temporal plaquette** score whose physical off-diagonal amplitude is precisely a marked two-endpoint product in the neighboring system. In a one-rail spectator this includes an explicit vacuum-to-adjoint line with gap \(4/(ba)+o(1/(ba))\) and a nonvanishing marked amplitude as \(b\to\infty\) at fixed time step \(a\). The **spatial bridging plaquette's own score** projects to a scalar and has no such line. Positivity of all retained temporal couplings can be ensured by continuity at each fixed regulator, not uniformly. This is a native Wilson subsource in a deliberately anisotropic, spatially thin control, not the isotropic stress trace or a counterexample to the four-dimensional mass gap.

## 1. An actual compact plaquette connecting two spatial rails

Use a finite spatial lattice with a periodic direction of one link, hence a self-link \(V\) at a vertex on an existing compact Wilson spectator lattice. Attach one more row with self-link \(U\) and a spatial connector \(P\) between the two vertices. Every declared time uses the original periodic lattice with time step \(a\) and even \(N\) (take \(N\geq4\) for separated one-step marks). This is a legitimate thin anisotropic Wilson cylinder: the elementary spatial square in the one-link periodic direction and the new transverse row has ordered holonomy \(UPV^{-1}P^{-1}\). Its action enters with \(\kappa>0\) at each slice; put
\[
 w(U,P,V)=\tfrac12\mathrm{Tr}(UPV^{-1}P^{-1}).
\]
This is not a product-action ansatz or an independently added source. Gauge transformations act by conjugation on each self-link and by the left and right vertex actions on \(P\); \(w\) is invariant. The one-link direction deliberately does not describe an isotropic spatial refinement.

Start at temporal couplings zero **only on \(U,P\)**. They now have exactly normalized Haar convolution. Keep the arbitrary existing spectator kinetic transfer and magnetic multiplication \(K_S,M_S\), on its Gauss-invariant Hilbert space. Gauge averaging and integrating the rank-one \(U,P\) factors show that the full physical kinetic operator is \(K=J K_S J^*\), where \(J f=f(\text{spectator fields})\) includes constants in \(U,P\). The added vertex gauge acts trivially on this rank-one sector; the spectator's Gauss averages are unchanged. At zero couplings one must keep this *physical positive support*, not take logarithms on the null complement.

For normalized Haar \(dg\), define \(c_n(\kappa)=\int e^{\kappa\mathrm{Tr}(g)/2}\chi_n(g)dg\) for the highest-weight \(n\) character and \(d_n=n+1\). Direct change of variable \(U\mapsto U P V^{-1}P^{-1}\) gives \(\int e^{\kappa w}dU\,dP=c_0(\kappa)\), independent of the spectator. Define the physical isometry \(I_\kappa=c_0(\kappa)^{-1/2}e^{\kappa w/2}J\). The usual positive compact [Wilson site transfer](https://bib-pubdb1.desy.de/record/396349) satisfies
\[
 T_\kappa=M_S^{1/2} e^{\kappa w/2}\,K\,e^{\kappa w/2}M_S^{1/2}
 =c_0(\kappa)\, I_\kappa T_S I_\kappa^*,\qquad T_S=M_S^{1/2}K_S M_S^{1/2}.
 \tag{1}
\]
All nonzero eigenvalues are thus exactly the spectator eigenvalues scaled by the same constant. \(\operatorname{Tr}T_\kappa^N=c_0(\kappa)^N\operatorname{Tr}T_S^N\) and true vacuum-relative energies are unchanged, including any light levels. With distinct \(\kappa_t\) the same representation applies to each adjacent step with left/right isometries and scalar \(\sqrt{c_0(\kappa_t)c_0(\kappa_{t+1})}\); the original periodic trace telescopes and cancels exactly. This also permits holding both source-endpoint plaquettes fixed while changing other spectator action factors. No volume heat trace is replaced by a vacuum trace in (1).

## 2. Exact compression of the original marked plaquettes

Let \(a_n(\kappa)=c_n(\kappa)/(d_n c_0(\kappa))\). Conditional on all spectator fields the \(U,P\) pairs are independent between time slices. Central convolution, or Schur orthogonality at the same fixed \(P,V\), gives
\[
 \mathbb E_\kappa[\chi_n(U_t)\mid V_t]=a_n(\kappa)\chi_n(V_t).
\]
In particular, for two *distinct* slices \(i,j\), the connected \(U\)-character covariance is exactly \(a_n(\kappa_i)a_m(\kappa_j)\) times the original spectator covariance of the two corresponding characters. In the language of conditional covariance, the within-conditional term is zero and the entire signal sits in the correlated exterior means. No claim about coincident insertions follows. The Wilson Weyl-angle integral gives \(a_n(\kappa)=I_{n+1}(\kappa)/I_1(\kappa)\), by \(\chi_n(\theta)\sin\theta=\sin((n+1)\theta)\) and the elementary Bessel recurrence. This is standard central convolution, not a claimed new character identity.

For the **spatial bridge score itself**,
\[
 I_\kappa^*w I_\kappa=c'_0(\kappa)c_0(\kappa)^{-1}I.
\]
The physically mean-subtracted projected spatial score is zero. It would be incorrect to infer from this that all original source charges on the new rail are paid.

For the genuine **temporal plaquette on the added rail** let \(G_t\) be the time-edge variable at its vertex. The local derivative of the Wilson exponent in the active temporal coupling is
\[
 F_t=\tfrac12\mathrm{Tr}(U_t G_t U_{t+1}^{-1}G_t^{-1}).
\]
If the group kernel is normalized before differentiating, there is only an additional scalar; at zero active coupling the derivative of its Haar normalizer is zero. This \(G_t\) is Haar and independent of \(U,P\) conditional on the spectator when the two declared added temporal couplings vanish. Schur averaging gives \(\int F_t\,dG_t=\chi_1(U_t)\chi_1(U_{t+1})/4\), where \(\chi_1\) is the fundamental character. Conditional integration of \(U,P\) on the two endpoints uses independent actual spatial-slice tilts. The full \(T_\kappa[F]\), with the original \(F\) inside the temporal step and \(C_1\) the multiplication by \(\chi_1(V)\), has the positive-support compression
\[
 \boxed{\, I_\kappa^*T_\kappa[F] I_\kappa
      =c_0(\kappa)\frac{a_1(\kappa)^2}{4}\, C_1 T_S C_1. \,}
 \tag{2}
\]
This follows also by testing the transfer kernel against \(I_\kappa f,I_\kappa g\): the two half-spatial weights together with the isometries supply one \(e^{\kappa w}\) at each end, and the two \(c_0^{-1/2}\) normalizations leave one \(c_0\). With two endpoint couplings, replace the prefactor by \(\sqrt{c_0(\kappa_t)c_0(\kappa_{t+1})}\,a_1(\kappa_t)a_1(\kappa_{t+1})/4\). Unlike the direct spatial score, the effective temporal mark is not scalar. No eigenvalue of an auxiliary stochastic update or electric diagnosis was used as a physical energy.

With blank propagation separating temporal mark blocks, inserting (1) and (2) in the periodic trace removes the isometries and common \(c_0\) factors. Spectral packets built from the projected one-step mark therefore use the actual centered signed operator on the original physical clock, not a static \(\chi_1^2\) substitution. Centering subtracts a multiple of \(T_S\) and does not change the off-diagonal amplitude. Adjacent touching marks and completely unpadded paths that permit the rank-zero complement as an intermediate state are not included in this statement.

## 3. Explicit positive soft line and strictly positive-coupling controls

Choose the spectator to be just one rail with pure central temporal Wilson convolution at coupling \(b>0\). Its physical basis consists of class characters and the normalized transfer eigenvalues are \(r_j(b)=I_{j+1}(b)/I_1(b)\). Positivity and strict ordering follow from these coefficients and [Soni's modified-Bessel inequality](https://doi.org/10.1002/sapm1965441406); for the specific stability argument below it suffices to isolate the nonzero adjoint cluster below the simple vacuum \(r_0=1\). The exact Clebsch–Gordan relation \(C_1\chi_0=\chi_1,\ C_1\chi_2=\chi_1+\chi_3\) gives
\[
 \left\langle\chi_0,\frac{I_\kappa^*T_\kappa[F] I_\kappa}{c_0(\kappa)}\chi_2\right\rangle
   =\tfrac14\,a_1(\kappa)^2\,r_1(b) >0,\qquad
 E_2-E_0=-a^{-1}\log r_2(b) \sim 4/(ba).
\]
The last equivalence uses the [fixed-order large-argument Bessel asymptotic](https://dlmf.nist.gov/10.40#i), or Laplace expansion of the same angle integral. At fixed \(\kappa>0\) the amplitude tends to \(a_1(\kappa)^2/4\). At weak bridge \(\kappa\) it starts at \(\kappa^2/64\) times \(r_1(b)\); the corresponding squared spectral weight starts at fourth order in the bridge. It is a neutral even line, so discarding only center-odd marks cannot justify a source-blind suppression.

At the actual \(N\)-period, the forward weight from this line includes \(Z_S^{-1}\) and the genuine right-end heat pad; it has not been proved order one at fixed \(N\) as \(b\to\infty\). In the explicitly different order of fixed \(b\), then \(N\to\infty\) on the forward left anchor with a bounded right blank, \(Z_S\to1\) and the forward vacuum line survives. Taking \(b\to\infty\) *after that* gives a nonvanishing amplitude and vanishing excitation scale on this fixed spatial system. No interchange of thermal, volume, or continuum limits has been made.

All statements above were exact at zero added temporal couplings. The witness also persists **along an explicit strictly positive family**. Write \(s=b_U+b_P\) for the two positive added temporal couplings. Their normalized kernel factors each lie between \(e^{-2b_e}\) and \(e^{2b_e}\) because the bare Wilson half-trace is in \([-1,1]\). The product differs from \(1\) pointwise by at most \(e^{2s}-1\). After gauge integration the absolute unmarked kernel difference is therefore dominated by \((e^{2s}-1)\) times the zero-added-coupling normalized nonnegative Markov kernel. The same domination applies to the difference of \(F\)-marked kernels since \(|F|\leq1\) and \(F\) is unchanged. Schur's test, followed by the two bounded \(e^{\kappa w/2}\) factors, gives
\[
 \|T_s-T_\kappa\|,\ \|T_s[F]-T_\kappa[F]\|
 \le e^\kappa(e^{2s}-1)
\]
in the pure spectator rail example, with constant independent of \(b\). Restriction to the same physical support for gauge invariance (not the zero-added-coupling **positive** support) does not increase the bound. The simple vacuum and adjoint transfer eigenvalues of \(T_\kappa\) are separated from their nearest neighbors by order \(1/b\), including the infinitely many other labels by monotone ordering. The large-\(b\) expansion supplies these gaps from \(r_0,r_1,r_2,r_3\). For \(s=o(1/b)\), resolvent contour integration around each of the two original eigenvalues gives projection difference \(O(bs)=o(1)\), and the perturbed eigenvalues shift by \(O(s)\) by the minimax bound. There is one perturbed eigenvalue in each isolated cluster, with log-ratio gap still asymptotic to \(4/(ba)\). The corresponding \(F\)-marked transition amplitude divided by \(c_0(\kappa)\) tends to the same strictly positive limit. For example take \(b_U=b_P=b^{-2}\). The exact projection formulas (1)–(2) are not asserted for positive added couplings. This controlled family remains strongly anisotropic; it does not keep the added couplings comparable to \(b\).

## 4. What this rules out and what remains

This differs from the [interacting all-collar obstruction](2026-12-11-compact-interacting-wilson-all-collar-lock.md), where the literal source already lived on the surviving rotor, and from the [isotropic high-energy doublet](2026-12-11-isotropic-wilson-hot-doublet.md), where a different mirror-odd source reached a hot pair. Here a **neutral local temporal plaquette** on an added rail inherits an actual physical line from an arbitrary connected exterior via a genuine bridge. The direct spatial bridge response, by contrast, is null once centered. Even a benign exact spatial score and a genuine Haar reset do not upper-bound both terms needed for the signed exterior comparison. A factor reweighting of an actual participant cannot be removed as if the exterior factored away.

A useful next mechanism must establish suppression of the **actual induced operator of the complete signed normalized stress**, or use independent ambient physical coherence/decay estimates on all retained channels. The single native temporal term may carry a small coefficient or cancel other terms in the complete trace; neither possibility is decided here. This cylinder does not approach a four-dimensional isotropic continuum. A gapless spectator would also transmit its weight under (2); hidden states and rare-source amplification have not been excluded. No original inverse-5/2 moment, null exclusion, common threshold on a dense family, or scientific priority is established.

[Verification](verify-wilson-connected-holonomy-source-transfer.mjs): 441 direct quaternion-angle/axis Haar integrations against independent Bessel ratios, 49 scalar direct-spatial score checks, 384 numerically independent Haar fusion checks, ten marked transfer readbacks (five large-\(b\) gap checks), and 36 temporal-link source-coefficient checks. The exact Gauss/transfer argument is analytic; these are scoped internal fixtures, not an external referee or continuum simulation.
