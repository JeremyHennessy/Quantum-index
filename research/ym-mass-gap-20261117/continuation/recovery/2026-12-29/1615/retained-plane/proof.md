# Actual noncofacial checkerboard exterior: slow connected cross-source covariance survives conditional independence

Dec 29 16:15 UTC Track A, same e1aa187... head. Additive local-only. This is an actual compact Wilson conditional geometry and ordered weak-coupling/large-plane countercontrol to using local conditional gap/independence as ambient retained-mean decay. No claim of ambient distribution probability at prescribed coupling.

## 1. True conditional Wilson plane and checkerboard source decomposition

On a nondegenerate 3D periodic cubic spatial lattice of side M>=L+2 (leave boundary space, choose M~L if desired), select x-directed links at one x coordinate, indexed by y,z in L×L square. Fix all other spectator links to I along full native periodic time interval B; seam gauge can be fixed I in actual Gauss-averaged physical trace (conditional density, positive support). Each selected x link has native kinetic -Delta_round/(2 kappa) and exactly four incident xy/xz plaquettes. With spectator transverse links I each plaquette term is h(U_i U_j^-1), h=1-Re tr_avg, between nearest neighbors in square or fixed U_j=I exterior. No other magnetic terms vary. Thus literal conditional Hamiltonian
 H_k=-sum_i Delta_i/(2 kappa)+V_k,
 V_k=kappa sum_{e=(i,j) interior or fixed-boundary edge} h(U_i U_j^-1).
All edges counted once including each boundary incidence. This is a conditional subsystem of actual original Wilson FK law, not a prescribed new free-field action. Outside-only terms zero/constant, original full magnetic source restricted equals V_k plus constant. Full signed vacuum source conversion uses 2b V, retain b. The conditional vacuum of subsystem (B->infty at each finite k,L) is positive simple by ellipticity. At finite B the conditional physical path is valid at fixed spectator history/seam I, with small actual positive-support neighborhoods. Uniform probability of these histories under original ambient law not established.

Partition sites black A and white C by parity. Every interior edge touches one black and one white. Black active spatial links mutually noncofacial, no variable-variable plaquette within black. For each black i assign magnetic mark V_i(t)=kappa sum of terms of its incident edges (including boundary). Assign remaining white-to-fixed-boundary edge terms to retained-only mark W_partial(t), a function of white paths. Then V_k=sum_black V_i+W_partial, exact original conditional full source.

At finite periodic B, after conditioning white entire paths H, black path law is product of independent single-link compact Wilson FK loops (each driven by its retained staples); this is exact regardless of arbitrary fixed outer spectator paths/nearby seam. Thus for i!=j,
 Cov(V_i(t),V_j(0))=Cov(E[V_i(t)|H],E[V_j(0)|H]).
Cross with W_partial and W_partial autocovariance also belong exactly to retained means since W_partial measurable H. Let p=L^2 and define
 C_cross,k,B(t)= (1/p) [sum_{i!=j} Cov(V_i(t),V_j(0)) + cross with W_partial in both directions + Cov(W_partial(t),W_partial(0))].
Equivalently full root covariance (1/p)Cov(V_k(t),V_k(0)) minus (1/p)sum_black Cov(V_i(t),V_i(0)). It is exactly CONNECTED CROSS contribution of retained conditional means, not the local conditional mixed response. It does not include the same-cell retained mean covariance, which may have signs in compact model. Therefore cross lower alone does not assert total retained mean covariance lower.

## 2. Rigorous fixed-L thermal oscillator convergence of actual compact subsystem

Graph connected to Dirichlet fixed exterior. Round distance d(U_i,I) satisfies sum_i d_i^2<=C_L sum_edges d(U_i,U_j)^2 by path-to-boundary triangle/Cauchy, and h>=c d^2 on compact SU2 sphere. Hence V_k>=c_L kappa sum d_i^2; also V_i,V_k<=C_L kappa sum d_i^2. Unique potential minimum all U_i=I. Scale local coordinates U_i=exp(x_i/sqrt kappa) on round S^3. Uniform compact x gives
 V_k -> (1/2)sum_edges |x_i-x_j|^2 = (1/2)x^T K x,
 K=Dirichlet square lattice Laplacian (4 diagonal, -1 neighbors).
Rescaled kinetic form converges to Euclidean (-Delta)/2, Jacobian and metric locally uniformly converge; graph K positive for fixed L.

Details sufficient for spectral/source moments: choose IMS cutoff at all d_i~kappa^-1/4; localization error O_L(kappa^-1/2), outer potential lower c_L kappa^1/2->infty. Inside rescaled chart metric/volume comparable Euclidean and quadratic potential with relative error tending zero for fixed L (Dirichlet coercivity bounds coordinate sum by edge differences; Taylor remainder controlled by small chart). Smooth Euclidean oscillator trial states cut off in chart give minmax upper each fixed eigenvalue. For lower, uniformly bounded energy subspaces concentrated by potential bound, uniformly bounded local H^1 after chart embedding, Rellich on compact balls plus tail <=C/R^2 yields strong L^2 subsequences; form lower semicontinuity/minmax gives limiting eigenvalues with multiplicities and no extra finite-energy states. Unique positive ground converges strongly; isolated spectral clusters converge via this compactness argument. Convergence only at fixed L, no rate in L asserted.

Uniform source moments at fixed L: R(q)=(1+kappa sum_i d_i^2)^1/2 has |grad_g R|<=1 a.e. Ground form identity for real Lipschitz f,
 (1/2)integral |grad(f phi)|^2 + integral V_k f^2 phi^2
 = E0 integral f^2 phi^2+(1/2)integral |grad f|^2 phi^2.
Using f=R^m (smooth approximation), V_k>=c_L(R^2-1), E0<=C_L trial, induction gives uniform E R^{2m} all fixed m. So each V_i phi and total V_k phi converge strongly in local rescaled L^2 to oscillator source vector (tail uniformly integrable, compact local source convergence). Semigroup matrix elements <centered V_i phi,e^-t(H-E0) centered V_j phi> converge uniformly for t in any fixed compact interval bounded away from 0 by finite spectral truncation and high-energy exponential tail. Equal-time moments also converge by strong source vectors. No claim of continuous-path TV (would be invalid for differing diffusion metrics); none needed for cross identity. For each fixed k,L then B->infty, finite periodic conditional covariances converge to conditional vacuum by trace-class compact spectrum and bounded source. Choose arbitrarily large B afterward to approximate all finite t in interval; exact finite-period cross-retained identity remains. For each finite B,k,L strict inequalities persist on small positive-support exterior history neighborhoods by bounded continuous potential and smooth endpoint kernel dependence. No lower uniform probability.

## 3. Exact oscillator scalar cross-retained long-time computation

Three independent color components. Dirichlet normalized sine modes psi_mn(y,z)=2/(L+1) sin(pi m y/(L+1)) sin(pi n z/(L+1)); eigenvalues
 lambda_mn=4-2cos(pi m/(L+1))-2cos(pi n/(L+1)), omega=sqrt lambda.
Each edge vector b_e=e_i-e_j (boundary e_i). K=sum_e b_e b_e^T. Ground time covariance per color Gamma_t=(1/2)K^-1/2 exp(-t K^1/2). Source edge mark v_e=(1/2)|b_e^T x|^2. Exact Gaussian Wick:
 Cov(v_e(t),v_f(0))=(3/2)(b_e^T Gamma_t b_f)^2 >=0.
Full plane-root source covariance
 C_V(t)= (3/(2p))Tr(K Gamma_t K Gamma_t)=(3/(8p)) sum_mn omega^2 exp(-2t omega).
For 1<=t<=L, lower C_V(t)>=c t^-4: if t small relative L choose mode indices m,n comparable L/t (positive fraction in dyadic range), cardinality >=c(L/t)^2, omega~1/t. For t comparable L use lowest mode lambda_11~L^-2, exp bounded below, yielding cL^-4~ct^-4. Upper same order from mode sum if needed.

Each interior/boundary discrete edge gradient satisfies |b_e^T psi_mn|<=C omega_mn/(L+1) from sine difference; boundary sin(pi m/(L+1)) bound same. Thus uniformly e,f,
 |b_e^T Gamma_t b_f|<=C L^-2 sum_mn omega exp(-t omega)<=C t^-3 for 1<=t<=L,
using c sqrt(m^2+n^2)/L <=omega<=C sqrt(m^2+n^2)/L and radial sum shell count O(r). Each black cell has <=4 incident edges; Wick same-cell source covariance <=C t^-6. Sum divided by p <=C t^-6. Therefore
 C_cross,osc(t)=C_V(t)-(1/p)sum_black Cov(v_i(t),v_i(0)) >=c t^-4-C t^-6 >=c' t^-4
for fixed T0 sufficiently large and T0<=t<=L. This is exactly the cross-retained contribution in this checkerboard decomposition; no assumption of exterior independence. In particular integral_T0^L t^4 C_cross,osc(t)dt >=c(L-T0).

By fixed-L convergence of section 2, for any L sufficiently large take kappa large depending L and then B large depending k,L so actual compact conditional C_cross,k,B(t)>=c'' t^-4 uniformly on [T0,L] (choose approximation error <=c'/(2L^4)). All actual source terms and signs preserved. For arbitrarily large separation in native time, every cross-cell covariance here belongs to retained exterior means despite exact independence of each active black path conditional on white. This is a concrete collective multi-link falsification of treating conditional gap or active innovations as complete connected scalar decay. It is stronger than merely proving full plane harmonic slow mode: locates its slow contribution explicitly in cross-retained means and actual source decomposition.

Optional exact oscillator full retained check (not necessary for compact proof): given all white paths on full line, black conditional Gaussian independent with covariance G(t)=e^-2|t|/4 per color and means m_i=G*sum_{neighbors} x_j. For cell v_i=2|x_i|^2-x_i.sum neighbor +const, centered innovation is 2(|xi_i|^2-3G(0))+xi_i.a_i where xi_i=x_i-m_i and a_i=4m_i-sum neighbor. Conditional covariance at t,0 is 24 G(t)^2+G(t) a_i(t).a_i(0); different cells zero. E|a_i|^2 uniformly C because E|x_j|^2 uniformly bounded (mode sum L^-2 sum 1/omega finite in 2D), and conditional Jensen for m_i. Thus full root innovation covariance absolute <=C e^-2|t|, and full oscillator retained covariance >=c t^-4-Ce^-2t. This uses full-line oscillator conditional product, not asserted as compact full retained covariance convergence; compact cross result above avoids conditional-path convergence entirely.

## 4. Explicit physical calibration and limits

p=L^2 plane root used above. Original entire cubic spatial root normalization is 1/sqrt(N_full), N_full~M^3, so actual conditional root source covariance is p/N_full times displayed plane-root result, and multiply exact nonstatic coefficient (2b)^2 as appropriate. For M~L, t~L gives native full-root cross lower c L^-5, and weighted integral t^4 dt up to L lower order 1 (NOT plane-root divergence L). With h~1/L physical time fixed and conventional engineering h^-5/2 on native root, conditional cross lower is order 1 in this ordered weak-coupling limit (if additional prescribed b factors, carry their square). This does not establish actual physical covariance: kappa chosen large AFTER L with no control compatible with logarithmic kappa(h), and spectator-history probability unproved. The inverse-fifth positive spectral measure is full source only; retained cross contribution need not itself have positive spectral measure, although weighted covariance integral lower is valid. No uniform physical gap/counterexample implication. Maxwell and logarithmically improved gapless controls remain; actual typical retained exterior and nonlinear physical-scale limit remain precisely unpaid.
