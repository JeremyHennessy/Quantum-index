"""Elementary exact threshold and fixed-stencil sanity checks; not a proof of Yarotsky."""
from fractions import Fraction as F
from itertools import combinations, product
eta=F(1,40)
for a in (11,12,17):
    assert a*(1+eta) < (a+1)*(1-eta)
for d in (2,3):
    zero=(0,)*d
    unit=tuple(tuple(int(i==j) for i in range(d)) for j in range(d))
    stencil={zero,*unit}
    add=lambda a,b:tuple(x+y for x,y in zip(a,b))
    for dims in product(range(2,5),repeat=d):
        vertices=set(product(*(range(k) for k in dims)))
        padded={add(v,e) for v in vertices for e in stencil}
        for x in vertices:
            for i,j in combinations(range(d),2):
                corners={x,add(x,unit[i]),add(x,unit[j]),add(add(x,unit[i]),unit[j])}
                if corners<=vertices:
                    assert {add(x,e) for e in stencil}<=padded
                    assert {x,add(x,unit[i]),add(x,unit[j])}<={add(x,e) for e in stencil}
print("Strict integer-band cuts and padded outgoing-rotor stencils pass.")
