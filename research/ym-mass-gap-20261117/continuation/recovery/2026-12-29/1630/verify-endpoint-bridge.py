import numpy as np
from scipy.special import iv
from numpy.polynomial.legendre import leggauss
x,w=leggauss(500)
t=(x+1)*np.pi/2
w=w*(np.pi/2)*(2/np.pi)*np.sin(t)**2
h=1-np.cos(t)
k=np.arange(180)
for beta in [1.,3.,6.]:
    r=iv(k+1,beta)/iv(1,beta)
    p=np.sqrt(r)*(k+1)
    f=p@np.sin(np.outer(k+1,t))/np.sin(t)
    g=p@np.sin(np.outer(k+1,np.pi-t))/np.sin(t)
    Z=2*np.exp(-beta)*iv(1,beta)/beta
    c=np.exp(-2*beta)/Z
    z=np.sum(w*f*g)
    assert abs(np.sum(w*f)-1)<1e-11
    assert abs(z-c)<1e-12
    mean=np.sum(w*f*g*h)/z
    assert abs(mean-1)<1e-10
    delta=.1
    one=np.sum(w*f*g*np.exp(delta*beta*h))/z
    two=np.sum(w*f*g*np.exp(delta*beta*(h+2-h)))/z
    assert one>=np.exp(delta*beta)-1e-10
    assert abs(two-np.exp(2*delta*beta))<1e-10
    assert np.all(r <= np.exp(-k*(k+1)/(2*(beta+k)))+1e-15)
    print(beta,z,c,mean,one,two)
print('Numerical antipodal identities and Fourier ratio controls pass; exact arguments are analytic.')
