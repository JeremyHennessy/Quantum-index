# Alternating thermal-size compact curvature reverses the smooth magnetic descent

December 4, 2026 UTC. Track A C/D1, falsification control. A specific rough, exact compact Wilson configuration has the **same coherent 12 flux** as the smooth unstable background and has zero two-layer mean of its added 34 curvature. Nonetheless its complete charged Hessian with links in directions 3,4 fixed is strictly positive when the added angle is at the thermal scale on the logarithmic clock. It also sends the earlier finite smooth Haar shift uphill. This rules out a uniform extension of that descent based on coarse Cartan flux alone. It is not a probability bound for rough exteriors.

## Exact compact background and mixed-face quadratic forms

Keep the [quantized stationary 12 background](2026-12-04-actual-wilson-cartan-flux-smooth-tube.md) with N even, a=1/N and f=B/N². Now set U_3(x)=W_s=exp(u(−1)^s I), s=x_4, and U_4=1, leaving every 1,2 link unchanged. All 12 faces have phase f and all 34 faces have phase 2u(−1)^s. Transport within Cartan leaves these phases unchanged, and their 34 sum is exactly zero across two consecutive layers. All 13,23,14,24 faces remain flat. The 3,4 links are held fixed below; no stationarity or stability of the full four-direction background is claimed. The restricted action is stationary in directions 1,2, by the same cancellation of primary faces and because the mixed faces are flat.

Vary arbitrary charged tangent fields X_μ(x) in the (J,K) plane for directions μ=1,2, using left exponentials. On each μ3 face the exact Hessian is
```
|X_μ(x)−Ad_(W_s) X_μ(x+3)|² .
```
Indeed the shifted face product reduces to H_μ(x) W_s H_μ(x+3)^(-1) W_s^(-1), using the commuting original Cartan links and the independence of the original μ link from x_3. The μ4 Hessian is the corresponding ordinary difference. No slowly varying restriction is imposed on X.

On each fixed x_1,x_2 slice, identify the charged plane with C, so Ad_(W_s) is multiplication by exp(2iu(−1)^s). Fourier transform x_3 and use the ordinary two-site Bloch cell in x_4. The horizontal potentials are v_±=2−2cos(k±2u). The vertical part adds 2 on both diagonals and off-diagonal of absolute value |1+exp(iℓ)|≤2. Thus, setting c=cos k, C=cos(2u), S=sin(2u), each block has lower eigenvalue at least
```
4 − 2cC − 2 sqrt(1+(1−c²)S²).
```
This is at least 2−2C=4sin²u for |u|≤π/8. Indeed the squared comparison after dividing by 4 is
```
(1+C(1−c))² − [1+(1−c²)S²]
= (1−c)[2C+C²(1−c)−(1+c)S²] ≥ 0
```
since C≥S². The bound is sharp for the mixed part: k=ℓ=0 and the constant charged vector achieve it. The elementary finite Bloch method is classical; compare [Hofstadter](https://journals.aps.org/prb/abstract/10.1103/PhysRevB.14.2239) for the magnetic tight-binding method, not this alternating Wilson comparator.

## The complete restricted charged Hessian

On a 12 plaquette move the four oriented left insertions to a common frame so the product is (prod_j exp(t Z_j))exp(f I), with |Z_j| equal to the corresponding varied link norm. The second derivative of the inserted product at zero is (Σ Z_j)²+Σ_(j<k)[Z_j,Z_k]. With the exact Wilson price its first contribution is cos f |Σ Z_j|², nonnegative for the fine pages at issue. The second is bounded in magnitude by 3|sin f| Σ_j|Z_j|² using |[Z_j,Z_k]|≤2|Z_j||Z_k|. Each varied link occurs in two 12 faces. Consequently the Hessian of the actual full compact action on this conditional charged slice satisfies
```
D²S[X,X] ≥ (4sin²u−6|sin f|) Σ_(μ=1,2,x)|X_μ(x)|² .
```
For u proportional to β^(-1/2) and logarithmic β as a→0, u≫a and this is strictly positive for all nonzero charged X, including all possible charged rephasings of the previous direction **within this slice**. The proof uses original compact face products. This eigenvalue is not a physical transfer energy. The fixed 34 action can be large; this is not a bound on the probability that the actual Gibbs law produces such noise.

## Finite old shift, and what this rules out

For the earlier smooth Haar shift T_t, H_μ(t,x)=1+a t X_μ^smooth(x)+O(a²|t|) uniformly on its fixed physical support, with X^smooth charged and smooth. On an open region where |X_μ^smooth| is bounded below the exact μ3 price is
```
(1/2) |H_μ(t,x)−Ad_(W_s)H_μ(t,x+3)|² ≥ c a²t²u²
```
for sufficiently fine pages when |u|≫a. Here |(1−Ad_(W_s))X|=2|sin u||X| and the smooth displacement and transport expansion cost O(a²|t|). The number of such faces is bounded below by a positive constant times a^-4. The 12 action change is bounded below by −Ct², uniformly by the previous smooth C² comparison and stationarity for the 12 part; the original 12 data and shifted 12 products are unchanged by adding W_s. The 34 faces are fixed and the other formerly flat mixed-face costs are nonnegative. Therefore
```
S(T_t U)−S(U) ≥ t²(cu²/a²−C),
```
for the prescribed rough U, so both signs of the earlier shift go uphill. A half-sum of the two signs does not repair it.

The rough comparator has exact coherent primary curvature and alternating thermal-size plaquette chords; averaging the added flux to zero is not enough to preserve descent. It does not assert typicality, nor an obstruction to a joint 1–4-direction or distribution-adapted comparison. The previous smooth-tube probability theorem remains intact on its own scope. To advance the actual retained covariance target, a next mechanism must control genuine rough-link counterparts under the exterior law, not infer their response from signed average curvature or undressed charged shifts. No D1 estimate or mass-gap inference. Independent internal review checked the folded operator, Hessian coefficients, validity of the finite uphill test and boundary of scope. [16,115 exact arithmetic checks](verify-wilson-alternating-rough-descent.mjs) cover the lower Bloch block, ordered Hessian and period-two cancellation.
