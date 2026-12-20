# All three retained signed defect terms can be necessary in the native clock

Track A C/D1 · falsification control for the [native Wilson first-return reduction](2026-12-20-wilson-native-defect-first-return.md). Even a genuine bounded signed derivative of a positive transfer, with a uniform short-dwell defect and a uniformly paid complete inverse fifth, can have a divergent reduced inverse fifth if **any of the first three orders is discarded**. This is an exact discrete-time reversible comparator, not the Wilson law or a claim that the canonical Wilson stress has this cancellation.

## 1. A genuine perturbed positive transfer

Fix 0<r<1/2, a time step h>0 and 0<s<1. On the three-state probability space π=(1/2,(1−r)/2,r/2), let B be conditional expectation onto the partition {0},{1,2}, and Π the projection to constants. For 0<y<1/2 put

    P=(1−y)[B+s(I−B)]+y Π.

This is a strictly positive-kernel reversible Markov operator, positive self-adjoint on L²(π). Its eigenvalues are 1, 1−y and s(1−y), with distinct slow and fast eigenvectors, and the actual Hamiltonian is −log P/h. The unit slow vector g=(−1,1,1) has frequency ω=−log(1−y)/h. Let u be the centered state-2 indicator, K=I−P and a=K³u. As y↓0, ||a||∞ is bounded uniformly; K has L∞ norm ≤2, so the bound is independent also of r. This choice constructs a mathematical falsification test; it is not an assumed form of the physical stress.

Produce a real one-bond mark by the actual positive transfer family T_θ=e^(θa/2) P e^(θa/2), with multiplication at its two endpoints. T_θ is positivity preserving and positive self-adjoint. The derivative J=(aP+Pa)/2 is real signed, bounded in absolute kernel by ||a||∞ P, and has zero derivative of the top eigenvalue at θ=0, because a is centered. The exact native centered vacuum vector is w=J1=(I+P)K³u/2, not an independently placed soft atom. For g,

    b_full=<g,w>=(1−y/2)y³ r/2.

Hence ω^−5|b_full|²=O_h(r² y). The other frequency tends to −log s/h>0 with bounded weight, so the full inverse-fifth moment stays uniformly finite at fixed r,s,h.

## 2. Short dwell, but large individual signed pieces

Let Q be the projection onto state 2, R=1−Q. In this one-state defect block D=QPQ has scalar

    d=P(2,2)=(1−y)[r+s(1−r)]+yr/2;
    L=1−d.

The dwell bound is uniform with d≤r+s(1−r)<1; π(Q)=r/2 can be arbitrarily small fixed in y. Let ζ=<Qg,w>. At y=0 the fast part of u is u−Bu, which equals 1−r at state 2. Therefore

    ζ → ζ₀=(r/2)(1−r)(1+s)(1−s)³/2 >0,
    L→ L₀=(1−s)(1−r)>0.

The original eigenvector equation gives C*Rg=(1−y−d)Qg. The kth contribution from the eliminated block in the exact first-return series is consequently

    b_k=(1−y/L)(y/L)^k ζ,    k≥0,

and the ordinary retained contribution is b_R=b_full−ζ. Thus the truncations after k=0,1,2 are exactly

    b_R+Σ_(k=0..m−1) b_k=b_full−(y/L)^m ζ,    m=1,2,3.

With zero defect terms the limit is −ζ₀, and with one or two terms the leading magnitude is (y/L)^m ζ₀: the inverse fifth of the unbalanced approximation diverges like y^(−5), y^(−3), or y^(−1), respectively. With three the amplitude is O(y³); the same weighted soft error tends to zero like y. This shows sharpness of the three-term accounting for general bounded signed bond derivatives. In fact dropping any one of k=0,1,2 from the three-term approximation restores the corresponding large order because the full and aggregate three-term amplitudes are O(y³). The original soft weight is small, not a large hidden positive mass. The obstruction is losing cancellation.

## 3. Research consequence

This refutes a generic plan to estimate retained and virtual defect terms separately merely from the short dwell and a bounded signed score. It also refutes an inference that quadratic pointwise sensitivity in a seam gives the sign of the unbalanced physical source. Maxwell and hidden-state tests are not weakened. The comparator can be realized as N independent copies with a spatially normalized sum of identical centered marks: one-excitation subspaces for different sites are orthogonal, so the same one-copy spectral weights survive for that sum. This does not turn the model into a gauge-theory counterexample.

The next step should use actual Wilson source cancellations, conservation, or a truly interacting ambient estimate. Do not spend further batches improving a fourth or higher excursion Taylor order. [Exact replay](verify-native-defect-source-order-cancellations-2026-12-20.mjs) compares all three reductions (27648 exact checks) in rational arithmetic and checks the bond-derivative and dwell formulas. No Wilson sampling, physical solution, or external peer review is claimed.
