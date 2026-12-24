# 走らせ方(公開の木の根から・c_inverse.py と h_diff.py の後): python3 -B tests/repro/p4/ring-inverse-chain/i_fig.py
# 図 3 枚の座標の表(空白区切り・頭の行が列の名)。c_inverse.json・h_diff.json から
import json,math,os
HERE=os.path.dirname(os.path.abspath(__file__))
c=json.load(open(os.path.join(HERE,'c_inverse.json')))['rows'];h=json.load(open(os.path.join(HERE,'h_diff.json')))
with open(os.path.join(HERE,'figA_inverse.dat'),'w') as f:
  f.write('% NGC 3198 読み A f=1-vN/V。入力は公開の転写(43 点)。df は V の誤差だけ。1.2 kpc より内は省いた\nR f df fU07 fU03 fB\n')
  for r in c:
    if r['R']>=1.2:f.write(' '.join(str(r[k]) for k in('R','fA','dfA','fA_U07','fA_U03','fB'))+'\n')
C=h['curves'];cols=[k for k in C if k not in('R','Vobs','e')];key=open(os.path.join(HERE,'figB_columns.txt'),'w')
with open(os.path.join(HERE,'figB_curves.dat'),'w') as f,open(os.path.join(HERE,'figC_diff.dat'),'w') as g:
  f.write('R Vobs e '+' '.join(f'c{i}' for i in range(len(cols)))+'\n');K=list(h['cols'])
  g.write('R e '+' '.join(f'dV{i} dMs{i} dMf{i}' for i in range(len(K)))+' Mvis\n')
  for j in range(len(C['R'])):
    f.write(f"{C['R'][j]} {C['Vobs'][j]} {C['e'][j]} "+' '.join(str(C[k][j]) for k in cols)+'\n')
    g.write(f"{C['R'][j]} {C['e'][j]} "+' '.join(f"{h['cols'][k]['dV'][j]} {h['cols'][k]['dMsphere'][j]} {h['cols'][k]['dMfield'][j]}" for k in K)+f" {h['cols'][K[0]]['Mvis'][j]}\n")
for i,(a,b) in enumerate(zip(cols,h['cols'])):key.write(f'c{i} / dV{i}・dMs{i}・dMf{i} = {b} {h["cols"][b]["note"]}\n')
