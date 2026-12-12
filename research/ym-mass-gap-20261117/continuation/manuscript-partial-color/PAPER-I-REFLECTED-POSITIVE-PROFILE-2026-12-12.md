# Paper I: pay the marked Wilson upper under a genuinely extensive positive profile

2026-12-12 UTC · Track B finite-regulator dependency review · exact base 15faa4558c2951b9f8327ee73f788ebfc1084c17 · additive companion only.

**Result.** The matching upper scale for a positively marked reflected Wilson history is valid when the mark produces an orientation-dependent or fixed reflection-periodic Wilson coupling profile that stays uniformly positive. The previously missing normalized source-weighted cube moment is then bounded by a constant **per actual cut hit**, even if the mark changes spatial face weights throughout the volume and at every time. Retaining truly periodic plaquette coordinates needs only \(\log(2+\beta)/V\le K_0\), where V is the spacetime volume, not a guard involving just the number of time steps. This fills one explicit dependency of the new Paper I candidate for a concrete source class. It does not permit arbitrary positive sources, signed sources, or the Hamiltonian anisotropy limit with a vanishing coupling ratio. It is not a priority verdict or a mass-gap result.

## 1. Exact statement and scope

Use the compact connected faithful Wilson setting of the [marked-upper dependency](PAPER-I-REFLECTED-MARKED-UPPER-DEPENDENCY-2026-12-12.md): finite nonaliasing four-torus, actual complete physical Gauss space, common original Wilson scale \(\beta\ge1\), period \(N=2rk\), complementary oriented half-kernels \(L_F,L_F^*\), two endpoint hard lists \(P_1,P_2\), and the ordered single-twist exposed cube witnesses. The two cut lists can differ. Within a list each selected cut acts on a proper subset at its own vertex. Write \(m\) for the total marks per two-list motif; the **actual** number of cube occurrences is \(km\). Group dimension is \(d_G\). Use cutoff factors \(w_i=\min(1,D(R_i)\beta^{-d_G/2})\).

Here restrict the bounded positive physical site source in each block to
\[
 F(U)=c_F\exp\!\left[-\beta\sum_{p\ \mathrm{spatial\ in\ block}}\eta_p h(U_p)\right],\qquad h=1-\Re\mathrm{tr}_\rho .
\]
This is a legitimate bounded site multiplier/functional at each regulator. It can be made at most one by the deterministic positive \(c_F\); this factor cancels out. No temporal link, inserted cut rotation or extra data source is observed by F. Repeat F and its actual reflection, respecting the original block convention from the cited theorem: every site weight is accounted for once in the complete page. Denote the resulting actual face coefficients by \(a_p\), so the normalized positive marked law is exactly the Wilson Gibbs law with weights \(\beta a_p\); it has \(a_p=1\) on temporal faces. Impose
\[
      0<\lambda\le a_p\le\Lambda<\infty
\]
with fixed constants independent of mesh, volume, periods, and cutoff windows. This assumption concerns effective coefficients **after** forming the full repeated marked page. For example one may change every spatial \(12\)-plaquette weight from \(\beta\) to \(\lambda\beta\), with \(0<\lambda<1\) fixed, while retaining every other plaquette's weight. Such a change is extensive and not a perturbation in operator norm of the source.

For each witness class use a compatible fixed-bounded-size tiling by rectangular blocks, with even tile counts. The profile is invariant under the link-plane reflections between participating tiles, and all witnesses in that class are placed as translated or reflected copies of one interior cube in distinct tiles. Permit a fixed bounded number of classes/tilings, fixed independently of all regulator parameters. This includes all the previous residue-class placements for a homogeneous **orientation-dependent** profile. It also includes finite nonconstant reflected profiles whose actual selected cubes are strictly interior in their chosen compatible tilings. It does **not** assume that an arbitrary bounded nonperiodic face profile has these reflections, or that an incompatible cube can be moved.

Then, on \(\log(2+\beta)/V\le K_0\),
\[
 c^{km}\prod_i w_i^k\ \le\
 \frac{\|P_1 L_F P_2\|_{2k}^{2k}}{\|L_F\|_{2k}^{2k}}
 \ \le C^{km}\prod_i w_i^k .
\]
The constants depend on the group and its faithful representation/metric, \(\lambda,\Lambda,K_0\), and the fixed geometry and reflection-class bounds. They do not depend on \(N,r,k,V\) or any cutoff. Both inequalities refer to the actual weighted law and its actual denominator. The lower is the established [reflected-source floor](REPEATED-REFLECTION-WILSON-RETENTION-2026-12-11.md), independently separated from the new upper input. If no cubes are marked the ratio is one.

## 2. Original weighted moment and reflection positivity

Put \(Z(a)=\int\exp[-\beta\sum_pa_p h_p]\,dU\) with probability Haar. Define \(X=\beta\sum_{i,\text{ six faces of witness }i}h_p\), retaining each occurrence even when it also occurs in another time seam. If \(d_p\) counts occurrences of p, the witness moment in the previous theorem is **exactly**
\[
  {\cal M}_F(\epsilon)
    = E_a e^{\epsilon X}
    = Z(a-\epsilon d)/Z(a).
\]
Constants \(c_F\) cancel. In particular this does not use or bound \(\|W_F/EW_F\|_{L^p}\) in the unmarked law. Estimating the tilted **numerator** against the old unmarked Z instead would solve a different problem. First choose \(\epsilon\) less than the geometry-dependent witness limit and small enough that \(\epsilon J\le\lambda/2\), where J bounds the finite number of classes (increase it to account for bounded duplicate placements).

The actual untwisted tilted page is reflection positive on the stated reflection planes for the relevant gauge-invariant cube functions. To check rather than assume this after inserting F, use one such normal coordinate as the transfer direction. The two other halves are reflected copies with their actual weights. Each across-cut temporal factor, after the normal links are gauge-averaged, is central convolution with \(\exp[-b h]\) at its own positive b. Its character coefficients are nonnegative by the character exponential series of \(\rho\oplus\overline\rho\), times the positive constant \(e^{-b}\). Their product and the orthogonal gauge compression give the positive cut operator. The two opposite periodic cuts act on distinct boundary copies. Thus gluing the two reflected interiors gives a positive quadratic form on the two boundary variables. This is the same positive-transfer argument as [Lüscher, §II, (17)–(23)](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7); coefficients need not equal one another across different boundary links. The other-half weights **must** be reflected copies; positivity of face coefficients alone does not make an arbitrary schedule reflectively positive. Reversing a plaquette orientation leaves \(h\) unchanged.

Apply ordinary Hölder with \(J\) factors to split the original product by classes. For a fixed class with \(s\) occurrences, use chessboard dissemination [Biskup–Chayes–Starr, (2.23)–(2.24), Theorem 2.4](https://arxiv.org/pdf/math-ph/0509017#page=9) to the \(J\)-th power of its factor per tile. Every fully disseminated cube is strictly interior in a distinct tile. Its weakened action has all coefficients at least \(\lambda/2\), since at most one copy in that full dissemination visits any given face (a bounded multiplicity is already included in J). There is no orientation- or time-dependent adjustment of the measure or normalization in this step. With \(B\) tiles, the class contributes at most
\[
 \left[\frac{Z_{\rm iso}((\lambda/2)\beta)}
                   {Z_{\rm iso}(\Lambda\beta)}\right]^{s/(BJ)} .
\]
Indeed the numerator is bounded above by that isotropic partition of weaker coupling, and \(Z(a)\) below by that of stronger coupling, because all \(h_p\ge0\). This comparison is only for the fully disseminated **moment**; the hard word and its denominator have not been replaced by these isotropic partitions.

## 3. Reconstruct the volume debit and stop at its exact limit

The [periodic independent-coordinate construction](PERIODIC-SEAM-COORDINATE-PRIORITY-2026-12-10.md) leaves \(3V+1\) independent Haar links after tree gauge and finds precisely \(3(V-1)\) independent Haar plaquette coordinates under that reference product measure. For clarity, at a recursive cut with base of S sites and height n, keep all transverse increments on the \(n-1\) open steps. On the genuine periodic wrap retain one face above each edge of the base tree, where its base edge is identity. Given the open increments and base links, the wrap words are triangular in the endpoint winding variables: on a parent edge \(e:w\to w'\), \(S_e=G_wG_{w'}^{-1}U_{n-1,e}^{-1}\) and \(G_{w'}=(S_eU_{n-1,e})^{-1}G_w\). This change of variables preserves product Haar on a noncommutative group. The root winding continues unpriced. Recurse in the base, leaving four unpriced group variables in four dimensions. These coordinates are not independent under \(E_a\).

The upper bound at coupling \((\lambda/2)\beta\) drops all unselected nonnegative face terms and integrates these selected \(3(V-1)\) exactly as independent normalized Haar factors \(O_\lambda(\beta^{-d_G/2})\). For the lower bound at \(\Lambda\beta\), cap all \(3V+1\) non-tree links in balls of radius a fixed multiple of \(\beta^{-1/2}\). Nonnegative faithful chord cost on every face is \(O(\beta^{-1})\) there, including wraps. The normalized Haar cap volume scales as \(\beta^{-d_G/2}\) per link. Therefore
\[
 \log\frac{Z_{\rm iso}((\lambda/2)\beta)}{Z_{\rm iso}(\Lambda\beta)}
       \le C_{\lambda,\Lambda}V+2d_G\log\beta .
\]
The uncancelled exponent reflects exactly four group coordinates, not a whole omitted time slice. This elementary ratio does not assert a sharp free-energy expansion. Since \(V/B\) is a fixed tile volume, the stated guard pays the right side divided by B uniformly. Sum the class exponents, including overlapping occurrences in separate classes, to obtain \({\cal M}_F(\epsilon)\le C_0^{km}\). The guarded old temporal-only condition implies this one; compatible fixed-N sequences with large spatial volume and \(\log\beta\sim\sqrt V\) separate the two. Neither comparison describes a continuum limit by itself.

Insert the verified normalized moment into the original weighted whole-step witness inequality. Its ordered cube chord, adjoint/Schatten step and posterior rank integral use the literal source unchanged at the seams, and hold for this \(\epsilon\) with these actual coefficients. They give the claimed upper, including capping saturated factors only by the exact endpoint contractions. No positivity of a convolution square-root kernel, sign of an arbitrary cyclic word, or inference from a one-seam marginal is used.

## 4. Theorem-level dependency and adversarial limits

| Input | Granted prior content | This reuse and its limit |
|---|---|---|
| [Lüscher (17)–(23)](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7), [BCS Theorem 2.4](https://arxiv.org/pdf/math-ph/0509017#page=9) | Wilson positive physical transfer, and spatial dissemination for reflection-positive measures and translated/reflected blocks. | These facts do not estimate the source-normalized Wilson cube moment. Identifying the actual source as a reflection-compatible Wilson law and paying the finite-ratio root are essential extra conditions. |
| [Faria da Veiga–O’Carroll, Theorems 1 and 4](https://arxiv.org/pdf/2205.07376#page=28) and the retained periodic-coordinate packet | Nonnegative Wilson action stability and generating-function techniques; the earlier project proof retains selected wrapping faces to sharpen the size guard. | The exponent count is borrowed and reconstructed. It applies here by the two-sided coefficient bracket; it does not require the marked measure to have independent plaquettes. Their different site field is not the present partial-color hard midpoint. |
| [Draper–Gupta, §3.1 (31)–(34), §3.2 (47c), §5.1](https://arxiv.org/html/2610.23681v1#S3.SS2) | Anisotropic Wilson action, original physical site-seam insertion and measurement; quantitative study continuing toward the anisotropic Hamiltonian limit. | Neither the orientation-dependent action nor seaming is new. The result here bounds the exact repeated **midpoint** retention with constants per hit for a class of bounded positive coefficient profiles. No uniform estimate as their anisotropy \(\xi\to\infty\) is claimed; then these fixed \(\lambda,\Lambda\) need not exist. Neither conclusion substitutes for the other. |

If a source cancels an incident spatial action entirely, the lower coefficient bracket fails: the [actual fixed local cancellation source](PAPER-I-REFLECTED-MARKED-UPPER-DEPENDENCY-2026-12-12.md#3-adversarial-reconstruction-a-strictly-positive-local-native-source-can-remove-the-price) retains trivial color with probability tending to one and falsifies dropping that guard. Separately, unequal reflected halves can make even an abstract positive-kernel quadratic form fail (checked below); that is not a Wilson counterexample. Bounded positive face weights with no compatible reflection structure are not covered by the dissemination proof. This method also works for compact U(1) in its declared geometry and is therefore not a mechanism for four-dimensional mass generation. It pays no signed complete stress, neutral low-frequency shell, inverse moment or common gap.

Classification: a **nontrivial extension of the qualified internal marked theorem** to extensive reflection-compatible sources, using known stability/dissemination and the prior native midpoint inequality. External priority and referee determination remain unresolved; frozen manuscript and readiness B do not change.

[Reproduction fixture](verify-paper-i-reflected-positive-profile.mjs) reconstructs 6,786 noncommuting coordinates and 4,860 retained words, checks 125 exact tilted normalizations and 125 action-dominance cases on 131,072 finite-group face evaluations, and 512 exact positive cut-eigenmatrix entries. These are finite diagnostics, not substitutes for the Wilson/Haar and reflection arguments above.
