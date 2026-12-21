# The original full signed Wilson source has a volume-uniform thermal retarded cone

December 21 UTC · Track A C/D1 · actual compact SU(2) spatial continuous-time Wilson Hamiltonian at original Gibbs period. The earlier electric-electric estimate of the full source depended on total Gibbs energy. A local four-moment identity removes that dependence without replacing the physical source by a clipped magnetic observable or assuming independence of the charged returns. This pays the spatial exterior of the positive-frequency window for the unchanged source, not the connected response inside it.

## 1. Product identity for the two unbounded endpoints

Let \(D,F\) be self-adjoint on the smooth invariant core, with \([D,F]=C\) extending to a bounded operator. For smooth \(\psi\),
\[
 \begin{split}
 \|FD\psi\|^2+\|DF\psi\|^2
   &=2\operatorname{Re}\langle D^2\psi,F^2\psi\rangle
       -2\operatorname{Re}\langle D\psi,CF\psi\rangle+\|C\psi\|^2 .
 \end{split}
\]
Indeed \(DF^2=FDF+CF\), so the real cross inner product \(\langle FD\psi,DF\psi\rangle\) is the first term without factor two minus the second without factor two. The difference \(DF\psi-FD\psi=C\psi\) then gives the claimed sum of squares. In particular it is incorrect to estimate the mixed products by assuming \(D,F\) independent or by assuming their joint fourth moment factors.

For any stationary density \(\rho\) assembled from eigenvectors in the core, with \(\operatorname{Tr}\rho D^4,\operatorname{Tr}\rho F^4\le M_4\), Hilbert–Schmidt Cauchy bounds the averaged first term by \(2 M_4\) and the second by \(2\|C\|\sqrt{M_4}\). The averaged sum of squares is thus bounded by \(2M_4+2\|C\|\sqrt{M_4}+\|C\|^2\). In
\[
 [D^2,F^2]=DCF+DFC+CFD+FCD
\]
the first and last pair with at most \(\|C\|\sqrt{M_4}\) each under \(\rho\). The middle two are paid by these mixed-product norms times \(\|C\|\), not a bound on total lattice energy. For \(\|C\|\le1\) this is \(C_{M_4}\|C\|\); for \(\|C\|\ge1\) use the direct stationary pairing \(2|\langle D^2\psi,F^2\psi\rangle|\) as an upper bound on the expectation's absolute value, costing at most \(2M_4\) after averaging. Therefore
\[
 |\operatorname{Tr}\rho [D^2,F^2]|
 \le C_{M_4}\min(1,\|C\|).
\]
All traces may be read as stationary quadratic forms with absolutely summable diagonal, not bounded products. Finite eigenvector sums establish the inequalities, then the two local fourth moments justify passage to the Gibbs trace.

## 2. Actual Wilson application, all common thermal energies

At the two endpoints use the opposite invariant normalized derivatives \(D=\sqrt a\,L_{e,\alpha}(t)\), \(F=\sqrt a\,R_{f,\gamma}\), with \(H=aK+\kappa W\) and the genuine interacting Heisenberg evolution. On the full compact product of links, left and right fields commute at time zero; both sums of their squared components are the same physical local Casimir. The [earlier electric endpoint cone](2026-12-17-wilson-electric-endpoint-retarded-cone.md) gives
\[
 \|C\|\le C_\mu a\kappa |t|e^{-\mu d(e,f)+v|t|},\qquad v=C_\mu\sqrt{a\kappa}.
\]
It identifies the bounded extension by differentiating bounded opposite rotations in smooth forms, and does not assume bounded electric fields. Exact finite-box Wilson eigenvectors are smooth by elliptic regularity with a smooth bounded potential; the dynamics preserves Sobolev cores of the fixed box by elliptic graph equivalence. Charged intermediate vectors occur upstairs, not in a prematurely projected neutral product.

Now use the [joint actual Gibbs electric-label moment](2026-12-18-wilson-thermal-electric-label-exponential.md) at \(a=(2\kappa)^{-1}\), \(B\ge B_0>0\) and its stated sufficiently-large-\(\kappa\) regime. Each one-component \(L\) or \(R\) commutes with its link Casimir, so its fourth power is bounded by \(N_e^2(N_e+2)^2\) before multiplying by \(a^2\). The existing singleton exponential bound at scale \(\sqrt\kappa\) gives a \(B_0\)-dependent constant on this normalized fourth moment, uniform in the volume and coupling. Stationarity gives the same bound for \(D(t)\); it gives no product commutation or factorization. This is an original Gibbs expectation in the Gauss sector, not a global heat-trace margin or a bound assuming all common energies are low. Thus
\[
 |\langle[(\sqrt a\,L_{e,\alpha})^2(t),
               (\sqrt a\,R_{f,\gamma})^2]\rangle_B|
 \le C_{B_0,\mu}\min(1,a\kappa |t|e^{-\mu d(e,f)+v|t|}),
\]
where fixed multiplicative constants are absorbed. The total-volume factor in the December 17 thermal form argument is unnecessary. This uses the existing [compact-model operator locality](https://arxiv.org/abs/1810.02428) framework only as background; the mixed-product improvement above is the explicit new step.

For the mixed term \((\sqrt a\,R)^2,\kappa w_p(t)\), use \([F^2,B]=F[F,B]+[F,B]F\) with the bounded mixed endpoint estimate of the same prior note. The local first derivative second moment is bounded from the fourth moment, leaving \(C_{B_0,\mu}\kappa\sqrt a\,e^{-\mu d+v|t|}\). The magnetic-magnetic term is the established force cone, \(C_\mu a\kappa^2 |t|e^{-\mu d+v|t|}\). Assign the full signed local density \(J_x\) by distributing plaquettes evenly to their four corners and links evenly to their endpoints. Their exact extensive sum is \(aK-\kappa W\) up to the global sign convention. Finite local incidence and a fixed shift of support distances then give a volume-free prefactor
\[
 |\langle [J_x(t),J_y]\rangle_B|
 \le C_{B_0,\mu}
 \big[(a\kappa+a\kappa^2)|t|+\kappa\sqrt a\big]
               e^{-\mu d(x,y)+v|t|}.
\]
There is no cooling or selection of only vacuum vectors in this bound. It is a retarded commutator estimate, not a claim of ordinary Euclidean clustering.

## 3. Exact rest-shell spatial exterior and boundary

Normalize the original scalar as \(V^{-1/2}\sum_x J_x\). In the positive \(h_\eta\)-filtered commutator response, the displacements outside radius \(R\) now contribute at most
\[
 C_{B_0,m,\mu}
  [ (a\kappa+a\kappa^2)/\eta+\kappa\sqrt a ]
   (1+R)^3 e^{-\mu R+v/(2\eta)} .
\]
This uses the same [odd compact-time filter](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md) with constant inverse Fourier \(L^1\) norm, support \(|t|\le1/(2\eta)\), and strictly positive lower bound on \([\eta,2\eta]\). Translation invariance cancels the \(1/V\) factor in the two source factors; a spatial shell has at most cubic growth with periodic saturation. The original KMS differences are retained by the commutator. No absolute covariance or sign assumption is needed inside or outside the cone. At fixed physical resolution \(\eta=\ell\epsilon\) and \(R=\lceil R_{\rm phys}/\ell\rceil\) with \(\mu R_{\rm phys}> v/(2\epsilon)\) by a fixed margin (using the uniform upper bound for \(v\)), this exterior contribution survives all fixed polynomial physical normalizations on logarithmic running, **uniformly in the enclosing torus**. If \(R\) covers the torus the exterior contribution is zero. This is still only the exterior. A gapped and a gapless model can both have this retarded structure; the **inside** connected neutral correlation, genuine thermal near-degeneracy and isotropic continuum are not paid.

[Exact replay](verify-wilson-full-source-local-moment-retarded-cone-2026-12-21.mjs) checks 62,400 real integer matrix product/commutator identities. The analytic stationary identity and existing actual one-link input justify the unbounded operator case; the fixture is not a simulation of the interacting lattice.
