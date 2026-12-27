/* Capítulo do plano de estudo (app PC-PE Estudo) -> perguntas do jogo que fixam aquele assunto. p14q1-5 = p14q1 até p14q5. Conferência: node ../confere_capitulos.js */
window.CAPQ=(()=>{const o={},abre=s=>s.split(' ').filter(Boolean).flatMap(x=>{const m=/^(.*[a-z])(\d+)-(\d+)$/.exec(x);return m?Array.from({length:m[3]-m[2]+1},(_,i)=>m[1]+(+m[2]+i)):[x];});
Object.entries({
/* Constitucional */
'w1-0':'p18q1','w2-0':'p18q3','w3-0':'p18q2 p18q4 p6q1-2 p6q6 m14q1-3','w3-1':'p1q5 p1q7-9 p5q10 m4q2','w4-0':'p18q5-6 m15q1-3','w5-0':'p18q7','w5-1':'p18q8','w8-0':'p18q9 p26q3','w8-1':'p26q2','w9-0':'p18q10 p26q1','w10-0':'p18q11-12 p26q4-7','w10-1':'p18q13-14 p26q8','w11-0':'p18q15-17 m3q2',
/* Administrativo */
'w1-2':'p17q1','w1-3':'p17q2-3','w2-1':'p17q4-5','w3-2':'p17q6-8','w3-3':'p17q9-12','w4-1':'p26q14-15','w5-2':'p26q9-11','w5-3':'p26q13','w8-2':'p17q15','w9-1':'p17q13-14','w9-2':'p26q16','w11-1':'p17q16 m22q3','w11-2':'p26q12',
/* Penal */
'w1-4':'p14q11-14 p25q1','w1-5':'p14q1-10','w2-2':'p8q1-7 p8q10 m9q1-3 m10q1-3','w3-4':'p8q8 p7q10 p8q10','w3-5':'p8q9 m8q1','w4-2':'p7q9 p6q10','w4-3':'p4q1-5 m2q1','w5-4':'p4q5-8 m1q1-2','w8-4':'p9q1-6 m11q2-3','w9-3':'m3q1 m4q1 m5q1-2 m7q1-2 m11q1 m13q1-3','w9-4':'p25q2-5 p1q10 p6q10 p9q7-8','w10-3':'p10q1-3 p10q6-10 p2q2 p12q1-3 p12q5-7 p12q11','w11-3':'p7q1-9 p10q4-5 p25q6-8','w11-4':'p12q4 p12q8 p25q9 m6q1',
/* Processo Penal */
'w1-6':'p1q6-7','w2-3':'p1q1-4','w2-4':'p2q1 p2q3-7 m8q2 m12q1','w3-6':'p2q8-10 m12q2-3 p25q10','w4-4':'p3q1-10 p6q7-8 m2q2 p25q11 p12q11','w5-5':'p4q9-10 p6q2-6 p6q9 p9q9 p25q12-14 m16q1-3 p1q6','w5-6':'p11q8','w8-5':'p5q1-10','w9-5':'p11q5-7 p25q15','w10-4':'p11q1-4 p11q11','w10-5':'p11q9-10 m6q2','w11-5':'p12q9-10',
/* Legislação Estadual */
'w1-7':'p24q7-10','w3-7':'p24q11-12 p8m1','w5-7':'p2m1 p3m1 p4m1 p5m1 p6m1 p7m1 p8m1 p9m1 p9q10-11 p10m1 p11m1 p12m1','w9-6':'p24q13-14','w11-6':'p1m1 p24q1-6',
/* Português */
'w1-8':'p19q1 p13q13','w1-9':'p13q6-7 p13q11 p19q2 p19q18','w2-5':'p13q12','w2-6':'p19q14-15','w4-5':'p19q9-10 p13q9','w5-8':'p19q3 p19q12','w8-6':'p13q8 p19q11-13','w8-7':'p19q4-6','w9-7':'p13q14','w9-8':'p19q7-8','w10-6':'p13q10','w11-7':'p19q16 p13q9','w11-8':'p13q1-5 p19q17',
/* Informática */
'w1-10':'p16q10 p23q1-2','w2-7':'p16q5 p23q15 m21q3','w3-9':'p16q6-9 p23q14','w4-7':'p23q13','w4-8':'p16q1-3 p16q5 m21q2','w5-9':'p16q4 p16q16 m21q1','w8-8':'p16q11-12 p23q3-5','w9-9':'p16q13 p23q8','w10-7':'p16q14 p23q6-7 p23q9-10','w11-9':'p16q15 p23q11-12',
/* Raciocínio Lógico (as terminadas em 91 a 98 são contas passo a passo) */
'w1-11':'p21q9','w2-8':'p1q91 p2q91 p12q91 m19q1','w2-9':'p1q92 p2q92','w3-10':'p21q10 p21q91-92','w4-9':'p21q95 m19q2','w4-10':'p21q96','w5-10':'p9q92 p10q91','w8-9':'p21q93-94','w8-10':'p5q91-92 p6q92 p21q3','w9-10':'p21q1-8','w10-8':'p7q91-92','w10-9':'p6q91 p21q5 m19q3','w11-10':'p21q11-12 p21q97-98',
/* Contabilidade */
'w1-12':'p15q1-3','w2-10':'p15q4 p4q91 p10q92','w2-11':'p15q5 p22q1-2 p9q91','w3-11':'p15q6 p22q3-6 p9q91','w4-11':'p4q92 p22q9 p10q92 m18q1','w5-11':'p15q13-14 p22q7-8 p22q10-11 p22q91-93 p22q95 p8q91-92','w8-11':'p15q7-8 p22q13 p22q94 m18q2-3','w9-11':'p15q9-10 p22q12 p22q96','w10-10':'p15q11-12 p22q11','w10-11':'p22q93 p8q91','w11-11':'p15q3',
/* Estatística */
'w1-13':'p20q1','w2-12':'p20q7','w3-12':'p3q91-92 p20q11','w4-12':'p20q8','w5-12':'p7q91-92 p11q92 p20q12 p20q95-96','w8-12':'p11q91 p20q91','w9-12':'p20q1-6 p20q92-94 p12q92','w11-12':'p20q9-10 m20q3',
'w4-6':'m17q1-2',
'w3-8':'m17q3',
'w10-12':'m20q1-2',
'w10-2':'m22q1-2'
}).forEach(([c,s])=>{o[c]=abre(s);});return o;})();
