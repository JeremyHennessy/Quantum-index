from itertools import product
import numpy as np
from scipy.linalg import eigh, eigh_tridiagonal
from scipy.special import ive

def bands(energy, eigenvectors, v, L, eps):
    p = np.exp(-L*(energy-energy[0]))
    p /= p.sum()
    w = p[:, None] * (eigenvectors.T @ v @ eigenvectors)**2
    d = energy[None, :] - energy[:, None]
    selected = (d >= 0.05*eps) & (d <= 8*eps)
    return np.array([(w*d*d).sum()/eps**2, (w*d**4).sum()/eps**4,
                     w[selected].sum(), w[0, selected[0]].sum()])

def h_solver(g, L, eps, dim):
    n = np.arange(1,dim+1)
    h0 = (eps*n)**2
    energy, basis = eigh_tridiagonal(h0, np.full(dim-1, -g/2))
    v = 0.5*(np.eye(dim,k=1)+np.eye(dim,k=-1))
    ans = bands(energy,basis,v,L,eps)
    h = np.diag(h0)-g*v
    b = h@v-v@h
    bb = h@b-b@h
    p = np.exp(-L*(energy-energy[0])); p /= p.sum()
    assert np.isclose(ans[0], np.dot(p, np.sum((b@basis)**2,axis=0))/eps**2,rtol=4e-10)
    assert np.isclose(ans[1], np.dot(p, np.sum((bb@basis)**2,axis=0))/eps**4,rtol=4e-10)
    return ans

def wilson_steps(g, L, eps, N, dim):
    a = L/N
    b = 2/(a*eps**2)
    v = 0.5*(np.eye(dim,k=1)+np.eye(dim,k=-1))
    vals, basis = eigh(v)
    spatial = (basis*np.exp(a*g*vals/2))@basis.T
    ratio = ive(np.arange(1,dim+1),b)/ive(1,b)
    eigenvalues, eigenvectors = eigh((spatial*ratio**4)@spatial)
    # Ignore numerical nulls very far below the thermal range on these pages.
    use = np.flatnonzero(eigenvalues > 1e-12)[::-1]
    return bands(-np.log(eigenvalues[use])/a, eigenvectors[:,use],v,L,eps)

if __name__ == "__main__":
    pages = []
    for g,L,eps in product((0.,0.5,4.),(0.75,2.),(1/4,1/8,1/16,1/32)):
        m = max(96, int(16/eps))
        coarse, fine = h_solver(g,L,eps,m), h_solver(g,L,eps,m+32)
        assert np.allclose(coarse,fine,rtol=1e-7,atol=1e-10), (g,L,eps,coarse,fine)
        assert fine[2] > 0.001, (g,L,eps,fine)
        pages.append(fine)
    arr=np.asarray(pages)
    print("24 continuous pages, each with two cutoffs and two commutator checks.")
    print("M2/eps^2, M4/eps^4, forward-band mass extrema:",arr[:,:3].min(axis=0),arr[:,:3].max(axis=0))
    for g,L,eps in ((.5,.75,1/4),(4.,2.,1/8),(4.,.75,1/16)):
        dim = max(96,int(14/eps))
        truth = h_solver(g,L,eps,dim)
        errs = []
        for N in (24,96,384):
            approx = wilson_steps(g,L,eps,N,dim)
            errs.append(np.linalg.norm((approx[:2]-truth[:2])/truth[:2],ord=np.inf))
            assert approx[2] > 0.001
        assert errs[2] <= errs[0]/10, (g,L,eps,errs)
        print("Wilson page",g,L,eps,"relative moment errors",errs)
