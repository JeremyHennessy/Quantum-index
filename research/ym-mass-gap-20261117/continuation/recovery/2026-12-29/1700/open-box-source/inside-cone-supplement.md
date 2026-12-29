# Additive actual inside-cone source amplitude countercontrol

Same full compact open-box Wilson vacuum and exact quotient/spectral limit from main proof. Goal distinguish low source shell and full E_rest lower from plausible claim that spatial inside-cone amplitude itself becomes negligible. This is a localized spatial sum in actual ordered family, not prescribed κ(h) estimate.

Work first in rigorously justified fixed-n thermal oscillator. For one fixed face orientation ij, face basis product of edge sine v_{m_i},v_{m_j} and node cosine u_{m_k} on remaining axis, m_i,m_j>=1,m_k>=0. Write normalized product psi_m(p) on such faces. Same orientation magnetic-field scalar color covariance at native time t:
 B_t(p,q)=sum_m psi_m(p) psi_m(q) w_m(t), 
 w_m(t)=(lambda_i+lambda_j)/(2 omega_m) exp(-t omega_m)>=0.
Indeed row of curl in product mode maps transverse link coeffs to sqrt(lambda_i)a_j-sqrt(lambda_j)a_i, orthogonal longitudinal gradient; its squared norm lambda_i+lambda_j. Original transverse coordinate covariance 1/(2 omega) e^-t omega, so exact. This is same-orientation magnetic-field covariance, not the quadratic stress itself.

For t>=T0 and n>=C0 t, face diagonal average >=c t^-4: normalized trace over orientation faces equals count^-1 sum w_m; choose all m in a range comparable n/t so omega~1/t, lambda_i+lambda_j~1/t², count >=c(n/t)^3. Each w_m~1/t. Uniform diagonal upper <=C t^-4 from |psi_m|<=C n^-3/2, omega comparable |m|/n, radial shell count O(r²), sum omega e^-t omega <=C n³/t^4. Therefore a fixed positive fraction of all faces of that orientation have B_t(p,p)>=c' t^-4 (otherwise bounded diagonal average impossible).

For displacement r with p+r valid same-orientation face, each sine/cosine product has
 |psi_m(p+r)-psi_m(p)| <= C |r| omega_m n^-3/2
by mean-value bound on frequencies; thus
 |B_t(p,p+r)-B_t(p,p)| <= C |r| n^-3 sum omega_m² e^-t omega_m <= C |r| t^-5.
Choose fixed eta>0 small so for good base face p, |r|<=eta t yields B_t(p,p+r)>=c'/2 t^-4. Exclude boundary layer of thickness eta t; proportion O(eta t/n), so choose C0 sufficiently large and still retain a fixed positive fraction of good interior faces. Each has >=c t³ valid integer displacements (T0 large).

Original oscillator plaquette scalar magnetic mark v_p=(1/2)|Bfield_p|² (3 colors), centered positive-time covariance via Wick = (3/2) B_t(p,q)^2. All orientation-pair covariances also nonnegative squares, although only one same-orientation subset needed. Complete-root inside spatial cone contribution defined with exact source normalization:
 C_inside,osc(t)= E^-1 sum_{all plaquette pairs dist(p,q)<=eta t} Cov(v_p(t),v_q(0)).
Good faces count comparable n³, nearby valid same-orientation pairs count comparable t³ each, each covariance >=c t^-8. E~n³, hence C_inside,osc(t)>=c t^-5. This is truly inside a cone of radius eta t, not from distant pairs or zero-spatial-mode representation alone.

At fixed n,t and finite pair set, actual compact open-box vacuum source covariance converges to above by same source-vector strong spectral convergence (each individual kappa h_p multiplication <=C R² and moments uniform). Thus choose kappa sufficiently large depending n,t so actual full compact C_inside,k(t)>=c' t^-5. Actual compact individual orientation correlations need not have sign; finite-sum convergence is enough, no unjustified Wick sign in non-Gaussian model. Original full nonstatic signed vacuum source coefficient 2b and additional physical factors retained exactly; source covariance uses magnetic representative justified only in actual vacuum.

At physical tau=h t and n≥C0 t (can choose n~C0 t, so physical side n h~C0 tau finite), the engineering squared h^-5 gives actual ordered-family inside-cone contribution >=c tau^-5; cone radius h eta t=eta tau, physical and local to time scale. This directly falsifies any uniform *o(1)* inside-cone amplitude inference from mere locality/weak compact geometry in all weak trajectories. Same massless five-power as low-frequency spectral shell; not a claim inside/outside splitting preserves nonnegative individually in actual compact, and not prescribed logarithmic coupling/periodic boundary. No full interacting ambient continuum implication; remaining target requires actual dynamical low-weight suppression at prescribed refinement, not excluding distant cone tail alone. Main proof unchanged.
