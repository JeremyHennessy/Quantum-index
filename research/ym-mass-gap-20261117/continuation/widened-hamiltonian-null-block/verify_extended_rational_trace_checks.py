"""Finite fixed-coupling checks within the rational pilot's normalization bound."""
from fractions import Fraction as F

from verify_rational_trace_pilot import check

CASES = (
    (4, F(1, 32), True), (4, F(1, 8), True), (4, F(1, 4), True),
    (4, F(1, 2), False), (4, F(1), False),
    (6, F(1, 2), True), (6, F(1), True), (8, F(1), True),
    (8, F(2), True),
)

if __name__ == "__main__":
    for n, t, qualified in CASES:
        assert 0 < t <= F(9, 4), "mean-one normalization estimate outside proven range"
        assert check(n, t) == qualified, (n, t)
    print("RATIONAL_SHARED_EDGE_TRACE_EXTENDED_PASS")
