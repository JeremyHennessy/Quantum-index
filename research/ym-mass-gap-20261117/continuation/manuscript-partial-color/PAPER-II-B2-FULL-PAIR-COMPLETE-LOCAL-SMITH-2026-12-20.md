# Complete 7-local Smith quotient for all fifteen seventh-power cuts at degree eight

Track B · December 20 UTC · six binary carriers; exact finite result. The [preceding two-character calculation](PAPER-II-B2-FULL-PAIR-LOCAL-SMITH-2026-12-20.md) left the characters with x=+1 open. They are now exhausted, with a second modular check on the full unprojected span. For A=Z localized at 7, ambient diagonal strand M₈ and J the sum of the fifteen literal seventh bracket-power cuts in that degree, the complete result is
```
M_8/J ≅ A^74 ⊕ (A/(7))^5 ⊕ (A/(49))^10.
```
The isomorphism is noncanonical. There is no factor of order 343 or higher and no assertion about other primes. The previous literal order-49 classes are two among the ten independent order-49 factors, not a count of all such factors.

| Characters of (0 1),(3 4) | Ambient rank | Exact rational image rank | Valuations zero, one, two, three modulo 2401 | Free quotient rank |
|---|---:|---:|---|---:|
| −,− | 84 | 73 | 68, 2, 3, 0 | 11 |
| −,+ | 90 | 73 | 69, 1, 3, 0 | 17 |
| +,− | 90 | 73 | 69, 1, 3, 0 | 17 |
| +,+ | 105 | 76 | 74, 1, 1, 0 | 29 |
| Full | 369 | 295 | 280, 5, 10, 0 | 74 |

## Verification and scope

Apply (1+x(0 1))(1+y(3 4)) to the original literal basis in each slot. The factor of four is a unit at 7; the four actual idempotents therefore give a direct sum both in the ambient and in the invariant all-pair image. Over Q the two newly tested sectors are certified by primitive integer elimination, accepting 73 and 76 independent columns and reducing 422 and 419 of their 495 projected columns to zero. The run took 10,582 and 10,747 exact primitive reductions. The mixed sector ranks also have a structural check: the carrier permutation (0 3)(1 4) interchanges the two involutions and maps the full cut collection to itself, so (−,+) and (+,−) must have exactly the same modules. For the other two exact ranks use the preceding proof; they are explicitly distinct from a prime-101 rank test.

For the local structure, directly reducing the original **unprojected** 495 columns gives 280 unit pivots, then 5 of valuation one and 10 of valuation two; zero further pivots appear at the next stage. This is independent of the character decomposition and agrees with summing its four censuses. The known rational rank 295 equals the number already counted; hence no omitted factor of larger valuation is possible. The exact dimension 369 and character dimensions follow from weight-zero minus weight-two permutation traces [369,21,9] as in the preceding proof. Consequently the free rank is 369−295=74.

This is an exact calculation in the [classical graphical and straightening framework of HMSV](https://arxiv.org/pdf/0909.3230#page=5). The Segre cubic presentation identifies the ambient ring, not the local invariant factors of this sum of seventh-powered cuts in degree eight. The [integral marked matching interface](PAPER-II-INTEGRAL-MARKED-KEMPE-FACTOR-2026-12-20.md) makes the calculation equally a test of ordinary collision-ideal powers. The new finite classification does not establish a formula in other degrees, other characteristics, or any physical excitation estimate. No scientific priority or manuscript readiness change is asserted.

[Exact replay](../verify-paper-ii-b2-full-pair-complete-local-smith-2026-12-20.mjs) reconstructs 2,475 columns across the four characters and the independent unprojected check. It preserves the original literal sources and accepted earlier rational results.
