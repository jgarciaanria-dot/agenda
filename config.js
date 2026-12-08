const CONFIG = {
  sheets: {
    scriptUrl: 'https://script.google.com/macros/s/AKfycbwpuIJaananhVnF3gtUzFw9w57zaOsZC2DdtOwtI2Fi-7oe6ByVmYRuIsO12qPhuu0F/exec',
    sheetId: '1p8NxajPAoxiaQnsomWNo-8P8aL_FwNjBCWT8YXz1G7c'
  },
  negocio: {
    nombre: 'Vicelly Sánchez Studio Hair & Beauty',
    whatsapp: '50765224575',
    email: 'vicellysanchezstudio@gmail.com',
    instagram: 'vivellysanchezstudio',
    horario: 'Lun – Vie · 9AM – 5PM  |  Sáb · 9AM – 3PM  |  Dom de diciembre · 10AM – 3PM',
    ubicacion: 'Obarrio · Salón Plaza · Suite 113'
  },
  citas: {
    duracionTimer: 300,
    cancelacionHoras: 24,
    intervaloMin: 30,
    // Horario por día de la semana (0=Dom … 6=Sáb). null = cerrado.
    horarioSemanal: {
      0: null,
      1: ['9:00', '17:00'],
      2: ['9:00', '17:00'],
      3: ['9:00', '17:00'],
      4: ['9:00', '17:00'],
      5: ['9:00', '17:00'],
      6: ['9:00', '15:00']
    },
    // Excepciones por mes (1=Ene … 12=Dic), pisan el horario semanal.
    horarioPorMes: {
      12: { 0: ['10:00', '15:00'] } // Domingos de diciembre
    }
  }
};

// Devuelve [apertura, cierre] del día, o null si está cerrado.
function horarioDelDia(y, m, d) {
  const dt = new Date(y, m, d);
  const dow = dt.getDay();
  const mes = CONFIG.citas.horarioPorMes && CONFIG.citas.horarioPorMes[m + 1];
  if (mes && Object.prototype.hasOwnProperty.call(mes, dow)) return mes[dow];
  return CONFIG.citas.horarioSemanal[dow] || null;
}

// Lista de horas 'H:MM' entre apertura (incl.) y cierre (excl.).
function horasDelDia(y, m, d) {
  const r = horarioDelDia(y, m, d);
  if (!r) return [];
  const aMin = t => { const [h, mm] = t.split(':').map(Number); return h * 60 + mm; };
  const out = [];
  for (let t = aMin(r[0]); t < aMin(r[1]); t += CONFIG.citas.intervaloMin) {
    out.push(Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'));
  }
  return out;
}
