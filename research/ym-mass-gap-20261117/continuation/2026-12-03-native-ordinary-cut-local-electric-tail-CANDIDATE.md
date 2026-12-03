# Ordinary-cut local electric tails with the complete signed Wilson source

December 3, 2026 • Track A/C,D1 • **Additive candidate; separate adversarial referee required.** Developed against 1078ceb254a1c0699ad97a9c5af717f244267459 and reconciled at daabb58ec3be405e27e2f2e7fb36166a8f661441. This addresses a source-local representation cutoff on an ordinary spatial slice, not an absolute physical transfer-energy cutoff. It is a sufficient bound for the specified cut projection, not a physical mass-gap result or a new scientific-priority claim.

## 1. Actual transfer and selected projections

Use a finite nonaliasing periodic 4D isotropic SU(2) Wilson lattice. Write A=T/||T|| for its actual positive physical transfer extended by zero on the orthogonal complement of the gauge-invariant subspace of raw slice Haar L². Its kernel is nonnegative and smooth: temporal link integration implements the vertex gauge projector and the usual spatial half weights remain in the step. The top normalization is a fixed scalar. N=2L is the genuine even original period, Z=Tr A^N. All operator comparisons below refer to this same A, coupling beta>0, and Z.

Choose any k distinct spatial links I on one endpoint. For integers J_e>=1 let P be the product of the commuting projections n_e>=J_e in the SU(2) Peter–Weyl highest weight of each selected link. These projections are central on each link and preserve full gauge invariance. This is an electric label projection, NOT a projection on the energies of -log(A)/a. Links need not be disjoint in vertices or plaquettes.

## 2. Entire one-endpoint deformation of a genuine blank step

On each selected link take any unit imaginary quaternion Q_e and the real left translation x_e -> exp(z_e Q_e)x_e. Continue the one-step kernel in these finite-dimensional parameters z_e by complex quaternion multiplication and analytic inversion. The scalar part is extended complex linearly, never by a complex-conjugate real-part map. This defines an entire Hilbert–Schmidt-valued function on each fixed finite compact regulator. Its underlying temporal gauge integrations and unrotated coordinates remain real. At real parameters it is the ordinary one-sided translated kernel. Individual left translations need not preserve Gauss; we use them only for the following raw-space upper estimate.

For z_e=i t_e with t_e>=0, an affected face is a product of real unit quaternions with inserted rotations or their analytic inverses. Along the common scalar parameter z the j-th derivative of its scalar part on the real axis has absolute value at most (sum_{e in face} t_e)^j: expand the product rule and use unit quaternion multiplication. All derivatives at zero are real; the odd Taylor terms at z=i have zero real part. Therefore the absolute difference between the real part of the complexified face scalar and the original scalar is at most cosh(sum_{e in face} t_e)-1. The spatial half-weights are bounded by one, and only faces incident to the changed endpoint are involved. Including zero angles for unselected slots, convexity gives

    cosh(sum_{e in face} t_e)-1 <= (1/4) sum_{e in face} [cosh(4t_e)-1].

Each selected spatial link touches at most six relevant faces, so the full half-path action change satisfies the pointwise real-part bound

    C(t) = (3/2) beta sum_e [cosh(4t_e)-1].

In fact one endpoint of a single strip uses fewer temporal face incidences and half spatial weights, but no improved incidence constant is needed. Integrating the original positive real path density gives the one-sided complex kernel K_t with

    |K_t(x,y)| <= exp(C(t)) A(x,y).

Consequently ||K_t||_(S_N) <= exp(C(t)) Z^(1/N) for every even N>=2. Expand Tr[(K_t* K_t)^(N/2)] as the alternating cyclic integral and bound each factor by the corresponding nonnegative symmetric kernel of A. For N=2 this is the ordinary Hilbert–Schmidt integral. For N>2 the finite smooth kernels and compact domain justify the cyclic expansion (or group pairs first into continuous trace-class kernels). The comparison is of norms, not a PSD order on complex kernels. Testing absolute values of vectors also gives ||K_t|| <= exp(C(t)) in operator norm.

This borrows the analytic one-endpoint method from [the reviewed angular jump estimate](2026-12-03-signed-native-thermal-scale-angular-jumps.md) and [the complex-half-flow estimate](2026-12-03-actual-wilson-complex-half-flow-tail.md); it is not a different Wilson model. Here the allowed angles are arbitrary finite real t_e, and the cost is the stated cosh expression, not merely a quadratic estimate on |t_e|<=1.

## 3. Exact magnetic-weight to electric-label conversion

Let H_e be the self-adjoint generator i times the real left-translation derivative in direction Q_e, with the unit quaternion circle of period 2pi. In irrep n its integer eigenvalues are -n,-n+2,...,n, each once on its left carrier and with the right-index multiplicity inert. Different links commute strongly. On the joint torus-weight block m=(m_e), analytic continuation of the real one-sided translated kernel multiplies that block on the left by exp(sum_e t_e m_e). To justify this without applying an unbounded translation to arbitrary L² vectors, project the entire kernel onto each joint weight block; the real identity extends by the one-variable identity theorem on the ray z_e=z t_e. Parseval and the finite Hilbert–Schmidt norm of the continued kernel then identify it with exp(sum t_e H_e)A on its proper range.

For fixed axes let Q be the product of the commuting weight projections H_e>=J_e/2. Multiplying K_t by the bounded operator Q exp(-sum t_e H_e) gives Q A exactly, and its norm is at most exp(-sum t_e J_e/2). Therefore

    ||Q A||_(S_N) / Z^(1/N) <= exp(C(t) - sum_e t_e J_e/2).

Average Q over independent Haar choices of each rotation axis. Schur's lemma on the left irrep shows the average projection acts on irrep n by its weight fraction. For n>=J>=1, the number of weights m>=J/2 is floor((n-J/2)/2)+1 >= floor(n/4)+1 >= (n+1)/4. Thus P <= 4^k Qbar in positive operator order on the raw space. The average is over independent **link** rotations used only as an auxiliary comparison; they are not claimed to preserve the physical subspace. Sandwich the order by the original A. Monotonicity and convexity of the Schatten N/2 norm, using N/2>=1, give

    ||P A||_(S_N)^2 = ||A P A||_(S_(N/2))
      <= 4^k ||A Qbar A||_(S_(N/2))
      <= 4^k average_axes ||Q A||_(S_N)^2.

The uniform preceding bound applies to every choice of axes, including at adjacent links. No gauge fixing or independence of Wilson fields is used. The same proof works in operator norm by monotonicity and convexity. Optimize each independent parameter:

    Phi_beta(J) = sup_(t>=0) [J t/2 - (3/2)beta(cosh(4t)-1)]
                = (3/2)beta [v asinh(v) - sqrt(1+v²) + 1],
    v = J/(12 beta), t_opt = asinh(v)/4.

We obtain the candidate same-period bound

    ||P A||_(S_N) / Z^(1/N)
      <= alpha = min(1, 2^k exp(-sum_e Phi_beta(J_e))).        (1)

Also ||P A|| <= alpha. This is an ordinary-site one-step projection; neither a kinetic midpoint nor an absolute common-energy probability is used. The factor is independent of N and unselected volume. The bound follows before any use of the native signed source. For fixed beta, the rate grows at least as J log(1+J/beta)/16 with 24 in place of 1 inside the denominator: integrate asinh over the upper half of [0,v], and use asinh(v/2)>=log(1+v/2). At J of order sqrt(beta) the rate is of order J²/beta; specifically Phi_beta(J)=J²/(192 beta)+O(J^4/beta^3) when J/beta -> 0. The min with one follows separately from the projection ideal property. No optimization of constants or priority claim is made.

## 4. Keep the entire signed source and its original normalization

Use a genuine native signed block B of d steps and the actual reflected balanced half-kernel H=A^g B A^h, with g,h>=1 and g+d+h=L. Retain the full source and its running normalization. Assume a fixed p>=2 with pd<=L and its already qualified separated 2p-copy source budget, as in [higher reflected budgets](2026-12-03-native-higher-schatten-arcs.md). Set l=L/p-d and W_x=A^x B A^(l-x), with q_(p,x)=||W_x||_(S_(2p))/Z^(1/(2p)). Only this stated, original-period padded norm is needed; its qualification in a particular geometry remains an independent hypothesis. There is no assumption of uniformity in growing p, and the source is not replaced by a sup norm or an unsigned field.

Choose x=max(0,l-h). Then x<=g-1, 0<=x<=l because L/p<=L-1 for L>=2,p>=2. Allocate the factors exactly:

    P H = (P A) A^(g-1-x) W_x A^(h-l+x).

The first factor uses a single real unmarked step, not a fractional complex path. All remaining fractional powers merely allocate the already verified algebraic Schatten padding. The Hölder reciprocal sum is

    1/N + (g-1-x)/N + 1/(2p) + (h-l+x)/N = 1/2.

The norm of A^u in S_(N/u) is Z^(u/N) for u>0; a zero exponent is an identity factor. Hence (1) gives

    ||P H||_(HS)^2 / Z <= alpha² q_(p,x)².                 (2)

This is a high local representation contribution in the **actual physically normalized signed half-kernel**, with no power of a global Gibbs probability and no loss of the rarity exponent due to short allocation at the marked cut. The opposite site cut is handled by H*. For low-label complementary projections Q_left=1-P_left and Q_right=1-P_right, the exact orthogonal decomposition gives

    (||H||_HS² - ||Q_left H Q_right||_HS²)/Z
       <= (||P_left H||_HS² + ||H P_right||_HS²)/Z.

For a union of single-link high sectors, the commuting projection inequality P_union <= sum_e P_e gives the sum of the single-link squared bounds. In particular the normalized truncation error on any finite or polynomial-size chosen local cut set can be prescribed by choosing J to pay that set size using the explicit rate; no assumption about the thermal energy of the unmarked system is necessary. For beta proportional to log(1/a), choosing a sufficiently large constant multiple of beta for the cutoff gives any desired polynomial mesh error for polynomial-size cut sets, on pages with a bounded qualified source budget. A fixed multiple of sqrt(beta) only gives a small fixed tail, not arbitrary mesh precision. The surviving typical labels and their joint neutral channels have not been controlled.

## 5. Distinction, limits and next decisive test

The closest prior internal comparisons are [positive kinetic-midpoint electric tail](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md), which uses a strengthened kinetic form comparison and a raw source sup norm at auxiliary midpoint cuts, and [thermal-scale signed angular jumps](2026-12-03-signed-native-thermal-scale-angular-jumps.md), which controls the difference of representation labels using conjugate endpoint rotations and matched positive blank buffers. The present candidate uses independent one-sided auxiliary rotations, rank fractions, and Schatten convexity to bound high labels themselves at an ordinary site cut with the complete source's paid separated norms and just one real blank step. The techniques (Peter–Weyl, Schur averaging, complexification, Hölder) are classical. No external originality search for this combined estimate has been completed.

The estimate does **not** bound the high common physical-energy weight, the small positive transfer-frequency stress trace weight, or neutral dynamics among typical electric labels. Local label projections do not commute with the interacting physical transfer. Do not call (2) a physical spectral cutoff or use it to divide by small Bohr differences. The separated-source budget must be independently justified at the geometry used; no claim that arbitrary geometry or order is uniformly paid. The new result is spectator-insensitive only for the indicated local cut tail, not a vacuum comparison or a proof of thermodynamic tightness. Calvin's latest [heat-bath obstruction](2026-12-03-native-anchor-heatbath-low-mode-obstruction.md) remains relevant: auxiliary update relaxation cannot be identified with physical mass. The actual source's remaining local/collective spectral weight, including near-degenerate neutral transitions, is still the primary open obligation. Next use an independently qualified source component or an interacting bound on the *retained* label sector; do not merely optimize this prefactor or infer physical energy from electric labels. D1, C, D2/E and manuscript readiness stay unchanged.

## 6. Reproducible algebra fixtures

The exact arithmetic fixture [verify-native-ordinary-cut-local-electric-tail.mjs](verify-native-ordinary-cut-local-electric-tail.mjs) was executed, producing

```json
{
  "faceChecks": 1024,
  "jensenChecks": 1024,
  "orientationMasks": 16,
  "nonzeroFaceChanges": 1016,
  "representationWeightChecks": 131328,
  "minimumWeightFraction": {
    "num": 1,
    "den": 4,
    "n": 3,
    "J": 3
  },
  "evenSchattenChecks": 1024,
  "sourceAllocationChecks": 213697
}
```

The complexified face tests use rational quaternion axes, rational exp(t), and exact integer arithmetic, including every orientation mask. The Schur weight count test includes the sharp finite ratio 1/4 at n=J=3. The cyclic Schatten tests use complex integer matrices with entrywise positive domination, not sampled Wilson transfer matrices. The allocation tests clear the denominator p in the split pads. These checks corroborate the algebraic steps, not the infinite-dimensional analytic continuation or the physical theory itself. Separate adversarial referee review must check the kernel-domain arguments, norm/order comparisons, actual source-pad qualification, and scope before promotion. No new Calvin receipt, frozen manuscript edit, guide edit, production release or scheduler change.
