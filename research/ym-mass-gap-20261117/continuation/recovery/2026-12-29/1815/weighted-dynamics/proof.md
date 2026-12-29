# Actual Wilson ground-transform entrance-energy estimate and weighted resolvent-source pressure

December 29, 2026, Track A. Native compact spatial-lattice regulator, actual continuous-time Kogut–Susskind/Wilson Hamiltonian; cold vacuum only. This supplements the 18:00 original vacuum multiplication filter without changing previous evidence. It improves both worst-case filter amplitude and unrestricted real-tilt form coefficient. It does not establish a physical low-frequency source upper or mass gap.

## Setting and actual ground-state bounds

Let N be the number of spatial sites of a compatible nondegenerate finite cubic torus (links = 3N, plaquettes = 3N; bounded-degree variants only require comparable counts). kappa >= 1, product metric g = kappa times unit round SU(2), normalized product Haar. Use the original H = -Delta_g/2 + V, V = kappa W = kappa sum_p (1-Re tr U_p/2). The unique strictly positive normalized kinematic ground phi is invariant under every local gauge symmetry because H commutes with those symmetries and the positive ground is unique. Thus it is the actual physical ground. Compact elliptic positivity and smoothness apply at each regulator. Write l=log phi, mu=phi^2 dq and D=-L/2, L=Delta_g+2 grad l . grad (ground transformed H-E0). Its reversible Markov semigroup is P_t=e^{-tD}.

0 <= V <= C kappa N. Also 0 <= EV <= E0 <= C N: for the final upper bound take a product smooth Haar-normalized bump on each link of angular radius O(kappa^-1/2) about I, with per-link kinetic energy O(1), and each plaquette deficit O(1/kappa) by the triangle inequality on the compact group and 1-cos(theta)<=theta^2/2. The trial may be kinematic because the actual kinematic ground is physical.

The following global Harnack estimate involves no propagation gap:
    osc l <= C kappa N.                                                (1)
For a self-contained heat-kernel argument, on one round SU(2) let k_s denote the Haar heat kernel of Delta_round/2. Peter-Weyl gives k_s(theta)=sum_{n>=0}(n+1) exp[-n(n+2)s/2] sin((n+1)theta)/sin theta, with continuous values at the endpoints. Hence k_s<=C s^-3/2 for 0<s<=1. For theta<=c sqrt(s), choose a fixed sufficiently large R, retain n+1<=R/sqrt(s), and choose cR<=1/2. On this retained range the character is >=c'(n+1), so the partial sum >=c''s^-3/2; the absolute tail is <=C s^-3/2 int_{R/2}^infty (1+x^2)e^{-x^2/2}dx and can be made less than half. Constants may be adjusted for s in a fixed interval next to 1. Thus local k_s>=c_1 s^-3/2 for theta<=c_2 sqrt(s). To get a global lower at s=1/kappa, take m=ceil(C_0 kappa) steps, each time s/m. Follow a shortest geodesic of length <=pi with m equal intervals and integrate each intermediate point in a ball of radius c_2 sqrt(s/m)/4. Choose C_0 sufficiently large that all successive distances <=c_2 sqrt(s/m). Each normalized Haar ball has volume >=c_3(s/m)^3/2. Convolution gives k_s>=c_4^m (s/m)^-3/2 >=exp(-C kappa), uniformly. The upper and lower product heat kernels at native time 1 (metric g) are therefore bounded by exp(+-C kappa N). Feynman-Kac sandwich exp(-Vmax) k_1(q,y)<=K^H_1(q,y)<=k_1(q,y) and e^{-H}phi=e^{-E0}phi imply (1) by taking ratio of its upper and lower bounds. Constants do not use a physical gap, cooling speed or logarithmic trajectory.

## Uniform entrance occupation, actual original law

Let Q_q be the actual ground diffusion started from q, and W_q the scaled product Brownian law started from q (not gauge projected). On [0,T], the exact positive Radon-Nikodym density is
  dQ_q/dW_q = exp(E0 T - int_0^T V(X_s) ds) phi(X_T)/phi(q).
It integrates to 1 by the ground eigenfunction equation. Relative entropy is finite at fixed regulator, nonnegative, and therefore
  int_0^T P_s V(q) ds
     <= E0 T + P_T l(q)-l(q)
     <= C N (T+kappa).                                                (2)
There is also an exact one-sided tail: Q_q(int_0^T V >= E0 T+osc l+x)<=e^{-x} for x>=0, since on this event the RN density itself is <=e^{-x}. This is a cumulative uncentered-energy tail, not a centered soft source concentration.

(2) holds for EVERY starting field, including rare rough ones; it is a time-integrated pressure, not instantaneous equilibrium or decay to the mean. An exact identity (not needed for inequality) also follows directly from the ground equation:
  -D l = V - E0 + |grad l|^2/2.                                       (3)
Equivalently the Brownian relative entropy is (1/2) int_0^T P_s |grad l|^2(q) ds via Doob drift. No nonlocal transport or approximate Gaussian law has been used.

## Uniform actual resolvent amplitude

Let A_eta=eta(D+eta)^-1, eta>0, gamma weight w_r(t)=eta^r t^{r-1} exp(-eta t)/(r-1)! for positive integer r. Its semigroup representation A_eta^r= int w_r(t) P_t dt is exact. For any nonnegative f of time with cumulative a(T)<=bT+c, integration by parts gives
  int w_r f = -int w_r' a
      <= b[1+t0 w_r(t0)] + c w_r(t0),  t0=(r-1)/eta.
Indeed drop the part where w_r'>=0, and integrate -w_r' t and -w_r' from t0 to infinity. Boundary terms vanish, including at 0 when r=1 by a(0)=0. Since w_r(t0)=C_r eta, (2) gives
  0 <= A_eta^r V(q) <= C_r N (1+kappa eta) uniformly in q.              (4)

Define actual centered scalar F=(V-EV)/sqrt N, and G_r=A_eta^r F. For eta kappa<=1:
  ||G_r||_infty <= C_r sqrt N.                                        (5)
This removes a factor kappa from the earlier C kappa sqrt N bound, even for arbitrary initial fields. It does NOT say the centered filter is small in absolute terms. Since the original signed homogeneous rest S=b(V-T) satisfies S phi = b(2V-E0)phi, its nonstatic vacuum vector is 2b F phi times the root normalization. The engineering calibration (e.g. h^-5/2 on root amplitude, squared h^-5) is carried without alteration. The filter is a multiplication only on the original vacuum vector; no claim that it filters all thermal Bohr entries.

Equation (3) also proves the exact alternate cancellation
  A_eta^r(V+|grad l|^2/2-E0)
    = -eta (A_eta^{r-1}l - A_eta^r l).
As both resolvents preserve constants and contract sup norm, by (1) the RHS has magnitude <=C eta kappa N. The gradient-square here is the **stochastic drift energy**, not the signed kinetic operator T. This pays the sum with V; the centered original V itself remains unknown. In the vacuum, E|grad l|^2/2 = ET so the sum is centered. It would be incorrect to infer original stress suppression from this cancellation.

## Improved unrestricted weighted source form

The 18:00 weighted identity is now strengthened for all r>=1. For complex form-domain u let Gamma(G)[u]=(1/2) int |u|^2 |grad G|^2 dmu, J(G)[u]=int G^2 |grad u|^2 dmu. Product and integration by parts (first on smooth u, then density) give
  Gamma(G)[u] <= 2 int |u|^2 G DG dmu + 2 J(G)[u].                     (6)
To verify constants, set A=int |u|^2|gradG|^2, B=J. From D G^2=2G DG-|gradG|^2, A=2 int |u|^2 G DG - int G grad|u|^2 . gradG <=2 int ... +2 sqrt(AB) <=2 int ... +A/2+2B. Thus A/2<=2 int ... +2B. Elliptic regularity ensures G_r smooth at fixed regulator; multiplication by smooth bounded functions maps the form domain. D form = (1/2) int |grad u|^2 dmu.

For r>=2, DG_r=eta(G_{r-1}-G_r), and (5) in both factors gives the first term of (6) <=C_r eta N ||u||^2. The last term <=C_r N <u,Du>. For r=1, do not apply raw sup to F: DG_1=eta(F-G_1), 2G_1 DG_1<=2eta |G_1||F|<=C eta(V+EV) pointwise by (5) and V>=0. The original potential satisfies V<=D+E0 as a **quadratic form** through the unitary ground transformation; E0,EV<=CN. Therefore for every r>=1 and eta kappa<=1,
    Gamma(G_r) <= C_r N (D+eta I) as quadratic forms.                 (7)
This is valid on arbitrary test states, not merely low-energy states preserved by an assumed evolution. No high-energy D^2 error or rare-event test-state loss. Constants independent of N,kappa,eta (fixed r). Compared to the previous C_r kappa^2 N kinetic and eta kappa N scalar terms, this removes both kappa penalties.

For a mean-zero real time profile chi=g' on [0,B], g(0)=g(B)=0, conjugate the actual tilted ground semigroup with e^{s g(t) G_r}; the symmetric part of its instantaneous generator (using the product formula, skew first-order term cancels in the real quadratic form) is -D+s^2 g(t)^2 Gamma(G_r). For |s| ||g||_infty sqrt(C_r N)<=1/sqrt 2, (7) absorbs the D term and yields log ||S_s|| <= C_r s^2 eta N int g^2. Complex modulus is dominated by real tilt via actual positive FK kernels. Hence real radius ~1/(sqrt N||g||_infty), scalar K=C_r eta N int g^2. Applying the already verified relative analytic low-band derivative bound still produces native shell upper O_r(N) at eta~1/B~h epsilon for normalized cosine profile, multiplied by the full physical squared factor. This is not physically adequate (N~h^-3 at fixed physical volume); no inverse moment, fixed physical covariance, continuum existence, or gap is closed.

## Precise limitation of the weighted kinetic approach

One cannot replace the actual weighted kinetic term J(G)[u] by an unweighted form coefficient smaller than the uniform amplitude simply by invoking rare events, equilibrium L^p bounds, or small vacuum variance. For any real smooth gauge-invariant G on this compact lattice,
  J(G)[u] <= a <u,Du>+ b ||u||^2 for ALL gauge-invariant u in the form domain
with b finite at a fixed regulator forces a>=2||G||_infty^2.

Proof: for epsilon>0 let a smooth nonzero gauge-invariant bump z have support where G^2>||G||_infty^2-epsilon (take a smooth function of G^2). On a nondegenerate torus pick a real analytic nonconstant gauge-invariant plaquette trace f. Its gradient cannot vanish on an open subset (real analyticity, connected manifold), so int z^2 |grad f|^2 dmu>0. Choose u_n=z exp(i n f). Then |grad u_n|^2=|grad z|^2+n^2 z^2|grad f|^2 exactly. Divide the form inequality by <u_n,Du_n> and let n->infty. The b term vanishes and the weighted form ratio is >=2(||G||_infty^2-epsilon). Now let epsilon->0. This is an actual physical gauge-invariant test sequence in the same compact Hilbert space; no arbitrary signed source substitution. It does not show a lower bound on ||G_r||_infty at physical eta, nor that the **direct Gamma form** cannot be improved by a different identity. It only excludes getting a smaller uniform weighted-kinetic coefficient from ordinary-law rare-value or moment control alone without paying filtered sup or changing the energy-pressure method. Since the remaining extensive coefficient is unclosed, do not keep optimizing this route's coupling prefactors.

## Falsification and scope

The occupation law (2) and weighted form (7) use genuine interacting compact Wilson structure: the local potential positivity, volume energy trial, compact heat kernel, and exact ground diffusion. They do not use a large-coupling perturbation, conditional exterior truncation, or a mass assumption. Their generic positive-potential variants also hold in a suitable massive or gapless comparator and hence cannot alone generate a mass. In particular the prior transverse Maxwell inverse-fifth logarithmic obstruction and hidden low spectral weight are compatible with these estimates; the improved bound is still absolute, not relative to the surviving physical source. Actual centered retained neutral/exterior covariance and long-time physical dynamics remain unpaid. The next scientifically decisive step must bound that dynamics, or prove a genuinely smaller direct source form, rather than quote (2) as equilibrium mixing.

No remote writes, main merge, Phase 15, external contact, spending or priority claim.
