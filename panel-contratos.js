// Contratación del cliente (fase 1): tarjeta en Editar y franja en Resumen.
// Se engancha a tEditar/tResumen sin tocar su código; tiene su propio guardado (PUT /api/contratos/:id).
(function(){
  var CT={}; // cache por cliente
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function fd(iso){if(!iso)return '—';var p=String(iso).slice(0,10).split('-');return p[2]+'/'+p[1]+'/'+p[0];}
  function esCEO(){return typeof ROL!=='undefined'&&ROL==='ceo';}

  function strip(d){
    if(!d)return '';
    if(d.tipo==='1a1'){
      if(!d.semanas_contratadas)return '<span style="color:var(--rj);font-weight:700">⚠️ Sin semanas contratadas</span> · inicio del servicio: <b>'+fd(d.inicio_efectivo)+'</b>';
      var c=d.calculo;
      if(!c)return 'Contrato de <b>'+d.semanas_contratadas+'</b> semanas';
      if(c.semana_actual===0)return 'Contrato de <b>'+c.semanas_total+'</b> semanas · empieza el <b>'+fd(d.inicio_efectivo)+'</b>';
      return 'Semana <b>'+c.semana_actual+'</b> de <b>'+c.semanas_total+'</b> del contrato · quedan <b>'+c.semanas_restantes+'</b> · fin <b>'+fd(c.fin_contrato)+'</b>';
    }
    return 'Programa · alta <b>'+fd(d.alta_efectiva)+'</b>'+(d.fecha_baja_programa?' · baja <b>'+fd(d.fecha_baja_programa)+'</b>':'');
  }

  function form(d,edit){
    var h='<div class="sec-t">Contratación</div><div class="card" style="margin-bottom:12px"><div class="cb" style="padding:0 14px">';
    if(d.tipo==='1a1'){
      var sc=d.semanas_contratadas, std=[12,24,52], esOtro=sc&&std.indexOf(+sc)<0;
      if(edit){
        h+='<div class="dato"><label>Semanas contratadas</label><span>'
          +'<select id="ct-sel" class="dato-inp" style="width:90px" onchange="ctSelCambia()">'
          +'<option value="">—</option>'+std.map(function(n){return '<option value="'+n+'"'+(+sc===n?' selected':'')+'>'+n+'</option>';}).join('')
          +'<option value="otro"'+(esOtro?' selected':'')+'>Otro</option></select> '
          +'<input id="ct-sem" class="dato-inp" type="number" min="1" max="200" style="width:70px;'+(esOtro?'':'display:none')+'" value="'+(esOtro?sc:'')+'"></span></div>';
        h+='<div class="dato"><label>Inicio del servicio</label><span><input id="ct-ini" class="dato-inp" type="date" value="'+esc(d.inicio_servicio||'')+'"></span></div>';
        h+='<div style="font-size:11px;color:var(--t3);padding:2px 0 8px">Lunes de la semana 1 (la semana 0 es el onboarding). Deducido: <b>'+fd(d.inicio_sugerido)+'</b> (inicio de bloque 1: '+fd(d.bloque1_inicio_bd)+'). Déjalo vacío para usar el deducido.</div>';
      }else{
        h+='<div class="dato"><label>Semanas contratadas</label><span style="font-weight:700">'+(sc||'—')+'</span></div>';
        h+='<div class="dato"><label>Inicio del servicio</label><span style="font-weight:700">'+fd(d.inicio_efectivo)+'</span> <span style="font-size:10px;color:var(--t3)">'+(d.inicio_manual?'manual':'deducido')+'</span></div>';
      }
      var c=d.calculo;
      if(c){
        h+='<div class="dato"><label>Semana del contrato</label><span style="font-weight:700">'+(c.semana_actual?c.semana_actual+' de '+c.semanas_total:'No ha empezado')+'</span></div>';
        h+='<div class="dato"><label>Semanas restantes</label><span style="font-weight:700">'+c.semanas_restantes+'</span></div>';
        h+='<div class="dato"><label>Fin del contrato</label><span style="font-weight:700">'+fd(c.fin_contrato)+'</span> <span style="font-size:10px;color:var(--t3)">estimado, sin pausas</span></div>';
      }
    }else{
      if(edit){
        h+='<div class="dato"><label>Fecha de alta</label><span><input id="ct-alta" class="dato-inp" type="date" value="'+esc(d.fecha_alta_programa||'')+'"></span></div>';
        h+='<div style="font-size:11px;color:var(--t3);padding:2px 0 6px">Si la dejas vacía se usa la fecha de registro del cliente: <b>'+fd(d.alta_efectiva)+'</b>. La baja solo se rellena si se va.</div>';
        h+='<div class="dato"><label>Fecha de baja</label><span><input id="ct-baja" class="dato-inp" type="date" value="'+esc(d.fecha_baja_programa||'')+'"></span></div>';
      }else{
        h+='<div class="dato"><label>Fecha de alta</label><span style="font-weight:700">'+fd(d.alta_efectiva)+'</span> <span style="font-size:10px;color:var(--t3)">'+(d.alta_manual?'manual':'registro')+'</span></div>';
        h+='<div class="dato"><label>Fecha de baja</label><span style="font-weight:700">'+fd(d.fecha_baja_programa)+'</span></div>';
      }
    }
    if(edit)h+='<div style="padding:8px 0 10px"><button class="btn bp bs" onclick="ctGuardar(\''+d.cliente_id+'\')">Guardar contratación ✓</button></div>';
    return h+'</div></div>';
  }

  function pinta(id){
    var d=CT[id]; if(!d)return;
    var e=document.getElementById('ctr-edit-'+id); if(e)e.innerHTML=form(d,esCEO());
    var r=document.getElementById('ctr-res-'+id);
    if(r)r.innerHTML='<div style="font-size:12px;color:var(--t2);background:var(--bg2,#f1f4f9);border-radius:8px;padding:7px 11px;margin-bottom:10px">📄 '+strip(d)+'</div>';
  }
  function carga(id,intentos){
    if(CT[id]){pinta(id);}
    apiCall('GET','/api/contratos/'+id).then(function(d){if(d){CT[id]=d;pinta(id);}}).catch(function(){});
  }

  window.ctSelCambia=function(){
    var s=document.getElementById('ct-sel'),i=document.getElementById('ct-sem'); if(!s||!i)return;
    i.style.display=s.value==='otro'?'':'none';
  };
  window.ctGuardar=async function(id){
    var d=CT[id]; if(!d)return;
    var body={};
    if(d.tipo==='1a1'){
      var s=document.getElementById('ct-sel').value;
      body.semanas_contratadas=s==='otro'?document.getElementById('ct-sem').value:s;
      body.inicio_servicio=document.getElementById('ct-ini').value;
    }else{
      body.fecha_alta_programa=document.getElementById('ct-alta').value;
      body.fecha_baja_programa=document.getElementById('ct-baja').value;
    }
    try{
      var r=await apiCall('PUT','/api/contratos/'+id,body);
      if(r&&r.cliente_id){CT[id]=r;pinta(id);toast('Contratación guardada ✓','vd');}
      else toast((r&&r.error)||'No se pudo guardar','rj');
    }catch(e){toast('Error: '+(e.message||e),'rj');}
  };

  // Tras crear un cliente nuevo: guarda las semanas contratadas elegidas en el formulario (solo CEO)
  window.ctPostCrear=async function(resp,email,semanas){
    try{
      if(!semanas||!esCEO())return;
      var id=resp&&(resp.cliente&&resp.cliente.id||resp.id);
      if(!id)return;
      await apiCall('PUT','/api/contratos/'+id,{semanas_contratadas:semanas,inicio_servicio:''});
    }catch(e){console.warn('[contrato] no se pudo guardar las semanas del cliente nuevo',e.message);}
  };
  function wrap(name,tag){
    var orig=window[name]; if(typeof orig!=='function'||orig.__ctWrapped)return;
    var f=function(c){
      var html=orig.apply(this,arguments);
      try{
        if(!c||!c.id)return html;
        setTimeout(function(){carga(c.id);},30);
        var host='<div id="ctr-'+tag+'-'+c.id+'"></div>';
        return tag==='res'?host+html:html+'<div style="margin-top:14px">'+host+'</div>';
      }catch(e){return html;}
    };
    f.__ctWrapped=true; window[name]=f;
  }
  wrap('tEditar','edit'); wrap('tResumen','res');
})();
