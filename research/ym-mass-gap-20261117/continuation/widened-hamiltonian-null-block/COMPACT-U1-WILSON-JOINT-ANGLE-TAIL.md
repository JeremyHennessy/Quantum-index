# Joint high-angle tail by positive Wilson characters

This is a bound for the actual compact **U(1) Wilson cosine law** with no prescribed boundary or with identity tangential boundary. The positive-character argument in [the sine-curvature note](COMPACT-U1-WILSON-SMEARED-SINE-TAIL.md) also gives a direct joint tail for actual plaquette angles, by changing plaquette couplings rather than shifting phases. This supplements the sine test, which alone does not detect angles near π. No novelty claim about positive-character expansions or modified Bessel functions is made.

## Lowering couplings normalizes coefficientwise

For each positive plaquette orientation let F_p∈(−π,π] and s_p=1−cos F_p. Write Z_0(β_p) for the partition function using the energy s_p and normalized link Haar. The same character expansion as in the sine note gives
```
Z_0(β_p) = [∏_p e^(−β_p) I_0(β_p)] · ∑_(Dᵀm=0) ∏_p I_|m_p|(β_p)/I_0(β_p).
```
All coefficients are nonnegative; frustrated fixed tangential data can introduce phases and are excluded.

For each integer n≥0, I_n(x)/I_0(x) is nondecreasing for x≥0. Here is a short proof for the normalization used here. The standard power series (or [Amos's modified Bessel ratio formulas](https://doi.org/10.1090/S0025-5718-1974-0333287-7)) gives r_k=I_(k+1)/I_k>0 on x>0, r_k=x/[2(k+1)]+O(x³) at zero, and its Riccati identity r_k'=1−r_k²−(2k+1)r_k/x. The identity follows by taking the quotient derivative with I_k'=I_(k+1)+k I_k/x and I_(k+1)'=I_k−(k+1)I_(k+1)/x. At any zero of r_k' the differentiated identity yields r_k''=(2k+1)r_k/x²>0, contradicting a first zero approached with r_k'>0 to its left. Thus r_k increases; the finite product r_0...r_(n−1) gives the desired normalized coefficient, with continuous limits at zero.

For any t_p∈[0,β], lowering the individual couplings from β to β−t_p and comparing the nonnegative normalized series term by term gives
```
E exp(∑_p t_p s_p) ≤ ∏_p [e^(t_p) I_0(β−t_p)/I_0(β)].
```
The factors are exactly the energy transforms of independent single-angle Wilson weights; **only their positive exponential moments** dominate, not the full joint distribution. The proof applies without lattice translational symmetry on any finite complex with the stated boundary condition.

## Uniform joint angle tails and a finite-range error bound

Set t_p=β/2 on a specified finite set of distinct faces and zero otherwise. There is an absolute C≥1 such that e^(β/2)I_0(β/2)/I_0(β)≤C for β≥1. Indeed the normalized angular integral J(x)=e^(−x)I_0(x) has upper bound C₁/√x by 1−cos v≥2v²/π² for |v|≤π. For x≥1 it has lower bound C₂/√x by integrating over |v|≤x^(−1/2), where 1−cos v≤v²/2. These two estimates bound J(β/2)/J(β) by a finite constant. For possibly different angle thresholds u_p∈[0,π] the result is
```
P(all specified |F_p|≥u_p) ≤ C^s exp[−β(∑_p u_p²)/π²],
```
where s is the number of faces. This is a joint tail even when the faces share links; use the energy exponential Markov bound and the same elementary angular lower bound.

In particular E|F_p|³≤C′β^(−3/2), uniformly. For the nonnegative normalized smeared square weights l_p at scale b in four dimensions, their sum is b²; with |x−sin x|≤|x|³/6 for |x|≤π one gets
```
E |∑_p l_p (F_p−sin F_p)| ≤ C″ b² β^(−3/2).
```
The principal-angle and sine tests therefore differ by o(1) in L¹ at any prescribed block with b=o(β^(3/4)), including unbounded block lengths when β≥B log L. More explicitly the absolute probability error above tolerance ε is at most C″ b²/(ε β^(3/2)). This is not a uniform statement over all blocks, nor adequate at b of order L at logarithmic tuning. It does not control integer winding or chart/fallback effects of the true cutoff blocking map. No extension to SU(2), frustrated fixed boundaries, or the continuum mass gap is asserted.
