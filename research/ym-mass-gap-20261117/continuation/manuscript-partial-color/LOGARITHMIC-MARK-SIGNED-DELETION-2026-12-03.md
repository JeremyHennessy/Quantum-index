# Same-period proper-subset deletion with logarithmically many marks

December 3, 2026. This strengthens the all-energy signed part of [Theorem 2](MANUSCRIPT.md) in the actual compact isotropic SU(2) Wilson transfer, without a low absolute energy restriction. It uses the original cut, period and partition. It does not estimate the surviving neutral sector.

On a qualifying midpoint page set A=RR*/Λ, Z_N=Tr A^N, and h=Z_N^(1/N). For m well-separated marked sites choose one admissible soft proper-subset test at each, and let P be their product. Use the actual exposed edge-disjoint faces from Theorem 2. At threshold K fixed and sufficiently large set E={βΣ_exposed h_p≤Km} and D=1_(Eᶜ). The deterministic Haar reproducing estimate still yields ||P1_E||≤exp(−c₁m) when β≥K and J+1≤γ√β with γ chosen small. The [repeated genuine marked Wilson step](../2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md) gives the stronger estimate
```
||R*D R/Λ||_(S_N) ≤ exp(−c₂m) h.
```
It follows at the original period by repeating the one-sided marked kernel with its unchanged partition factors. It is not the ordinary midpoint probability raised to a small fractional power and not an operator norm placed inside an unnormalized trace. The small Wilson tilts and geometry, including compatibility and bounded log(2+β)/N, are those of that estimate.

Use the polar correspondence of the actual R: the nonzero eigenvalues of R*D R/Λ and A^(1/2)D A^(1/2) coincide on the physical positive-support spaces. Since D is an orthogonal indicator, ||D A^(1/2)||_(S_(2N))²=||A^(1/2)D A^(1/2)||_(S_N). For each integer 1≤ℓ≤N apply Hölder with 1/(2N)+(ℓ−1/2)/N=ℓ/N to
```
D A^ℓ = (D A^(1/2)) A^(ℓ−1/2).
```
The second factor has exact normalized Schatten cost h^(ℓ−1/2) at exponent N/(ℓ−1/2). Therefore
```
||P A^ℓ||_(S_(N/ℓ)) / h^ℓ ≤ e^(−c₁ m)+e^(−c₂ m/2).
```
For the good part use ||P1_E||, and for the bad part left P is a contraction. Neither P and D nor their higher powers need commute. The fractional power in the allocation is only spectral calculus for a blank factor and is not a fractional position probability.

In the original periodic signed comparison each eligible blank block of length ℓ now pays this bound, with **no ℓ/N loss**. The complete signed windows still require their certified even Schatten allocations or the specific separated fourth-source comparison; all factors fill the original period in Hölder. Deleting the P sector (retaining Q=1−P) means replacing A^ℓ by Q A^ℓ. Already-edited factors have norm at most that of the original at the allocated exponent. Telescoping gives the sum of the new prices times the product of paid signed-window norms relative to Z_N. Setting the sources to one also bounds the partition change. This permits independent time-dependent choices of the specified tests; it is not a join over all noncommuting tests at one site. Positive buffers can alternatively give the [quadratic fixed-projector return error](../2026-12-03-actual-midpoint-return-resummation.md) with the stronger per-step input.

On a compatible fixed physical page N=O(1/a) the number of blank steps is at most that large. For any desired polynomial error and native windows with their certified polynomial source envelopes, m=C log(1/a) separated stars per **eligible** blank step now suffice. This improves the early same-period proof's requirement of order N log(1/a) for one-step cuts. If relying on the compact fourth-source estimate rather than a raw polynomial envelope, leave its allocated one-sided padding and fractional boundary pieces untouched: those same portions cannot simultaneously be charged as deleted blank steps. No assertion about non-even signed-window norms, arbitrary alignment, moving-period convergence rates, or a cutoff-independent number of marks follows.

This pays removal of specified low proper-subset sectors in the entire original periodic trace with substantially fewer marks; genuinely low physical states are still retained exactly in the earlier sense. It does not bound their remaining magnetic/neutral source weight, prove a gap, or assert originality. Independent internal checking confirmed the polar identity, the half-exponent, and same-period source allocation. [25,296 finite checks](manuscript-partial-color/verify-logarithmic-mark-schatten.mjs) exercise the norm and allocation; they are not an interacting simulation.
