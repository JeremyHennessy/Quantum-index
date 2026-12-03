# Quadratic geometric midpoint deletion with a single genuine step

December 3, 2026. Refinement of [Theorem 2](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion) and its [logarithmic mark upgrade](LOGARITHMIC-MARK-SIGNED-DELETION-2026-12-03.md). This is a geometric seam statement for varying allowed projectors. It differs from [returned-excursion control](../2026-12-03-actual-midpoint-return-resummation.md), where entire gaps include multiple possible visits to a fixed deleted sector and require endpoint buffers. This note does not establish a new physical spectral threshold.

Let A=RR*/Lambda, T=R*R and h=(Tr A^N)^(1/N). On a compatible actual original period the logarithmic-mark proof, with its good/bad decomposition at power 1/2, gives
```
||P A^(1/2)||_(S_(2N)) <= h^(1/2) (exp(-c_1 m)+exp(-c_2 m/2)) = h^(1/2) r_m.
```
This half-power is a legitimate allocation: the good part uses ||P 1_E||, and the exact bad part uses the true marked S_N bound for R*D R/Lambda. No thermal probability is taken to power 1/N as a substitute.

Since P is an orthogonal projection, the exact positive compressed defect is
```
||R* P R/Lambda||_(S_N)
  = ||A^(1/2) P A^(1/2)||_(S_N)
  = ||P A^(1/2)||_(S_(2N))²
  <= h r_m² .
```
The first equality is polar transport on the positive support. At a **geometric** midpoint we can therefore replace the actual site-to-site kinetic step T/Lambda by R*(1-P)R/Lambda, without touching another step. The modified step is PSD and bounded above by T/Lambda in operator order; min–max gives its S_N bound by h. No assertion of positive coordinate kernel follows. A real signed window wholly outside the edited step and its support/padding keeps its original even-Schatten bound.

Edit any eligible original blank steps with their own spatially allowed P_j, which may vary in time. Assign each edited step its own full S_N allocation. Telescope and use Hölder: the signed trace change divided by original Z_N is bounded by the product of the paid signed norms (in their corresponding normalized units) times sum_j r_(m_j)². The identity-window case bounds the partition change and permits new normalization only if the total relative error is small. Each edit uses two half-amplitudes of the **same** genuine split step, not one shared half-step charged to adjacent edits. No assumption of commutation across projector choices.

An operator-only version: if a logical blank power A^ell admits r in [1/2,ell-1/2], A^r P A^(ell-r)=A^(r-1/2)[A^(1/2)PA^(1/2)]A^(ell-r-1/2). Hölder with reciprocal exponents (r-1/2)/N,1/N,(ell-r-1/2)/N gives the same quadratic normalized bound. This is not a fractional geometric midpoint for arbitrary r; the geometric statement is the R*Q R identity above. No need to borrow real neighboring steps or end-project the native signed windows.

Internal independent verification confirmed the exponent and exactly matched geometric seam. The norm-square argument is classical; the claimed refinement is its exact placement and uniform marked price in the original-period signed comparison. Originality of the overall manuscript stays unresolved.
