// panel-tabs10 v1791274240
// panel-tabs9 v1791269684
// panel-tabs8 v1791192527
var MEAL_NOMS_MAP={desayuno:'☀️ Desayuno',comida:'🌞 Comida',cena:'🌙 Cena',snack:'🍎 Snack',snack_am:'🍎 Snack mañana',snack_pm:'🍎 Snack tarde',post_entreno:'💪 Post-entreno',desayuno_extra:'☀️ Desayuno extra',comida_extra:'🌞 Comida extra',cena_extra:'🌙 Cena extra'};

// ═══ TAB: FORMULARIO INICIAL ═══
function tFormulario(c){
  const n=c.notas||{};
  const es1a1=c.tipo==='uno'||c.tipo==='1a1';

  function row(label,val){
    if(val===undefined||val===null||String(val).trim()==='')return '';
    const v=String(val).replace(/\n/g,'<br>');
    return `<div style="display:flex;gap:12px;padding:10px 0;border-bottom:1px solid rgba(0,0,0,.06)">
      <div style="min-width:180px;max-width:180px;font-size:11px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:.4px;padding-top:2px">${label}</div>
      <div style="flex:1;font-size:14px;color:#1a1a1a;line-height:1.6">${v}</div>
    </div>`;
  }

  function sec(title){
    return `</div><div style="margin:16px 0 0;background:#fff;border-radius:12px;padding:0 16px;box-shadow:0 1px 4px rgba(0,0,0,.08)">
      <div style="margin:0 -16px 0;padding:8px 16px;background:linear-gradient(135deg,#667eea,#764ba2);border-radius:12px 12px 0 0;font-weight:700;font-size:12px;color:#fff;letter-spacing:.5px;text-transform:uppercase">${title}</div>`;
  }

  let h=`<div style="padding:0 2px;font-family:-apple-system,BlinkMacSystemFont,sans-serif">`;

  // Fotos S0
  const fotos=c.fotosS0||{};
  const fUrls=Object.values(fotos).filter(Boolean);
  if(fUrls.length){
    h+=`<div style="margin-bottom:14px;padding:12px;background:#f8f9ff;border-radius:12px;border:1px solid #e8ebff">
      <div style="font-weight:700;font-size:12px;color:#667eea;margin-bottom:10px;text-transform:uppercase;letter-spacing:.4px">📸 ${fUrls.length} foto(s) de inicio</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">${fUrls.map(u=>`<img src="${u}" style="height:120px;border-radius:8px;object-fit:cover;box-shadow:0 3px 12px rgba(0,0,0,.15)">`).join('')}</div>
    </div>`;
  }

  // DATOS PERSONALES
  h+=`<div style="background:#fff;border-radius:12px;padding:0 16px;box-shadow:0 1px 4px rgba(0,0,0,.08)">
    <div style="margin:0 -16px 0;padding:8px 16px;background:linear-gradient(135deg,#667eea,#764ba2);border-radius:12px 12px 0 0;font-weight:700;font-size:12px;color:#fff;letter-spacing:.5px;text-transform:uppercase">👤 Datos personales</div>`;
  h+=row('Nombre',c.nom);
  h+=row('Email',c.email);
  h+=`<div style="display:flex;gap:12px;padding:10px 0;border-bottom:1px solid rgba(0,0,0,.06);align-items:center">
    <div style="min-width:180px;max-width:180px;font-size:11px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:.4px;padding-top:2px">Tipo de plan</div>
    <div style="flex:1;display:flex;align-items:center;gap:10px">
      <span style="font-size:14px;color:#1a1a1a">${es1a1?'1:1 Coaching':'Programa'}</span>
      <button onclick="cambiarTipoPlan('${c.id}','${c.tipo}')" style="font-size:11px;padding:3px 10px;border-radius:6px;border:1px solid #667eea;color:#667eea;background:#f0f2ff;cursor:pointer;font-weight:600">
        Cambiar a ${es1a1?'Programa':'1:1'}
      </button>
    </div>
  </div>`;
  h+=row('Teléfono',n.telefono);
  h+=row('Fecha nacimiento',(c.fechaNac||c.dob)?(()=>{const d=c.fechaNac?new Date(c.fechaNac):new Date(c.dob);return isNaN(d)?'':(d.toLocaleDateString('es')+' ('+Math.floor((Date.now()-d)/(365.25*24*3600*1000))+' años)');})():'');
  h+=row('Peso actual',c.pesoIni?c.pesoIni+' kg':'');
  h+=row('Altura',c.altura?c.altura+' cm':'');
  h+=row('Objetivo de peso',c.objKg?c.objKg+' kg':'');
  const dir=[n.direccion,n.cp,n.ciudad].filter(Boolean).join(', ');
  if(dir)h+=row('Dirección',dir);

  // OBJETIVOS Y ESTILO DE VIDA
  h+=sec('🎯 Objetivos y estilo de vida');
  h+=row('Objetivo principal',n.objetivo==='def'?'Perder grasa / definir':n.objetivo==='sup'?'Ganar masa muscular':n.objetivo||c.objetivo);
  const actMap={'1.2':'Sedentario (trabajo sentado)','1.375':'Ligeramente activo','1.55':'Moderadamente activo','1.725':'Muy activo','1.37':'Ligeramente activo'};
  h+=row('Actividad diaria',actMap[String(n.actividad||c.actividad)]||(n.actividad||c.actividad));
  if(es1a1){
    h+=row('Objetivos a 3 meses y un año',n.objetivos_detallado);
    h+=row('Horas de sueño al día',n.horas_sueno);
    h+=row('Nivel de estrés habitual',n.estres);
  }
  h+=row('Fecha deseada de inicio',n.fecha_inicio_deseada);

  // ENTRENAMIENTO
  h+=sec('🏋️ Entrenamiento');
  h+=row('Días de entrenamiento / sem',c.diasSemana);
  h+=row('Tiempo por sesión',n.tiempo_ent?n.tiempo_ent+' min':c.tiempoEnt);
  h+=row('¿Dónde y con qué entrena?',n.lugar||c.lugar);
  h+=row('Material disponible',n.material_libre);
  const nivMap={0:'Principiante (0-1 año)',1:'Intermedio (1-3 años)',2:'Avanzado (+3 años)'};
  h+=row('Nivel / Experiencia',nivMap[Number(n.nivel)]||n.nivel||c.nivel);
  if(es1a1){
    h+=row('Historial de entrenamiento',n.historial_entreno);
    h+=row('Ejercicios favoritos / problemáticos',n.preferencias_ejercicios);
  }
  h+=row('Dolores, molestias o lesiones entrenando',n.lesiones||c.lesiones);
  h+=row('Patología o enfermedad relevante',n.patologia);
  h+=row('Ejercicios a excluir por lesiones',n.excluir_ejercicios);

  // ALIMENTACIÓN
  h+=sec('🥗 Alimentación');
  h+=row('Nº de comidas al día',c.comidas);
  if(es1a1)h+=row('Todo lo que comió ayer',n.alimentacion_actual);
  h+=row('Alimentos a excluir (intolerancias, alergias, preferencias)',Array.isArray(c.excluirAlim)?c.excluirAlim.join(', '):(c.excluirAlim||''));
  if(es1a1)h+=row('¿Mala relación con la comida?',n.intolerancia_comida);

  // SALUD Y MEDICACIÓN
  if(es1a1){
    h+=sec('🩺 Salud');
    h+=row('Medicación',n.medicacion);
  }

  // MENTALIDAD (1:1 only)
  if(es1a1){
    h+=sec('🧠 Mentalidad');
    h+=row('Descripción personal, puntos fuertes y débiles',n.mentalidad);
    h+=row('¿Ha trabajado con entrenador antes? ¿Cómo fue?',n.historial_entrenador);
    h+=row('¿Qué busca en un entrenador?',n.que_busca_entrenador);
  }

  // OTROS
  h+=sec('📋 Otros');
  h+=row('¿Permiso Instagram?',n.ig_permiso);
  h+=row('Comentarios',n.comentarios);
  h+='</div>';

  // MEDIDAS S0 — una fila compacta
  const med=c.medidasS0||n.medidas_s0||{};
  const medObj=typeof med==='object'&&med!==null?med:{};
  const medEntries=Object.entries(medObj).filter(([k,v])=>v!==null&&v!==undefined&&v!=='');
  if(medEntries.length){
    const MNAMES={hombros:'Hombros',pecho:'Pecho',brazod:'Brazo D',brazoi:'Brazo I',brazo_d:'Brazo D',brazo_i:'Brazo I',cintura:'Cintura',abdomen:'Abdomen',muslod:'Muslo D',musloi:'Muslo I',muslo_d:'Muslo D',muslo_i:'Muslo I',gemelod:'Gemelo D',gemeloi:'Gemelo I',gemelo_d:'Gemelo D',gemelo_i:'Gemelo I'};
    h+=`<div style="margin-top:14px;background:#fff;border-radius:12px;padding:12px 16px;box-shadow:0 1px 4px rgba(0,0,0,.08)">
      <div style="font-weight:700;font-size:12px;color:#667eea;text-transform:uppercase;letter-spacing:.4px;margin-bottom:10px">📏 Medidas iniciales (S0)</div>
      <div style="display:flex;flex-wrap:nowrap;gap:6px;overflow-x:auto;padding-bottom:4px">`;
    medEntries.forEach(([k,v])=>{
      h+=`<div style="background:linear-gradient(135deg,#f8f9ff,#eef0ff);border:1px solid #dde0ff;border-radius:8px;padding:8px 10px;text-align:center;min-width:62px;flex-shrink:0">
        <div style="font-size:9px;color:#888;font-weight:700;text-transform:uppercase;margin-bottom:3px">${MNAMES[k]||k}</div>
        <div style="font-size:17px;font-weight:800;color:#667eea;line-height:1">${v}</div>
        <div style="font-size:9px;color:#aaa;margin-top:2px">cm</div>
      </div>`;
    });
    h+='</div></div>';
  }

  h+='</div>';
  return h;
}

function tResumen(c){
  const now=new Date();
  const hist=c.histPesos||[];
  const last7=hist.filter(p=>{const d=new Date(p.f);return(now-d)/(1000*60*60*24)<=7;});
  const pesoMedio=last7.length?+(last7.reduce((s,p)=>s+p.v,0)/last7.length).toFixed(1):c.pesoAct;
  const cambio=+(pesoMedio-c.pesoIni).toFixed(1);
  const objKg=Math.round(c.obj*10)/10;
  const left=+(pesoMedio-objKg).toFixed(1);
  const sems=Math.max(c.semana-1,1);
  const bajaSem=sems>0?+(((c.pesoIni-pesoMedio)/sems)).toFixed(2):0;
  const totalDiff=Math.abs(c.pesoIni-c.obj)||1;
  const pct=Math.min(100,Math.round(Math.abs(cambio)/totalDiff*100));
  return`
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
    <div>
      <div class="sec-t">Peso corporal</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px">
        <div class="rs-box"><div class="rs-v" style="color:var(--az2);font-size:16px">${c.pesoIni}</div><div class="rs-l">Inicio kg</div></div>
        <div class="rs-box" style="border:2px solid var(--az)"><div class="rs-v" style="color:var(--az);font-size:18px">${pesoMedio}</div><div class="rs-l">Actual kg<br><span style="font-size:8px;color:var(--t3)">media 7d</span></div></div>
        <div class="rs-box"><div class="rs-v" style="color:${cambio<0?'var(--vd)':'var(--rj)'};font-size:16px">${cambio}</div><div class="rs-l">Cambio kg</div></div>
        <div class="rs-box"><div class="rs-v" style="color:var(--vd);font-size:16px">${objKg}</div><div class="rs-l">Objetivo kg</div></div>
        <div class="rs-box"><div class="rs-v" style="color:var(--az);font-size:16px">${bajaSem}</div><div class="rs-l">Ritmo kg/sem</div></div>
        <div class="rs-box" style="min-width:120px">
          <div class="rs-v" style="color:var(--az);font-size:13px">${{deficit:'📉 Déficit',reconstruccion:'🔄 Reconstrucción',superavit:'📈 Superávit'}[c.fase||'deficit']||'📉 Déficit'}</div>
          <div class="rs-l">Fase actual</div>
        </div>
        ${c.objSemKg!=null?`<div class="rs-box"><div class="rs-v" style="color:${c.objSemKg<0?'var(--vd)':c.objSemKg>0?'var(--rj)':'var(--t3)'}">${c.objSemKg>0?'+':''}${c.objSemKg} kg</div><div class="rs-l">Objetivo sem.</div></div>`:''}
      </div>
      <div style="margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--t3);margin-bottom:4px">
          <span>Progreso hacia objetivo</span>
          <span style="font-weight:700;color:var(--vd)">${pct}%</span>
        </div>
        <div class="pb" style="height:8px"><div class="pf" style="width:${pct}%;background:var(--vd)"></div></div>
        <div style="font-size:10px;color:var(--t3);margin-top:3px">${left>0?left+' kg restantes':'✅ Objetivo alcanzado'} · ${bajaSem} kg/sem</div>
      </div>
      <div style="margin-bottom:12px">${miniChart(c)}</div>
      <div class="sec-t">Adherencia</div>
      <div style="display:flex;align-items:center;gap:12px">
        <div style="font-size:32px;font-weight:800;color:${adhCol(c.adh)}">${Math.round(c.adh*100)}%</div>
        <div style="flex:1">
          <div class="pb" style="height:8px"><div class="pf" style="width:${Math.round(c.adh*100)}%;background:${adhCol(c.adh)}"></div></div>
          <div style="font-size:10px;color:var(--t3);margin-top:3px">${c.adh>=0.8?'🟢 Excelente':c.adh>=0.6?'🟡 Mejorable':'🔴 Baja'}</div>
        </div>
      </div>
    </div>
    <div>
      <div class="sec-t">Estado del plan</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px">
        <div class="rs-box"><div class="rs-v" style="color:var(--az2);font-size:20px">S${c.semana}</div><div class="rs-l">Semana actual</div></div>
        <div class="rs-box"><div class="rs-v" style="color:var(--t2);font-size:18px">S${c.nextRev}</div><div class="rs-l">Próx. revisión</div></div>
        <div class="rs-box"><div class="rs-v" style="color:var(--az);font-size:18px">B${c.bloque||1}</div><div class="rs-l">Bloque actual</div></div>
        <div class="rs-box"><div class="rs-v" style="color:var(--t2);font-size:18px">${c.diasSemana||4}d</div><div class="rs-l">Días entreno</div></div>
      </div>
      <div class="sec-t">Objetivos diarios</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px">
        <div class="rs-box"><div style="font-size:16px;font-weight:800;color:var(--vd)">${c.pasosObj?.toLocaleString('es')||'—'}</div><div class="rs-l">Pasos/día</div></div>
        <div class="rs-box"><div style="font-size:11px;font-weight:700;color:var(--t2);line-height:1.3">${c.equipamiento?.split(' ').slice(0,4).join(' ')||'—'}</div><div class="rs-l">Material</div></div>
      </div>
      ${c.lesiones?`<div style="background:var(--am2);border-left:3px solid var(--am);border-radius:0 8px 8px 0;padding:9px 12px;font-size:12.5px;margin-bottom:8px">🩹 <b>Lesiones:</b> ${c.lesiones}</div>`:''}
      ${c.intolerancias?`<div style="background:var(--rj2);border-left:3px solid var(--rj);border-radius:0 8px 8px 0;padding:9px 12px;font-size:12.5px;margin-bottom:8px">⚠️ <b>Intolerancias:</b> ${c.intolerancias}</div>`:''}
      ${c.comentario?`<div style="background:var(--bg);border-left:3px solid var(--az2);border-radius:0 8px 8px 0;padding:9px 12px;font-size:12px;color:var(--t2);margin-bottom:8px;font-style:italic">"${c.comentario}"</div>`:''}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
      </div>
    </div>
  </div>`;
}
function buildCambiosLog(c){
  const cambios=c.cambiosLog||[];
  if(!cambios.length){
    return'<div style="margin-top:14px"><div class="sec-t">Historial de cambios</div><div style="font-size:12px;color:var(--t3);padding:8px 0">Sin cambios registrados aún. Los cambios se registran automáticamente al guardar.</div></div>';
  }
  let h='<div style="margin-top:14px"><div class="sec-t">Historial de cambios</div><div style="border:1px solid var(--bor);border-radius:8px;overflow:hidden">';
  cambios.slice().reverse().forEach(function(c,i){
    h+='<div style="padding:9px 12px;'+(i>0?'border-top:1px solid var(--bor2)':'')+'display:flex;gap:10px;align-items:flex-start">';
    h+='<div style="font-size:10px;color:var(--t3);white-space:nowrap;min-width:80px">'+c.fecha+'</div>';
    h+='<div style="font-size:12px;color:var(--t2)">'+c.descripcion+'</div>';
    h+='</div>';
  });
  h+='</div></div>';
  return h;
}

function registrarCambio(cliId, descripcion){
  const c=byId(cliId);if(!c)return;
  if(!c.cambiosLog)c.cambiosLog=[];
  const fecha=new Date().toLocaleDateString('es-ES');
  c.cambiosLog.push({fecha,descripcion});
  if(c.cambiosLog.length>50)c.cambiosLog.shift();
  // Sync to API
  if(API_TOKEN)apiCall('POST','/api/clientes/'+cliId+'/cambio',{descripcion}).catch(()=>{});
}


// ═══ TAB: CHECK-IN ═══
function tCheckin(c){
  // Load checkins from BD if not loaded
  if(!c._ciLoaded&&API_TOKEN){
    c._ciLoaded=true;
    apiCall('GET','/api/entreno/checkins/'+c.id).then(function(rows){
      if(rows&&rows.length){
        c.checkIns=rows;
        // Ordenar por semana_inicio desc para que el más reciente sea [0]
        var sorted=rows.slice().sort(function(a,b){return new Date(b.semana_inicio)-new Date(a.semana_inicio);});
        c.checkIn=sorted[0];
        // Solo marcar checkInDone=true si el check-in más reciente es de la semana actual
        // REGLA: dom→próx lunes (+1), lun→mismo (0), mar-sáb→lunes anterior
        var _hoy=new Date();
        var _dow=_hoy.getUTCDay();
        var _offsetLunes=_dow===0?1:1-_dow;
        var _lunes=new Date(_hoy);
        _lunes.setUTCDate(_hoy.getUTCDate()+_offsetLunes);
        var _siActualStr=_lunes.toISOString().split('T')[0];
        var _siClienteStr=(sorted[0].semana_inicio||'').substring(0,10);
        c.checkInDone=(_siClienteStr===_siActualStr);
        var ne=c.diasSemana||4;
        var total=0;
        rows.forEach(function(r){
          total+=Math.round(Math.min(1,(r.dias_entreno_real||0)/ne)*40+Math.min(1,(r.dias_nutricion||0)/7)*40+Math.min(1,(r.dias_pasos||0)/7)*20);
        });
        c.adhMedia=Math.round(total/rows.length);
        c.adh=Math.round(Math.min(1,(sorted[0].dias_entreno_real||0)/ne)*40+Math.min(1,(sorted[0].dias_nutricion||0)/7)*40+Math.min(1,(sorted[0].dias_pasos||0)/7)*20)/100;
        // Marcar como leído al abrir si no estaba leído
        if(c.checkIn&&!c.checkIn.leido_entrenador){
          apiCall('PATCH','/api/entreno/checkins/'+c.id+'/leido').then(function(){
            if(c.checkIn)c.checkIn.leido_entrenador=true;
          }).catch(function(){});
        }
        setTab('checkin');
      }
    }).catch(function(){});
  }

  if(!c.checkIn){
    return'<div style="text-align:center;padding:40px;color:var(--t3)">'
      +'<div style="font-size:48px;margin-bottom:12px">⏳</div>'
      +'<div style="font-size:16px;font-weight:700">Check-in pendiente</div>'
      +'<div style="font-size:13px;margin-top:6px">El cliente aún no ha enviado ningún check-in.</div>'
    +'</div>';
  }

  var ci=c.checkIn;
  var ne=c.diasSemana||4;
  var diasEnt=ci.dias_entreno_real||ci.diasEnt||0;
  var diasNut=ci.dias_nutricion||ci.diasNut||0;
  var diasPas=ci.dias_pasos||ci.diasPasos||0;
  var pEnt=Math.min(1,diasEnt/ne)*40;
  var pNut=Math.min(1,diasNut/7)*40;
  var pPas=Math.min(1,diasPas/7)*20;
  var adh=Math.round(pEnt+pNut+pPas);
  var adhCol=adh>=80?'var(--vd)':adh>=50?'var(--nr)':'var(--rj)';

  var adhMedia=c.adhMedia||adh;
  var adhMediaCol=adhMedia>=80?'var(--vd)':adhMedia>=50?'var(--nr)':'var(--rj)';
  var nSems=(c.checkIns||[]).length;
  // Fecha display: semana_inicio ES ya el lunes de la semana (dom→próximo lunes, lun-sáb→lunes actual)
  var _ciDate=ci.semana_inicio?new Date(ci.semana_inicio):null;
  var ciLabel=_ciDate?('sem '+_ciDate.toLocaleDateString('es-ES',{day:'2-digit',month:'2-digit'})):'';
  // Determinar si es de esta semana: misma lógica que backend (dom→+1, lun-sáb→lunes actual)
  var _esEstaSemana=false;
  if(ci.semana_inicio){
    var _hoy2=new Date();
    var _dia2=_hoy2.getDay();
    var _lRef=new Date(_hoy2);
    if(_dia2===0){_lRef.setDate(_hoy2.getDate()+1);}
    else{_lRef.setDate(_hoy2.getDate()-(_dia2-1));}
    var _siActStr=_lRef.getFullYear()+'-'+String(_lRef.getMonth()+1).padStart(2,'0')+'-'+String(_lRef.getDate()).padStart(2,'0');
    _esEstaSemana=(ci.semana_inicio||'').substring(0,10)===_siActStr;
  }
  var ciHeaderLabel=_esEstaSemana?'ESTA SEMANA':'ÚLTIMO CHECK-IN';
  var html='<div style="padding:4px;max-width:600px;margin:0 auto">';

  // Adherencia header
  html+='<div style="background:var(--az3);border-radius:12px;padding:16px;text-align:center;margin-bottom:14px">'
    +'<div style="display:flex;justify-content:space-around">'
    +'<div><div style="font-size:10px;color:var(--t3)">'+ciHeaderLabel+'</div><div style="font-size:11px;color:var(--t3);margin-bottom:2px">'+ciLabel+'</div><div style="font-size:36px;font-weight:900;color:'+adhCol+'">'+adh+'%</div></div>'
    +'<div style="width:1px;background:var(--bor2)"></div>'
    +'<div><div style="font-size:10px;color:var(--t3)">MEDIA BLOQUE ('+nSems+' sem)</div><div style="font-size:36px;font-weight:900;color:'+adhMediaCol+'">'+adhMedia+'%</div></div>'
    +'</div>'
    +'<div style="display:flex;justify-content:center;gap:6px;margin-top:8px">'
      +'<div class="badge" style="background:var(--az2)">🏋️ '+diasEnt+'/'+ne+'</div>'
      +'<div class="badge" style="background:var(--vd)">🥗 '+diasNut+'/7</div>'
      +'<div class="badge" style="background:var(--nr)">👟 '+diasPas+'/7</div>'
    +'</div>'
  +'</div>';

  // Desglose barras
  html+='<div class="sec-t" style="margin-bottom:8px">Desglose</div>';
  var bars=[
    ['🏋️ Entrenos',diasEnt,ne,adh>=0],
    ['🥗 Nutrición',diasNut,7,true],
    ['👟 Pasos',diasPas,7,true],
  ];
  bars.forEach(function(b){
    var pct=Math.round(b[1]/b[2]*100);
    var col=pct>=80?'var(--vd)':pct>=50?'var(--nr)':'var(--rj)';
    html+='<div style="margin-bottom:10px">'
      +'<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">'
        +'<span>'+b[0]+'</span><span style="font-weight:700">'+b[1]+'/'+b[2]+' ('+pct+'%)</span>'
      +'</div>'
      +'<div style="background:var(--bor);border-radius:4px;height:8px">'
        +'<div style="background:'+col+';height:8px;border-radius:4px;width:'+Math.min(100,pct)+'%"></div>'
      +'</div>'
    +'</div>';
  });

  // Respuestas del 1:1
  if(c.tipo==='uno'){
    html+='<div class="sec-t" style="margin-top:14px;margin-bottom:8px">Respuestas</div>';
    var pregs=[
      ['¿Cómo fue la semana anterior?', ci.como_semana||ci.como||''],
      ['¿De qué te enorgulleces esta semana?', ci.orgullos||ci.orgullo||''],
      ['¿Compromiso esta semana?', ci.compromisos||ci.compromiso||''],
      ['¿Sensaciones generales?', ci.sensaciones||''],
    ];
    pregs.forEach(function(p){
      if(!p[1])return;
      html+='<div style="background:var(--bg);border-radius:8px;padding:10px;margin-bottom:8px">'
        +'<div style="font-size:10px;font-weight:700;color:var(--t3);margin-bottom:4px">'+p[0].toUpperCase()+'</div>'
        +'<div style="font-size:13px;color:var(--t1)">'+p[1]+'</div>'
      +'</div>';
    });
  }

  // Historial de check-ins
  if(c.checkIns&&c.checkIns.length>1){
    html+='<div class="sec-t" style="margin-top:14px;margin-bottom:8px">Historial semanas anteriores</div>';
    var _cik='ci_'+c.id;
    c.checkIns.slice().sort(function(a,b){return new Date(b.semana_inicio)-new Date(a.semana_inicio);}).slice(0,8).forEach(function(r,i){
      var dE=r.dias_entreno_real||0,dN=r.dias_nutricion||0,dP=r.dias_pasos||0;
      var a=Math.round(Math.min(1,dE/ne)*40+Math.min(1,dN/7)*40+Math.min(1,dP/7)*20);
      var col=a>=80?'var(--vd)':a>=50?'var(--nr)':'var(--rj)';
      var _rDate=r.semana_inicio?new Date(r.semana_inicio):null;
      // semana_inicio ES ya el lunes real — no añadir días
      var fecha=_rDate?_rDate.toLocaleDateString('es-ES',{day:'2-digit',month:'2-digit'}):'S?';
      var ok='ci_'+c.id+'_'+i;
      var isOpen=!!window[ok];
      var toggleFn='window[\''+ok+'\']=!window[\''+ok+'\'];setTab(\'checkin\')';
      html+='<div style="border-bottom:1px solid var(--bor2)">';
      html+='<div style="display:flex;align-items:center;gap:10px;padding:9px 0;cursor:pointer" onclick="'+toggleFn+'">';
      html+='<div style="font-size:11px;font-weight:700;color:var(--t3);min-width:40px">'+fecha+'</div>';
      html+='<div style="flex:1;background:var(--bor);border-radius:3px;height:6px">';
      html+='<div style="background:'+col+';height:6px;border-radius:3px;width:'+a+'%"></div></div>';
      html+='<div style="font-size:12px;font-weight:800;color:'+col+';min-width:32px;text-align:right">'+a+'%</div>';
      html+='<div style="font-size:11px;color:var(--t3);margin-left:4px">'+(isOpen?'▲':'▼')+'</div>';
      html+='</div>';
      if(isOpen){
        html+='<div style="padding:0 0 10px 0">';
        html+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">';
        html+='<div class="badge" style="background:var(--az2)">🏋️ '+dE+'/'+ne+' ('+Math.round(Math.min(1,dE/ne)*100)+'%)</div>';
        html+='<div class="badge" style="background:var(--vd)">🥗 '+dN+'/7 ('+Math.round(Math.min(1,dN/7)*100)+'%)</div>';
        html+='<div class="badge" style="background:var(--nr)">👟 '+dP+'/7 ('+Math.round(Math.min(1,dP/7)*100)+'%)</div>';
        html+='</div>';
        [[r.como_semana||r.como,'¿Cómo fue la semana?'],[r.orgullos||r.orgullo,'¿De qué te enorgulleces?'],[r.compromisos||r.compromiso,'¿Compromiso?'],[r.sensaciones,'¿Sensaciones?'],[r.objetivo,'¿Objetivo?']].forEach(function(p){
          if(!p[0])return;
          html+='<div style="margin-bottom:8px"><div style="font-size:10px;font-weight:700;color:var(--t3);text-transform:uppercase;margin-bottom:2px">'+p[1]+'</div><div style="font-size:12px;color:var(--t1)">'+p[0]+'</div></div>';
        });
        html+='</div>';
      }
      html+='</div>';
    });
  }

  html+='</div>';
  return html;
}


// ── Selección de chip de posición en revisión ──────────────────────────────
function selRevChip(cliId, posIdx){
  const c=byId(cliId);if(!c)return;
  c._revChipSel=posIdx;
  setTab('revision');
}

function tRevision(c){
  const nextRev=c.nextRev,rev=c.revision;
  const sems=Math.max(c.semana-1,1);
  const bajaTot=(c.pesoIni-c.pesoAct).toFixed(1);
  const bajaSem=((c.pesoIni-c.pesoAct)/sems).toFixed(2);
  const isFinalRev=(c.tipo==='programa'&&c.nextRev===12)||(c.tipo==='uno'&&c.nextRev===11);
  const PP=c.tipo==='programa'?(isFinalRev?PP_PROG_FINAL:PP_PROG):(isFinalRev?PP_UNO_FINAL:PP_UNO);

  // Build peso grid table: días en filas, semanas en columnas
  const pesoRows=c.histPesos&&c.histPesos.length?c.histPesos:[];
  const pesoTableHTML=buildPesoGrid(pesoRows,c.inicioBloque);

  const statsH=`<div class="rs4" style="margin-bottom:10px">
    <div class="rs-box"><div class="rs-v" style="color:var(--az2)">${c.pesoIni}kg</div><div class="rs-l">Peso inicial</div></div>
    <div class="rs-box"><div class="rs-v" style="color:var(--vd)">${bajaTot}kg</div><div class="rs-l">Bajada total</div></div>
    <div class="rs-box"><div class="rs-v" style="color:var(--nr)">${bajaSem}kg</div><div class="rs-l">Media/semana</div></div>
    <div class="rs-box"><div class="rs-v" style="color:var(--az)">${sems}</div><div class="rs-l">Semanas</div></div>
  </div>
  <div class="sec-t">Evolución del peso</div>
  <div style="margin-bottom:10px">${miniChart(c)}</div>
  <div class="sec-t" style="margin-bottom:6px">Registro de pesos <button class="btn bo bs" style="float:right;margin-top:-4px" onclick="loadPesosCliente('${c.id}')">🔄 Actualizar</button></div>
  ${buildPesoGrid(c.histPesos&&c.histPesos.length?c.histPesos:[],c.inicioBloque,c.semana,c.semTotal||13)}`;

  // Auto-load pesos if empty
  if(!c.histPesos||!c.histPesos.length){
    if(API_TOKEN)apiCall('GET','/api/entreno/pesos/'+c.id).then(rows=>{
      if(rows&&rows.length){c.histPesos=rows.map(r=>({f:new Date(r.fecha).toISOString().split('T')[0],v:parseFloat(r.peso)}));setTab('revision');}
    }).catch(()=>{});
  }

  // ── Organizar revisiones por bloques (cross-block comparison) ──────────────
  // c.revision.rows contiene todas las revisiones con numero_bloque
  const allRows=(c.revision&&c.revision.rows)||[];
  // Posiciones de revisión según tipo: [inicio=0, rev1, rev2, rev3]
  const posSemsBase=c.tipo==='programa'?[0,4,8,12]:[0,3,7,11];
  const posLabels=['Inicio','Rev 1','Rev 2','Rev 3'];
  const posColors=['#0DBF6F','#2E6DA4','#9B59B6','#E74C3C'];

  // Agrupar rows por numero_bloque
  const bloqueMap={};
  allRows.forEach(r=>{
    const bn=r.numero_bloque||1;
    if(!bloqueMap[bn])bloqueMap[bn]={numero_bloque:bn,estado:r.bloque_estado,inicio:r.bloque_inicio,rows:[]};
    bloqueMap[bn].rows.push(r);
  });
  const bloques=Object.values(bloqueMap).sort((a,b)=>a.numero_bloque-b.numero_bloque);
  const numBloques=bloques.length||1;

  // Chip seleccionado (posición 0=inicio, 1=rev1, 2=rev2, 3=rev3)
  // Por defecto seleccionar la posición que corresponde a nextRev en bloque actual
  const curPosIdx=posSemsBase.indexOf(nextRev);
  const defChip=curPosIdx>=0?curPosIdx:(posSemsBase.length-1);
  const selChip=c._revChipSel!=null?c._revChipSel:defChip;

  // Semana de cada posición según tipo
  const getSemForPos=(posIdx)=>posSemsBase[posIdx]||0;

  // ── Chips de posición ──────────────────────────────────────────────────────
  const chipsH=`<div class="sec-t" style="margin-bottom:8px">Ver revisión por posición</div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px">
    ${posLabels.map((lbl,pi)=>{
      const semPos=getSemForPos(pi);
      // ¿Hay fotos en algún bloque para esta posición?
      const hayData=allRows.some(r=>r.semana===semPos&&(
        (Array.isArray(r.fotos_urls)&&r.fotos_urls.some(Boolean))||
        (r.fotos&&Object.keys(r.fotos||{}).length)
      ));
      const isSel=pi===selChip;
      const isNext=semPos===nextRev;
      return`<button onclick="selRevChip('${c.id}',${pi})"
        style="padding:6px 14px;border-radius:20px;border:2px solid ${posColors[pi]};
          background:${isSel?posColors[pi]:'transparent'};
          color:${isSel?'#fff':posColors[pi]};
          font-size:12px;font-weight:700;cursor:pointer;
          opacity:${hayData||isNext?1:.45}">
        ${lbl}${isNext?' ●':''}${hayData?'':isNext?'':' —'}${revSabFmt(c.inicioBloque,semPos)?`<span style="font-weight:500;opacity:.85;margin-left:5px">S${semPos} · ${revSabFmt(c.inicioBloque,semPos)}</span>`:''}
      </button>`;
    }).join('')}
  </div>`;

  // FOTOS: normalizar todas las claves a s{sem}_{pi} format
  if(c.revision&&c.revision.fotos){
    var _PM2={frente:0,perfil_d:1,perfil_i:2,espalda:3};
    var _RI2={'rev_0':0,'rev_1':1,'rev_2':2,'rev_3':3};
    var _normalized={};
    Object.entries(c.revision.fotos).forEach(function(e){
      var k=e[0], url=e[1];
      if(!url) return;
      // ya es s{sem}_{pi}
      if(/^s\d+_\d+$/.test(k)){_normalized[k]=url;return;}
      // rev_S{sem}_{pose} formato viejo
      var m=k.match(/^rev_S(\d+)_(.+)$/);
      if(m){
        var sem2=m[1], pose2=m[2];
        var pi2=_PM2[pose2];
        if(pi2===undefined) pi2=_RI2[pose2];
        if(pi2!==undefined) _normalized['s'+sem2+'_'+pi2]=url;
        return;
      }
      // rev_N sin semana → asignar a nextRev (semana de revisión actual)
      var mRev=k.match(/^rev_(\d+)$/);
      if(mRev){_normalized['s'+nextRev+'_'+mRev[1]]=url;return;}
      // nombre simple frente/perfil_d/etc sin semana → asignar a nextRev
      var pi3=_PM2[k];
      if(pi3!==undefined){_normalized['s'+nextRev+'_'+pi3]=url;}
    });
    c.revision.fotos=_normalized;
  }

  // Semana de la posición seleccionada (para preguntas y medidas, no para fotos)
  const semSel=getSemForPos(selChip);

  // ── FOTOS: todas las revisiones de todos los bloques en columnas paralelas ──
  // Columnas = cada revisión (B1·Inicio, B1·Rev1, ... B2·Inicio, B2·Rev1, ...)
  // Filas = poses. Sin chips — todo visible a la vez. 140px por columna, scroll horizontal.
  const blqCols=['#2E6DA4','#9B59B6','#E74C3C','#F39C12','#1ABC9C','#E67E22'];
  const COL_W=140;

  // Construir lista de columnas: {nb, sem, label, colColor, isActivo, isNextRev}
  const bloquesVista = bloques.length ? bloques : [{numero_bloque:1,estado:'activo',rows:[]}];
  const allCols=[];
  bloquesVista.forEach((bl,bi)=>{
    const nb=bl.numero_bloque;
    const isActivo=bl.estado==='activo';
    const col=blqCols[bi%blqCols.length];
    const iniBl=bl.inicio||(isActivo?c.inicioBloque:null);
    posSemsBase.forEach((sem,pi)=>{
      // S0 de un bloque nuevo = duplicada de la última revisión del bloque anterior → sin columna
      if(sem===0&&bi>0){
        let dup=bl.rows.every(r=>r.semana!==0||s0Duplicada(r));
        if(!dup){ // también duplicada si sus fotos son las mismas que la última revisión del bloque anterior
          const own=_getFotosCol(nb,0,isActivo),prevBl=bloquesVista[bi-1];
          const prevF=_getFotosCol(prevBl.numero_bloque,Math.max.apply(null,posSemsBase),false);
          const ks=Object.keys(own);
          dup=!ks.length||ks.every(k=>own[k]===prevF[k]);
        }
        if(dup)return;
      }
      const lbl=posLabels[pi]||('S'+sem);
      const isNext=isActivo&&sem===nextRev;
      allCols.push({nb,sem,label:lbl,col,isActivo,isNext,bi,fecha:revSabFmt(iniBl,sem)});
    });
  });

  // Para cada columna, obtener fotos pi→url
  function _getFotosCol(nb,sem,isActivo){
    const fMap={};
    // Fuente 1: c.revision.fotos indexado b{nb}_s{sem}_{pi}
    if(c.revision&&c.revision.fotos){
      [0,1,2,3].forEach(pi=>{
        const fk='b'+nb+'_s'+sem+'_'+pi;
        if(c.revision.fotos[fk]) fMap[pi]=c.revision.fotos[fk];
      });
    }
    // Fuente 2: allRows de BD
    if(!Object.keys(fMap).length){
      const bl2=bloquesVista.find(b=>b.numero_bloque===nb);
      const row=bl2&&bl2.rows.find(r=>r.semana===sem);
      if(row){
        if(Array.isArray(row.fotos_urls)){
          row.fotos_urls.forEach((url,pi)=>{if(url) fMap[pi]=url;});
        } else if(row.fotos){
          const fots=typeof row.fotos==='string'?JSON.parse(row.fotos||'{}'):(row.fotos||{});
          const _PMf={frente:0,perfil_d:1,perfil_i:2,espalda:3};
          Object.entries(fots).forEach(([k,url])=>{
            if(!url) return;
            const mr=k.match(/^rev_(\d+)$/); if(mr){if(fMap[parseInt(mr[1])]==null)fMap[parseInt(mr[1])]=url;return;}
            const mb=k.match(/^b\d+_s\d+_(\d+)$/); if(mb){if(fMap[parseInt(mb[1])]==null)fMap[parseInt(mb[1])]=url;return;}
            const ms=k.match(/^(?:b\d+_)?s\d+_(\d+)$/); if(ms){if(fMap[parseInt(ms[1])]==null)fMap[parseInt(ms[1])]=url;return;}
            const pi2=_PMf[k]; if(pi2!=null&&fMap[pi2]==null) fMap[pi2]=url;
          });
        }
      }
    }
    return fMap;
  }

  const fotosAllCols=allCols.map(cl=>_getFotosCol(cl.nb,cl.sem,cl.isActivo));
  const totalCols=allCols.length;

  let fotosH=`<div class="sec-t" style="margin-bottom:8px">
    Comparativa fotos — todas las revisiones
    <span style="font-weight:400;font-size:9.5px;margin-left:6px">(hover → ajustar crop)</span>
  </div>
  <div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:14px">
    <table style="border-collapse:separate;border-spacing:4px 0;min-width:${totalCols*COL_W}px">
      <thead><tr>
        <td style="width:60px"></td>
        ${allCols.map((cl,ci)=>{
          const prevCl=ci>0?allCols[ci-1]:null;
          const newBloque=!prevCl||prevCl.nb!==cl.nb;
          const borderL=newBloque&&ci>0?'border-left:2px solid var(--bor);':'';
          return`<th style="width:${COL_W}px;text-align:center;padding:4px 2px 6px;vertical-align:bottom;${borderL}">
            ${newBloque?`<div style="font-size:9px;font-weight:700;color:${cl.col};margin-bottom:2px">B${cl.nb}${cl.isActivo?' ●':''}</div>`:'<div style="height:15px"></div>'}
            <div style="font-size:10px;font-weight:600;color:${cl.isNext?cl.col:'var(--t3)'};background:${cl.isNext?cl.col+'18':'transparent'};padding:2px 6px;border-radius:4px;display:inline-block">${cl.label}${cl.isNext?' ⬤':''}</div>
            <div style="font-size:9.5px;color:var(--t3);margin-top:2px">S${cl.sem}${cl.fecha?' · '+cl.fecha:''}</div>
          </th>`;
        }).join('')}
      </tr></thead>
      <tbody>
        ${POSES.map((pos,pi)=>`
        <tr>
          <td style="font-size:10px;font-weight:600;color:var(--t2);padding:4px 6px 4px 0;vertical-align:middle;white-space:nowrap">${pos}</td>
          ${allCols.map((cl,ci)=>{
            const fMap=fotosAllCols[ci];
            const hasFoto=fMap[pi];
            const prevCl=ci>0?allCols[ci-1]:null;
            const newBloque=!prevCl||prevCl.nb!==cl.nb;
            const borderL=newBloque&&ci>0?'border-left:2px solid var(--bor);':'';
            const blId='bph-'+cl.nb+'-'+cl.sem+'-'+pi;
            return`<td style="width:${COL_W}px;vertical-align:top;padding:0 2px;${borderL}">
              <div class="photo-slot${hasFoto?' has':''}">
                ${hasFoto
                  ?`<div class="ph-img-wrap" id="${blId}w" style="cursor:grab"
                       onmousedown="phStartDrag(event,'${blId}')"
                       ontouchstart="phStartDrag(event,'${blId}')">
                       <img src="${hasFoto}" id="${blId}"
                         style="transform:scale(1) translateX(0px) translateY(0px)"
                         data-scale="1" data-tx="0" data-ty="0">
                     </div>
                     <div class="ph-zoom-bar">
                       <button class="ph-zoom-btn" onclick="phZoom('${blId}',0.15)">+</button>
                       <button class="ph-zoom-btn" onclick="phZoom('${blId}',-0.15)">−</button>
                       <button class="ph-zoom-btn" onclick="phZoom('${blId}',0,'up')">↑</button>
                       <button class="ph-zoom-btn" onclick="phZoom('${blId}',0,'down')">↓</button>
                       <button class="ph-zoom-btn" onclick="phZoom('${blId}',0,'reset')" style="font-size:9px">↺</button>
                     </div>
                     <button onclick="deleteRevPhoto('${c.id}',${cl.nb},${cl.sem},${pi})" style="position:absolute;top:4px;left:4px;background:rgba(220,50,50,.85);border:none;border-radius:4px;color:#fff;font-size:11px;cursor:pointer;padding:2px 5px;z-index:20;opacity:0;transition:opacity .2s" class="ph-del-btn">🗑</button>`
                  :`<div class="ph-empty" ${cl.isActivo?`onclick="uploadRevPhoto('${c.id}','${cl.sem}',${pi})" style="cursor:pointer"`:''}><span style="font-size:16px">📷</span><span style="font-size:9px">${cl.isActivo?'📤':'—'}</span></div>`
                }
              </div>
            </td>`;
          }).join('')}
        </tr>`).join('')}
      </tbody>
    </table>
  </div>`;

  // Medidas en tabla horizontal comparativa
  const medsH=buildMedidasHTML(c);

  // ── PREGUNTAS: siempre por bloque, chips seleccionan posición ──────────────
  // Bloque activo expandido por defecto; bloques anteriores en acordeón plegado.
  // Clave en c.revision.preguntas: 'B{nb}·S{sem}'
  const selPosLabel2=posLabels[selChip]||('S'+semSel);
  const selPosColor2=posColors[selChip]||'var(--az2)';
  let respsH=`<div class="sec-t" style="margin-bottom:8px">
    Preguntas — <span style="color:${selPosColor2}">${selPosLabel2}</span> por bloque
  </div>
  <div style="margin-bottom:14px">`;

  if(semSel===0){
    respsH+=`<div style="color:var(--t3);font-size:12px;padding:8px 0">No hay preguntas en el Inicio (semana 0).</div>`;
  } else {
    const bloquesParaPregs=bloques.length?bloques:[{numero_bloque:1,estado:'activo',rows:[]}];
    bloquesParaPregs.forEach((bl,bi)=>{
      const nb=bl.numero_bloque;
      const isActivo=bl.estado==='activo';
      const colKey='B'+nb+'·S'+semSel;
      // Fuente 1: c.revision.preguntas (ya indexado con clave B{nb}·S{sem})
      let pregs=(c.revision?.preguntas&&c.revision.preguntas[colKey])||null;
      // Fuente 2: allRows (si aún no se cargaron en c.revision)
      if(!pregs){
        const row=bl.rows.find(r=>r.semana===semSel);
        if(row) pregs=typeof row.preguntas==='string'?JSON.parse(row.preguntas||'{}'):(row.preguntas||null);
      }
      const tieneResp=pregs&&Object.values(pregs).some(v=>v!=null&&v!=='');
      const isNext=isActivo&&semSel===nextRev;
      const isPend=isNext&&!tieneResp;
      const acordeonId='preg-acord-'+c.id+'-'+nb+'-'+semSel;
      // Bloque activo: siempre expandido. Bloques anteriores: colapsados por defecto.
      const expanded=isActivo||tieneResp;
      respsH+=`<div style="margin-bottom:10px;border:1px solid var(--bor2);border-radius:8px;overflow:hidden">
        <div onclick="document.getElementById('${acordeonId}').style.display=document.getElementById('${acordeonId}').style.display==='none'?'block':'none'"
          style="display:flex;align-items:center;gap:8px;padding:8px 12px;cursor:pointer;background:var(--bg2)">
          <span style="background:${blqCols[bi%blqCols.length]};color:#fff;padding:2px 10px;border-radius:10px;font-size:10px;font-weight:700">
            Bloque ${nb}${isActivo?' ●':''}
          </span>
          ${isPend?'<span style="color:var(--t3);font-size:11px">⏳ Pendiente de envío</span>':''}
          ${!tieneResp&&!isPend?'<span style="color:var(--t3);font-size:11px">Sin respuestas</span>':''}
          ${tieneResp?'<span style="color:var(--vd);font-size:11px">✓ Completado</span>':''}
          <span style="margin-left:auto;font-size:12px;color:var(--t3)">${expanded?'▲':'▼'}</span>
        </div>
        <div id="${acordeonId}" style="display:${expanded?'block':'none'};padding:10px 12px">
          ${tieneResp
            ?`<div style="display:flex;flex-direction:column;gap:6px">
                ${PP.map((q,i)=>{
                  const ans=pregs[i]!=null?pregs[i]:(pregs[String(i)]!=null?pregs[String(i)]:'');
                  const qTexto=typeof q==='string'?q:(q[0]||'');
                  return`<div style="background:var(--bg);border-radius:8px;padding:10px;border:1px solid ${ans?'var(--bor)':'var(--bor2)'}">
                    <div style="font-size:11px;font-weight:700;color:var(--t3);margin-bottom:4px">P${i+1}. ${qTexto}</div>
                    <div style="font-size:13px;color:${ans?'var(--t1)':'var(--bor)'}">${ans||'Sin respuesta'}</div>
                  </div>`;
                }).join('')}
              </div>`
            :`<div style="color:var(--t3);font-size:12px">${isPend?'El cliente aún no ha enviado esta revisión.':'Sin respuestas registradas.'}</div>`
          }
        </div>
      </div>`;
    });
  }
  respsH+=`</div>`;

  const fbH=`<div class="sec-t" style="margin-bottom:6px">Notas del entrenador</div>
  <div style="border:1.5px solid var(--bor);border-radius:8px;padding:10px;margin-bottom:14px">
    <textarea id="notas-ent-${c.id}" placeholder="Observaciones privadas..."
      style="width:100%;border:none;outline:none;font-family:inherit;font-size:13px;resize:none;min-height:60px;background:transparent"
      onblur="guardarNotasEnt('${c.id}',this.value)">${c.notasRevision||''}</textarea>
  </div>`;

  return`${typeof llamCard==='function'?llamCard(c):''}${statsH}${medsH}${chipsH}${fotosH}${respsH}${fbH}`;
}

function uploadRevPhoto(cliId, rev, pose){
  // Create hidden file input
  const inp=document.createElement('input');
  inp.type='file';inp.accept='image/*';
  inp.onchange=async(e)=>{
    const file=e.target.files[0];if(!file)return;
    // Read as base64
    const reader=new FileReader();
    reader.onload=async(ev)=>{
      const b64=ev.target.result;
      const c=byId(cliId);if(!c)return;
      if(!c.revision)c.revision={fotos:{},medidas:{},preguntas:{}};
      if(!c.revision.fotos)c.revision.fotos={};
      const key='s'+rev+'_'+pose;
      c.revision.fotos[key]=b64;
      toast('Foto guardada ✓','vd');
      setTab('revision');
    };
    reader.readAsDataURL(file);
  };
  inp.click();
}

function deleteRevPhoto(cliId,nb,sem,pose){
  if(!confirm('¿Eliminar esta foto? No se puede deshacer.'))return;
  const c=byId(cliId);if(!c||!c.revision?.fotos)return;
  delete c.revision.fotos['b'+nb+'_s'+sem+'_'+pose];
  toast('Foto eliminada','');setTab('revision');
}
function phStartDrag(e,id){
  const img=document.getElementById(id);if(!img)return;
  e.preventDefault();const it=e.touches;
  const sx=it?e.touches[0].clientX:e.clientX;const sy=it?e.touches[0].clientY:e.clientY;
  const tx=parseFloat(img.dataset.tx||0);const ty=parseFloat(img.dataset.ty||0);
  const sc=parseFloat(img.dataset.scale||1);
  const wrap=img.closest('.ph-img-wrap');if(wrap)wrap.style.cursor='grabbing';
  function mv(ev){
    const cx=it?ev.touches[0].clientX:ev.clientX;const cy=it?ev.touches[0].clientY:ev.clientY;
    const nx=tx+(cx-sx);const ny=ty+(cy-sy);
    img.dataset.tx=nx;img.dataset.ty=ny;
    img.style.transform='scale('+sc+') translateX('+nx+'px) translateY('+ny+'px)';
  }
  function up(){
    document.removeEventListener(it?'touchmove':'mousemove',mv);
    document.removeEventListener(it?'touchend':'mouseup',up);
    if(wrap)wrap.style.cursor='grab';
  }
  document.addEventListener(it?'touchmove':'mousemove',mv,{passive:false});
  document.addEventListener(it?'touchend':'mouseup',up);
}
function phZoom(id,delta,dir){
  const img=document.getElementById(id);if(!img)return;
  let sc=parseFloat(img.dataset.scale)||1;
  let tx=parseFloat(img.dataset.tx)||0;
  let ty=parseFloat(img.dataset.ty)||0;
  if(dir==='reset'){sc=1;tx=0;ty=0;}
  else if(dir==='up'){ty-=20;}
  else if(dir==='down'){ty+=20;}
  else if(dir==='left'){tx-=20;}
  else if(dir==='right'){tx+=20;}
  else{sc=Math.max(0.5,Math.min(4,sc+delta));}
  img.dataset.scale=sc;img.dataset.tx=tx;img.dataset.ty=ty;
  img.style.transform=`scale(${sc}) translateX(${tx/sc}px) translateY(${ty/sc}px)`;
}

function editPesoCell(td, cliId, semana, dia){
  var current=td.textContent==='—'?'':td.textContent;
  var inp=document.createElement('input');
  inp.type='number';inp.step='0.1';inp.value=current;
  inp.style.cssText='width:52px;font-size:11px;text-align:center;border:1px solid var(--az);border-radius:4px;padding:2px 4px;background:#fff';
  td.innerHTML='';td.appendChild(inp);inp.focus();inp.select();
  function save(){
    var val=parseFloat(inp.value);
    if(isNaN(val)||val<=0){td.textContent=current||'—';return;}
    td.textContent=val;
    // Save to BD: find the date for this semana+dia and post peso
    var c=byId(cliId);
    if(!c||!c.inicioBloque){toast('Sin fecha de inicio de bloque','rj');return;}
    var fi=new Date(c.inicioBloque);
    // semana 1 = week starting at fi, dia 0=lunes
    var d=new Date(fi);d.setDate(d.getDate()+(semana-1)*7+dia);
    var fecha=d.toISOString().split('T')[0];
    apiCall('POST','/api/entreno/peso',{peso:val,fecha:fecha}).then(function(){
      toast('Peso guardado','vd');
      // Update histPesos in memory
      if(!c.histPesos)c.histPesos=[];
      var existing=c.histPesos.findIndex(function(p){return p.f===fecha;});
      if(existing>=0)c.histPesos[existing].v=val;
      else c.histPesos.push({f:fecha,v:val});
    }).catch(function(e){toast('Error: '+e.message,'rj');});
  }
  inp.addEventListener('blur',save);
  inp.addEventListener('keydown',function(e){if(e.key==='Enter')inp.blur();if(e.key==='Escape'){td.textContent=current||'—';}});
}

function buildPesoGrid(pesoRows,inicioBloque,semanaActual,semTotal){
  var DIAS=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
  var fi=inicioBloque?new Date(inicioBloque):null;
  var pm={};
  var maxSem=semTotal||semanaActual||13; // Show all semanas of the block
  (pesoRows||[]).forEach(function(p){
    var d=new Date(p.f);var sem=1;
    if(fi){
      // REGLA semana_inicio: dom→próximo lunes (+1 día para calcular semana)
      var dForSem=new Date(d);
      if(dForSem.getUTCDay()===0)dForSem.setUTCDate(dForSem.getUTCDate()+1);
      var diff=Math.floor((dForSem-fi)/(7*24*60*60*1000));sem=Math.max(0,diff+1);
    }
    var dw=d.getDay();var di=dw===0?6:dw-1;
    if(!pm[sem])pm[sem]={};pm[sem][di]=p.v;
  });
  var sa=Array.from({length:maxSem},function(_,i){return i+1;}); // start from S1, skip S0
  var md={};
  sa.forEach(function(s){
    var vs=Object.values(pm[s]||{}).filter(function(v){return v>0;});
    md[s]=vs.length?+(vs.reduce(function(a,b){return a+b;},0)/vs.length).toFixed(1):null;
  });
  var h='<div style="overflow-x:auto;margin-bottom:12px"><table style="border-collapse:collapse;font-size:11px;min-width:'+(52+sa.length*54)+'px;width:100%">';
  h+='<thead><tr style="background:var(--az)"><th style="padding:4px 8px;text-align:left;color:rgba(255,255,255,.8);font-size:10px;position:sticky;left:0;background:var(--az)">Día</th>';
  sa.forEach(function(s){h+='<th style="padding:4px 8px;text-align:center;color:#fff;font-size:10px;min-width:50px">'+(s===0?'S0':'S'+s)+'</th>';});
  h+='</tr></thead><tbody>';
  DIAS.forEach(function(dia,di){
    h+='<tr><td style="padding:4px 8px;font-weight:700;font-size:10px;color:var(--t2);background:var(--bg);position:sticky;left:0">'+dia+'</td>';
    sa.forEach(function(s){
      var v=pm[s]&&pm[s][di]!=null?pm[s][di]:null;var m=md[s];
      var bg=v==null?'transparent':m&&v>m?'rgba(255,26,26,.1)':m&&v<m?'rgba(13,191,111,.1)':'transparent';
      var col=v==null?'#ccc':m&&v>m?'var(--rj)':m&&v<m?'var(--vd)':'var(--t1)';
      var cliIdForPeso=typeof CLI_ID!=='undefined'?CLI_ID:'';
      h+='<td style="padding:4px 6px;text-align:center;background:'+bg+';color:'+col+';font-weight:'+(v?'700':'400')+';cursor:pointer" onclick="editPesoCell(this,\''+cliIdForPeso+'\','+s+','+di+')">'+(v!=null?v:'—')+'</td>';
    });
    h+='</tr>';
  });
  h+='<tr style="background:var(--az3);border-top:2px solid var(--az4)"><td style="padding:4px 8px;font-weight:700;font-size:10px;color:var(--az);background:var(--az3);position:sticky;left:0">Media</td>';
  sa.forEach(function(s){h+='<td style="padding:4px 6px;text-align:center;font-weight:800;font-size:11px;color:var(--az)">'+(md[s]!=null?md[s]:'—')+'</td>';});
  h+='</tr><tr><td style="padding:4px 8px;font-weight:700;font-size:10px;color:var(--t3);background:#fff;position:sticky;left:0">Cambio</td>';
  sa.forEach(function(s,i){
    var c=md[s];var p=i>0?md[sa[i-1]]:null;var str='—',col='var(--t3)';
    if(c!=null&&p!=null){var dif=+(c-p).toFixed(1);str=(dif>0?'+':'')+dif;col=dif<0?'var(--vd)':dif>0?'var(--rj)':'var(--t3)';}
    h+='<td style="padding:4px 6px;text-align:center;font-weight:700;color:'+col+'">'+str+'</td>';
  });
  h+='</tr></tbody></table></div>';return h;
}


function buildMedidasHTML(c){
  const medRev=c.revision?.medidas&&Object.keys(c.revision.medidas).length>0?c.revision.medidas:null;
  const medS0=c.medidasS0&&Object.keys(c.medidasS0).length>0?c.medidasS0:null;
  const medidas=medRev||medS0;
  const s0badge=(!medRev&&medS0)?'<span style="font-size:9px;background:var(--vd);color:#fff;border-radius:4px;padding:1px 5px;margin-left:6px">S0 formulario</span>':'';
  const btn='<div style="text-align:right;margin-bottom:8px"><button class="btn bo bs" onclick="loadMedidasCliente(this.dataset.id)" data-id="'+c.id+'">📏 Cargar medidas</button></div>';
  // Always show table — empty if no data
  return'<div id="medidas-'+c.id+'">'+
    '<div style="text-align:right;margin-bottom:4px">'+s0badge+'</div>'+
    renderMedidasTable(medidas||{},c.id)+
    '</div>';
}

function renderMedidasTable(medidas,cliId){
  if(!medidas||typeof medidas!=='object')return'';
  var CANONICAL=[
    {label:'Hombros',     keys:['hombros','hombros (zona más amplia)','hombros (zona mas amplia)']},
    {label:'Pecho',       keys:['pecho','pecho (altura de pezones)']},
    {label:'Bíceps izq.', keys:['brazoi','bicepsi','brazo izquierdo (zona más amplia)','brazo izquierdo (zona mas amplia)','brazo izq.','bíceps izq.','biceps izq.']},
    {label:'Bíceps dcho.',keys:['brazod','bicepsd','brazo derecho (zona más amplia)','brazo derecho (zona mas amplia)','brazo dcho.','bíceps dcho.','biceps dcho.']},
    {label:'Cintura',     keys:['cintura','abdomen (altura del ombligo)','cintura ombligo']},
    {label:'Muslo izq.',  keys:['musloi','muslo izquierdo (zona más amplia)','muslo izquierdo (zona mas amplia)','muslo izq.']},
    {label:'Muslo dcho.', keys:['muslod','muslo derecho (zona más amplia)','muslo derecho (zona mas amplia)','muslo dcho.']},
    {label:'Gemelo izq.', keys:['gemeloi','gemelo_i','gemelo izq.']},
    {label:'Gemelo dcho.',keys:['gemelod','gemelo_d','gemelo dcho.']},
  ];

  // ── Recolectar todas las columnas únicas (formato B{nb}·S{sem} o legacy S{sem}) ──
  // Ordenar: primero por numero_bloque, luego por semana
  var colSet=new Set();
  Object.values(medidas).forEach(function(v){
    if(typeof v==='object'&&v!==null) Object.keys(v).forEach(function(k){colSet.add(k);});
  });
  // Separar columnas con bloque (B1·S0) de legacy sin bloque (S0)
  var sa=[...colSet].sort(function(a,b){
    // Parsear B{nb}·S{sem} o legacy S{sem}
    var mA=a.match(/^B(\d+)·S(\d+)$/), mB=b.match(/^B(\d+)·S(\d+)$/);
    var nbA=mA?parseInt(mA[1]):1, semA=mA?parseInt(mA[2]):parseInt(a.replace(/^S/,''));
    var nbB=mB?parseInt(mB[1]):1, semB=mB?parseInt(mB[2]):parseInt(b.replace(/^S/,''));
    return nbA!==nbB?nbA-nbB:semA-semB;
  });

  // ── Normalizar medidas a formato {colKey: valor} por medida ──
  var mf={};
  CANONICAL.forEach(function(canon){
    var merged={};
    Object.keys(medidas).forEach(function(k){
      if(canon.keys.indexOf(k.toLowerCase())>=0){
        var val=medidas[k];
        if(typeof val==='number'){
          // Formato plano legacy — asignar a la última columna disponible o S0
          var fallbackCol=sa[sa.length-1]||'S0';
          if(merged[fallbackCol]==null) merged[fallbackCol]=val;
        } else if(val&&typeof val==='object'){
          Object.keys(val).forEach(function(s){if(val[s]!=null) merged[s]=val[s];});
        }
      }
    });
    mf[canon.label]=merged;
  });

  // ── Construir tabla ──
  // Colores por bloque para las cabeceras
  var blqColsMed=['#2E6DA4','#9B59B6','#E74C3C','#F39C12','#1ABC9C','#E67E22'];
  var hdrs=sa.map(function(s){
    var m=s.match(/^B(\d+)·S(\d+)$/);
    var nb=m?parseInt(m[1]):1;
    var sem=m?m[2]:s.replace('S','');
    var bg=blqColsMed[(nb-1)%blqColsMed.length];
    var lbl=m?'B'+nb+'·S'+sem:('S'+sem);
    return'<th style="padding:4px 8px;text-align:center;color:#fff;font-size:10px;min-width:52px;background:'+bg+'">'+lbl+'</th>';
  }).join('');

  var rows='';
  Object.entries(mf).forEach(function(e,i){
    var nom=e[0],vals=e[1];
    var hasSomeVal=Object.keys(vals).length>0;
    if(!hasSomeVal)return; // ocultar filas completamente vacías
    var bg=i%2===0?'transparent':'rgba(0,0,0,.03)';
    var cells='';var nums=[];
    sa.forEach(function(s){
      var v=vals[s]!=null?vals[s]:null;
      nums.push(v);
      cells+='<td style="padding:4px 8px;text-align:center;font-weight:700;font-size:12px">'+(v!=null?v:'<span style="color:var(--bor2)">—</span>')+'</td>';
    });
    var first=nums.find(function(v){return v!=null;});
    var last=[...nums].reverse().find(function(v){return v!=null;});
    var cambio=first!=null&&last!=null&&first!==last?+(last-first).toFixed(1):null;
    var col=cambio===null?'var(--t3)':cambio<0?'var(--vd)':cambio>0?'var(--rj)':'var(--t3)';
    rows+='<tr style="border-bottom:1px solid var(--bor2);background:'+bg+'">'
      +'<td style="padding:4px 10px;font-size:11px;font-weight:600;color:var(--t2);white-space:nowrap">'+nom+'</td>'
      +cells
      +'<td style="padding:4px 8px;text-align:center;font-weight:700;font-size:12px;color:'+col+'">'+(cambio!==null?(cambio>0?'+':'')+cambio:'—')+'</td></tr>';
  });

  if(!rows) return'<div style="color:var(--t3);font-size:12px;padding:8px 0">Sin medidas registradas.</div>';

  return'<div class="sec-t" style="margin-bottom:6px">Medidas (cm)</div>'
    +'<div style="overflow-x:auto;margin-bottom:12px"><table style="border-collapse:collapse;font-size:12px;width:100%">'
    +'<thead><tr><th style="padding:4px 10px;text-align:left;background:var(--az);color:rgba(255,255,255,.8);font-size:10px;min-width:110px">Medida</th>'
    +hdrs+'<th style="padding:4px 8px;text-align:center;background:var(--az);color:rgba(255,255,255,.8);font-size:10px">Δ total</th></tr></thead>'
    +'<tbody>'+rows+'</tbody></table></div>';
}

function editMedidaInput(inp){
  var cliId=inp.dataset.cli,nom=inp.dataset.nom,sem=inp.dataset.sem;
  var c=byId(cliId);if(!c)return;
  if(!c.revision)c.revision={medidas:{},preguntas:{},fotos:{}};
  if(!c.revision.medidas)c.revision.medidas={};
  if(!c.revision.medidas[nom])c.revision.medidas[nom]={};
  var prev=c.revision.medidas[nom][sem];
  var v=parseFloat(inp.value);
  var newVal=(!isNaN(v)&&v>0)?v:null;
  if(prev===newVal)return;
  UNDO_MED.push({cliId:cliId,nom:nom,sem:sem,v:prev!=null?prev:null});
  REDO_MED.length=0;
  if(UNDO_MED.length>50)UNDO_MED.shift();
  if(newVal!=null)c.revision.medidas[nom][sem]=newVal;
  else delete c.revision.medidas[nom][sem];
  // Auto-save with debounce
  clearTimeout(window._medSave);
  window._medSave=setTimeout(function(){guardarMedidasBD(cliId);},1500);
}
function medUndo(){
  if(!UNDO_MED.length){toast('Nada que deshacer en medidas','');return;}
  var s=UNDO_MED.pop();
  var c=byId(s.cliId);if(!c||!c.revision)return;
  var cur=c.revision.medidas[s.nom]?c.revision.medidas[s.nom][s.sem]:null;
  REDO_MED.push({cliId:s.cliId,nom:s.nom,sem:s.sem,v:cur});
  if(!c.revision.medidas[s.nom])c.revision.medidas[s.nom]={};
  if(s.v!=null)c.revision.medidas[s.nom][s.sem]=s.v;
  else delete c.revision.medidas[s.nom][s.sem];
  // Update input field
  var inp=document.querySelector('input[data-cli="'+s.cliId+'"][data-nom="'+s.nom+'"][data-sem="'+s.sem+'"]');
  if(inp)inp.value=s.v!=null?s.v:'';
  toast('↩ Medida deshecha','vd');
}
function medRedo(){
  if(!REDO_MED.length){toast('Nada que rehacer en medidas','');return;}
  var s=REDO_MED.pop();
  var c=byId(s.cliId);if(!c||!c.revision)return;
  var cur=c.revision.medidas[s.nom]?c.revision.medidas[s.nom][s.sem]:null;
  UNDO_MED.push({cliId:s.cliId,nom:s.nom,sem:s.sem,v:cur});
  if(!c.revision.medidas[s.nom])c.revision.medidas[s.nom]={};
  if(s.v!=null)c.revision.medidas[s.nom][s.sem]=s.v;
  else delete c.revision.medidas[s.nom][s.sem];
  var inp=document.querySelector('input[data-cli="'+s.cliId+'"][data-nom="'+s.nom+'"][data-sem="'+s.sem+'"]');
  if(inp)inp.value=s.v!=null?s.v:'';
  toast('↪ Medida rehecha','vd');
}


function editMedida(cliId,nom,semLabel,val){
  var c=byId(cliId);if(!c)return;
  if(!c.revision)c.revision={medidas:{},preguntas:{},fotos:{}};
  if(!c.revision.medidas)c.revision.medidas={};
  if(!c.revision.medidas[nom])c.revision.medidas[nom]={};
  var v=parseFloat(val);
  if(!isNaN(v)&&v>0)c.revision.medidas[nom][semLabel]=v;
  else delete c.revision.medidas[nom][semLabel];
}

function guardarMedidasBD(cliId){
  var c=byId(cliId);if(!c)return;
  if(!c.revision)c.revision={medidas:{},preguntas:{},fotos:{}};
  if(!c.revision.medidas)c.revision.medidas={};
  if(!Object.keys(c.revision.medidas).length)return;
  // Save each semana as a separate revision entry
  var medidas=c.revision.medidas;
  var semanas=new Set();
  Object.values(medidas).forEach(function(v){if(typeof v==='object')Object.keys(v).forEach(function(k){semanas.add(k);});});
  
  var promises=[...semanas].map(function(semLabel){
    var semNum=parseInt(semLabel.replace('S',''))||0;
    var medidasSem={};
    Object.entries(medidas).forEach(function(e){
      var _v=e[1][semLabel]; if(_v!=null && _v!==0 && _v!=='')medidasSem[e[0]]={[semLabel]:_v};
    });
    if(!Object.keys(medidasSem).length)return Promise.resolve(); // Skip empty
    return apiCall('POST','/api/entreno/revision-cliente',{
      cliente_id:cliId,semana:semNum,medidas:JSON.stringify(medidasSem),estado:'revisada'
    });
  });
  Promise.all(promises).then(function(){
    toast('Medidas guardadas ✓','vd');
    registrarCambio(cliId,'Medidas actualizadas');
  }).catch(function(e){toast('Error guardando: '+e.message,'rj');});
}


function loadMedidasCliente(cliId){
  apiCall('GET','/api/entreno/revisiones/'+cliId)
    .then(rows=>{
      if(!rows||!rows.length){toast('Sin medidas en BD','');return;}
      const c=byId(cliId);
      // Reconstruir medidas, preguntas y fotos con claves B{nb}·S{sem}
      const medidas={}, fotosRev={};
      rows.forEach(function(rev){
        if(s0Duplicada(rev))return; // S0 heredada: no se muestra
        const nb=rev.numero_bloque||1;
        const sem=rev.semana;
        const colKey='B'+nb+'·S'+sem;
        // Fotos: b{nb}_s{sem}_{pi}
        const fotos=typeof rev.fotos==='string'?JSON.parse(rev.fotos||'{}'):rev.fotos||{};
        Object.entries(fotos).forEach(([pose,url])=>{
          if(url) fotosRev['b'+nb+'_s'+sem+'_'+pose]=url;
        });
        if(Array.isArray(rev.fotos_urls)){
          rev.fotos_urls.forEach(function(url,pi){if(url) fotosRev['b'+nb+'_s'+sem+'_'+pi]=url;});
        }
        // Medidas: B{nb}·S{sem}
        const meds=typeof rev.medidas==='string'?JSON.parse(rev.medidas||'{}'):rev.medidas||{};
        Object.entries(meds).forEach(([nom,vals])=>{
          if(!medidas[nom])medidas[nom]={};
          if(typeof vals==='object'&&vals!==null){
            Object.entries(vals).forEach(([sk,sv])=>{
              if(sv!=null){
                const skNum=parseInt(sk.replace('S',''));
                medidas[nom]['B'+nb+'·S'+(isNaN(skNum)?sk:skNum)]=sv;
              }
            });
          } else if(vals!=null){
            medidas[nom][colKey]=vals;
          }
        });
      });
      if(c){
        if(!c.revision)c.revision={};
        c.revision.fotos=fotosRev;
        // Mergear medidas en c.revision.medidas
        if(!c.revision.medidas)c.revision.medidas={};
        Object.entries(medidas).forEach(([nom,vals])=>{
          if(!c.revision.medidas[nom])c.revision.medidas[nom]={};
          Object.assign(c.revision.medidas[nom],vals);
        });
      }
      if(!Object.keys(medidas).length){
        const el=document.getElementById('medidas-'+cliId);
        if(el)el.innerHTML='<div style="padding:12px;color:var(--t3);font-size:12px">Sin medidas registradas</div>';
        return;
      }
      const el=document.getElementById('medidas-'+cliId);
      if(el)el.innerHTML=renderMedidasTable(
        c&&c.revision&&c.revision.medidas?c.revision.medidas:medidas, cliId);
      toast('Medidas y fotos cargadas','vd');
      render();
    }).catch(e=>toast('Error: '+e.message,'rj'));
}

function loadPesosCliente(cliId){
  apiCall('GET',`/api/entreno/pesos/${cliId}`)
    .then(rows=>{
      const c=byId(cliId);if(!c)return;
      c.histPesos=rows.map(r=>({f:new Date(r.fecha).toISOString().split('T')[0],v:parseFloat(r.peso)}));
      setTab('revision');
      toast('Pesos actualizados','vd');
    }).catch(e=>toast('Error: '+e.message,'rj'));
}

function guardarNotasEnt(cliId,txt){const c=byId(cliId);if(c){c.notasRevision=txt;}}
function guardarFeedback(id){
  const ta=document.getElementById('fb-'+id);
  const c=byId(id);
  if(c&&c.revision&&ta)c.revision.feedback=ta.value;
  toast('Feedback guardado ✓','vd');
}

// ═══ NUTRICIÓN ═══
// Estado: NE[cliId] = { meals: [{id,nom,items:[{cat,catNom,nom,cantidad,p100,c100,g100,k100,u}]}] }
// Orden fijo de categorías: hidratos → proteina → verd/fruta → grasa

const CAT_ORDER_NUT=['prot','prot_g','hidrat','fat','verd','fruta'];
const CAT_NOM_NUT={prot:'Proteínas magras',prot_g:'Proteínas grasas',hidrat:'Hidratos',fat:'Grasas',verd:'Verduras',fruta:'Frutas'};
const CAT_KEY_NUT={prot:'proteinas_magras',prot_g:'proteinas_grasas',hidrat:'hidratos',fat:'grasas',verd:'verduras',fruta:'frutas'};
const MEAL_ORDER_NUT=['desayuno','comida','cena','snack'];
const MEAL_NOM_NUT={desayuno:'☀️ Desayuno',comida:'🌞 Comida',cena:'🌙 Cena',snack:'🍎 Snack'};

function autoGenerarMeals(c){
  // Generar comidas automáticamente desde MENU ajustando a macros del cliente
  const macros=c.macros||{kcal:2000,p:160,c:200,g:60};
  const numComidas=c.comidas||3;
  const isDeficit=c.obj<c.pesoAct;
  const isSuperavit=!isDeficit;
  // Repartos por comida (igual que el generador Python)
  const repartos={
    2:{'desayuno':0.45,'cena':0.55},
    3:{'desayuno':0.30,'comida':0.40,'cena':0.30},
    4:{'desayuno':0.25,'comida':0.35,'cena':0.25,'snack':0.15},
    5:{'desayuno':0.20,'comida':0.30,'cena':0.25,'snack':0.15,'snack2':0.10},
  };
  const reparto=repartos[numComidas]||repartos[3];
  const mealOrder=['desayuno','comida','cena','snack'];
  const mealNoms={desayuno:'☀️ Desayuno',comida:'🌞 Comida',cena:'🌙 Cena',snack:'🍎 Snack'};
  
  function pickItem(menuCat,targetGrams,unit){
    const items=menuCat||[];
    if(!items.length)return null;
    const it=items[0];
    // Calcular cantidad para alcanzar targetGrams de proteína/hidratos
    let cantidad=it.cantidad||100;
    if(targetGrams>0&&it.p_100>0&&unit==='p')cantidad=Math.round(targetGrams*100/it.p_100/10)*10;
    else if(targetGrams>0&&it.c_100>0&&unit==='c')cantidad=Math.round(targetGrams*100/it.c_100/10)*10;
    cantidad=Math.max(50,Math.min(cantidad,400));
    return{nom:it.nom,cantidad,u:it.u||'g',cat:'prot',
      p100:it.p_100||0,c100:it.c_100||0,g100:it.g_100||0,k100:it.kcal_100||0};
  }

  const meals=[];
  mealOrder.forEach(mKey=>{
    const pct=reparto[mKey];
    if(!pct)return;
    const mP=Math.round(macros.p*pct);
    const mC=Math.round(macros.c*pct);
    const mG=Math.round(macros.g*pct);
    const items=[];
    const md=MENU[mKey]||MENU['comida']||{};
    const isSnack=mKey==='snack';

    // Proteína magra
    const protItem=pickItem(md.proteinas_magras,mP,'p');
    if(protItem){items.push({...protItem,cat:'prot',catNom:'Proteína magra'});}

    if(!isSnack){
      // Hidrato (reducido 20g para dejar espacio a fruta)
      const hidC=Math.max(0,mC-20);
      const hidItem=pickItem(md.hidratos,hidC,'c');
      if(hidItem){items.push({...hidItem,cat:'hidrat',catNom:'Hidrato'});}
      // Verdura siempre
      const verd=(md.verduras||[])[0];
      if(verd)items.push({nom:verd.nom,cantidad:verd.cantidad||200,u:verd.u||'g',
        cat:'verd',catNom:'Verdura',p100:verd.p_100||0,c100:verd.c_100||0,g100:verd.g_100||0,k100:verd.kcal_100||0});
      // Fruta

      // Grasa saludable: solo en superávit o si sobra margen de grasa
      if(isSuperavit&&mG>5){
        const grasaItem=(md.grasas_saludables||[])[0];
        if(grasaItem)items.push({nom:grasaItem.nom,cantidad:grasaItem.cantidad||15,u:grasaItem.u||'g',
          cat:'grasa',catNom:'Grasa saludable',p100:grasaItem.p_100||0,c100:grasaItem.c_100||0,g100:grasaItem.g_100||0,k100:grasaItem.kcal_100||0});
      }
    } else {
      // Snack en déficit: solo fruta + proteína, sin grasas

    }
    meals.push({id:mKey,nom:MEAL_NOMS_MAP[mKey]||mKey,items});
  });
  return meals;
}

function getNutState(c){
  if(NE[c.id]&&NE[c.id].meals)return NE[c.id];
  // If client has alimentos from BD plan, use those
  if(c.alimentos&&Object.keys(c.alimentos).length>0){
    const bdMeals=[];
    // Use all keys from c.alimentos — includes custom meals like snack_pm, snack_am, etc.

    const MEAL_ORDER_BASE=['desayuno','desayuno_extra','snack_am','comida','comida_extra','post_entreno','cena','cena_extra','snack_pm','snack'];
    // Build ordered list: base order first, then any extra keys
    const allKeys=Object.keys(c.alimentos);
    const mealOrder=[...MEAL_ORDER_BASE.filter(k=>allKeys.includes(k)),...allKeys.filter(k=>!MEAL_ORDER_BASE.includes(k))];
    mealOrder.forEach(mKey=>{
      const items=c.alimentos[mKey];
      if(!items||!items.length)return;
      // Need p100,c100,g100,k100 for each item - get from MENU
      const enriched=items.map(it=>{
        // Find nutritional values from MENU
        let p100=0,c100=0,g100=0,k100=0;
        for(const mealKey of Object.keys(MENU)){
          for(const catKey of Object.values(CAT_KEY_NUT)){
            const found=(MENU[mealKey][catKey]||[]).find(m=>(m.nom||m.alimento||'').toLowerCase()===it.nom.toLowerCase());
            if(found){p100=found.p_100||0;c100=found.c_100||0;g100=found.g_100||0;k100=found.kcal_100||0;break;}
          }
          if(k100>0)break;
        }
        return{...it,p100,c100,g100,k100,catNom:CAT_NOM_NUT[it.cat]||it.cat};
      });
      bdMeals.push({id:mKey,nom:MEAL_NOMS_MAP[mKey]||mKey||mKey,items:enriched});
    });
    if(bdMeals.length>0){
      // Add fruta option to desayuno, comida, cena — reduce hidrat by 20g
      ;
      NE[c.id]={meals:bdMeals};
      return NE[c.id];
    }
  }
  
  // No BD alimentos — auto-generate from MENU based on client macros
  const autoMeals=autoGenerarMeals(c);
  NE[c.id]={meals:autoMeals};
  return NE[c.id];
}

function nutCalc(it){
  const r=it.cantidad/100;
  return{p:+(it.p100*r).toFixed(1),c:+(it.c100*r).toFixed(1),
         g:+(it.g100*r).toFixed(1),k:Math.round(it.k100*r)};
}

function nutSnapshot(cliId){
  return JSON.stringify(getNutState(byId(cliId)).meals);
}

// ── RENDER ──
function tNutricion(c){
  const state=getNutState(c);
  let totK=0,totP=0,totC=0,totG=0;
  state.meals.forEach(m=>m.items.forEach(it=>{
    const r=nutCalc(it);totK+=r.k;totP+=r.p;totC+=r.c;totG+=r.g;
  }));
  const diff=Math.round(totK-c.macros.kcal);
  const diffCol=Math.abs(diff)<100?'var(--vd)':Math.abs(diff)<200?'var(--am)':'var(--rj)';
  return`
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">
    <div style="background:var(--az3);border:2px solid var(--az4);border-radius:10px;padding:11px 13px">
      <div style="font-size:9px;font-weight:700;color:var(--az2);text-transform:uppercase;letter-spacing:.7px;margin-bottom:8px">🎯 Objetivo prescrito</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px">
        <div style="text-align:center"><div style="font-size:18px;font-weight:800;color:var(--nr)">${c.macros.kcal}</div><div style="font-size:9.5px;color:var(--t3)">kcal</div></div>
        <div style="text-align:center"><div style="font-size:18px;font-weight:800;color:var(--az2)">${c.macros.p}g</div><div style="font-size:9.5px;color:var(--t3)">prot</div></div>
        <div style="text-align:center"><div style="font-size:18px;font-weight:800;color:var(--vd)">${c.macros.c}g</div><div style="font-size:9.5px;color:var(--t3)">carbs</div></div>
        <div style="text-align:center"><div style="font-size:18px;font-weight:800;color:var(--am)">${c.macros.g}g</div><div style="font-size:9.5px;color:var(--t3)">grasa</div></div>
      </div>
    </div>
    <div style="background:#fff;border:2px solid var(--bor);border-radius:10px;padding:11px 13px">
      <div style="font-size:9px;font-weight:700;color:var(--t3);text-transform:uppercase;letter-spacing:.7px;margin-bottom:8px">📊 Actual <span style="font-weight:400;font-size:9px">· Ctrl+Z deshacer</span></div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px">
        <div style="text-align:center"><div style="font-size:18px;font-weight:800;color:${diffCol}" id="nt-k-${c.id}">${Math.round(totK)}</div><div style="font-size:9.5px;color:var(--t3)">kcal <span id="nt-d-${c.id}" style="color:${diffCol}">(${diff>0?'+':''}${diff})</span></div></div>
        <div style="text-align:center"><div style="font-size:18px;font-weight:800;color:var(--az2)" id="nt-p-${c.id}">${Math.round(totP)}g</div><div style="font-size:9.5px;color:var(--t3)">prot</div></div>
        <div style="text-align:center"><div style="font-size:18px;font-weight:800;color:var(--vd)" id="nt-c-${c.id}">${Math.round(totC)}g</div><div style="font-size:9.5px;color:var(--t3)">carbs</div></div>
        <div style="text-align:center"><div style="font-size:18px;font-weight:800;color:var(--am)" id="nt-g-${c.id}">${Math.round(totG)}g</div><div style="font-size:9.5px;color:var(--t3)">grasa</div></div>
      </div>
    </div>
  </div>
  <div id="nut-meals-${c.id}">${nutMealsHTML(c)}</div>
  <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center">
    <button class="btn bo bs" onclick="nutAddMeal('${c.id}')">+ Comida</button>
    <span style="font-size:11px;color:var(--t3);margin-left:4px">Ctrl+Z deshace cualquier cambio</span>
    <button class="btn bo bs" style="margin-left:auto;color:var(--t3)" onclick="nutReset('${c.id}')">↺ Resetear</button>
  </div>`;
}

function nutMealsHTML(c){
  const state=getNutState(c);
  return state.meals.map((meal,mi)=>nutMealHTML(c.id,meal,mi)).join('');
}

function nutMealHTML(cliId,meal,mi){
  let mK=0,mP=0,mC=0,mG=0;
  meal.items.forEach(it=>{const r=nutCalc(it);mK+=r.k;mP+=r.p;mC+=r.c;mG+=r.g;});
  return`<div class="card" style="margin-bottom:10px">
    <div class="meal-hd">
      <span style="font-weight:700;font-size:13.5px">${meal.nom}</span>
      <div style="display:flex;gap:8px;align-items:center">
        <span id="ms-${cliId}-${mi}" style="font-size:12px;color:var(--t3)">${Math.round(mK)} kcal · P:${Math.round(mP)}g C:${Math.round(mC)}g G:${Math.round(mG)}g</span>
        <button onclick="nutDelMeal('${cliId}',${mi})" class="edel" title="Eliminar comida">✕</button>
      </div>
    </div>
    <div style="overflow-x:auto">
    <table class="nut-tbl"><thead><tr>
      <th style="min-width:160px">Alimento</th>
      <th style="text-align:center;min-width:90px">Cantidad</th>
      <th style="text-align:center;color:var(--az2)">Prot</th>
      <th style="text-align:center;color:var(--vd)">Carbs</th>
      <th style="text-align:center;color:var(--am)">Grasa</th>
      <th style="text-align:center;color:var(--nr)">Kcal</th>
      <th style="width:28px"></th>
    </tr></thead>
    <tbody id="nutb-${cliId}-${mi}">
      ${meal.items.map((it,ii)=>nutItemRow(cliId,mi,ii,it)).join('')}
    </tbody></table></div>
    <div style="padding:8px 14px;border-top:1px solid var(--bor2);display:flex;gap:5px;flex-wrap:wrap">
      ${CAT_ORDER_NUT.map(cat=>`<button class="btn bo bs" style="font-size:11px" onclick="nutShowPicker('${cliId}',${mi},'${cat}')">+ ${CAT_NOM_NUT[cat]}</button>`).join('')}
    </div>
  </div>`;
}

function nutItemRow(cliId,mi,ii,it){
  const r=nutCalc(it);
  return`<tr id="nutr-${cliId}-${mi}-${ii}">
    <td style="font-weight:600;font-size:12.5px">${it.nom}<div style="font-size:10px;color:var(--t3)">${it.catNom}</div></td>
    <td style="text-align:center">
      <div style="display:flex;align-items:center;gap:4px;justify-content:center">
        <input type="number" value="${it.cantidad}" step="5" min="0" class="ni"
          data-cli="${cliId}" data-mi="${mi}" data-ii="${ii}" data-orig="${it.cantidad}"
          oninput="nutLive(this)" onblur="nutSave(this)"
          onkeydown="if(event.key==='-'||event.key==='e')event.preventDefault()">
        <span style="font-size:11px;color:var(--t3)">${it.u}</span>
      </div>
    </td>
    <td style="text-align:center;color:var(--az2);font-weight:600" id="np-${cliId}-${mi}-${ii}">${r.p}g</td>
    <td style="text-align:center;color:var(--vd);font-weight:600" id="nc-${cliId}-${mi}-${ii}">${r.c}g</td>
    <td style="text-align:center;color:var(--am);font-weight:600" id="ng-${cliId}-${mi}-${ii}">${r.g}g</td>
    <td style="text-align:center;color:var(--nr);font-weight:600" id="nk-${cliId}-${mi}-${ii}">${r.k}</td>
    <td><button class="edel" onclick="nutDelItem('${cliId}',${mi},${ii})">✕</button></td>
  </tr>`;
}

// ── PICKER (inline en el panel, sin prompt del navegador) ──
function nutShowPicker(cliId,mi,cat){
  // Get options sorted and deduplicated from MENU
  const opts=[];
  MEAL_ORDER_NUT.forEach(mk=>{
    (MENU[mk]?.[CAT_KEY_NUT[cat]]||[]).forEach(it=>{
      if(!opts.find(o=>o.nom===(it.nom||it.alimento)))
        opts.push({nom:it.nom||it.alimento||'',cantidad:it.cantidad||100,
          p100:it.p_100||0,c100:it.c_100||0,g100:it.g_100||0,k100:it.kcal_100||0,u:it.u||'g'});
    });
  });
  // Show inline picker below the button row
  const pickerId=`nut-picker-${cliId}-${mi}`;
  let el=document.getElementById(pickerId);
  if(el){el.remove();return;} // toggle off
  const card=document.getElementById(`nutb-${cliId}-${mi}`)?.closest('.card');
  if(!card)return;
  const div=document.createElement('div');
  div.id=pickerId;
  div.style.cssText='padding:10px 14px;border-top:1px solid var(--bor2);background:var(--az3)';
  div.innerHTML=`<div style="font-size:11px;font-weight:700;color:var(--az2);margin-bottom:8px">Añadir ${CAT_NOM_NUT[cat]} — elige:</div>
    <div style="display:flex;flex-wrap:wrap;gap:5px">
      ${opts.map((o,oi)=>`<button class="btn bo bs" style="font-size:11px" onclick="nutPickItem('${cliId}',${mi},'${cat}',${oi},'${(o.nom||'').replace(/'/g,"\\'")}',${o.cantidad},${o.p100},${o.c100},${o.g100},${o.k100},'${o.u||'g'}')">${o.nom}</button>`).join('')}
    </div>
    <button class="btn bo bs" style="margin-top:8px;color:var(--t3)" onclick="document.getElementById('${pickerId}').remove()">Cancelar</button>`;
  card.appendChild(div);
}

function nutPickItem(cliId,mi,cat,oi,nom,cantidad,p100,c100,g100,k100,u){
  const state=getNutState(byId(cliId));
  if(!state.meals[mi])return;
  UNDO_NUT.push({cliId,structural:true,snap:nutSnapshot(cliId)});
  if(UNDO_NUT.length>UNDO_MAX)UNDO_NUT.shift();
  // Insert in correct position per CAT_ORDER_NUT
  const catIdx=CAT_ORDER_NUT.indexOf(cat);
  const insertAfter=state.meals[mi].items.reduce((last,it,i)=>{
    return CAT_ORDER_NUT.indexOf(it.cat)<=catIdx?i:last;
  },-1);
  state.meals[mi].items.splice(insertAfter+1,0,
    {cat,catNom:CAT_NOM_NUT[cat],nom,cantidad,p100,c100,g100,k100,u});
  // Close picker
  const pickerId=`nut-picker-${cliId}-${mi}`;
  document.getElementById(pickerId)?.remove();
  nutSaveBD(cliId);
  nutRepaint(cliId);
  toast(nom+' añadido ✓','vd');
}

// ── LIVE UPDATE (DOM only) ──
function nutLive(inp){
  const cliId=inp.dataset.cli,mi=+inp.dataset.mi,ii=+inp.dataset.ii;
  const g=parseFloat(inp.value)||0;
  const state=getNutState(byId(cliId));
  const it=state.meals[mi]?.items[ii];if(!it)return;
  const r=nutCalc({...it,cantidad:g});
  const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
  set(`np-${cliId}-${mi}-${ii}`,r.p+'g');
  set(`nc-${cliId}-${mi}-${ii}`,r.c+'g');
  set(`ng-${cliId}-${mi}-${ii}`,r.g+'g');
  set(`nk-${cliId}-${mi}-${ii}`,r.k);
  nutUpdateTotals(cliId);
}

function nutUpdateTotals(cliId){
  const c=byId(cliId);if(!c)return;
  const state=getNutState(c);
  let totK=0,totP=0,totC=0,totG=0;
  // Use DOM values where available (unsaved live edits)
  state.meals.forEach((meal,mi)=>{
    let mK=0,mP=0,mC=0,mG=0;
    meal.items.forEach((it,ii)=>{
      const inp=document.querySelector(`input[data-cli="${cliId}"][data-mi="${mi}"][data-ii="${ii}"]`);
      const g=inp?parseFloat(inp.value)||0:it.cantidad;
      const r=nutCalc({...it,cantidad:g});
      totK+=r.k;totP+=r.p;totC+=r.c;totG+=r.g;
      mK+=r.k;mP+=r.p;mC+=r.c;mG+=r.g;
    });
    const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
    set(`ms-${cliId}-${mi}`,`${Math.round(mK)} kcal · P:${Math.round(mP)}g C:${Math.round(mC)}g G:${Math.round(mG)}g`);
  });
  const diff=Math.round(totK-c.macros.kcal);
  const diffCol=Math.abs(diff)<100?'var(--vd)':Math.abs(diff)<200?'var(--am)':'var(--rj)';
  const set=(id,v,col)=>{const el=document.getElementById(id);if(el){el.textContent=v;if(col)el.style.color=col;}};
  set(`nt-k-${cliId}`,Math.round(totK),diffCol);
  set(`nt-p-${cliId}`,Math.round(totP)+'g');
  set(`nt-c-${cliId}`,Math.round(totC)+'g');
  set(`nt-g-${cliId}`,Math.round(totG)+'g');
  set(`nt-d-${cliId}`,'('+(diff>0?'+':'')+diff+')',diffCol);
}

// ── SAVE (state + undo, onblur) ──
function nutSave(inp){
  if(!inp.value.trim())return;
  const newVal=parseFloat(inp.value)||0;
  const prev=parseFloat(inp.dataset.orig??newVal);
  if(prev===newVal)return;
  const cliId=inp.dataset.cli,mi=+inp.dataset.mi,ii=+inp.dataset.ii;
  UNDO_NUT.push({cliId,mi,ii,g:prev});
  if(UNDO_NUT.length>UNDO_MAX)UNDO_NUT.shift();
  const state=getNutState(byId(cliId));
  if(state.meals[mi]?.items[ii])state.meals[mi].items[ii].cantidad=newVal;
  inp.dataset.orig=String(newVal);
  nutSaveBD(cliId);
}

// ── UNDO (handles both quantity changes and structural) ──
function nutRedo(){toast('Rehacer nutrición próximamente','');}
function nutUndo(){
  if(!UNDO_NUT.length){toast('Nada más que deshacer en nutrición','');return;}
  const last=UNDO_NUT.pop();
  if(last.structural){
    // Restore full meals snapshot
    const state=getNutState(byId(last.cliId));
    state.meals=JSON.parse(last.snap);
    nutRepaint(last.cliId);
    toast(`↩ Restaurado (${UNDO_NUT.length} más)`,'vd');
    return;
  }
  // Quantity change
  const state=getNutState(byId(last.cliId));
  if(state.meals[last.mi]?.items[last.ii])
    state.meals[last.mi].items[last.ii].cantidad=last.g;
  const inp=document.querySelector(`input[data-cli="${last.cliId}"][data-mi="${last.mi}"][data-ii="${last.ii}"]`);
  if(inp){inp.value=last.g;inp.dataset.orig=String(last.g);nutLive(inp);}
  toast(`↩ Deshecho (${UNDO_NUT.length} más)`,'vd');
}

// ── STRUCTURAL CHANGES ──
function nutSaveBD(cliId){
  if(!API_TOKEN||!cliId)return;
  // Build alimentos from current state
  const ns=getNutState(byId(cliId));
  const alimentos={};
  (ns.meals||[]).forEach(function(m){
    alimentos[m.id]=(m.items||[]).map(function(it){
      return {nom:it.nom,cantidad:it.cantidad,u:it.u||'g',cat:it.cat,
              p100:it.p100||0,c100:it.c100||0,g100:it.g100||0,k100:it.k100||0};
    });
  });
  // Update client object so reload shows correct data
  const c=byId(cliId);
  if(c)c.alimentos=alimentos;
  // Debounce save to BD
  clearTimeout(window['_nutSave_'+cliId]);
  window['_nutSave_'+cliId]=setTimeout(function(){
    apiCall('PATCH','/api/bd/plan-nutricion/'+cliId,{distribucion:JSON.stringify(alimentos)})
      .then(function(){console.log('[Nutri] Guardado OK');})
      .catch(function(e){console.warn('[Nutri] Error guardando:',e.message);});
  },800);
}

function nutDelItem(cliId,mi,ii){
  const state=getNutState(byId(cliId));
  if(!state.meals[mi])return;
  UNDO_NUT.push({cliId,structural:true,snap:nutSnapshot(cliId)});
  if(UNDO_NUT.length>UNDO_MAX)UNDO_NUT.shift();
  state.meals[mi].items.splice(ii,1);
  nutRepaint(cliId);
  nutSaveBD(cliId);
  toast('Eliminado — Ctrl+Z para deshacer','');
}

function nutDelMeal(cliId,mi){
  const state=getNutState(byId(cliId));
  if(!state.meals[mi])return;
  UNDO_NUT.push({cliId,structural:true,snap:nutSnapshot(cliId)});
  if(UNDO_NUT.length>UNDO_MAX)UNDO_NUT.shift();
  state.meals.splice(mi,1);
  nutSaveBD(cliId);
  nutRepaint(cliId);
  toast('Comida eliminada — Ctrl+Z para deshacer','');
}

function nutAddMeal(cliId){
  // Show inline panel instead of browser prompt
  const pickerId='nut-addmeal-picker-'+cliId;
  let el=document.getElementById(pickerId);
  if(el){el.remove();return;}
  const container=document.getElementById('nut-meals-'+cliId);
  if(!container)return;
  const MEAL_TEMPLATES=[
    {id:'desayuno_extra',nom:'☀️ Desayuno extra',tipo:'desayuno',
      desc:'Hidratos + proteína magra + grasa'},
    {id:'snack_am',nom:'🍎 Snack mañana',tipo:'snack',
      desc:'Proteína magra + hidratos (sin grasa)'},
    {id:'snack_pm',nom:'🍎 Snack tarde',tipo:'snack',
      desc:'Proteína magra + hidratos (sin grasa)'},
    {id:'post_entreno',nom:'💪 Post-entreno',tipo:'snack',
      desc:'Proteína magra + hidratos rápidos'},
    {id:'comida_extra',nom:'🌞 Comida extra',tipo:'comida',
      desc:'Hidratos + proteína magra + verdura + grasa'},
    {id:'cena_extra',nom:'🌙 Cena extra',tipo:'cena',
      desc:'Proteína magra + verdura + grasa (sin hidratos o mínimos)'},
    {id:'custom',nom:'✏️ Personalizada',tipo:null,
      desc:'Comida vacía — añade los grupos manualmente'},
  ];
  const div=document.createElement('div');
  div.id=pickerId;
  div.style.cssText='background:var(--az3);border:1.5px solid var(--az4);border-radius:10px;padding:12px 14px;margin-top:8px';
  div.innerHTML=`<div style="font-size:11px;font-weight:700;color:var(--az2);margin-bottom:8px;text-transform:uppercase;letter-spacing:.5px">Añadir comida — elige el tipo:</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
      ${MEAL_TEMPLATES.map(t=>`<button onclick="nutAddMealFromTemplate('${cliId}','${t.id}','${t.nom}','${t.tipo||''}')" 
        style="text-align:left;padding:8px 10px;border:1.5px solid var(--bor);border-radius:7px;background:#fff;cursor:pointer;font-family:inherit;transition:all .15s"
        onmouseover="this.style.borderColor='var(--az2)'" onmouseout="this.style.borderColor='var(--bor)'">
        <div style="font-size:12.5px;font-weight:700">${t.nom}</div>
        <div style="font-size:10.5px;color:var(--t3);margin-top:2px">${t.desc}</div>
      </button>`).join('')}
    </div>
    <button onclick="document.getElementById('${pickerId}').remove()" style="margin-top:8px;width:100%;padding:6px;border:1.5px solid var(--bor);border-radius:7px;background:none;cursor:pointer;font-family:inherit;color:var(--t3);font-size:12px">Cancelar</button>`;
  container.parentElement.insertBefore(div, container.nextSibling);
}

function nutAddMealFromTemplate(cliId,templateId,nom,tipo){
  const state=getNutState(byId(cliId));
  UNDO_NUT.push({cliId,structural:true,snap:nutSnapshot(cliId)});
  if(UNDO_NUT.length>UNDO_MAX)UNDO_NUT.shift();
  // Build items from MENU based on tipo
  let items=[];
  if(tipo&&MENU[tipo]){
    const md=MENU[tipo];
    // Only magras for protein (no grasas proteins), in CAT_ORDER_NUT order
    const CATS_TO_LOAD = tipo==='snack'
      ? ['hidrat','prot'] // snack: no fat by default
      : ['hidrat','prot','verd','fat']; // main meals: hidrat+prot+verd+fat
    CATS_TO_LOAD.forEach(cat=>{
      const arr=md[CAT_KEY_NUT[cat]];
      if(!arr||!arr.length)return;
      const def=arr[0];
      items.push({cat,catNom:CAT_NOM_NUT[cat],
        nom:def.nom||def.alimento||'',cantidad:def.cantidad||100,
        p100:def.p_100||0,c100:def.c_100||0,g100:def.g_100||0,k100:def.kcal_100||0,
        u:def.u||'g'});
    });
  }
  // Use stable ID: templateId, or templateId_2, _3 etc if already exists
  var mealId=templateId;
  var existingIds=state.meals.map(function(m){return m.id;});
  var counter=2;
  while(existingIds.indexOf(mealId)>=0){mealId=templateId+'_'+counter;counter++;}
  state.meals.push({id:mealId,nom,items});
  // Close picker
  document.querySelectorAll('[id^="nut-addmeal-picker-"]').forEach(el=>el.remove());
  nutSaveBD(cliId);
  nutRepaint(cliId);
  toast(nom+' añadida','vd');
}

function nutRepaint(cliId){
  const el=document.getElementById(`nut-meals-${cliId}`);
  const c=byId(cliId);
  if(el&&c){el.innerHTML=nutMealsHTML(c);nutUpdateTotals(cliId);}
}

function nutReset(cliId){
  if(!confirm('¿Resetear toda la nutrición al plan original?'))return;
  delete NE[cliId];
  setTab('nutricion');
  toast('Reseteado al plan original','');
}

// ═══ TAB: ENTRENO — grid semanal + editor ═══
function tEntreno(c){
  // Si estamos editando el bloque pendiente, NO sobrescribir RUT_CLI (ya tiene la clave __pend_)
  if(!window._editandoPendiente){
    // Al cambiar de cliente, posicionar en su semana actual
    if(RUT_CLI!==c.id) RUT_SEM=c.semana||1;
    RUT_CLI=c.id;
  }
  // Si hay bloque pendiente en modo preview, mostrar su rutina
  if(window.RUT_BLOQUE_PENDIENTE&&!window._editandoPendiente){
    return tEntrenoPendiente(c);
  }
  if(ENT_VIEW==='editor'){
    const esPendiente=!!window._editandoPendiente;
    const botonVolver=esPendiente
      ?`<button class="btn bo bs" onclick="salirEditorPendiente('${c.id}')">← Volver a preview</button>`
      :`<button class="btn bo bs" onclick="ENT_VIEW='grid';setTab('entreno')">← Vista semana</button>`;
    const tituloPendiente=esPendiente
      ?`<div style="font-size:11px;background:#f0fdf4;color:#166534;border:1px solid #bbf7d0;border-radius:6px;padding:4px 10px">✏️ Editando bloque pendiente B${c.bloquePendienteNum||((c.bloque||1)+1)}</div>`
      :'';
    return`<div>
      <div style="display:flex;gap:8px;margin-bottom:12px;align-items:center;flex-wrap:wrap">
        ${botonVolver}
        ${!esPendiente?`<button class="btn bo bs" onclick="ENT_VIEW='historial';setTab('entreno')">📊 Historial completo</button>`:''}
        ${!esPendiente?`<button class="btn bo bs" onclick="ENT_VIEW='bloques';setTab('entreno')">📁 Bloques anteriores</button>`:''}
        ${!esPendiente&&c.bloquePendienteFecha?`<button class="btn" style="background:#f0fdf4;color:#166534;border:1px solid #bbf7d0;font-size:11px" onclick="verBloquePendiente('${c.id}')">📦 Ver bloque pendiente</button>`:''}
        ${tituloPendiente}
      </div>
      ${rRutinas()}
    </div>`;
  }
  if(ENT_VIEW==='historial') return tEntrenoHistorial(c);
  if(ENT_VIEW==='bloques') return tBloqueHistorial(c);
  return tEntrenoGrid(c);
}

// Carga datos del bloque pendiente en RUTINAS[pendKey] y devuelve la clave
async function _cargarDatosPendiente(cliId){
  const c=byId(cliId);if(!c)throw new Error('Cliente no encontrado');
  const data=await apiCall('GET','/api/entreno/rutina-pendiente/'+cliId);
  if(!data)throw new Error('NO_PEND');
  c._pendSemanas=data.semanas||13;
  c._pendFecha=data.fecha_inicio||c.bloquePendienteFecha||null;
  const pendKey='__pend_'+cliId;
  RUTINAS[pendKey]={};
  const rutSemanas=data.rutina_semanas||{};
  const rutBase=data.rutina_base||{};
  const semsDisp=Object.keys(rutSemanas).map(Number).filter(n=>n>0);
  if(semsDisp.length>0){
    semsDisp.forEach(function(s){
      RUTINAS[pendKey][s]=JSON.parse(JSON.stringify(rutSemanas[s]||{}));
    });
  } else {
    const sem1={};
    Object.keys(rutBase).forEach(function(di){sem1[parseInt(di)]=JSON.parse(JSON.stringify(rutBase[di]||[]));});
    RUTINAS[pendKey][1]=sem1;
  }
  return pendKey;
}

// Ver bloque pendiente → preview con grid (como el bloque actual)
async function verBloquePendiente(cliId){
  try{
    await _cargarDatosPendiente(cliId);
    // Ir al preview del bloque pendiente (mismo grid que tEntrenoGrid)
    window._editandoPendiente=null;
    RUT_SEM=1;
    ENT_VIEW='grid';
    window.RUT_BLOQUE_PENDIENTE=true;
    setTab('entreno');
  }catch(e){
    if(e.message==='NO_PEND')toast('No hay bloque pendiente','');
    else toast('Error: '+e.message,'rj');
  }
}

// Editar bloque pendiente → editor completo con semanas, copiar, importar
async function editarBloquePendiente(cliId){
  try{
    const pendKey=await _cargarDatosPendiente(cliId);
    window._editandoPendiente=cliId;
    RUT_CLI=pendKey;
    RUT_SEM=1;
    ENT_VIEW='editor';
    window.RUT_BLOQUE_PENDIENTE=true;
    setTab('entreno');
  }catch(e){
    if(e.message==='NO_PEND')toast('No hay bloque pendiente','');
    else toast('Error: '+e.message,'rj');
  }
}

function tEntrenoPendiente(c){
  const fi=c.bloquePendienteFecha?(c.bloquePendienteFecha.split('T')[0].split('-').reverse().join('/')):'?';
  const pendKey='__pend_'+c.id;
  const semTotal=c._pendSemanas||13;
  // Sem selector (sin marcador actual ni revisión)
  const semH=Array.from({length:semTotal},(_,i)=>{
    const s=i+1;
    return`<button class="sem-btn${s===RUT_SEM?' on':''}" onclick="RUT_SEM=${s};setTab('entreno')">S${s}</button>`;
  }).join('');

  // Datos de la semana seleccionada (de RUTINAS[pendKey])
  const semRutData=(RUTINAS[pendKey]||{})[RUT_SEM]||(RUTINAS[pendKey]||{})[String(RUT_SEM)]||null;

  // Si no hay datos cargados aún (aún no se llamó verBloquePendiente con carga completa),
  // usar fallback de RUTINAS_PEND (rutina_base como semana 1)
  let semData=semRutData;
  if(!semData&&RUT_SEM===1){
    const rp=window.RUTINAS_PEND||{};
    semData=rp;
  }

  const trainingDays=DIAS_BASE.map(function(d,di){
    const ejes=(semData&&(semData[di]||semData[String(di)]))||[];
    return{...d,di,rest:ejes.length===0,ejes};
  });
  const trainOnly=trainingDays.filter(d=>!d.rest);
  const restOnly=trainingDays.filter(d=>d.rest);
  const maxEj=Math.max(...trainOnly.map(d=>d.ejes.length),0);

  let grid=`<div class="ent-grid-wrap">
    <table class="ent-grid" style="width:100%">
      <thead><tr>
        <th class="ent-idx">#</th>
        ${trainOnly.map(d=>`<th style="min-width:150px">
          <div>${d.nom}</div>
          <div style="font-size:10px;opacity:.65;font-weight:400">${d.tipo}</div>
        </th>`).join('')}
      </tr></thead>
      <tbody>`;

  for(let ei=0;ei<maxEj;ei++){
    grid+=`<tr>
      <td class="ent-idx" style="text-align:center;font-size:11px;font-weight:700;color:var(--t3);background:var(--bg)">${ei+1}</td>
      ${trainOnly.map(d=>{
        const ej=d.ejes[ei];
        if(!ej)return`<td></td>`;
        const nom=ej.nom||ej.nombre||'—';
        const sets=ej.sets||ej.series||'?';
        const reps=ej.reps||ej.rep||'?';
        const rir=ej.rir!=null?` · RIR${ej.rir}`:'';
        const restLbl=ej.rest?(REST_LABEL[ej.rest]||ej.rest):'';
        const hasUrl=ej.url&&ej.url.trim();
        return`<td class="ent-cell" onclick="editarBloquePendiente('${c.id}')" title="Click para editar">
          <div class="ent-nom">${nom}</div>
          <div class="ent-meta">${sets}×${reps}${rir}${restLbl?' · '+restLbl:''}</div>
          ${hasUrl?`<a href="${ej.url}" target="_blank" onclick="event.stopPropagation()" style="font-size:10px;color:var(--rj);text-decoration:none">▶</a>`:''}
        </td>`;
      }).join('')}
    </tr>`;
  }

  if(maxEj===0)grid+=`<tr><td colspan="${trainOnly.length+1}" style="text-align:center;padding:20px;color:var(--t3);font-style:italic">Sin ejercicios — haz click en "✏️ Editar" para añadir</td></tr>`;
  grid+=`</tbody></table></div>`;

  const restH=restOnly.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
    ${restOnly.map(d=>`<div class="badge bgr">😴 ${d.nom}</div>`).join('')}
  </div>`:'';

  return`<div>
    <div style="display:flex;gap:8px;margin-bottom:12px;align-items:center;flex-wrap:wrap">
      <button class="btn bo bs" onclick="window.RUT_BLOQUE_PENDIENTE=false;RUT_SEM=1;setTab('entreno')">← Bloque actual</button>
      <div style="font-size:12px;background:#f0fdf4;color:#166534;border:1px solid #bbf7d0;border-radius:8px;padding:5px 10px">
        📦 B${c.bloquePendienteNum||((c.bloque||1)+1)} en recámara — se activa el ${fi}
      </div>
    </div>
    <div class="card" style="margin-bottom:10px">
      <div class="ch"><h2>📅 Semanas</h2></div>
      <div class="cb" style="padding:10px 14px"><div class="sem-strip">${semH}</div></div>
    </div>
    ${restH}
    <div class="card">
      <div class="ch">
        <h2>💪 S${RUT_SEM} — Vista completa</h2>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn bo bs" onclick="cpImportPend('${c.id}',${RUT_SEM})">📥 Importar rutina</button>
          <button class="btn bo bs" onclick="cpSemPend('${c.id}',${RUT_SEM})">📋 Copiar semana</button>
          <button class="btn bp bs" onclick="editarBloquePendiente('${c.id}')">✏️ Editar detalle</button>
        </div>
      </div>
      <div class="cb" style="padding:10px 14px">${grid}</div>
    </div>
  </div>`;
}

// Wrappers de copiar/importar para modo pendiente (cargan bloque y abren editor en esa semana)
async function cpImportPend(cliId,sem){
  await editarBloquePendiente(cliId);
  RUT_SEM=sem;
  setTab('entreno');
  setTimeout(function(){cpImport(sem);},100);
}
async function cpSemPend(cliId,sem){
  await editarBloquePendiente(cliId);
  RUT_SEM=sem;
  setTab('entreno');
  setTimeout(function(){cpSem(sem);},100);
}

function editarRutinaPendiente(cliId){
  // Cargar la rutina del bloque pendiente en RUTINAS para poder editarla con el editor normal
  const c=byId(cliId);if(!c)return;
  const rp=window.RUTINAS_PEND||{};
  const pendKey='__pend_'+cliId;
  // Guardar bajo una clave especial para diferenciar del activo
  // Estructurar como semana 1 → dias del objeto rp
  if(!RUTINAS[pendKey])RUTINAS[pendKey]={};
  // rp es rutina_base: objeto {0: [...], 1: [...], ...}
  // Lo metemos como semana 1 para que el editor pueda editarlo
  RUTINAS[pendKey][1]={};
  Object.keys(rp).forEach(function(di){
    RUTINAS[pendKey][1][parseInt(di)]=JSON.parse(JSON.stringify(rp[di]||[]));
  });
  // Marcar que estamos editando el bloque pendiente de este cliente
  window._editandoPendiente=cliId;
  // Cambiar RUT_CLI a la clave pendiente para que el editor opere sobre RUTINAS[pendKey]
  RUT_CLI=pendKey;
  RUT_SEM=1;
  ENT_VIEW='editor';
  setTab('entreno');
}

function salirEditorPendiente(cliId){
  // Restaurar RUT_CLI al id real y limpiar modo pendiente
  RUT_CLI=cliId||window._editandoPendiente;
  window._editandoPendiente=null;
  window.RUT_BLOQUE_PENDIENTE=true; // volver a la vista previa
  ENT_VIEW='grid';
  setTab('entreno');
}

// ═══ HISTORIAL DE BLOQUES (bloques completados) ═══
function tBloqueHistorial(c){
  const cacheKey='_bloqHist_'+c.id;
  // Guardar vista de origen para volver correctamente
  if(!window._histOrigenView) window._histOrigenView=window.RUT_BLOQUE_PENDIENTE?'grid':'editor';
  const volverLabel=window._histOrigenView==='grid'?'← Volver al preview':'← Volver al editor';
  const volverOnclick=window._histOrigenView==='grid'
    ?`window.RUT_BLOQUE_PENDIENTE=true;window._histOrigenView=null;ENT_VIEW='grid';setTab('entreno')`
    :`window._histOrigenView=null;ENT_VIEW='editor';setTab('entreno')`;
  if(!window[cacheKey]){
    // Cargando
    if(API_TOKEN){
      apiCall('GET','/api/entreno/bloques-historial/'+c.id)
        .then(function(bloques){
          window[cacheKey]=bloques||[];
          setTab('entreno');
        }).catch(function(e){
          window[cacheKey]=[];
          toast('Error cargando historial: '+e.message,'rj');
        });
    }
    return`<div>
      <div style="display:flex;gap:8px;margin-bottom:12px">
        <button class="btn bo bs" onclick="${volverOnclick}">${volverLabel}</button>
      </div>
      <div class="card"><div class="cb" style="text-align:center;padding:24px;color:var(--t3)">Cargando bloques anteriores...</div></div>
    </div>`;
  }
  const bloques=window[cacheKey];
  // Ver bloque específico
  if(window._verBloqueHist!=null){
    const bIdx=window._verBloqueHist;
    const b=bloques[bIdx];
    if(b){return renderBloqueHistDetail(c,b,bIdx,bloques.length);}
  }
  // Lista de bloques
  if(!bloques.length){
    return`<div>
      <div style="display:flex;gap:8px;margin-bottom:12px">
        <button class="btn bo bs" onclick="${volverOnclick}">${volverLabel}</button>
      </div>
      <div class="card"><div class="cb" style="text-align:center;padding:24px;color:var(--t3)">Sin bloques completados aún</div></div>
    </div>`;
  }
  let h=`<div>
    <div style="display:flex;gap:8px;margin-bottom:12px;align-items:center">
      <button class="btn bo bs" onclick="${volverOnclick}">${volverLabel}</button>
      <h2 style="margin:0;font-size:15px">📁 Bloques anteriores — ${c.nom.split(' ')[0]}</h2>
    </div>
    <div class="card"><div class="cb" style="padding:12px">`;
  bloques.forEach(function(b,i){
    const fi=b.fecha_inicio?b.fecha_inicio.split('T')[0].split('-').reverse().join('/'):'-';
    const ff=b.fecha_fin?b.fecha_fin.split('T')[0].split('-').reverse().join('/'):'activo';
    const nSems=Object.keys(b.rutina_semanas||{}).length||1;
    h+=`<div onclick="window._verBloqueHist=${i};setTab('entreno')" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--bor2);cursor:pointer;border-radius:8px;transition:background .15s" onmouseover="this.style.background='var(--bg2)'" onmouseout="this.style.background=''">
      <div>
        <span style="font-weight:700;color:var(--az)">B${b.numero_bloque}</span>
        <span style="font-size:12px;color:var(--t2);margin-left:8px">${fi} → ${ff}</span>
        <span style="font-size:11px;color:var(--t3);margin-left:8px">${nSems} semanas guardadas</span>
      </div>
      <span style="color:var(--t3);font-size:16px">›</span>
    </div>`;
  });
  h+=`</div></div></div>`;
  return h;
}

function renderBloqueHistDetail(c,b,bIdx,total){
  const fi=b.fecha_inicio?b.fecha_inicio.split('T')[0].split('-').reverse().join('/'):'-';
  const ff=b.fecha_fin?b.fecha_fin.split('T')[0].split('-').reverse().join('/'):'—';
  const semanas=b.rutina_semanas||{};
  const semsDisp=Object.keys(semanas).map(Number).filter(n=>n>0).sort((a,z)=>a-z);
  const semTotal=b.semanas||semsDisp.length||13;
  if(!window._histBloqSem)window._histBloqSem=1;
  const curSem=window._histBloqSem;
  const semH=Array.from({length:semTotal},function(_,i){
    const s=i+1;
    const tieneDatos=semsDisp.includes(s);
    return`<button class="sem-btn${s===curSem?' on':''}${!tieneDatos?' disabled':''}" style="${!tieneDatos?'opacity:.4;cursor:default':''}" onclick="${tieneDatos?'window._histBloqSem='+s+';setTab(\'entreno\')':''}">S${s}</button>`;
  }).join('');
  const semData=semanas[curSem]||semanas[String(curSem)]||{};
  const DIAS_NOM=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
  let diasH='';
  DIAS_BASE.forEach(function(d,di){
    const ejes=semData[di]||semData[String(di)]||[];
    if(d.rest&&!ejes.length)return;
    diasH+=`<div style="margin-bottom:14px">
      <div style="font-weight:700;font-size:12px;color:var(--az);padding:5px 10px;background:var(--bg2);border-radius:6px 6px 0 0;border-bottom:2px solid var(--az)">${d.nom} · ${d.tipo}</div>`;
    if(!ejes.length){
      diasH+=`<div style="padding:8px 10px;font-size:12px;color:var(--t3)">Descanso</div>`;
    } else {
      ejes.forEach(function(ej,ei){
        const nom=ej.nom||ej.nombre||'—';
        const sets=ej.sets||ej.series||'?';
        const reps=ej.reps||ej.rep||'?';
        const rir=ej.rir!=null?` · RIR${ej.rir}`:'';
        const rest=ej.rest?` · ${ej.rest}`:'';
        diasH+=`<div style="display:flex;align-items:center;gap:10px;padding:6px 10px;border-bottom:1px solid var(--bor2);font-size:12px">
          <span style="font-size:10px;color:var(--t3);min-width:16px">${ei+1}</span>
          <span style="font-weight:600;flex:1">${nom}</span>
          <span style="color:var(--t2)">${sets}×${reps}${rir}${rest}</span>
        </div>`;
      });
    }
    diasH+=`</div>`;
  });
  if(!diasH){diasH=`<div style="padding:16px;color:var(--t3);text-align:center;font-size:12px">Sin datos guardados en S${curSem}</div>`;}
  return`<div>
    <div style="display:flex;gap:8px;margin-bottom:12px;align-items:center;flex-wrap:wrap">
      <button class="btn bo bs" onclick="window._verBloqueHist=null;window._histBloqSem=1;setTab('entreno')">← Bloques anteriores</button>
      <div style="font-size:13px;font-weight:700">📁 B${b.numero_bloque} — ${fi} a ${ff}</div>
      ${bIdx>0?`<button class="btn bo bs" style="margin-left:auto;font-size:11px" onclick="window._verBloqueHist=${bIdx-1};window._histBloqSem=1;setTab('entreno')">Más reciente ›</button>`:''}
      ${bIdx<total-1?`<button class="btn bo bs" style="font-size:11px" onclick="window._verBloqueHist=${bIdx+1};window._histBloqSem=1;setTab('entreno')">‹ Más antiguo</button>`:''}
    </div>
    <div class="card" style="margin-bottom:10px">
      <div class="ch"><h2>📅 Semanas</h2></div>
      <div class="cb" style="padding:10px 14px"><div class="sem-strip">${semH}</div></div>
    </div>
    <div class="card">
      <div class="ch"><h2>S${curSem} · B${b.numero_bloque}</h2></div>
      <div class="cb" style="padding:10px">${diasH}</div>
    </div>
  </div>`;
}

function tEntrenoHistorial(c){
  if(API_TOKEN){
    apiCall('GET','/api/entreno/historial/'+c.id)
      .then(rows=>{
        const el=document.getElementById('hist-body');
        if(!el)return;
        if(!rows||!rows.length){el.innerHTML='<div style="padding:20px;color:var(--t3);text-align:center">Sin registros de entrenamiento aún</div>';return;}
        el.innerHTML=buildHistPorBloques(rows,c);
      }).catch(e=>{
        const el=document.getElementById('hist-body');
        if(el)el.innerHTML='<div style="padding:20px;color:var(--rj)">Error: '+e.message+'</div>';
      });
  }
  return'<div>'+
    '<div style="display:flex;gap:8px;margin-bottom:12px">'+
      '<button class="btn bo bs" onclick="ENT_VIEW=&quot;grid&quot;;setTab(&quot;entreno&quot;)">← Vista semana</button>'+
    '</div>'+
    '<div class="card">'+
      '<div class="ch"><h2>📊 Historial de entrenamiento — '+c.nom.split(' ')[0]+'</h2></div>'+
      '<div class="cb" id="hist-body"><div style="text-align:center;padding:20px;color:var(--t3)">Cargando...</div></div>'+
    '</div>'+
  '</div>';
}

function buildHistPorBloques(rows, c){
  if(!rows||!rows.length)return'<div style="padding:20px;color:var(--t3);text-align:center">Sin registros aún</div>';
  // Agrupar rows por bloque_id
  var bloqueMap={};
  var bloqueInfo={};
  rows.forEach(function(r){
    var bid=r.bloque_id||'sin_bloque';
    if(!bloqueMap[bid])bloqueMap[bid]=[];
    bloqueMap[bid].push(r);
    if(!bloqueInfo[bid]&&r.bloque_id){
      bloqueInfo[bid]={
        numero:r.numero_bloque||'?',
        estado:r.bloque_estado||'',
        inicio:r.bloque_inicio?r.bloque_inicio.split('T')[0]:'',
        semanas:r.bloque_semanas||13
      };
    }
  });
  // Ordenar bloques: activo primero, luego por número desc
  var bids=Object.keys(bloqueMap).sort(function(a,b){
    var ea=bloqueInfo[a]?bloqueInfo[a].estado:'';
    var eb=bloqueInfo[b]?bloqueInfo[b].estado:'';
    if(ea==='activo'&&eb!=='activo')return-1;
    if(eb==='activo'&&ea!=='activo')return 1;
    var na=bloqueInfo[a]?parseInt(bloqueInfo[a].numero)||0:0;
    var nb=bloqueInfo[b]?parseInt(bloqueInfo[b].numero)||0:0;
    return nb-na;
  });
  var html='<div style="padding:14px">';
  bids.forEach(function(bid,bIdx){
    var brows=bloqueMap[bid];
    var info=bloqueInfo[bid]||{numero:'?',estado:'',inicio:'',semanas:13};
    var esActivo=info.estado==='activo';
    var uid='hb_'+bid.replace(/[^a-z0-9]/gi,'_');
    var label='Bloque '+info.numero+(esActivo?' — Actual':'')+(info.inicio?' · desde '+info.inicio:'');
    var badgeColor=esActivo?'var(--vd)':'var(--t3)';
    var abierto=esActivo||(bIdx===0); // activo siempre abierto; si no hay activo, el primero
    html+='<div style="margin-bottom:12px;border:1px solid var(--bor);border-radius:10px;overflow:hidden">';
    // Cabecera acordeón
    html+='<div onclick="(function(){var el=document.getElementById(\''+uid+'\');var ico=document.getElementById(\''+uid+'_ico\');if(el.style.display===\'none\'){el.style.display=\'\';ico.textContent=\'▾\';}else{el.style.display=\'none\';ico.textContent=\'▸\';}})();" style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:var(--bg2);cursor:pointer;user-select:none">';
    html+='<div style="display:flex;align-items:center;gap:10px">';
    html+='<span style="font-weight:700;font-size:13px;color:var(--t1)">'+label+'</span>';
    if(esActivo)html+='<span style="font-size:10px;font-weight:700;color:'+badgeColor+';border:1px solid '+badgeColor+';border-radius:4px;padding:1px 6px">EN CURSO</span>';
    html+='</div>';
    html+='<span id="'+uid+'_ico" style="font-size:14px;color:var(--t3)">'+(abierto?'▾':'▸')+'</span>';
    html+='</div>';
    // Contenido (oculto si no activo)
    html+='<div id="'+uid+'" style="'+(abierto?'':'display:none')+'">';
    html+=buildHistTable(brows,{},info.semanas);
    html+='</div>';
    html+='</div>';
  });
  html+='</div>';
  return html;
}

function buildHistTable(rows,rutinaOrder,semTotal){
  if(!rows||!rows.length)return'<div style="padding:20px;color:var(--t3);text-align:center">Sin registros aún</div>';
  var totalSems=semTotal||13;
  var allSems=Array.from({length:totalSems},function(_,i){return i+1;});
  var byDia={};
  if(rutinaOrder){
    Object.keys(rutinaOrder).forEach(function(dia){
      var rutDia=rutinaOrder[dia]||[];
      if(rutDia.length) byDia[dia]=rutDia.map(function(e){return e.nom;});
    });
  }
  rows.forEach(function(r){
    var dia=r.dia!=null?parseInt(r.dia):0;
    if(!byDia[dia])byDia[dia]=[];
    if(!byDia[dia].find(function(x){return x===r.ejercicio;}))
      byDia[dia].push(r.ejercicio);
  });
  var DIAS_NOM=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
  var html='<div style="padding:14px">';
  html+='<div style="font-size:10px;color:var(--t3);margin-bottom:16px">Kg × reps por serie · — = sin registro</div>';
  Object.keys(byDia).sort(function(a,b){return parseInt(a)-parseInt(b);}).forEach(function(diaStr){
    var dia=parseInt(diaStr);
    var ejsInDia=byDia[diaStr];
    html+='<div style="margin-bottom:24px">';
    html+='<div style="background:var(--az);color:#fff;font-weight:700;font-size:12px;padding:8px 14px;border-radius:8px 8px 0 0;letter-spacing:.3px">'+(DIAS_NOM[dia]||'Día '+dia)+'</div>';
    ejsInDia.forEach(function(ej,ejIdx){
      var ejRows=rows.filter(function(r){return r.ejercicio===ej&&parseInt(r.dia)==dia;});
      var rutEj=rutinaOrder&&rutinaOrder[dia]?rutinaOrder[dia].find(function(e){return e.nom===ej;}):null;
      var maxSeries=ejRows.length?Math.max.apply(null,ejRows.map(function(r){return r.serie;})):(rutEj?rutEj.sets:3);
      var bg=ejIdx%2===0?'#fff':'#f9fafc';
      html+='<div style="border:1px solid var(--bor);border-top:'+(ejIdx===0?'none':'1px solid var(--bor2)')+';background:'+bg+'">';
      html+='<div style="font-weight:600;font-size:12px;color:var(--t1);padding:7px 12px 4px;border-bottom:1px solid var(--bor2)">'+ej+'</div>';
      html+='<div style="overflow-x:auto">';
      html+='<table style="border-collapse:collapse;font-size:11px;width:100%;min-width:'+(allSems.length*56+60)+'px">';
      html+='<thead><tr style="background:#f0f4fa">';
      html+='<th style="padding:5px 8px;text-align:left;color:var(--t3);font-weight:600;font-size:10px;white-space:nowrap;border-right:1px solid var(--bor2);min-width:40px">Serie</th>';
      allSems.forEach(function(s){
        var hasDat=ejRows.some(function(r){return r.semana===s;});
        html+='<th style="padding:5px 6px;text-align:center;font-size:10px;white-space:nowrap;min-width:52px;color:'+(hasDat?'var(--az)':'var(--t3)')+'">S'+s+'</th>';
      });
      html+='</tr></thead><tbody>';
      for(var si=1;si<=maxSeries;si++){
        html+='<tr style="border-top:1px solid var(--bor2)">';
        html+='<td style="padding:5px 8px;color:var(--t3);font-size:10px;font-weight:600;border-right:1px solid var(--bor2);text-align:center">'+si+'</td>';
        allSems.forEach(function(s){
          var reg=ejRows.find(function(r){return r.semana===s&&r.serie===si;});
          if(!reg){
            html+='<td style="padding:5px 6px;text-align:center;color:var(--bor2);font-size:11px">—</td>';
          } else {
            var kg=parseFloat(reg.kg);
            var kgStr=kg===Math.floor(kg)?Math.floor(kg)+'':kg.toFixed(1).replace(/\.0$/,'');
            html+='<td style="padding:5px 6px;text-align:center"><span style="font-weight:700;color:var(--az);font-size:12px">'+kgStr+'</span><span style="color:var(--t3);font-size:9px">×'+reg.reps_reales+'</span></td>';
          }
        });
        html+='</tr>';
      }
      html+='</tbody></table></div></div>';
    });
    html+='</div>';
  });
  html+='</div>';
  return html;
}
function loadHistorialFromBD(cliId){
  apiCall('GET','/api/entreno/historial/'+cliId)
    .then(d=>loadHistorialAPI(d,cliId))
    .catch(e=>toast(e.message,'rj'));
}

function loadHistorialAPI(rows, cliId){
  if(!rows||!rows.length){toast('Sin registros en BD','');return;}
  if(!RUTINAS[cliId])RUTINAS[cliId]={};
  if(!RUTINAS[cliId].__logs)RUTINAS[cliId].__logs={};
  rows.forEach(r=>{
    const logs=RUTINAS[cliId].__logs;
    if(!logs[r.ejercicio])logs[r.ejercicio]={semanas:{}};
    const sem=String(r.semana);
    if(!logs[r.ejercicio].semanas[sem])logs[r.ejercicio].semanas[sem]={series:[]};
    const series=logs[r.ejercicio].semanas[sem].series;
    if(!series[r.serie-1])series[r.serie-1]={kg:String(r.kg),reps:String(r.reps_reales),done:r.completada};
  });
  toast('✅ '+rows.length+' registros cargados','vd');
  setTab('entreno');
}

function editPesoCell(td, cliId, sem, dia) {
  if(td.querySelector('input'))return; // already editing
  var prev = parseFloat(td.textContent) || '';
  td.innerHTML = '<input type="number" step="0.1" value="'+prev+'" style="width:46px;text-align:center;border:1px solid var(--az);border-radius:4px;padding:2px;font-size:11px;font-weight:700" autofocus>';
  var inp = td.querySelector('input');
  inp.focus(); inp.select();
  function save() {
    var v = parseFloat(inp.value);
    if(!isNaN(v) && v > 0 && v !== prev) {
      // Save to BD
      var c = byId(cliId); if(!c)return;
      if(!c.histPesos) c.histPesos = [];
      // Calculate date from inicioBloque + sem + dia
      var fi = c.inicioBloque ? new Date(c.inicioBloque) : new Date();
      var d = new Date(fi);
      d.setDate(d.getDate() + (sem-1)*7 + dia);
      var fecha = d.toISOString().split('T')[0];
      apiCall('POST', '/api/entreno/pesos/admin', {cliente_id: cliId, peso: v, fecha: fecha})
        .then(function(){
          c.histPesos.push({f: fecha, v: v});
          toast('Peso guardado ✓', 'vd');
          setTab('revision');
        }).catch(function(e){ toast('Error: '+e.message, 'rj'); });
    }
    td.textContent = (!isNaN(v) && v > 0) ? v : (prev || '—');
  }
  inp.addEventListener('blur', save);
  inp.addEventListener('keydown', function(e){ if(e.key==='Enter')inp.blur(); if(e.key==='Escape'){td.textContent=prev||'—';} });
}


function tEntrenoGrid(c){
  const rs=revSems(c.tipo),st=c.semTotal;
  const semH=Array.from({length:st},(_,i)=>{
    const s=i+1,isRev=rs.includes(s),isCur=s===c.semana;
    return`<button class="sem-btn${s===RUT_SEM?' on':''}${isRev&&s!==RUT_SEM?' rev':''}${isCur?' cur':''}" onclick="RUT_SEM=${s};setTab('entreno')">S${s}${isRev?'📋':''}${isCur?' 📍':''}</button>`;
  }).join('');
  const bannerPendiente=c.bloquePendienteFecha?`<div style="display:flex;align-items:center;justify-content:space-between;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:8px 12px;margin-bottom:12px;gap:8px">
    <div style="font-size:12px;color:#166534">📦 <strong>B${c.bloquePendienteNum||((c.bloque||1)+1)}</strong> en recámara — se activa el <strong>${c.bloquePendienteFecha.split('T')[0].split('-').reverse().join('/')}</strong></div>
    <button onclick="verBloquePendiente('${c.id}')" style="background:#166534;color:#fff;border:none;border-radius:6px;padding:4px 12px;font-size:11px;cursor:pointer;font-family:inherit;white-space:nowrap">Ver / editar</button>
  </div>`:'';


  // Derive training days from RUTINAS for this specific semana
  // so that different semanas can have different day structures
  const semRutData=RUTINAS[RUT_CLI]?.[RUT_SEM];
  const trainingDays=DIAS_BASE.map((d,di)=>{
    if(semRutData&&semRutData[di]!==undefined){
      // This semana has explicit data for this day
      const ejes=semRutData[di];
      return{...d,di,rest:ejes.length===0,ejes};
    }
    // No explicit data: use client's rutinaDias or DIAS_BASE
    const c=byId(RUT_CLI);
    if(c&&c.rutinaDias&&c.rutinaDias[String(di)]!==undefined){
      const ejes=c.rutinaDias[String(di)];
      return{...d,di,rest:ejes.length===0,ejes:ejes.length===0?[]:getRut(RUT_CLI,RUT_SEM,di)};
    }
    const ejes=d.rest?[]:getRut(RUT_CLI,RUT_SEM,di);
    return{...d,di,ejes};
  });
  const trainOnly=trainingDays.filter(d=>!d.rest);
  const restOnly=trainingDays.filter(d=>d.rest);
  const maxEj=Math.max(...trainOnly.map(d=>d.ejes.length),0);

  let grid=`<div class="ent-grid-wrap">
    <table class="ent-grid" style="width:100%">
      <thead><tr>
        <th class="ent-idx">#</th>
        ${trainOnly.map(d=>`<th style="min-width:150px">
          <div>${d.nom}</div>
          <div style="font-size:10px;opacity:.65;font-weight:400">${d.tipo}</div>
        </th>`).join('')}
      </tr></thead>
      <tbody>`;

  for(let ei=0;ei<maxEj;ei++){
    grid+=`<tr>
      <td class="ent-idx" style="text-align:center;font-size:11px;font-weight:700;color:var(--t3);background:var(--bg)">${ei+1}</td>
      ${trainOnly.map(d=>{
        const ej=d.ejes[ei];
        if(!ej)return`<td></td>`;
        const hasUrl=ej.url&&ej.url.trim();
        return`<td class="ent-cell" onclick="RUT_DIA=${d.di};ENT_VIEW='editor';setTab('entreno')" title="Click para editar ${d.nom}">
          <div class="ent-nom">${ej.nom||'—'}</div>
          <div class="ent-meta">${ej.sets}×${ej.reps} · <span class="ent-rir">RIR${ej.rir}</span> · ${REST_LABEL[ej.rest]||ej.rest+'s'}</div>
          ${hasUrl?`<a href="${ej.url}" target="_blank" onclick="event.stopPropagation()" style="font-size:10px;color:var(--rj);text-decoration:none">▶</a>`:''}
        </td>`;
      }).join('')}
    </tr>`;
  }

  if(maxEj===0)grid+=`<tr><td colspan="${trainOnly.length+1}" style="text-align:center;padding:20px;color:var(--t3);font-style:italic">Sin ejercicios — haz click en "Editar detalle" para añadir</td></tr>`;

  grid+=`</tbody></table></div>`;

  const restH=restOnly.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
    ${restOnly.map(d=>`<div class="badge bgr">😴 ${d.nom}</div>`).join('')}
  </div>`:'';

  return`
  ${bannerPendiente}
  <div class="card" style="margin-bottom:10px">
    <div class="ch"><h2>📅 Semanas</h2></div>
    <div class="cb" style="padding:10px 14px"><div class="sem-strip">${semH}</div></div>
  </div>
  ${restH}
  <div class="card">
    <div class="ch">
      <h2>💪 S${RUT_SEM} — Vista completa</h2>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="btn bo bs" onclick="cpImport(${RUT_SEM})">📥 Importar rutina</button>
        <button class="btn bo bs" onclick="cpSem(${RUT_SEM})">📋 Copiar semana</button>
        <button class="btn bo bs" onclick="ENT_VIEW='historial';setTab('entreno')">📊 Historial</button>
        <button class="btn bp bs" onclick="ENT_VIEW='editor';RUT_DIA=0;setTab('entreno')">✏️ Editar detalle</button>
      </div>
    </div>
    <div class="cb" style="padding:10px 14px">${grid}</div>
  </div>`;
}


function fixCheckinFechas(clienteId){
  if(!confirm('¿Corregir fechas de check-in de este cliente? Se restará 7 días a cada semana_inicio.'))return;
  apiCall('POST','/api/entreno/checkins/'+clienteId+'/fix-semana',{}).then(function(r){
    toast('✅ '+r.fixed+' check-ins corregidos','vd');
    var c=byId(clienteId);
    if(c){c._ciLoaded=false;c.checkIns=null;c.checkIn=null;c.checkInDone=false;}
    window._ciSemanaLoaded=false;
    setTab('checkin');
  }).catch(function(e){toast('Error: '+e.message,'rj');});
}

async function cambiarTipoPlan(cliId, tipoActual){
  const es1a1 = tipoActual==='uno'||tipoActual==='1a1';
  const nuevoTipo = es1a1 ? 'programa' : '1a1';
  const nuevoNom = es1a1 ? 'Programa' : '1:1 Coaching';
  const actualNom = es1a1 ? '1:1 Coaching' : 'Programa';
  if(!confirm(`¿Cambiar a este cliente de "${actualNom}" a "${nuevoNom}"?\n\nEsto actualiza las semanas de revisión automáticamente.`)) return;
  try {
    const nuevasSemanas = nuevoTipo==='programa' ? [4,8,12] : [3,7,11];
    await apiCall('PATCH',`/api/clientes/${cliId}`,{tipo: nuevoTipo, semanas_revision: nuevasSemanas});
    toast('Plan cambiado a '+nuevoNom+' ✓','ok');
    // Actualizar dato local y reabrir ficha
    const c = byId(cliId);
    if(c) c.tipo = nuevoTipo;
    openC(cliId, 'formulario');
  } catch(e) {
    toast('Error: '+e.message,'rj');
  }
}
