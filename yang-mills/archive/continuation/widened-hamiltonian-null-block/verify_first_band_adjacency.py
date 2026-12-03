"""Exact geometry/arithmetic sanity checks alongside the analytic lattice argument."""
from fractions import Fraction as F
from itertools import combinations, product

dirs = tuple(combinations(range(3), 2))
origin = (0, 0, 0)

def step(x, i, inc=1):
    return tuple(v + (inc if j == i else 0) for j, v in enumerate(x))

def face(x, ij):
    i,j=ij
    return frozenset(((x,i),(x,j),(step(x,i),j),(step(x,j),i)))

def dot_pi(k, x):
    return (-1)**(sum(x[i]*k[i] for i in range(3)) % 2)

finite = [face(x, ij) for ij in dirs for x in product(range(2), repeat=3)]
boundaries = [a^b for a,b in combinations(finite,2)]
assert all(boundaries) and len(set(boundaries)) == len(boundaries)
offsets = tuple(product((-1,0,1), repeat=3))
near = [[tuple(x for x in offsets if (a != b or x != origin)
               and face(origin,a) & face(x,b)) for b in dirs] for a in dirs]
assert all(sum(map(len,row)) == 12 for row in near)
assert [[sum(dot_pi((0,0,0),x) for x in col) for col in row] for row in near] == [[4]*3]*3
assert [[sum(dot_pi((1,1,1),x) for x in col) for col in row] for row in near] == [
    [-4 if i == j else 0 for j in range(3)] for i in range(3)]
# Verify that the center involution has product -1 on every square tested.
for ij in dirs:
    for x in offsets:
        assert sum(sum(p[j] for j in range(i)) for p,i in face(x,ij)) % 2 == 1
f=lambda a:F(7,240)-F(12+a,336)
assert [f(a) for a in (12,0,0,-4)] == [F(-71,1680),F(-11,1680),F(-11,1680),F(9,1680)]
assert [f(-4)-f(a) for a in (12,0,0)] == [F(1,21),F(1,84),F(1,84)]
print('Cubic pair parity, degree 12, corner matrices and all three exact differences passed.')
