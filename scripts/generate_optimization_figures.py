"""Redraw numerical-method diagrams, informed by Rao (2009), Figs. 5.10, 5.18.
All coordinates are calculated for the blog's own objective, not traced.
"""
from pathlib import Path
from math import exp, sqrt
from html import escape
OUT=Path(__file__).resolve().parents[1]/'static/images/optimization'
OUT.mkdir(parents=True,exist_ok=True)
f=lambda x:(x-1.3)**2+.2*exp(x)
g=lambda x:2*(x-1.3)+.2*exp(x)
c=lambda x:2+.2*exp(x)
INK='#302b25'; MUTED='#74695d'; ACCENT='#853b32'; RULE='#b9afa0'; PAPER='#fffff8'
def text(x,y,s,size=19,col=INK,anchor='start',italic=False):
 return f'<text x="{x}" y="{y}" font-size="{size}" fill="{col}" text-anchor="{anchor}"'+(' font-style="italic"' if italic else '')+'>'+escape(s)+'</text>'
def line(x1,y1,x2,y2,col=INK,w=1.2,dash='',arrows=''):
 return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" stroke-width="{w}"'+(f' stroke-dasharray="{dash}"' if dash else '')+(f' marker-end="url(#arrow)"' if arrows else '')+(f' marker-start="url(#back)"' if arrows=='both' else '')+'/>'
def dot(x,y,fill=INK,r=4):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{INK}" stroke-width="1.2"/>'
def curve(fun,X,Y,lo,hi,col=INK,dash=''):
 pts=' '.join(f'{X(lo+(hi-lo)*i/300):.3f},{Y(fun(lo+(hi-lo)*i/300)):.3f}' for i in range(301))
 return f'<polyline points="{pts}" fill="none" stroke="{col}" stroke-width="2"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>'
def save(name,w,h,p,title,desc):
 defs='<defs><marker id="arrow" markerWidth="7" markerHeight="7" overflow="visible" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="'+INK+'"/></marker><marker id="back" markerWidth="7" markerHeight="7" overflow="visible" refX="1" refY="3.5" orient="auto"><path d="M7 0L0 3.5L7 7Z" fill="'+INK+'"/></marker></defs>'
 (OUT/name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-labelledby="title desc"><title id="title">{escape(title)}</title><desc id="desc">{escape(desc)}</desc><rect width="100%" height="100%" fill="{PAPER}"/>'+defs+'<g font-family="Georgia, Times New Roman, serif">'+''.join(p)+'</g></svg>')
# Newton: model minimization above, tangent to f' below, same abscissas.
xj=2.4;xn=xj-g(xj)/c(xj);xs=1.022098075584665
m=lambda x:f(xj)+g(xj)*(x-xj)+.5*c(xj)*(x-xj)**2
tangent=lambda x:g(xj)+c(xj)*(x-xj)
X=lambda x:100+x/3*700
assert abs(m(xj)-f(xj)) < 1e-12
assert abs(g(xj)+c(xj)*(xn-xj)) < 1e-12
assert f(xn) < f(xj)
p=[]
for k,(fun,ymin,ymax,top) in enumerate([(f,0,6.5,65),(g,-3.0,6.0,450)]):
 Y=lambda y:top+230-(y-ymin)/(ymax-ymin)*230
 axis=Y(0)
 p +=[line(85,axis,825,axis,arrows='end'),line(100,top+245,100,top-10,arrows='end'),text(838,axis+5,'x',21,italic=True),text(84,top-19,'f(x)' if k==0 else 'f′(x)',22,anchor='middle',italic=True),curve(fun,X,Y,0,2.85),text(88,axis+19,'0',16,anchor='end')]
 if k==0:
  p +=[curve(m,X,Y,.5,2.8,ACCENT,'7 5'),text(X(.5),Y(m(.5))-14,'mⱼ(x − xⱼ)',20,ACCENT,italic=True),text(X(2.8)-5,Y(f(2.8))-12,'f(x)',20,italic=True),line(X(xj),axis,X(xj),Y(f(xj)),MUTED,1,'3 5'),line(X(xn),axis,X(xn),Y(m(xn)),MUTED,1,'3 5'),dot(X(xs),Y(f(xs)),INK,3),line(X(xs),axis,X(xs),Y(f(xs)),MUTED,1,'3 5'),text(X(xs)-5,axis+27,'x*',22,anchor='end',italic=True),dot(X(xj),Y(f(xj))),dot(X(xn),Y(m(xn)),PAPER,5),dot(X(xn),Y(f(xn))),text(X(xn)-12,Y(m(xn))-35,'model minimum',18,ACCENT,anchor='end'),line(X(xn)-24,Y(m(xn))-29,X(xn)-3,Y(m(xn))-6,ACCENT),text(X(xj),axis+27,'xⱼ',22,anchor='middle',italic=True),text(X(xn),axis+27,'xⱼ₊₁',22,anchor='middle',italic=True),text(450,365,'(a) Minimize the quadratic approximation to f.',20,anchor='middle')]
 else:
  p +=[curve(tangent,X,Y,1.0,2.72,ACCENT,'7 5'),line(X(xj),axis,X(xj),Y(g(xj)),MUTED,1,'3 5'),dot(X(xj),Y(g(xj))),dot(X(xn),axis,PAPER,5),dot(X(xs),axis),text(X(xj),axis+29,'xⱼ',22,anchor='middle',italic=True),text(X(xn)+3,axis+29,'xⱼ₊₁',22,anchor='middle',italic=True),text(X(xs)-8,axis+29,'x*',22,anchor='end',italic=True),text(X(2.0)-30,Y(tangent(2.0))-17,'tangent to f′ at xⱼ',18,ACCENT,anchor='end'),text(450,755,'(b) Equivalently, find the zero of the tangent to f′.',20,anchor='middle')]
p +=[text(450,808,f'xⱼ = {xj:.2f}     →     xⱼ₊₁ = {xn:.6f}     (x* ≈ {xs:.6f})',20,anchor='middle')]
save('newton-quadratic-model.svg',900,840,p,'Newton step: quadratic model and derivative tangent','Two aligned diagrams show the objective and its quadratic model, then the derivative and its tangent. The model minimum and tangent zero have the same horizontal coordinate, the next iterate.')
# Rao-inspired stacked comparisons, common horizontal scale in every panel.
F=[1,1]
for _ in range(2,7):F.append(F[-1]+F[-2])
p=[]
for col,kind in enumerate(['Fibonacci','Golden section']):
 left=75+col*530;W=420
 X=lambda x:left+x/3*W
 p +=[text(left+W/2,36,kind+(' (n = 6)' if col==0 else ''),23,anchor='middle')]
 a,b=0.,3.;r=(sqrt(5)-1)/2
 for j in range(1,4):
  top=82+(j-1)*300;axis=top+140
  Y=lambda y:axis-y/7.5*130
  L=F[6-j]/F[6]*3 if col==0 else r*(b-a)
  x1,x2=b-L,a+L
  aa,bb=(a,x2) if f(x1)<=f(x2) else (x1,b)
  assert aa<=xs<=bb
  p +=[line(left-12,axis,left+W+15,axis,arrows='end'),line(left,axis+12,left,top-7,arrows='end'),text(left-14,top-14,'f(x)',19,italic=True),curve(f,X,Y,0,3,MUTED),text(left+W+23,axis+5,'x',18,italic=True)]
  for x,label in [(x1,'x₁'),(x2,'x₂')]:
   p +=[line(X(x),axis,X(x),Y(f(x)),INK,1,'3 3'),dot(X(x),Y(f(x))),text(X(x),axis+24,label,20,anchor='middle',italic=True)]
  p += [line(X(a),axis,X(b),axis,INK,2),line(X(a),axis-5,X(a),axis+5),line(X(b),axis-5,X(b),axis+5),text(X(a),axis+45,'a'+str(j-1),16,anchor='middle'),text(X(b),axis+45,'b'+str(j-1),16,anchor='middle')]
  # Cross out the eliminated part of the abscissa, as in Rao's Fig. 5.10.
  dl,dr=(bb,b) if aa==a else (a,aa)
  for i in range(1,12):
   xx=X(dl+(dr-dl)*i/12)
   p +=[line(xx-2,axis-3,xx+2,axis+3,ACCENT,1),line(xx-2,axis+3,xx+2,axis-3,ACCENT,1)]
  dim=axis+78
  p +=[line(X(aa),dim-7,X(aa),dim+7),line(X(bb),dim-7,X(bb),dim+7),line(X(aa)+2,dim,X(bb)-2,dim,arrows='both'),text((X(aa)+X(bb))/2,dim+28,f'L{j} = {bb-aa:.6f}',18,anchor='middle'),text(left+W/2,top-13,f'Comparison {j}:  f(x₁) '+('≤' if f(x1)<=f(x2) else '>')+' f(x₂)',18,anchor='middle')]
  a,b=aa,bb
p +=[text(550,990,'Crosses mark the discarded interval; the dimension line marks the retained length.',18,anchor='middle'),text(550,1020,'All panels use the same x scale and the same objective f(x) = (x − 1.3)² + 0.2 exp(x).',17,MUTED,anchor='middle')]
save('interval-reduction.svg',1100,1050,p,'Three comparisons in Fibonacci and golden-section search','Each comparison plots the unimodal objective and both trial values. Crosses mark the eliminated part of the current interval. A double-headed dimension line indicates the retained interval length.')
