# A literal Wilson two-cut stress test can lose its entire signal under either one-cut projection

December 16 UTC · Track A C/D1 · reviewed base 3c689fa2ed82b0760bc5c2c3dcba6c962ae2b038. This falsifies one-cut closure for a general positive transfer, not for the particular Wilson stress mark.

## Original Wilson law: separate the one-cut lift from the joint residual

Use the actual compact SU(2) Gauss-projected symmetric transfer T and the full real, symmetric one-step signed stress insertion P from the [native soft-shell test](2026-12-16-wilson-signed-two-time-soft-shell.md), without changing the temporal placement, source scale, Gibbs normalization or magnetic sign. In the spatial-link coordinates within temporal gauge the Gauss projector averages the positive Wilson kernel over gauge transformations; T is a strictly positive kernel at finite coupling and finite lattice. Gauge-invariant marks act on the same space. This is ordinary finite-cut transfer factorization; see [Lüscher, Theorem 1](https://bib-pubdb1.desy.de/record/396349) and [Osterwalder–Seiler](https://www.sciencedirect.com/science/article/pii/0003491678900398) for the physical transfer setting.

Put the two cuts at slice 0 and slice m in a period of 2m steps. Set K=T^m, Z=Tr(T^(2m)), and let the cut fields have joint law w(dx dy)=K(x,y)^2 dx dy/Z, where dx denotes product Haar. A literal insertion at the edge centered at u=(r+1/2)a on the first arc has conditional mean F(x,y)=(T^r P T^(m-1-r))(x,y)/K(x,y). The mirrored position ma-u on that same arc has predictor F(y,x). Gauge integration does not alter the products of kernels, and all constant means cancel in the difference H=F-F^op. Both cuts must be retained for this identity.

Reflect the arc, keeping its endpoints fixed. The two interiors are conditionally independent by the positive transfer factorization. The two direct placements each give the same two-mark correlation at separation s=2u; the two crossed placements have separation B/2=ma. Thus, for 2r+1<m,
```
2 (C_s^nat - C_(B/2)^nat) = ||H||^2_w.
```
Equivalently the weighted denominator cancels: the right side is the squared Hilbert–Schmidt norm of T^r P T^(m-1-r) minus its adjoint, divided by Z. The identity retains all common thermal energies and pays zero exactly on stationary transitions. It does not replace any positive physical spectral weight by an unnormalized curvature measurement.

Define b(x)=E[H(X,Y)|X=x], let mu be either one-cut marginal, and let Qf(x)=E[f(Y)|X=x]. Q is self-adjoint in L²(mu), reversible, and a contraction. Orthogonally project H onto differences of one-cut functions, of the form f(X)-f(Y). The exact normal equation is (I-Q)f=b, with zero-mean f. Indeed the inner product of H with f(X)-f(Y) is 2<b,f> by antisymmetry, and the squared norm of the difference is 2<f,(I-Q)f>. At finite cutoff the continuous strictly positive kernel on a compact space makes Q minorize its stationary measure by a positive cutoff-dependent constant. It therefore has an inverse for I-Q on the centered subspace; no uniform constant is asserted. With R=H-f(X)+f(Y),
```
 C_s^nat - C_(B/2)^nat = <b,(I-Q)^(-1)b>_mu + 1/2 ||R||^2_w,
 E[R|X]=E[R|Y]=0.
```
Consequently a verified gap gamma of I-Q would upper bound only the first term by ||b||²/gamma, even if gamma were uniform. It would not pay the second. This Q is not the physical Hamiltonian. More generally the residual is exactly the minimum error obtainable by all separate-cut functions, not just linear curvature features: the symmetric component of g(X)+h(Y) is orthogonal to H, and its antisymmetric component is a difference of one-cut functions.

## An exact reflection-positive failure of one-cut closure

Use four states, counting measure, with symmetric stochastic transfer 16 T having rows (11,3,1,1), (3,11,1,1), (1,1,9,5), (1,1,5,9). It has eigenvectors proportional to (1,1,1,1), (1,-1,0,0), (0,0,1,-1), (1,1,-1,-1), with respective eigenvalues of T equal to 1, 1/2, 1/4, 3/4. In particular T is strictly positive in both senses and all traces and conditionings are finite. Let P = uv^t+vu^t with u=(1,-1,0,0), v=(0,0,1,-1). It is a bounded genuine signed edge insertion P(x,y)/T(x,y), invariant under reversing the edge. This is a literal nearest-neighbor transfer mark, not abstract spectral data with no underlying probability law.

The cut antisymmetry numerator is exactly
```
 [ (1/2)^r (1/4)^(m-1-r) - (1/4)^r (1/2)^(m-1-r) ] (uv^t-vu^t).
```
It is nonzero at every allowed nonmidpoint placement. But K has a constant cross-block entry, and the two vectors sum to zero on their respective, disjoint supports. The weighted rows of K times the numerator therefore sum to zero. Each one-cut projection vanishes exactly, hence R=H and the complete positive two-mark signal remains. In fact the conditional mean of either individual insertion against a single cut vanishes at every other edge: the diagonal of T^j P T^(2m-1-j) is identically zero by disjoint support in the eigenbasis. The unmatched transition is the physical pair with energies (log 2)/a and (log 4)/a, not a stationary pair or an alias. This construction also allows T^epsilon (epsilon>0), since its cross-block entries remain constant and strictly positive, and the within-block off-diagonal entries are positive: they are (1+(3/4)^epsilon-2(1/2)^epsilon)/4 and the same expression with 1/4 in place of 1/2. The true gap of the marked pair is then epsilon log(2)/a. The literal insertion can be kept bounded uniformly as epsilon tends to zero by using epsilon P at fixed a; the cut projections still vanish while the signal remains strictly positive before the limit. This is a family of comparators, not a gapless spectrum for one Wilson Hamiltonian.

**Falsification outcome.** The entire reflection-positive nonstatic measure may sit in the piece invisible to both individual cuts, even with an honest one-step edge mark and finite strictly positive transfer. The earlier Gaussian control left half the signal outside arbitrary one-cut quadratic tests; this example leaves all of it outside even the full nonlinear one-cut spaces. This does not refute a bound specific to the Wilson stress source. Maxwell, log-soft and hidden states are not excluded; no correlation/thermal limit or relative approximation of coherent and exceptional fields is assumed. Future work needs a Wilson-specific bound on R itself or a joint source-weighted approximation with controlled residual, not better conditioning of the one-cut inverse alone. Neither the inverse-5/2 moment nor a physical threshold is paid.

**Checks.** [Exact rational fixture](verify-wilson-two-cut-residual-2026-12-16.mjs): 7,776 integer assertions, independently testing the literal transfer traces, reflection norm, antisymmetry, exact one-cut cancellation and nonzero amplitude on all tested half-periods through 36 steps. These check the comparator and trace factors; the exact transfer factorization and projection argument above are analytic, and not externally refereed.
