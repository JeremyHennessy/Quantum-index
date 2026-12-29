# Actual original-H multiharmonic pressure subtraction with positive kernel and controlled error

2026-12-29 18:00 UTC cycle; base 9cd650de02e3626601b046a2d7966db7093f2f10. Track A D1. This is an actual same-H vacuum pressure combination, not a replacement observable or an independent thermal ensemble. The prior 17:45 actual norm-curvature floor c/B concerned individual raw pulse curvature. We exhibit an exact signed combination that removes resolved high-native weight with arbitrary fixed power, retaining a positive kernel on all energies. The separate mixed curvature upper remains open.

## 1. Constructive high-band cancellation without reconstructing the spectrum

At each regulated actual compact Wilson H, use E0 vacuum, D=H-E0, centered A0=(V-EV)/sqrt(N), and its positive vacuum spectral measure mu. Retain the original complete signed source by the established off-diagonal identity, with the actual physical multiplicative calibration (do not change it). For j=1,...,k let chi_j(t)=sqrt(2)cos(2 pi jt/B)/B. Let c_j(B) be the second derivative at zero of the *actual* vacuum diagonal of the time-ordered linear source pulse S_z, or equivalently its log curvature (first derivative zero). The exact formula from 17:45 applies to every j:
c_j = int Q_j(BE) mu(dE),
Q_j(x)=2x/(x²+y_j)-4x²(1-exp(-x))/(x²+y_j)², y_j=4 pi² j².

Use dimensionless signed coefficients
a_j = product_i y_i / product_(i != j)(y_i-y_j).
Then exact partial fractions give sum_j a_j/(u+y_j)=product_i y_i/product_i(u+y_i)=P_k(u).
Differentiate with respect to u; sum_j a_j/(u+y_j)²=P_k(u) sum_j 1/(u+y_j).
Consequently the *actual curvature combination*
C_k(B)=sum_j a_j c_j(B)=int q_k(BE) mu(dE),
q_k(x)=2x P_k(x²)[1-2x(1-exp(-x)) sum_(j=1)^k 1/(x²+4 pi²j²)].

For every x>0 the decreasing positive summand has sum bounded by the full integral from zero:
2x sum_(j>=1) 1/(x²+4 pi²j²) <= int_0^infty 2x/(x²+4 pi²t²)dt=1/2.
Hence x P_k(x²) <= q_k(x) <= 2x P_k(x²) for all x>0 (and q_k(0)=0). There is no sign-indefinite spectral remainder. On x in [1,2] the lower bound is even uniform in k: P_k(x²) >= exp(-x² sum_j 1/y_j) >= exp(-1/6), using sum 1/j²=pi²/6. Therefore mu([1/B,2/B]) <= exp(1/6) C_k(B) (at endpoints as positive spectral bands). This pays both signs of pulse cancellation at the mathematical level, not by bounding each log norm separately. The actual vacuum pulse identity is exact at fixed regulator; no positive-time continuum assumptions or hard-band projection of the observable used.

With actual uniform native m1=int E mu(dE)<=C (17:45), q_k(x)<=2(product y_j)x^(1-2k). For every M>0,
int_[M,infty) q_k(BE) mu(dE) <= 2(product y_j) B^(1-2k) M^(-2k) m1.
In particular k=4 suppresses high native E>=M by O(B^-7), unlike O(B^-1) for raw single harmonic. This is a quantitative resolved subtraction from actual full spectral source curvature using only k bounded pulses and a *positive exact residual*; it is not a guessed high-band value or a cancellation of unobserved numbers. It can also be implemented by actual source curvature calculation with rigorous absolute errors. The proof applies to vacuum diagonal curvatures, NOT independently maximized operator-norm curvatures or raw count variances. Uniform upper on the signed combination is a new missing inequality.

## 2. Conditioning: exact coefficients and adaptive resolved native scale

Partial fraction coefficients explicitly simplify:
a_j = 2(-1)^(j-1) y_j (k!)² / ((k-j)!(k+j)!).
Indeed i²-j²=(i-j)(i+j), with the omitted i=j factor recovered by 2j. Their absolute values are bounded by 2 y_j; hence sum |a_j| <= 8 pi² k(k+1)(2k+1)/6. A validated absolute error eta per raw curvature adds at most this factor times eta. This is polynomial, not an exponentially ill-conditioned finite difference in the number of distinct harmonics. In particular the coefficient bound does not require knowledge of the Wilson spectrum.

There is even a uniform resolved tail bound with logarithmically many profiles: if x>=X>=2 pi k, each factor y_j/(x²+y_j)<=1/2. More usefully P_k(x²)<=2^{-(k-1)} y_1/x², by reserving the j=1 factor. Thus for BM>=2 pi k,
int_[M,infty) q_k(BE)mu(dE) <= 2 y_1 2^{-(k-1)} M^-2 B^-1 m1,
using q_k<=2xP_k and ∫ E^-1 <=M^-2 m1. For fixed native M and B→∞, choose k=ceil(p log_2 B), satisfying the condition eventually; high tail O(B^(-p-1)), polynomial log³ B error amplification. This does not increase pulse amplitude; each chi_j is bounded by sqrt(2)/B. In a calibrated mesh sequence the native pulse period is B_native=c_n B_physical when physical energies equal c_n times native energies, physical source measure is its actual scalar multiple, and high cutoff M must explicitly transform. No uniform high *physical* tail follows if calibrated m1 diverges, and no continuum interchange is claimed.

## 3. What this does not establish and the next interacting problem

The 17:45 raw curvature floor does not apply to C_k: high/native weight satisfying m1 bounded can be removed to any prescribed polynomial order with exact same-law subtraction. This addresses that concrete obstruction. However generic independent bounds on c_j (from similarity/Schwarz-Pick) do not control their signed combination; error bars must be absolute at the target inverse-five precision, and the required covariance between native pulse frequencies is not established. Maxwell comparison with dmu(E)=const E^4 dE on any small interval gives C_k(B)>=c B^-5 from E in [1/B,2/B], uniformly k. Log-soft and hidden-state controls remain; no spectrum exclusion follows from the filter. An actual interaction-dependent cancellation beyond the Maxwell benchmark is still needed, e.g. an upper bound on this *specific signed curvature combination* by B^-5 times summable dyadic factors after physical calibration. The filter is positive and removes high weight, not a physical mass-gap mechanism in itself. For continuum E_rest, complete unweighted positive-time covariance and zero atom, and all-group dense common threshold, existing open statuses remain.

No literature priority claim, external referee or publication. Independent analytic and fixture review recorded separately.

## 4. A complementary actual ground-state multiplier (independent route)

The original positive compact vacuum psi gives ground transform D_g=psi^{-1}(H-E0)psi, reversible diffusion on psi² Haar with form (1/2)int |grad u|². For smooth real gauge invariant centered F=(V-EV)/sqrt N, resolvent iteration G_r=[eta/(D_g+eta)]^r F is a genuine bounded multiplication function: write each resolvent as Markov Laplace average. Then G_r psi=(eta/(H-E0+eta))^r F psi, so the vacuum measure is exactly multiplied by (eta/(E+eta))^(2r). On E in [eta,2eta] recover the original weight with factor <=3^(2r); on E>=M, filtered mass <=(eta/(M+eta))^(2r)m1/M. This preserves source identity specifically on vacuum, not excited-to-excited matrix elements. Unlike arbitrary operator spectral cutoffs, the source remains a bona fide real multiplication and hence original Markov FK applies.

With M_F=||F||inf, ||G_r||inf<=M_F, ||D_g G_r||inf<=2eta M_F. Testing the product rule with |u|² and applying Cauchy yields int |u|²|grad G_r|² <=8eta M_F²||u||²+16M_F²〈u,D_g u〉 (constants not optimized). For zero-mean pulse chi with primitive g endpoints zero, real multiplier similarity has Hermitian form D_g−s² g²|grad G_r|²/2. For |s|<=c/(M_F||g||inf) it follows that log||S_s^(G)||<=C eta M_F² s² int g². This is a legitimate filtered original-law analytic pressure estimate. However the actual raw sup is not a physical source-relative bound: the all-identity configuration has V=0, and Haar average V=κP for ordinary plaquettes with distinct links, so range(V)>=κP. Consequently M_F>=κP/(2sqrt N), and M_F²>=c κ²N on ordinary growing cubic boxes. At eta~1/B, eta*int g²~1 for normalized cosine; the bound pays that extensive scale and shrinking radius, not low-frequency suppression. One cannot repair it by replacing the sup by the L² vacuum norm in the form test; the test is over arbitrary u in the pulse evolution. This exact route isolates the specific missing *weighted multiplier* estimate rather than abandoning positivity or changing the source. Detailed independent complementary derivation and controls are in the companion files.

The physical clock is explicitly B_native=c_n B_physical if H_physical=c_n D. All native tail powers must carry the source calibration and this clock before making a physical statement.

## 5. Sharp comparator test (not an interacting upper)
For a critical Maxwell-type positive rest measure dmu(E)=a E^4 1_(0,1)(E)dE, at k>=4 the exact filtered pressure satisfies
B^5 C_k(B)=a int_0^B q_k(x)x^4 dx -> a int_0^infty q_k(x)x^4 dx in (0,infty)
by monotone convergence and the proven high x bound O(x^(5-2k)). Thus it has exactly critical B^-5 scaling despite genuine high-band suppression; no artificial improvement from the filter. For a logarithmically soft continuous measure a E^4/(1+log(1/E))^p on (0,1), p>0, the same rescaling gives B^-5(log B)^-p times that finite positive constant. To see the upper/dominated limit, split x<=sqrt(B) where (log B)/(1+log(B/x))<=2 and integrable q_k(x)x^4 dominates, and x>sqrt(B) where the scaled logarithmic ratio <=(log B)^p and integral tail O(B^(3-k)) tends to zero for k>=4. The lower shell x∈[1,2] gives matching power and log. For p>1 the inverse fifth is finite but the spectral support touches zero. A zero-energy atom contributes identically zero to all these centered mean-zero pulse combinations and is not excluded. These negative controls explicitly distinguish the requested moment from a common physical threshold. The real interacting cancellation needed is an estimate on the actual residual stronger than this Maxwell scaling, not further filter optimization.

## 6. Exact source-weighted pointwise resolvent variance identity

The preceding absolute form bound can be sharpened structurally without assuming a small global sup. Set R=eta(D_g+eta)^(-1), G_0=F,G_j=R G_{j-1}. The diffusion product identity D_g G_j²=2G_j D_gG_j−2Gamma(G_j), with Gamma=|grad|²/2, gives
(D_g+eta)G_j² = eta G_{j-1}²−eta(G_{j-1}−G_j)²−2Gamma(G_j).
Apply the actual positivity-preserving resolvent, obtaining a pointwise **equality** of bounded smooth gauge-invariant functions:
R(G_{j-1}²)−G_j² = R[(G_{j-1}−G_j)²]+(2/eta)R Gamma(G_j).
On iteration,
R^r(F²)−G_r² = sum_(j=1)^r R^(r-j+1)[(G_{j-1}−G_j)²+(2/eta)Gamma(G_j)].
The right side is pointwise nonnegative; it translates the exact filter into an actual conditional variance debit including the full original gauge law. This is not conditional independence or an assumption about spatial locality. It gives the true resolvent-averaged gradient and response-loss cost in a single source-weighted identity. For any nonnegative weight w its pairing with the right side uses the *transported* weight R^(r-j+1)w by reversibility. Vacuum weight w=1 is invariant and gives the exact telescoping L² budget. The pulse evolution tests w=|u|² instead. Jensen only yields R^m(|u|²)>=|R^m u|²; low D-energy norm estimates on R^m u do NOT prove a source-weighted lower bound against every actual Gamma(G_j), especially on rare sets. This is the precise next interacting comparison: control the difference between transported and original weights at fixed physical scale, with no absolute-sup or source-normalization loss, and separately the full root F² term. A suitable physical bound could be inserted into the filtered analytic pressure; no such bound is claimed here.
