# A whole Wilson checkerboard: all flat signed cancellations and their nonflat obstruction

2026-12-12 UTC · Track A C/D1 · exact base ff461e742fda7da70f185d6cb4dd1211ff43d873 · undeformed compact Wilson law plus explicitly labeled flat and coherent controls.

**Result.** The single-link lower bound for retained source variance cannot be simply summed over a temporal checkerboard. In the **whole** eliminated slice, the leading two-staple source can cancel by interference between different active stars. I classify its whole flat kernel: exactly the spatially constant, opposite-staple antisymmetric profiles. All nonconstant antisymmetric profiles pay one spatial difference, and symmetric profiles have a uniform coefficient floor. For the real nonflat Wilson links, the cancellation replaces equal endpoint paths by an **exact relative spatial holonomy at the two time slices**. A compact coherent background with every original plaquette cost \(O(1/\beta)\) opens that defect at full thermal strength, simultaneously across any number of sites. A separate independent-set argument then proves an **actual, volume-uniform square-sum variance lower bound for the full retained signed slab source** at the original coupling, including the flat-dark profiles. This lower bound is on the full same-slab variance, not on long-distance decay or the renormalized stress.

## 1. Mark every temporal plaquette, once, on a literal slab

Use the original isotropic four-dimensional SU(2) Wilson law on the admitted nonaliasing tori with even spatial sides at least six. Fix one temporal slab \(t,t+1\); write \(E,O\) for the even and odd spatial sublattices. Integrate the actual temporal links at \(x\in E\) in this slab, retaining all spatial links, odd temporal links \(V_y\), and all other time slabs. Every face in the chosen slab containing a time link has exactly one selected link. The exact original conditional law factors over these active links, because no action term contains two: the local law is the usual [SU(2) Wilson heat bath](https://doi.org/10.1016/0370-2693(85)91632-6) with its genuine six staple targets. This is distinct from selecting three different active sets for the [electric–magnetic contrast](2026-12-01-signed-wilson-staple-source-checkerboard.md), or replacing the retained field by a product law.

Write \(d=6\), \(s\in\{\pm e_1,\pm e_2,\pm e_3\}\), \(w_x(s)\in\mathbb R\), \(W_x=\sum_s w_x(s)\). A literal source on all these plaquettes is \(\sum_x F_{w_x}\), with \(F_{w_x}=\beta\sum_s w_x(s)h_{x,s}\). For an oriented spatial edge \(x\to y=x+s\), write \(A_{xy},B_{xy}\) for its parallel transports at \(t,t+1\); take the inverse if the edge is reversed. The target is \(a_{x,s}=A_{xy}V_y B_{xy}^{-1}\). Its joined-staple price at x for distinct s,s' is \(d^x_{yz}=1-a_{x,s}\cdot a_{x,s'}\), \(z=x+s'\). By the [exact signed one-link calculation](2026-12-12-wilson-retained-even-staple-floor.md), the leading nonconstant retained sum is
\[
 {\cal P}(w)=\beta\sum_{x\in E}\sum_{\{s,s'\}}
     c_x(s,s')\,d^x_{yz},\qquad
 c_x(s,s')=\frac{w_x(s)+w_x(s')}{d}-\frac{W_x}{d^2}.
 \tag{1}
\]
Keeping the explicit next-order polynomials at every x gives an error in \(L^p\) bounded by \(C_p\beta^{-2}\sum_x\|w_x\|_2\) on the genuine grid; this is the triangle inequality, not a claim of independence. In particular an unqualified macroscopic physical multiplier cannot be pulled out for free. Here we study exactly the obstruction or cancellation of (1), and then the exact full conditional source for the decisive coherent control.

## 2. Exact flat coefficient problem and absence of hidden flat staggered zeros

In the identity spatial frame \(A=B=1\), the retained odd temporal quaternions are arbitrary, so \(d^x_{yz}=d_{yz}=1-\Re(V_y V_z^{-1})\) irrespective of x. This flat comparison is a specialization, not a distributional claim. An odd pair at opposite steps \(s'=-s\) has exactly one active center x; an odd pair at perpendicular steps has exactly two, \(x\) and \(x'=x+s+s'\). At \(x'\) the corresponding steps are \(-s,-s'\), in reverse order if necessary. There are no wrap aliases on the declared torus. Distinct pair functions \(\Re(V_y V_z^{-1})\) are orthogonal and each has Haar square norm \(1/4\) under an *auxiliary* product Haar test: conditional on one endpoint, the other is Haar; for distinct pairs integrate the unmatched endpoint. Thus (1) is constant in all retained V if and only if each grouped coefficient vanishes, and then (1) itself is zero. This calculation is not using auxiliary Haar to estimate the actual Wilson covariance.

Decompose the six real weights at each x as
\[
 w_x(\pm e_i)=u_i(x)\pm b_i(x),\qquad W_x=2\sum_i u_i(x).
\]
The three opposite-pair coefficients \(2u_i/d-W_x/d^2\) vanish only when \(u=0\): the map is invertible on the constant vector and its orthogonal complement. When \(u=0\), the remaining constraints are precisely
\[
 (b_i\pm b_j)(x)=(b_i\pm b_j)(x+e_i\pm e_j),\qquad i<j.
\]
The even sublattice dual is the usual spatial momentum grid modulo the common shift \((\pi,\pi,\pi)\). Put \(z_i=e^{iq_i}\). At momentum q the constraints are
\[
 (1-z_i z_j)(\hat b_i+\hat b_j)=0,\qquad
 (1-z_i/z_j)(\hat b_i-\hat b_j)=0 \quad(i<j).
 \tag{2}
\]
If one component is zero and another nonzero, both prefactors for that pair vanish, so the two phases are the same sign \(+1\) or \(-1\). Pairing a nonzero component with the third forces that phase to be the same sign too. This is the trivial character of the even sublattice. Otherwise at a nontrivial character all three components must be nonzero; for every pair this forces \(z_i=z_j\) or \(z_i=z_j^{-1}\), since otherwise both equations force both components zero. All phases must then be \(z^{\epsilon_i}\) for \(\epsilon_i=\pm1\) and some \(z\ne\pm1\). Equal phases require \(\hat b_i=-\hat b_j\); inverse phases require \(\hat b_i=\hat b_j\). Thus every pair of the three nonzero \(\epsilon_i\hat b_i\) must be opposites, a contradiction. The only flat kernel is \(u=0\), \(b_i\) independent of x; this statement allows any retained noncommuting V. There is no additional checkerboard staggered kernel.

In fact the comparison is quantitatively stable. With unitary Fourier convention on E, the sum of squares of the actual grouped coefficients is comparable, by absolute constants uniform in these torus sizes, to
\[
 \sum_q \bigl(|\hat u(q)|^2+\operatorname{dist}_{\mathbb T^3}
                    (q,\{0,(\pi,\pi,\pi)\})^2|\hat b(q)|^2\bigr).
 \tag{3}
\]
For the anti block, take \(s=+e_i,s'=\pm e_j\), \(i<j\), to enumerate the unordered perpendicular endpoint pairs **once**; their other center is the negative-i representation. Its map is exactly (2) times the constant \(1/d\). Near zero its principal homogeneous map is \(((q_i\pm q_j)(\hat b_i\pm\hat b_j))_{i<j}\); it is injective for real \(q\ne0\) by the same three-pair argument with real numbers replacing phases. More explicitly, a nonzero component paired with a zero component forces both corresponding q's zero, and then the third q must be zero; or all nonzero components force equal nonzero absolute q's and impossible three pairwise opposite signs. Compactness on \(|q|=|\hat b|=1\) bounds the minimum, the quadratic Taylor remainder gives the linear lower, and the common \(\pi\) shift is the identical symbol. Away from both points (2) is injective on a compact set. For general u the opposite block first bounds \(\hat u\), and the perpendicular-u map has bounded coefficients, so its addition cannot hide the anti block without paying a comparable \(|\hat u|^2\). This proves the lower in (3); finite stencil and the displayed Taylor estimate give the matching upper. It identifies exactly the one-derivative gain and the responsible kernel, not the low-energy projection of the physical transfer.

## 3. The genuine nonflat debit is relative holonomy, not a label

For a perpendicular pair keep y and z fixed and set \(A^x_{yz}=A_{xy}^{-1}A_{xz}\) and \(B^x_{yz}=B_{xy}^{-1}B_{xz}\) for the two-edge paths via x. The joined loop at y is
\(P_x=V_y B^x_{yz} V_z^{-1}(A^x_{yz})^{-1}\).
Define the genuine adjacent spatial square holonomies \(C_A=A^{x'}_{yz}(A^x_{yz})^{-1}\), \(C_B=B^{x'}_{yz}(B^x_{yz})^{-1}\), both based at y on their respective slices. Ordered multiplication gives
\[
 P_{x'}=V_y C_B V_y^{-1} P_x C_A^{-1},
 \quad R=C_A^{-1}V_y C_B V_y^{-1},
 \quad \Re P_{x'}=\Re(RP_x).
\]
No commuting approximation or gauge alignment is used. These are direct path substitutions as in the usual [nonabelian lattice cube closure](https://arxiv.org/abs/hep-lat/0508003), not a new Bianchi law. The exact correction is
\[
 d^{x'}_{yz}-d^x_{yz}
 =(1-\Re R)\Re P_x+\operatorname{Im}R\cdot\operatorname{Im}P_x.
 \tag{4}
\]
For a spatially constant antisymmetric profile, the two coefficients in (1) are opposite. Thus (4) is the **entire** surviving leading grouped insertion for each perpendicular pair; opposite pairs are absent. This vanishes even on some nonflat fields if the two spatial holonomies match after the prescribed time transport. It is not zero just because both field strengths are small.

The exact bound is \(|d^{x'}-d^x|\le |R-1|^2/2+|R-1||P_x-1|\). Unitarity gives \(|R-1|\le |C_A-1|+|C_B-1|\), and the joined-staple chord is controlled by the two real temporal face chords through their common active U. Therefore the [original joint action moments](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) give \(\|\beta(d^{x'}-d^x)\|_p\le C_p\) for fixed p, **not** \(o(1)\) by this argument. The literal relative holonomy and mixed term in (4) must be controlled at the source, with signs; bounding each curvature separately erases possible cancellations. No pressure average or spare heat period is inserted here.

## 4. A coherent extensive failure of uniform flat replacement

This is an exact compact configuration test, not an assumption about how frequently these configurations occur. Set all temporal and upper-slice spatial links to identity. At any chosen even x, change **one** bottom spatial link incident to x so its target has angle \(\theta=\beta^{-1/2}\) from identity. Complete all other bottom spatial links by identity, except for analogous chosen links at other even sites. Every changed edge has exactly one even endpoint, so it changes only one selected staple at that endpoint. This isolation remains exact for arbitrary numbers of changed sites, even if their spatial plaquettes overlap. The axes of the small rotations may vary noncommutatively. Every original plaquette in the full completion is a product of at most four such small factors; its action price is at most \(C/\beta\) by the chord triangle, including across the adjacent unchanged time slabs.

A changed star x with changed direction s contributes to (1) exactly
\[
 \beta(1-\cos\theta)
 \left(\frac{d-2}{d}w_x(s)+\frac{W_x}{d^2}\right),
\]
while an unchanged star contributes zero. For nonzero \(w_x\) at every chosen x take a direction with maximum absolute bracket. The bracket map has singular values \((d-2)/d\) and \((d-1)/d\); the maximum is at least \(c\|w_x\|_2\). Choose the sites with the common dominant sign whose total selected bracket magnitudes are at least half the full sum; leave the other sites unchanged. Then
\[
 |{\cal P}(w)|\ge c \sum_x\|w_x\|_2
\]
uniformly for \(\beta\ge1\) in this family. In particular the very profiles that are **exactly dark** in the entire flat calculation recur at full thermal strength on small-action nonflat completions. For the full conditional source, compare with its all-identity-staple value at each x. The exact radial expansion in the [one-link result](2026-12-12-wilson-retained-even-staple-floor.md) gives that same displayed leading difference with \(O(\beta^{-1}\|w_x\|_2)\) deterministic error at a changed star (here \(H=O(\beta^{-1})\)), and exactly zero difference elsewhere. The same lower therefore holds for the whole conditional-source difference for sufficiently large \(\beta\). This also proves no nonzero weight profile is identically invisible on all compact fields, without assuming a transfer gap or replacing the full source by its electric coefficient.

## 5. Actual bulk lower bound, without summing local variances incorrectly

Independently of the coherent deterministic example, on the **original compact Gibbs law** let \(G=\sum_{x\in E}G_{w_x}\) be the exact retained conditional mean of the complete selected temporal action word. Then at all sufficiently large \(\beta\) under the native joint moment assumptions,
\[
                   \operatorname{Var}_\beta(G)\ \ge\
                        c\sum_{x\in E}\|w_x\|_2^2 .                \tag{5}
\]
No incoherence, weight signs or translation invariance of w is required. This is an exterior variance lower bound, complementary to the [innovation floor](2026-12-12-wilson-electric-innovation-floor.md) **inside** the originally deleted temporal links.

For each x with \(w_x\ne0\), choose a direction s of maximal absolute bracket in §4. Mark the **bottom spatial edge** between x and its odd neighbor in that direction; not the retained temporal edge at that neighbor. This bottom edge appears in only that one star and only that one staple, since it has just one even endpoint and all stars are in the same slab. The marked edges are distinct. Two such edges conflict if any one original Wilson plaquette contains them both; this conflict graph has degree at most \(6\cdot3=18\), without omitting periodic faces. Color it with at most 19 colors greedily and retain a color carrying at least \(1/19\) of \(\sum_x\|w_x\|_2^2\). Condition on \(\mathcal H\), the full original configuration except for the bottom spatial edges of that color. In particular the original eliminated temporal links are **frozen** here. Under the actual law these bottom edges are independent given \(\mathcal H\) and have independent, possibly unrelated, single-link axial heats of parameters \(\le d\beta\).

Thus given \(\mathcal H\), each summand of G at a selected x depends on exactly one independent variable, and the others are fixed. For the leading \(\beta L_{w_x}\), its variable part is \(-\beta a_s\cdot C_x\), with \(C_x=\sum_{j\ne s}c_x(s,j)a_j\) measurable in \(\mathcal H\). The incident quaternion is an isometry of the selected physical spatial link. The axial covariance floor \(c/(1+d\beta)^2\) in the [previous one-link proof](2026-12-12-wilson-retained-even-staple-floor.md#3-the-fixed-coupling-exterior-variance-does-not-go-away) therefore gives
\[
 E\operatorname{Var}(\beta L_{w_x}\mid \mathcal H)\ge c E|C_x|^2 .
\]
The other staples are not assumed aligned before conditioning; in the actual ensemble their \(L^2\) chord discrepancy is \(O(\beta^{-1/2})\) by the full plaquette moment, so the bracket bound gives \(E|C_x|^2\ge c\|w_x\|_2^2\), exactly as for a single link. Apply the known \(\|G_{w_x}-3W_x/(2d)-\beta L_{w_x}\|_2\le C\beta^{-1}\|w_x\|_2\) **inside each centered conditional norm** via the contraction \(I-E[\cdot\mid\mathcal H]\). This bounds \(E\operatorname{Var}(G_{w_x}\mid\mathcal H)\) below by \(c'\|w_x\|_2^2\). Independence now permits summing these *conditional* variances. Taking their expectation and using total variance proves (5). There is no oversized global \(L^2\) error of order \(\sum_x\|w_x\|\) in this argument, and no lower claim for each cross term.

For a spatially uniform flat-dark profile, (5) gives an extensive retained variance in the original measure even though its flat leading expression is identically zero. This lower includes possible contact and other high-frequency contributions and is not a lower for long-distance connected covariance or a low spectral shell. An arbitrary same-slab magnetic compensation could respond to the bottom spatial links used here, so (5) is expressly an exact signed **electric** statement, not an inequality for the compensated electric–magnetic stress. Prior coherent, Maxwell, log-soft, sign-cycle, rare-source, perimeter-normalization and hidden-state falsifiers remain; none promotes this variance to an inverse-\(5/2\) estimate. **Pivot:** seek a real original-law connected estimate for (4), or switch to an independent physical timelike mechanism rather than repeating a local floor or a flat expansion.

[Reproduction](verify-wilson-checkerboard-staple-incidence.mjs): 8,100 exact incidences, 3,240 alternate centers, 19,440 flat cancellations, 1,080 exact Fourier ranks on rectangular tori, 10,000 noncommuting path identities, 6,144 low-action coefficient controls, 77,760 actual spatial/temporal incidence checks for independent bottom links, and 36 weighted color selections. Internal mathematical evidence only; no external review or publication.
