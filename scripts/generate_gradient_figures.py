"""Contour constructions for Rao §§6.8–6.10, using Examples 6.8–6.9."""
import runpy
from pathlib import Path
from math import sin,cos,sqrt,atan2,pi
v=runpy.run_path(str(Path(__file__).with_name('generate_optimization_figures.py')))
text,line,dot,save=[v[k] for k in ('text','line','dot','save')]
INK,MUTED,ACCENT=v['INK'],v['MUTED'],v['ACCENT']
theta=.5*atan2(4,2)
def contour(X,Y,level):
 pts=[]
 for i in range(301):
  t=2*pi*i/300;u=sqrt(2*level/(3+sqrt(5)))*cos(t);w=sqrt(2*level/(3-sqrt(5)))*sin(t)
  x=-1+cos(theta)*u-sin(theta)*w;y=1.5+sin(theta)*u+cos(theta)*w
  pts.append(f'{X(x):.3f},{Y(y):.3f}')
 return '<polyline points="'+' '.join(pts)+'" fill="none" stroke="#b9afa0" stroke-width="1"/>'
def panel(left,top,size,ident):
 X=lambda x:left+(x+1.8)/2.4*size;Y=lambda y:top+size-(y+.35)/2.4*size
 p=[f'<defs><clipPath id="{ident}"><rect x="{left}" y="{top}" width="{size}" height="{size}"/></clipPath></defs>',f'<g clip-path="url(#{ident})">']
 for level in [.05,.15,.35,.73,1.25,2.5,4]:p.append(contour(X,Y,level))
 p+=['</g>',line(left-5,Y(0),left+size+14,Y(0),MUTED,arrows='end'),line(X(0),top+size+5,X(0),top-12,MUTED,arrows='end'),text(left+size+22,Y(0)+6,'x₁',19,italic=True),text(X(0),top-21,'x₂',19,anchor='middle',italic=True),dot(X(-1),Y(1.5),INK,4),text(X(-1)-9,Y(1.5)-9,'X*',18,anchor='end',italic=True)]
 return X,Y,p
X,Y,p=panel(80,65,500,'gradient')
x,y=-.2,.4;gx,gy=1.,-.6;norm=sqrt(gx*gx+gy*gy);ux,uy=gx/norm,gy/norm
p +=[dot(X(x),Y(y)),line(X(x),Y(y),X(x+.55*ux),Y(y+.55*uy),INK,2,arrows='end'),line(X(x),Y(y),X(x-.55*ux),Y(y-.55*uy),ACCENT,2,arrows='end'),text(X(x+.55*ux)+12,Y(y+.55*uy)+3,'+∇f',22,italic=True),text(X(x-.55*ux)-14,Y(y-.55*uy)-8,'−∇f',22,ACCENT,anchor='end',italic=True),text(330,620,'Gradient directions are normal to a level curve.',21,anchor='middle'),text(330,651,'Arrow lengths are normalized for display.',17,MUTED,anchor='middle')]
save('gradient-contours.svg',690,680,p,'Gradient normal to level curves','Elliptical contours of the quadratic objective; arrows at one point show normalized ascent and descent directions. The minimum is at minus one, one point five.')
def trajectory(cg):
 x=[0.,0.];g=[1.,-1.];p=[-t for t in g];h=[x[:]]
 for _ in range(2 if cg else 8):
  Ap=[4*p[0]+2*p[1],2*p[0]+2*p[1]]
  alpha=-sum(a*b for a,b in zip(g,p))/sum(a*b for a,b in zip(p,Ap))
  x=[a+alpha*b for a,b in zip(x,p)];gn=[1+4*x[0]+2*x[1],-1+2*x[0]+2*x[1]]
  beta=sum(a*a for a in gn)/sum(a*a for a in g) if cg else 0
  p=[-a+beta*b for a,b in zip(gn,p)];g=gn;h.append(x[:])
 return h
p=[]
for col,cg in enumerate([False,True]):
 left=65+col*520;X,Y,q=panel(left,80,420,'path'+str(col));p+=q
 p +=[text(left+210,35,'Steepest descent' if not cg else 'Conjugate gradient',23,anchor='middle')]
 h=trajectory(cg)
 for i,(a,b) in enumerate(zip(h,h[1:])):
  # Tiny final segments are drawn without oversized arrowheads.
  p.append(line(X(a[0]),Y(a[1]),X(b[0]),Y(b[1]),ACCENT,2,arrows='end' if i<3 else ''))
 for i,(x,y) in enumerate(h[:4]):
  p.append(dot(X(x),Y(y),ACCENT,3))
  if (not cg and i<3) or (cg and i<2):p.append(text(X(x)+10,Y(y)+(-10 if i!=1 else 21),'X'+str(i+1),18))
 p +=[text(left+210,554,'First 8 exact line searches shown.' if not cg else 'The minimum is reached in 2 steps.',18,anchor='middle')]
p +=[text(540,603,'Same objective, contours, starting point, and coordinate scale in both panels.',18,anchor='middle'),text(540,635,'f(x₁, x₂) = x₁ − x₂ + 2x₁² + 2x₁x₂ + x₂²;   X* = (−1, 1.5).',18,anchor='middle')]
save('descent-conjugate-paths.svg',1080,665,p,'Steepest descent and conjugate-gradient paths','Exact-line-search paths on the same quadratic contours. Steepest descent zigzags; conjugate gradients reaches the minimum in two steps. Only the first eight steepest-descent steps are drawn.')
