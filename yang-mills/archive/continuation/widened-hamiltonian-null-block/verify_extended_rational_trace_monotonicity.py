"""Exact verification at discrete couplings; returns no interval or gap claim."""
from fractions import Fraction as F
from hashlib import sha256
from pathlib import Path
import runpy
import sys

HERE=Path(__file__).resolve().parent
PROFILE_SHA="c0aa3b5f5407c4ba1a20dbd4323801d7f463d0b4888b72d638e6420e7cbebcaa"
CASES=((6,F(1,4),True),(6,F(1,2),True),(8,F(1),True),(8,F(2),False),(10,F(2),True))
def main():
    source=Path(sys.argv[1]) if len(sys.argv)>1 else HERE/"verify_rational_trace_monotonicity.py"
    pilot=Path(sys.argv[2]) if len(sys.argv)>2 else HERE/"verify_rational_trace_pilot.py"
    assert sha256(source.read_bytes()).hexdigest()==PROFILE_SHA
    sys.argv=[str(source),str(pilot)]
    check=runpy.run_path(str(source))["check"]
    for degree,t,certified in CASES:
        assert 0<t<=F(9,4), "mean-one proof range"
        assert check(degree,t)==certified,(degree,t)
    print("EXTENDED_RATIONAL_ANTIPODAL_PROFILE_PASS")
if __name__=="__main__":
    main()
