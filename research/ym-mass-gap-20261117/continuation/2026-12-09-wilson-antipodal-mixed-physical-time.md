# An actual mixed Wilson bridge survives temporal refinement at fixed physical time

December 9 UTC · Track A C/D1. This extends the [fixed-regulator mixed witness](2026-12-09-wilson-symmetric-bridge-mixed-defect.md), not the [shrinking spectral band](2026-12-09-wilson-thermal-rotor-collapsing-band.md). In the actual four-edge open Wilson square the optimal additive approximation of a normalized midpoint plaquette has a strictly positive original-law error floor at fixed physical time when the lattice time step tends to zero and a genuine spatial Wilson potential has fixed small nonzero accumulated strength. The spatial regulator is fixed.

## Antipodal norm and lower bound

Use the square's exact physical character basis chi_n with kinetic eigenvalues lambda_n=(I_(n+1)(beta)/I_1(beta))^4, temporal spacing 1/beta, r=floor(beta/16), b=2r, and period N=2b=4r. Insert V=chi_1/2, with sup norm 1, at the true midpoint of a b-step block. Write R_u^* for the infimum, over real f in L2 of the actual single-endpoint marginal, of ||m_u(x,y)-f(x)-f(y)|| in the actual endpoint pair law; m_u is the actual midpoint conditional mean at spatial coupling u.

At N=2b the endpoint density is A^b(x,y)^2/Z_N for either transfer A, so the squared residual norm is **exactly** ||B_R||_HS²/Z_N, where B_R has kernel A^b(x,y)R(x,y). This uses neither endpoint independence nor mixing. At u=0 put c_ij=2 cosh(r log(lambda_i/lambda_j)) and rho_ij=V_ij-c_ij (M_f)_ij, the true midpoint-normalized entries. Since chi_1 chi_2=chi_1+chi_3, the exact three-entry test gives

    rho_12 - g rho_01 - h rho_03 = (1-g)/2,
    g=c_12/c_01, h=c_12/c_03.

Indeed (M_f)_12=(M_f)_01+(M_f)_03, while the corresponding V entries are 1/2, 1/2, 0. Put W_ij=(lambda_i lambda_j)^b. Including both orders of the three pairs in the Hilbert--Schmidt norm and using weighted Cauchy--Schwarz gives

    R_0^* >= sqrt(2/Z_N) |g-1| / (2 sqrt(W_12^(-1) + g² W_01^(-1) + h² W_03^(-1))).

## Full normalization and the physical-time limit

The [fixed-order Bessel asymptotic](https://dlmf.nist.gov/10.40.E1) gives -beta log lambda_n -> E_n=2n(n+2). To justify the full trace, [the integral formula](https://dlmf.nist.gov/10.32.E2) and integration by parts give I_(k+1)/I_k = E_k[t] for the density proportional to e^(beta t)(1-t²)^(k-1/2) on [-1,1]. Conditional on q=|t| this expectation is q tanh(beta q). This is increasing in q, whereas advancing k tilts its law by decreasing 1-q². The covariance is nonpositive by expanding the product of differences on two independent copies. Thus I_(k+1)/I_k <= I_2/I_1 for k>=1, and the same fixed-order asymptotic gives -beta log(I_2/I_1)->3/2. Since N/beta->1/4, lambda_n^N<=exp(-c n) uniformly for some c>0 and large beta. Dominated convergence gives Z_N -> Z_*=sum_n exp(-E_n/4). This is the exact square trace, not a general extensive estimate.

The weights tend to W_ij=exp(-(E_i+E_j)/8), and c_ij tend to 2 cosh((E_i-E_j)/16). With E_0,E_1,E_2,E_3=0,6,16,30, the lower bound tends to a strictly positive delta because g->cosh(10/16)/cosh(6/16)>1. This explicit analytic constant is about 0.01585 (numerical illustration only).

## Nonzero accumulated interaction without exchanging limits

Take T_u=e^(uV/2) K_beta e^(uV/2), u=alpha/beta with alpha>0 independent of beta. Top normalization cancels from the trace-normalized law. On the complete path the kinetic change of measure is the normalized exp(u sum_j V(X_j)); its ratio and hence the endpoint ratio lie between exp(-2Nu) and exp(2Nu). Conditional on the two endpoints, only the b-1 interior factors reweight the block, so |m_u-m_0|<=exp(2bu)-1 pointwise. The equivalent marginal norms admit the same additive class. Thus

    R_u^* >= e^(-Nu) [R_0^* - (e^(2bu)-1)].

It follows that liminf R_(alpha/beta)^* >= exp(-alpha/4)[delta-(exp(alpha/4)-1)]>0 for every 0<alpha<4 log(1+delta). The accumulated spatial tilt Nu tends to alpha/4, not zero. No smallness radius at fixed beta is passed uncritically to the limit, no spectral-basis perturbation is needed, and the original period is the same throughout.

## Decision

Universal vanishing of the optimal additive residual for normalized even Wilson marks is false even through temporal refinement at fixed physical block width. Pivot to a consequence of the actual selected source, not another generic additive fit. This calculation does not bound the selected stress, supply a small positive-frequency bound, treat growing spatial volume or remove any Maxwell, log-soft, hidden-state, extensive or normalization control. The weighted inverse moment, common mass gap and manuscript readiness are unchanged. [Diagnostics](verify-wilson-antipodal-mixed-physical-time.mjs): 14,400 original-law density/conditional comparisons, additional norm checks and six kinetic pages. They are not interval proofs or independent referee review.
