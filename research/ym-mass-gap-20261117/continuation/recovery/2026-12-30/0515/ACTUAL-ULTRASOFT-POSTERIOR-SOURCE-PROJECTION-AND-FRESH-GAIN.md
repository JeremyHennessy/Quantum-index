# Actual source-specific forest filter gain: fresh curvature, stationary residual, and source-normalized ultrasoft posterior projection
2026-12-30 05:15 UTC, exact reviewed parent 5f60fe42104995065012e8ce648b49af0e1cfc2a. Independent Track A and root derivation. This strengthens the previous forest history observation to an actual operator norm estimate on the complete ultrasoft homogeneous source residual, including physical normalization on native delta=a^K, K>13. It does NOT upper-bound the retained posterior itself or pay the usual fixed-physical-frequency band.

Use original finite compact vacuum ground transform D0 (denoted D in formulas), g=kappa round, s_i=X_i l where X_i scaled invariant frame, F_i=X_i V, t_e=T_e phi/phi. For fixed pure-gauge forest S, indices i=(e,a), observed joint anti-development I innovations, history conditional expectation hat. f real or complex physical gauge-invariant; on relevant homogeneous spectral spans all smooth. Put m_f=hat f, p_i=hat s_i, w_{f,i}=phi^-1 X_i(f phi)=X_i f+f s_i, gain g_{f,i}=hat w_{f,i}-m_f p_i. Previous exact correlated-noise filter:
 dm_f=-m_Df dt+sum g_f,i dI_i.
Form on full past stationary filtration; finite-regulator bounded smooth drifts and conditional martingale limits justify. For all homogeneous f in actual P_(0,delta], centered, stationarity gives E||g_f||²=2 Re E bar(m_f) m_Df<=2delta||f||² and E g_f·g_Df <=2delta²||f||² by applying same to Df and CS. No eigenstate rank factor.

## 1. Source-specific fresh history gain curvature (fixed regulator)
Start at time 0 with only instantaneous forest coordinates (Haar product, independent of each invariant scalar). Then m_f(0)=0, p(0)=0, hat w_f(0)=0: gauge covariance and residual simultaneous root conjugation preserving tree coordinates makes charged vector conditional mean zero (each tree component has independent root group; full lattice invariant under those compatible rotations). The initial observation drift of gain in Brownian innovation is matrix
 L_ij=E[X_j w_i+w_i s_j | U_S(0)].
Products m p have no first Brownian coefficient at zero. On link e, diagonal trace over its three color directions
 sum_a L_ea,ea = E[Delta_g,e f+2s_e·grad_e f+f(Delta_g,e l+|s_e|²)|tree]
 = -2 E[D_e f+f t_e|tree]=-2 <f,t_e>_mu.
D_e f and f t_e invariant at one time, E D_e f=0 by reversible integration. If f homogeneous scalar, symmetry and original vacuum signed identity imply <f,t_e>=-<f,V-EV>/(3N), for every link. Thus
 E||L||_HS² >= (4|S|/(27N)) |<f,Vroot>|², Vroot=(V-EV)/sqrt(N).
At each fixed regulator, finite-dimensional smooth filtering Ito expansion yields lim_(t↓0) t^-1 E||g_f^fresh(t)||²=E||L||² and lim_(t↓0) 2 t^-2 E|m_f^fresh(t)|²=E||L||² (drift m_Df initially zero and bounded coefficients; Ito isometry dominates). This is a source-specific fresh information curvature, not raw time-return noise. For f a normalized actual scalar spectral projection of Vroot, RHS is the literal source mass. No uniform time radius in regulator asserted.

It does not bound physical energy by comparing fresh and stationary gains: for nested short and full histories, exact tower gives
 g_short=E[g_full|short]+Cov(m_full,p_full|short).
The extra covariance can encode already learned slow hidden information, absent from stationary new gain. In particular a lower on fresh gain is not a lower on full-past gain. This distinction is essential to avoid circularity.

## 2. Exact stationary gain second diffusion, all low coherent inputs
Original [H,X_i]=-X_i V (kinetic bi-invariant Casimir), hence D w_f,i=w_Df,i-f F_i and D s_i=-F_i. Filter p and w, use Ito product m p:
 dp_i=hat F_i dt+sum_j K_ij dI_j, K_ij=hat(X_j s_i)+Cov(s_i,s_j|hist).
 dg_f,i=[-g_Df,i+Cov(f,F_i|hist)-sum_j K_ij g_f,j]dt+sum_j H_f,ij dI_j,
 H_ij=hat(X_j w_i+w_i s_j)-m_f hat(X_j s_i+s_i s_j)-g_i p_j-p_i g_j.
All fields smooth finite regulator and stationary finite moments; exact conditional Ito. Trace on observed e:
 sum_a H_ea,ea=-2 hat(D_e f)-2 Cov(f,t_e|hist)-2 g_e·p_e.
Averaging and summing:
 E Tr H=-2(<f,t_S>-E[m_f hat t_S])-2 E g_f·p, t_S=sum_S t_e.
This is a real source-specific stationary residual response: source overlap NOT already captured by posterior drives the traced diffusion of gain, not a direct damping inequality.

Stationary Ito of ||g_f||² gives (for real, or Re complex)
 E||H||²=2 E g_f·g_Df-2 E g_f·Cov(f,F)+2 E g_f^T K g_f.
Original unweighted posterior Jacobian has useful exact bound by stationary Ito p:
 E||K||_HS²=-2 E p·hat F<=2 sqrt(E||p||² E||F||²)<=C N
since actual thermal scaled score and force moments uniform local. Also mean K_ij=-E s_i s_j-E p_i p_j (Haar integration by parts X_j divergence-free), signed negative semidefinite. Neither fact bounds adaptive g^T K g; small mean/HS does not control alignment with rare positive Hessian.

## 3. Actual ultra-soft source residual bound with explicit physical clock
The deterministic original semiconvex bound Hess_g l>=-C I and ground equation
 Delta_g l+|s|²=2(V-E0), 0<=V<=C kappa N
imply sym Hess upper<=C kappa N I and |s|²<=C kappa N pointwise (dimension O(N)). Since sym X_j s_i is Hess (frame skew connection drops), posterior K symmetric upper<=C kappa N I by Jensen covariance. Pointwise ||F||²<=C kappa N for actual scaled local forces; hence conditional covariance norm L² <=2 C sqrt(kappa N)||f|| (conditional contraction for hat fF and norm bound for m hat F). Together with exact band gain bound,
 E||H_f||² <= C[delta²+sqrt(kappa N delta)+kappa N delta]||f||².
No weighted Hess typicality assumed; this is a true finite-regulator estimate even if poor at physical scale. Trace CS and E||p||²<=CN then give
 **|<f,t_S>-E[m_f hat t_S]|/sqrt(N) <= C[(kappa N delta)^1/4+(kappa N delta)^1/2+delta+sqrt(delta)] ||f||.**
Let p_S=|S|/(3N), bounded below for a spanning tree. Define R_S(U0)=E[hat(t_S-Et_S)|U0] (double conditional expectation past forest then actual present state), a literal square-integrable configuration function, not a physical independent surrogate. Average over spatial/cubic orbit so R_S^sym invariant. For homogeneous f, <f,t_S>=-p_S sqrt(N) <f,Vroot>; E m_f hat t_S=<f,R_S^sym>. Duality over actual homogeneous P_(0,delta] yields operator/norm comparison
 ||P_(0,delta]^{hom}[Vroot+p_S^-1 R_S^sym/sqrt(N)]||_2
 <= C[(kappa N delta)^1/4+(kappa N delta)^1/2+delta+sqrt(delta)].
Thus on prescribed log path at fixed physical side N~a^-3, native delta=a^K with K>13, multiply by original physical signed-source factor 2a^-5/2: error tends to zero (indeed arbitrary additional powers by higher K). This pays the actual OMITTED source residual in an ultrasoft window, not just an absolute local mean; includes all contributing low-band vectors without rank cost. It forces that source into true history posterior, which can contain large amplitudes even with tiny fresh gain. Not useful for fixed physical cutoff delta=a Omega (kappa N delta huge). No inverse fifth bound even in tiny window because posterior's own arbitrarily small weight/energy denominator remains uncontrolled, and no claim about thermal offdiagonal near ties.

## 4. Remaining precise obstacle and falsifiers
A useful estimate in ordinary physical windows would need source-weighted K_s and force-covariance term, not mean K, unweighted HS or static gauge. More fundamentally even if weighted H small, source overlap may lie in posterior E[m hat t_S] rather than imply a physical gap. Actual stationary soft posterior gain can be small while the posterior amplitude large; prior exact slow OU observation comparator passes. The fresh gain proves source information is injected at early observed times but exact history-covariance correction blocks promotion to stationary gain. Use no auxiliary filter spectral threshold or generic entropy inference. No full E_rest, full inverse fifth, common threshold, all groups/continuum or external review.

Operator notation: O_S=P_present P_forest-past P_present on actual stationary path Hilbert, restricted at ends to L²(mu) current configuration, is positive self-adjoint contraction. R_S=O_S(t_S,c). It is not autonomous transfer or commuting with D. Even symmetry averaging cannot replace O_S t_S by -p_S O_avg V_c because O_S correlates with S-dependent nonhomogeneous t_S. The ultra-soft residual mass is at best O(sqrt(kappa N) delta^.5) from the proved bound, exponent .5 far below inverse-fifth requirement. Even where physically scaled norm negligible, singular tiny-energy denominators magnify residual; no uncut inverse-order transfer.
