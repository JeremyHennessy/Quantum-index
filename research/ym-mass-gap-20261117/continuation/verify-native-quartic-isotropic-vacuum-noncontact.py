# Numerical calibration only: one-cycle gauge-invariant transfer.
# Python 3, mpmath; executed at 80 digits, two character cutoffs.
import mpmath as mp
mp.mp.dps=80

def fusion(a,b):
    return range(abs(a-b),a+b+1,2)

def test_quartic(beta,n):
    b=mp.mpf(beta)
    def cint(j,x):
        return 2*(j+1)*mp.besseli(j+1,x)/x
    def mult_char(i,j,k):
        return int(k in fusion(i,j))
    fc={0:mp.mpf(10)/16,2:-mp.mpf(5)/16,4:mp.mpf(1)/16}
    F=mp.matrix([[sum(c*mult_char(i,j,k) for k,c in fc.items()) for j in range(n)] for i in range(n)])
    M=mp.matrix([[sum(cint(k,b/2) for k in fusion(i,j)) for j in range(n)] for i in range(n)])
    Z=cint(0,b)
    r=[cint(j,b)/((j+1)*Z) for j in range(n)]
    q=[sum(c*sum(cint(k,b) for k in fusion(j,l)) for l,c in fc.items())/((j+1)*Z) for j in range(n)]
    K=mp.diag([x**4 for x in r])
    Kf=mp.diag([4*y*x**3 for x,y in zip(r,q)])
    T=M*K*M
    D=M*Kf*M
    vals,vecs=mp.eigsy(T)
    lam=vals[n-1]
    psi=vecs[:,n-1]
    if psi[0]<0:
        psi=-psi
    P=4*T*F*T+2*(D*T+T*D)
    c=(psi.T*P*psi)[0]
    phi=M*psi
    R=mp.lu_solve(M,P*psi-c*psi)
    return [R[2]/r[2]**4,phi[2]/b**2,lam]

if __name__=="__main__":
    for beta in ['0.2','0.1','0.05','0.025','0.0125']:
        a=test_quartic(beta,10)
        b=test_quartic(beta,12)
        print(beta, *(mp.nstr(x,16) for x in b), "trunc diff", mp.nstr(abs(a[0]-b[0]),5))
