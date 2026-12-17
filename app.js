// Tabela oficial Cakto (cakto.com.br e cakto.com.br/taxas, conferida em 17/12/2026): Pix 0% + R$ 2,49; cartao 4,99% + R$ 2,49; Apple Pay/Google Pay 8,99% + R$ 2,49; PicPay 6,99% + R$ 2,49.
var TAB={pix:[0,2.49],cartao:[4.99,2.49],wallet:[8.99,2.49],picpay:[6.99,2.49]};
function r2(v){return Math.round(v*100)/100;}
function calcula(o){
  var t=TAB[o.meio]||TAB.pix, taxa=r2(o.preco*t[0]/100+t[1]);
  var antec=r2(o.preco*(o.antec||0)/100), saque=o.vendasPorSaque>0?r2((o.saque||0)/o.vendasPorSaque):0;
  var afil=r2(o.preco*(o.afiliado||0)/100), imp=r2(o.preco*(o.imposto||0)/100);
  var liquido=r2(o.preco-taxa-antec-afil), lucro=r2(liquido-saque-imp-o.custo);
  return {taxa:taxa,antec:antec,saque:saque,afil:afil,imp:imp,liquido:liquido,lucro:lucro,margem:o.preco?lucro/o.preco*100:0};
}
if(typeof module!=='undefined')module.exports={calcula:calcula};
if(typeof document!=='undefined'){
  var f=function(v){return 'R$ '+v.toFixed(2).replace('.',',');},g=function(i){return document.getElementById(i);};
  function ler(){return {meio:g('meio').value,preco:+g('preco').value||0,custo:+g('custo').value||0,afiliado:+g('afiliado').value||0,imposto:+g('imposto').value||0,antec:+g('antec').value||0,saque:+g('valsaque').value||0,vendasPorSaque:+g('saque').value||0};}
  function render(){var r=calcula(ler());
    g('r').innerHTML='<div class="g">Lucro: '+f(r.lucro)+' ('+r.margem.toFixed(1).replace('.',',')+'%)</div>Taxa Cakto: '+f(r.taxa)+'<br>Antecipação: '+f(r.antec)+'<br>Afiliado: '+f(r.afil)+'<br>Você recebe da venda: '+f(r.liquido)+'<br>Saque por venda: '+f(r.saque)+'<br>Imposto: '+f(r.imp)+'<br><small>Valores conforme a página oficial de taxas da Cakto; confira antes de precificar.</small>';}
  document.addEventListener('input',render);document.addEventListener('change',render);render();
}
