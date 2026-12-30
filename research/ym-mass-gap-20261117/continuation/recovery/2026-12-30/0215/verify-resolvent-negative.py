from fractions import Fraction as F
import sympy as s
D=s.Matrix([[57,-42,22],[-42,46,-18],[22,-18,27]])
A=D[:2,:2];v=s.Matrix([2,-4,0]);w=v[:2,0]
assert all(D[:i,:i].det()>0 for i in range(1,4))
res1=(v.T*D.inv()*v)[0];res1c=(w.T*A.inv()*w)[0]
res5=(v.T*D.inv()**5*v)[0];res5c=(w.T*A.inv()**5*w)[0]
assert res1>=res1c and res5<res5c
assert (v.T*D*v)[0]==(w.T*A*w)[0]
leak=(D*v)[2]
assert (v.T*D**2*v)[0]-(w.T*A**2*w)[0]==leak**2
z=s.symbols('z',positive=True)
r=s.factor((v.T*(D+z*s.eye(3)).inv()*v)[0]-(w.T*(A+z*s.eye(2)).inv()*w)[0])
assert s.limit(z**3*r,z,s.oo)==leak**2
print('positive definite D, resolvent difference',r,'; m2 correction',leak**2)
print('inverse-first full/restricted:',res1,res1c)
print('inverse-fifth full/restricted:',res5,res5c,'strict REVERSED ordering')
print('PASS exact rational counterexample, not actual Wilson or physical prediction')
