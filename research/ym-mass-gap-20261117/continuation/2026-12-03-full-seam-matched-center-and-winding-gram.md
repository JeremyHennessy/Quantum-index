# Filled Wilson seam: matched center sectors and two-copy winding error

December 3, 2026 UTC. Track A / C. Two identical reflected halves of the actual isotropic periodic SU(2) lattice, separated by two disjoint nonaliasing tangent three-tori. Use [the filled boundary convolution and original signed normalization](2026-12-03-full-planar-seam-gauge-convolution-tail.md) and [the connected two-copy Gram expansion](2026-12-03-full-seam-two-copy-connected-loop-certificate.md). A real mark F and its reflected copy must be wholly internal, and F must be invariant under the simultaneous tangential center cochain on a slab (in particular, a bounded function of contractible Wilson loops is allowed). This is a finite-regulator source-weighted sector estimate, not a physical gap or a small flux estimate.

## Why exactly the same charge is on both seams

For any invariant boundary spin network the odd highest-weight edges on each seam form a mod-two 1-cycle: acting by -1 at one vertex gives the even incidence condition. Each of the two cycles has a class in H_1(T³;Z₂)=(Z₂)³. Pull a closed center cochain back along the product slab; its class on both tori is the same (identify reflected coordinates). Multiplying the internal links by it leaves all interior plaquette laws, Haar measures and the stated source invariant. Thus the half-law boundary density h and its boundary source density a=h E[F|boundary] have nonzero coefficients only in paired classes (q,q). There is no single winding seam contribution; paired nontrivial charges are not excluded.

A twist U_t on only one seam has eigenvalue (-1)^(t·q) in paired class q. It commutes with K. Inserting it in the convolution changes precisely the corresponding Wilson crossing plaquette center signs; unchanged Haar scalar normalizers cancel. With Z=〈h,Kh〉, write
```
v = K^(1/2) h / sqrt(Z),
u = K^(1/2) (a-mh) / sqrt(Z),
m = 〈a,Kh〉/Z .
```
Then ||v||=1 and 〈v,u〉=0. Use H_q=||v_q||², W_q=||u_q||², C_q=〈v_q,u_q〉. In particular Z(t)/Z=〈v,U_t v〉, and 〈u,U_t u〉=[Z(t)/Z] E_t[(F−m)(F'−m)]. Its eight-point Fourier inversion gives W_q in the original normalization. If one uses twisted connected covariances, first restore the product of the two twisted mean shifts. The common denominator and centering are essential. [De Forcrand–von Smekal, Eq. (5) and Eqs. (11)–(13)](https://arxiv.org/pdf/hep-lat/0107018) give the classical partition-function transform, not a proof of flux smallness or of the signed-source bound in this orientation.

## Two independent twists separate connected pairs

Let H(t), W(t), C(t) denote the corresponding three centered one-copy twisted forms. On two independent copies use
```
G(t,s) = [H(t) W(s)+ H(s) W(t)−2 C(t) C(s)]/2 .
```
Its independent Walsh transform has nonnegative ordered coefficients
```
D_qr = [H_q W_r + H_r W_q − 2 C_q C_r]/2
     = ||v_q ⊗ u_r − u_q ⊗ v_r||²/2 .
```
This specializes the [concurrent general projection identity and local-score review](2026-12-03-full-seam-local-scores-and-spectator-obstruction.md). Each is a projection of the same connected two-copy determinant, not a source computed in an independently recentered law. Summing gives the full reflected covariance W=||u||². Using only t=s instead sees q XOR r; two matching nontrivial copies fall into its apparent zero class. A single simultaneous twist cannot isolate the two-copy trivial block. The coefficient extraction also works jointly with the edge support counts in the soft-deletion representation: insert the commuting support multipliers in each copy, retain the filled denominator, and expand the same squared wedge. No stochastic independence of edges is invoked.

Put pi_w=sum_(q neq 0) H_q and W_w=sum_(q neq 0) W_q. Removing every connected pair having at least one charged member leaves D_00. Since C_0=−C_w, with C_w=sum_(q neq 0) C_q,
```
W − D_00 = W_w + pi_w W_0 + C_w²,
W_w ≤ W − D_00 ≤ W_w + pi_w W .
```
The upper follows from C_w²≤pi_w W_w by Cauchy–Schwarz. This is a rank-free error comparison between the one-copy winding weight and the two-copy connected deletion, without any bound on the Haar boundary density. It also yields D_00≤W_0≤D_00+pi_w W. In any nonzero winding direction a mod-two cycle crosses every coordinate hyperplane oddly, using at least that tangent direction's lattice length in edges. Paired winding uses at least twice the shortest tangent length over the two disjoint seams. Therefore all two-copy support coefficients below that threshold are exactly within D_00, even if flux is not small. This is a support count, not a physical energy threshold.

## Thin-slice suppression on the genuine original period

For a bounded mark on one cut-normal spatial slice, placed wholly in the half with its reflected partner opposite, read the same periodic Wilson action as a transfer in that spatial direction (not the physical temporal Hamiltonian). Use vacuum-normalized positive transfer A in this direction, spatial period N and placement r, and multiplier B=F-m. The center operators commute with A and B; gluing cycles with one twisted boundary gives Tr(U_t A^N)/Tr(A^N)=Z(t)/Z. For the union of nontrivial charge sectors Q, sector matching means the projected path insertion stays in the same sector throughout. Consequently
```
0 ≤ W_w = Tr_Q(A^r B_Q A^(N-r) B_Q*)/Tr(A^N)
       ≤ ||B||_infty² pi_w .
```
In an eigenbasis of A restricted to Q, each term has positive weight lambda_i^r lambda_j^(N-r) |B_ij|². Apply weighted arithmetic-geometric mean with weights r/N and 1−r/N, then bound row and column sums by ||B||². The geometric statement needs an actual spatial single-slice multiplication or a separately justified transfer representation; it is not inferred for a general multislice signed packet. In combination, W−D_00≤pi_w(||B||_infty²+W). The norm is in the actual mark's units and may grow under refinement. For a qualified complete packet the [higher reflected bound](2026-12-03-native-higher-schatten-arcs.md) can be used only after confirming the specified spatially oriented blanks and 2p budget. Neither the thin-slice estimate nor Fourier inversion proves pi_w decays.

## Adversarial scope and verification

The entire q=0 channel still contains local contractible cycles, even winding and arbitrarily many other invariant networks. A negligible flux partition probability alone permits O(1) W_0: take v proportional to (T,0,1), u proportional to (0,T,0) with the same normalization and charges (0,0,1), then pi_w→0 but W_0→1. This elementary control prevents reading the center split as a mass-gap mechanism. Maxwell and logarithmically soft controls still apply to attempts to bound the remaining physical response. We did not show that the actual renormalized stress packet has a bounded spatial mark, that fluxes are small at fixed physical scales, or that neutral amplitudes decay with separation.

Internal referee checked the Fourier signs, XOR loss, wedge identity, error bound, topology and bounded thin-slice trace in the stated scope. [Exact integer fixtures](verify-full-seam-winding-gram.mjs) check 2,340 Fourier/tail identities, exhibit 83 same-winding ordered terms invisible to the XOR shortcut, and check three small-flux counterexamples. These are not SU(2) simulations. Next apply the true untwisted low-support enclosure to the contractible loop amplitudes of an actual source, rather than treating absence of charged winding as neutral screening.
