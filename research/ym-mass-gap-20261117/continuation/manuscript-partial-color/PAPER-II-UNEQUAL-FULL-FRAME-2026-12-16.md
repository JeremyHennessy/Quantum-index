# Paper II: unequal carriers and unavoidable conditioning of the full cut frame

December 16 UTC · internal Track B extension and nearest-prior comparison · base fac4f4cf2aa6cd03b5029e7349b0c1d006576136. Frozen manuscript unchanged. No external priority or physical-energy claim.

**Result.** Across the entire actual eleven-cut literal-quarter family, with \(q=\lfloor n/8\rfloor\), carrier labels \((X,Y,a,b,c,d)=(n,n,n+2\delta,n,n,n+2\varepsilon)\) and \(0\le\delta,\varepsilon\le q\), the full sum \(\mathsf B=\sum_e P_e\) has a positive eigenvalue in each \((X\leftrightarrow Y,b\leftrightarrow c)=(+,-),(-,-)\) sector bounded above by
\[
 C n^{3/2}\frac{(n!)^2}{(n-q-1)!(n+q+1)!}
 \le C' n^{3/2} e^{-n\Phi(1/8)},\qquad
 \Phi(x)=(1-x)\log(1-x)+(1+x)\log(1+x).
\]
The constants and large-n threshold are uniform in both raises; this is not a matching lower estimate on the smallest positive eigenvalue. Moreover **no positive scalar reweighting of the eleven projectors**, even n-dependent and non-symmetric, can restore bounded relative conditioning on their range.

## 1. Make closure uniform under both raises

Use the same exact adjacent high-overlap pair \(Xb,Xc\), with lengths n on all three carriers. Put the unit vectors of \(X,b,c\) on \(+\hat z,-\hat z,-\hat z\) respectively and choose identical spinors for b and c. Write \(N_i\) for each carrier's degree. For \(i=Y,a,d\) give the unit direction \(v_i\) axial contribution \(N_i(v_i)_z=n/3\), so their total weighted axial contribution cancels the pair block's \(-n\). Their dimensionless transverse lengths are
\[
 \ell_i=\sqrt{(N_i/n)^2-1/9},\qquad \ell_i\in[\sqrt{8/9},\,\sqrt{209}/12].
\]
The largest possible length is strictly less than twice the smallest. Choose the first transverse direction on the positive horizontal axis; place the second at the positive sine with cosine \((\ell_d^2-\ell_Y^2-\ell_a^2)/(2\ell_Y\ell_a)\); the third is minus their sum. This is a continuous family of uniformly nondegenerate triangles, including at the two maximum raises. It gives exact **weighted** closure \(\sum_i N_i v_i=0\). Leaving all three axial directions at the equal-carrier value 1/3 would instead spoil closure when either raise is positive.

The coherent product \(u=\bigotimes_i \xi(v_i)^{\otimes N_i}\) has Haar-projected norm squared equal to the integral of \(\prod_i(t+i\mathbf y\cdot v_i)^{N_i}\) over the unit-quaternion sphere. At identity and minus identity the phases agree because the total degree is even. The linear phase cancels by weighted closure; the quadratic log term is \(-n\mathbf y^\top A\mathbf y/2\), where \(A=\sum_i(N_i/n)(I-v_iv_i^\top)\). The two directions X and Y already give smallest eigenvalue at least \(1-|v_X\cdot v_Y|=2/3\); the entire matrix has norm bounded by 6.5. Outside any fixed small neighborhoods of ±1, the modulus is bounded by \(\rho^n\) for some \(\rho<1\) uniformly on the compact family: equality would force a common nonzero rotation axis parallel to X and Y. The quadratic expansion and the cubic remainder bound are uniform on those caps, which are dominated after the scaling \(\mathbf y\mapsto n^{-1/2}\mathbf y\) by a common Gaussian. Equivalently an \(o(1)\) uniform saddle error follows by first truncating a fixed box in scaled coordinates and then sending its radius to infinity with that common majorant. The lower bound \(\|\Pi u\|\ge c n^{-3/4}\) follows. This is an application of the existing weighted saddle mechanism of [Livine–Speziale, Eqs. (15), (24)–(26), §§3.1–3.2](https://arxiv.org/pdf/0705.0674#page=10), not an originality claim for coherent intertwiners.

## 2. Extend the coordinate exclusion with no angle estimate

The exact antipodal rejection on Xb and Xc concerns two labels of size n and is unchanged by the two raises. Passing through Haar projection costs at most \(C n^{3/4}\) in amplitude, hence each rejection is at most \(r_n=C n^{3/4}\sqrt{(n!)^2/[(n-q-1)!(n+q+1)!]}\).

The [literal-quarter matching complex](PAPER-II-ELEVEN-CUT-MANUSCRIPT-2026-12-14.md) gives \(\ker D=\operatorname{im}d_2\) for the synthesis sum \(D\) on the actual raised labels, with unchanged slot graph. The Xb coordinate of any null correction is in the sum of its intersections with Ya,Yc,Yd,ac. Each partner's range lies in \(|J_i^z+J_j^z|\le q\). The four corresponding spectral masks commute on the full carrier tensor product. For each, on the **unprojected** product the axial sum consists of \(N_i+N_j\le 5n/2\) independent Bernoulli spins centered by \((N_i+N_j)/2\); their means remain exactly +n/3 for Ya,Yd and −n/3 for Yc,ac. The distance from the relevant threshold \(q\) is ≥5n/24. The one-sided bounded Bernoulli estimate gives probability at most \(\exp(-5n/144)\) per mask. The commuting union costs at most four times that. Projection onto the singlet repair space commutes with Haar averaging on its input, so the projection of the unit \(\psi=\Pi u/\|\Pi u\|\) onto that entire repair space is \(O(n^{3/4}e^{-5n/288})\). No estimates on angles inside the repair space are needed.

Now the domain difference \((P_{Xb}\psi,-P_{Xc}\psi)\) has image norm at most \(2r_n\), is odd under \(b\leftrightarrow c\), and its \(X\leftrightarrow Y\) translate has no Xb coordinate. The sum or difference of these two vectors has distance at least \(1-r_n-O(n^{3/4}e^{-5n/288})\) from the exact null space, by looking just at Xb. Both symmetries preserve the raised labels. Orthogonally remove the null space in the corresponding characters; the squared Rayleigh ratio for \(D^*D\) is \(O(r_n^2)\). Positive singular values transfer with the same characters to \(DD^*=\mathsf B\). This uses degree-one exactness as an input, including its finite exceptions, not as a consequence of the spectral estimate. Uniform Stirling with \((q+1)/n=1/8+O(n^{-1})\) supplies the stated \(\Phi\) factor.

## 3. Scalar weights cannot cure relative instability

Let \(B_w=\sum_e w_eP_e\) for arbitrary positive weights, and \(w_*=\max_e w_e\). All eleven ranges are nonzero on the stated family: each edge admits a nonzero invariant of the residual degrees after its prescribed bracket power (any degree is at most (5n/4), at least three other unpaired slots have degree at least n, and the sum is even). For the latter polygon criterion, the named ranges also follow directly from the actual pair-fusion description of the literal-quarter theorem. In particular \(\lambda_{\max}(B_w)\ge w_*\). The common kernel equals that of \(\mathsf B\) and \(B_w\preceq w_*\mathsf B\). Min–max on their **same** kernel complement gives \(\lambda_{\min}^+(B_w)\le w_*\lambda_{\min}^+(\mathsf B)\), so
\[
 \frac{\lambda_{\max}(B_w)}{\lambda_{\min}^+(B_w)}
 \ge c n^{-3/2}e^{n\Phi(1/8)}.
\]
This makes the claim invariant under overall rescaling and allows arbitrary variation of the weights with n. Character-specific bounds for arbitrary unequal weights are not claimed; the reweighting may break the two symmetries. Non-scalar preconditioning or changing the actual ranges is not ruled out.

## 4. Prior work and scope of the candidate

* [Livine–Speziale, §3.2, Eqs. (24)–(26)](https://arxiv.org/pdf/0705.0674#page=10) already treat weighted closure and the coherent norm saddle, including unequal spins in fixed scaling ratios. They do not select this raised-label compact family of triangles, bind its commuting repair envelope, or identify any positive eigenvalue of the eleven-cut sum.
* [Casazza–Kutyniok, Definition 3.1 and Section 3](https://arxiv.org/pdf/math/0311384#page=5) provide the weighted projection synthesis/frame framework and lower frame bound on a prescribed span. In that language our condition-number comparison is elementary monotonicity once the current family's small positive eigenvalue is proved; it is not a general theorem that scalar weights never help subspace frames. Their framework does not supply the exponential estimate for this exact sequence.
* [Maszczyk, §2.1, Theorem 1](https://arxiv.org/pdf/0811.3997#page=3) gives ordinary intersection-complex exactness under distributivity. It contributes the algebraic framework already credited in the manuscript. It supplies neither distributivity for these powered multidegrees nor a positive lower frame bound; indeed this family shows sharp divergence despite its degree-one exactness.
* [Halmos, Theorem 2](https://www.ams.org/tran/1969-144-00/S0002-9947-1969-0251519-5/S0002-9947-1969-0251519-5.pdf#page=4) solves the two-subspace geometry. A two-cut small angle does not control eleven cuts; the coordinate repair bound is the substantive extra input.

Classification: **nontrivial scoped extension with priority unresolved**. The present audit checks nearest general inputs and supports a distinct finite-family consequence, not priority against every specific spin-network paper. No claim for the raised cutoff, physical transfer, dynamical mass gap, or calibrated stress source. The equal-label lower-edge note is preserved. Track B readiness stays B. [Fixtures](verify-paper-ii-unequal-full-frame-2026-12-16.mjs) independently test triangle closure, the literal axis tails and the Stirling-bound margin.
