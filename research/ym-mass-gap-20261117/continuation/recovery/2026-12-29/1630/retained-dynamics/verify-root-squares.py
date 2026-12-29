from fractions import Fraction as F
import random
r=random.Random(12343); checks=0
for _ in range(10000):
    d=F(r.randrange(1,31));s=d*F(r.randrange(1,100),100)
    am=(d-s)**2;ap=(d+s)**2
    gd=F(r.randrange(1,20),r.randrange(1,20));gm=gd+F(r.randrange(0,20),r.randrange(1,20));gp=gd*F(r.randrange(0,20),20)
    # independent direct trace of K C
    A=(gm+gp)/2-gd; D=(gm+gp)/2; B=(gm-gp)/2
    q=d*A-s*B; v=d*B-s*D; w=-s*A+d*B; z=-s*B+d*D
    direct=q*q+z*z+2*v*w
    squares=am*(gm-gd/2)**2+ap*(gp-gd/2)**2+(d*d-s*s)*gd*gd/2
    assert direct==squares; checks+=1
    assert direct>=am*gm*gm/4; checks+=1
print("Independent exact finite-period trace/square and lower checks:",checks)
