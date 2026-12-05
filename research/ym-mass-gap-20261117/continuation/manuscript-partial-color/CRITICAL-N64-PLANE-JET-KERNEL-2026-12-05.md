# The second critical mixed plane-jet kernel is also zero

December 5, 2026 UTC · Track B · base 344b55409b25770a2c042e97863bce59912c4184. The [common plane-jet test](FULL-MIXED-PLANE-JETS-AND-NODE-DEFECT-2026-12-05.md) can leave a ten-node defect at the critical sequence \(n=32L,K=8L,r=6L\). [The first member](CRITICAL-N32-PLANE-JET-KERNEL-2026-12-05.md) has zero defect. Here the second member \(L=2\) is determined by an exact, separately checked rank certificate. This establishes two finite cases, not an assertion for all gradings.

## The test at n=64

Let U be the actual sum of the fifteen pair and ten complementary triple soft ranges at n=64 and inclusive K=16. In the fixed-sixth-spinor chart the invisible ambient ideal is \(E^{12}R_4\), represented by \(\Delta^{12}G\), \(G\in R_4\). Its chart polynomial is homogeneous of degree 128. The same three cut-support rules now put U in the union of regions: a leaf exponent ≤8; a leaf pair exponent sum ≤40; a leaf pair exponent sum ≥56. Consequently all its coefficients vanish on the strict test set
\[
 \sum_i\alpha_i=128,\quad \alpha_i>8,\qquad
 40<\alpha_i+\alpha_j<56\quad(i\ne j).
\]
Every coefficient tested below lies in this set. The calculation measures rank on the true joint image relative to the plane-jet kernel; it does not measure relations among the 25 cut slots.

The dimension of \(R_4\) is 65, either by the SU(2) multiplicity formula or the [classical Segre cubic presentation, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3): the 70 quartic products of five degree-one sections have five independent relations given by the cubic times a linear section. Working with the lexically generated 15 bracket matchings of the six labelled vertices, the script selects the independent matchings of zero-based indices 0,1,3,4,7 in each field. Their 70 quartic products are integral bracket sections; the actual characteristic-zero rank upper bound comes from \(R_4\), regardless of whether any decomposition of the projectors would work in positive characteristic.

## Exact modular arithmetic

The [verification script](verify-critical-n64-plane-jet-kernel.mjs) expands \(\prod_{i<j}(z_j-z_i)^{12}\) by dense coefficient dynamic programming in two different factor orders. Each of the five pure Vandermonde exponents is at most 48; the first four are encoded in base 49, the omitted fifth being determined by the homogeneous degree at every stage. For multiplying by a quartic matching product, the requested pure coefficient has all five digits explicitly checked in \([0,48]\) before lookup. There is no wraparound for a negative difference or out-of-range omitted digit. Modular reductions are performed on integers small enough to be exact in the fixture. The expanded polynomial is also evaluated at five independent test vectors per prime against the product formula, including one with coincident variables.

The selected bounded subregion contains 1,485 admissible coefficient rows. The matrix on the 70 columns attains rank **65** modulo 1009 and independently modulo 1013; the script outputs each successful row exponent vector and its zero-based pivot column. Both expansions end with 2,788,681 visited coefficient keys (not claimed all nonzero). The same 65 witness rows work for both primes. A nonzero minor modulo either prime proves that integer minor is nonzero over \(\mathbb C\); the dimension upper bound then shows detection on the entire \(E^{12}R_4\). Thus
\[
                  U\cap E^{12}R_4=\{0\}\quad(n=64,K=16).
\]
Neither the trivial nor the nine-dimensional node component appears at the second critical grading. The proof does not infer from that result that the same components vanish for every \(L\ge3\).

Independent internal review checked the coefficient support, dimension, packing, and characteristic-zero inference. Both exact runs succeeded, with ten polynomial identity diagnostics in total. This is additional finite evidence, not an originality claim or a change to the frozen manuscript or physical proof obligations. Future manuscript work should seek a uniform representation-theoretic or ideal argument rather than an indefinite sequence of larger finite certificates.
