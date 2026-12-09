"""Original explanatory diagrams for the four metaheuristic update rules."""
from pathlib import Path
from math import exp
from html import escape
OUT=Path(__file__).resolve().parents[1]/'static/images/optimization'
INK='#302b25'; MUTED='#74695d'; ACCENT='#853b32'; PAPER='#fffff8'
def text(x,y,s,size=20,col=INK,anchor='start'):
 return f'<text x="{x}" y="{y}" font-size="{size}" fill="{col}" text-anchor="{anchor}">{escape(s)}</text>'
def line(x,y,X,Y,col=MUTED,w=1.3,arrow=False,dash=False):
 return f'<line x1="{x}" y1="{y}" x2="{X}" y2="{Y}" stroke="{col}" stroke-width="{w}"'+(' marker-end="url(#arrow)"' if arrow else '')+(' stroke-dasharray="6 5"' if dash else '')+'/>'
def dot(x,y,col=INK):return f'<circle cx="{x}" cy="{y}" r="5" fill="{col}"/>'
def save(name,w,h,body,title,desc):
 defs='<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 Z" fill="context-stroke"/></marker></defs>'
 svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-labelledby="title desc"><title id="title">{escape(title)}</title><desc id="desc">{escape(desc)}</desc>{defs}<rect width="100%" height="100%" fill="{PAPER}"/><g font-family="Georgia, serif">{body}</g></svg>'
 (OUT/name).write_text(svg)
# Exact analytical acceptance curves, all in the same coordinate system.
X=lambda x:95+130*x;Y=lambda y:365-270*y
p=text(95,40,'Uphill acceptance probability',25)
p+=line(95,365,775,365,arrow=True)+line(95,365,95,75,arrow=True)
for x in range(6):p+=line(X(x),365,X(x),371)+text(X(x),396,str(x),18,anchor='middle')
for y in [0,.25,.5,.75,1]:
 p+=line(95,Y(y),750,Y(y),'#dcd4c8',.8)+text(80,Y(y)+6,str(y),17,anchor='end')
for T,col,dash in [(.2,ACCENT,False),(1,INK,True),(3,MUTED,False)]:
 pts=' '.join(f'{X(k/60):.2f},{Y(exp(-(k/60)/T)):.2f}' for k in range(301))
 p+=f'<polyline points="{pts}" fill="none" stroke="{col}" stroke-width="2.4"'+(' stroke-dasharray="7 5"' if dash else '')+'/>'
for y,T,col,dash in [(95,.2,ACCENT,False),(128,1,INK,True),(161,3,MUTED,False)]:p+=line(590,y,638,y,col,2.4,dash=dash)+text(652,y+6,f'T = {T}',19,col)
p+=text(427,439,'Objective increase Δf',21,anchor='middle')
save('annealing-acceptance.svg',900,470,p,'Annealing acceptance curves','Probability exp(-delta f / T) for positive objective increases; three exact curves at T=0.2, 1, 3.')
# Donor geometry, exact coordinates of the worked example.
X=lambda x:110+145*x;Y=lambda y:520-115*y
p=text(110,38,'DE/rand/1: v = a + ½(b − c)',25)
p+=line(X(0),Y(0),X(4.3),Y(0),arrow=True)+line(X(0),Y(0),X(0),Y(3.8),arrow=True)
for k in range(5):p+=text(X(k),Y(0)+28,str(k),17,anchor='middle')
for k in range(1,4):p+=text(X(0)-15,Y(k)+6,str(k),17,anchor='end')
p+=line(X(1),Y(3),X(3),Y(2),INK,2.2,True)
p+=line(X(1),Y(1),X(2),Y(.5),ACCENT,2.4,True)
for x,y,label,col in [(1,3,'c = (1,3)',INK),(3,2,'b = (3,2)',INK),(1,1,'a = (1,1)',INK),(2,.5,'v = (2,0.5)',ACCENT)]:
 p+=dot(X(x),Y(y),col)+text(X(x)+12,Y(y)-14,label,20,col)
p+=text(X(2),Y(2.6)-15,'b − c = (2,−1)',20,anchor='middle')
p+=text(X(1.55),Y(.8)+75,'½(b − c) = (1,−0.5)',19,ACCENT,anchor='middle')
p+=text(430,592,'The shorter arrow is the same direction, scaled and translated.',19,anchor='middle')
save('de-mutation.svg',900,630,p,'Differential mutation geometry','From c to b the displacement is (2,-1). Half this displacement, applied at a, ends at v=(2,0.5).')
# Head-to-tail PSO component addition; guides are explicitly dashed.
X=lambda x:135+190*x;Y=lambda y:510-125*y
p=text(100,38,'One PSO step: add the three velocity terms',25)
p+=line(X(0),Y(0),X(3.1),Y(0),arrow=True)+line(X(0),Y(0),X(0),Y(3.5),arrow=True)
for k in range(4):p+=text(X(k),Y(0)+28,str(k),17,anchor='middle')
for k in range(1,4):p+=text(X(0)-15,Y(k)+6,str(k),17,anchor='end')
p+=line(X(1),Y(1),X(0),Y(2),'#b9afa0',1.2,dash=True)+line(X(1),Y(1),X(2),Y(3),'#b9afa0',1.2,dash=True)
points=[(1,1),(1.2,1),(.7,1.5),(1.2,2.5)]
for a,b,col in zip(points,points[1:],[INK,MUTED,ACCENT]):p+=line(X(a[0]),Y(a[1]),X(b[0]),Y(b[1]),col,2.5,True)
for x,y in [(1,1),(1.2,2.5),(0,2),(2,3)]:p+=dot(X(x),Y(y))
p+=text(X(1)-15,Y(1)-13,'x',23,anchor='end')+text(X(1.2)+15,Y(2.5),'x new = (1.2,2.5)',21,ACCENT)
p+=text(X(0)+14,Y(2)-16,'p = (0,2)',20)+text(X(2)+14,Y(3),'g = (2,3)',20)
p+=text(X(1.1),Y(1)+36,'inertia',18,anchor='middle')
p+=text(X(.7)-20,Y(1.25),'personal',18,MUTED,anchor='end')
p+=text(X(1.1)+25,Y(2),'social',18,ACCENT)
p+=text(445,586,'Dashed guides locate memories; solid arrows show the vector sum.',19,anchor='middle')
save('pso-step.svg',900,625,p,'PSO vector addition','Add inertia (0.2,0), personal (-0.5,0.5), social (0.5,1) head to tail, from x=(1,1) to (1.2,2.5).')
# A single construction decision, not a claimed complete tour.
p=text(80,40,'ACO: normalize the weights of feasible next edges',25)
for y,label,d,tau,prob in [(110,'A',1,1,18/29),(260,'B',2,2,9/29),(410,'C',3,1,2/29)]:
 p+=line(165,260,610,y,ACCENT,10*prob)
 p+=dot(610,y)+text(632,y-12,label,23)+text(632,y+16,f'd = {d}, τ = {tau}',19)+text(632,y+44,f'P = {prob:.3f}',19,ACCENT)
p+=dot(165,260)+text(140,250,'i',26,anchor='end')
p+=text(100,485,'Weights: 1, ½, ⅑       Sum: 29/18',22)
p+=text(100,526,'Probabilities: 18/29, 9/29, 2/29',22)
p+=text(100,568,'Only unvisited cities A, B, C are eligible in this decision.',19)
save('aco-choice.svg',900,610,p,'Ant colony transition probabilities','Three possible next edges; distances 1,2,3 and pheromones 1,2,1 give probabilities 18/29,9/29,2/29 when beta=2.')
