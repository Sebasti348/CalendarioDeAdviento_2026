// =========================================================
// CONFIGURACIÓN DE SORPRESAS POR DEFECTO (Días 1 al 31)
// Si subís la web a GitHub Pages, podés guardar tus fotos/videos
// en una carpeta "media/" y poner la ruta en mediaUrl.
// =========================================================
const DEFAULT_CONTENT = {
  1:  { message: "Día 1: Arranca diciembre y este calendario hecho especialmente para vos ❤️", mediaUrl: "media/dia1.jpg", mediaType: "image" },
  2:  { message: "Día 2: Vale por un desayuno o merienda donde vos elijas ☕🥐", mediaUrl: "", mediaType: "" },
  3:  { message: "Día 3: Una foto de uno de nuestros mejores momentos juntos 📸", mediaUrl: "", mediaType: "" },
  4:  { message: "Día 4: Hoy elegís vos la película o serie sin discusiones 🎬", mediaUrl: "", mediaType: "" },
  5:  { message: "Día 5: Vale por un masaje de 20 minutos sin quejas 💆‍♀️", mediaUrl: "", mediaType: "" },
  6:  { message: "Día 6: Primera sorpresa grande de la semana ✨", mediaUrl: "", mediaType: "" },
  7:  { message: "Día 7: Escuchá este tema o mirá este video que me hace acordar a vos 🎶", mediaUrl: "", mediaType: "" },
  8:  { message: "Día 8: Vale por un antojo dulce a elección 🍫🍨", mediaUrl: "", mediaType: "" },
  9:  { message: "Día 9: Gracias por bancarme siempre en todo 💛", mediaUrl: "", mediaType: "" },
  10: { message: "Día 10: ¡Hoy se desbloqueó esta caja! Mirá lo que hay adentro 🎁", mediaUrl: "", mediaType: "" },
  11: { message: "Día 11: Vale por una cena casera hecha por mí 🍝", mediaUrl: "", mediaType: "" },
  12: { message: "Día 12: Un recuerdo desbloqueado de nosotros ✨", mediaUrl: "", mediaType: "" },
  13: { message: "Día 13: Vale por una salida a tomar algo fresco 🥤", mediaUrl: "", mediaType: "" },
  14: { message: "Día 14: Ya pasamos la mitad de camino a Navidad 🎄", mediaUrl: "", mediaType: "" },
  15: { message: "Día 15: Sorpresa multimedia con audio 🔊", mediaUrl: "", mediaType: "" },
  16: { message: "Día 16: Vale por un paseo juntos a donde quieras 🚶‍♂️🚶‍♀️", mediaUrl: "", mediaType: "" },
  17: { message: "Día 17: Un pequeño recordatorio de lo mucho que te quiero ❤️", mediaUrl: "", mediaType: "" },
  18: { message: "Día 18: Caja especial de mitad de mes 🌟", mediaUrl: "", mediaType: "" },
  19: { message: "Día 19: Vale por maratón de pelis con pochoclos 🍿", mediaUrl: "", mediaType: "" },
  20: { message: "Día 20: Faltan solo 4 días para Nochebuena 🎅", mediaUrl: "", mediaType: "" },
  21: { message: "Día 21: Pista #1 para tu regalo del 24... 🔍", mediaUrl: "", mediaType: "" },
  22: { message: "Día 22: Pista #2 para tu regalo del 24... 🎁", mediaUrl: "", mediaType: "" },
  23: { message: "Día 23: ¡Mañana es Nochebuena! Preparate ✨", mediaUrl: "", mediaType: "" },
  24: { message: "Día 24: ¡Feliz Nochebuena! Esta es tu sorpresa especial de Navidad 🎄❤️", mediaUrl: "", mediaType: "" },
  25: { message: "Día 25: ¡Feliz Navidad! Por muchos más diciembres juntos 🥂✨", mediaUrl: "", mediaType: "" },
  26: { message: "Día 26: Vale por un día de relax total 🛋️", mediaUrl: "", mediaType: "" },
  27: { message: "Día 27: Uno de mis videos favoritos tuyos 🎥", mediaUrl: "", mediaType: "" },
  28: { message: "Día 28: Vale por un helado o café juntos 🍦", mediaUrl: "", mediaType: "" },
  29: { message: "Día 29: Ya casi despedimos el año ✨", mediaUrl: "", mediaType: "" },
  30: { message: "Día 30: Gracias por hacer de este año algo increíble 💛", mediaUrl: "", mediaType: "" },
  31: { message: "Día 31: ¡Feliz Año Nuevo! Por todo lo que se viene juntos 🎆🥂", mediaUrl: "", mediaType: "" }
};

// Distribución de tamaños variados para los 31 cuadros
const CARD_SIZES = {
  1: 'size-wide', 6: 'size-lg', 10: 'size-wide', 14: 'size-tall',
  18: 'size-lg', 21: 'size-wide', 24: 'size-lg', 25: 'size-lg',
  28: 'size-tall', 31: 'size-lg'
};

const CARD_THEMES = ['theme-crimson', 'theme-emerald', 'theme-navy', 'theme-plum'];

// =========================================================
// NUBE: FIRESTORE + CLOUDINARY (activo si Firebase está configurado)
// =========================================================
const CloudSync = {
  enabled: false,
  uid: null,

  async init() {
    if (!firebaseConfigured || !window.firebaseAuth || !window.firebaseDb) return false;
    try {
      const { signInWithEmailAndPassword } = window.firebaseFns;
      const cred = await signInWithEmailAndPassword(window.firebaseAuth, FIREBASE_TEST_EMAIL, FIREBASE_TEST_PASSWORD);
      this.uid = cred.user.uid;
      this.enabled = true;
      console.log('☁️ Sesión iniciada:', cred.user.email);
      return true;
    } catch (e) {
      console.error('❌ Firebase no disponible, usando almacenamiento local:', e.message);
      return false;
    }
  },

  docRef() {
    const { doc } = window.firebaseFns;
    return doc(window.firebaseDb, 'adviento', this.uid);
  },

  async load() {
    const { getDoc } = window.firebaseFns;
    const snap = await getDoc(this.docRef());
    return snap.exists() ? snap.data() : null;
  },

  async saveDay(day, record) {
    const { setDoc } = window.firebaseFns;
    await setDoc(this.docRef(), { days: { [day]: record } }, { merge: true });
  },

  async saveOpenedDays(days) {
    const { setDoc } = window.firebaseFns;
    await setDoc(this.docRef(), { openedDays: days }, { merge: true });
  },

  async uploadFile(file) {
    if (!CLOUDINARY_CLOUD_NAME || CLOUDINARY_CLOUD_NAME === 'TU_CLOUD_NAME' ||
        !CLOUDINARY_UPLOAD_PRESET || CLOUDINARY_UPLOAD_PRESET === 'TU_PRESET') {
      throw new Error('Configura CLOUDINARY_CLOUD_NAME y CLOUDINARY_UPLOAD_PRESET en firebase-config.js');
    }
    const isVideo = file.type.startsWith('video/');
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    formData.append('folder', 'adviento');
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${isVideo ? 'video' : 'image'}/upload`,
      { method: 'POST', body: formData }
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || 'Error de Cloudinary');
    return { url: data.secure_url, type: isVideo ? 'video' : 'image' };
  }
};

// =========================================================
// BASE DE DATOS LOCAL (IndexedDB) PARA GUARDAR FOTOS Y VIDEOS PESADOS
// =========================================================
const CalendarDB = {
  dbName: 'AdvientoMediaDB',
  storeName: 'surprises',
  open() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.dbName, 1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore(this.storeName, { keyPath: 'day' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  },
  async getAll() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.storeName, 'readonly');
      const req = tx.objectStore(this.storeName).getAll();
      req.onsuccess = () => {
        const map = {};
        req.result.forEach(item => { map[item.day] = item; });
        resolve(map);
      };
      req.onerror = () => reject(req.error);
    });
  },
  async save(data) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.storeName, 'readwrite');
      tx.objectStore(this.storeName).put(data);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }
};

// =========================================================
// ESTADO Y LÓGICA DE FECHAS
// =========================================================
const now = new Date();
const isDecember = now.getMonth() === 11; // 11 = Diciembre en JS
const currentDay = isDecember ? now.getDate() : 0;

let openedDays = JSON.parse(localStorage.getItem('adviento_opened_days') || '[]');
let savedMediaMap = {};
let activeDay = null;
let pendingFile = null;
let editMode = true;
const activeObjectUrls = [];

// Elementos DOM
const calendarGrid = document.getElementById('calendarGrid');
const dateBadge = document.getElementById('dateBadge');
const toggleEditBtn = document.getElementById('toggleEditBtn');
const surpriseModal = document.getElementById('surpriseModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalDayPill = document.getElementById('modalDayPill');
const modalTitle = document.getElementById('modalTitle');
const modalImage = document.getElementById('modalImage');
const modalVideo = document.getElementById('modalVideo');
const mediaPlaceholder = document.getElementById('mediaPlaceholder');
const modalMessage = document.getElementById('modalMessage');
const editorPanel = document.getElementById('editorPanel');
const mediaInput = document.getElementById('mediaInput');
const fileLabelText = document.getElementById('fileLabelText');
const messageInput = document.getElementById('messageInput');
const clearMediaBtn = document.getElementById('clearMediaBtn');
const toast = document.getElementById('toast');

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

function createSnow() {
  const container = document.getElementById('snowContainer');
  for (let i = 0; i < 28; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = '❄';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${8 + Math.random() * 12}px`;
    flake.style.animationDuration = `${7 + Math.random() * 10}s`;
    flake.style.animationDelay = `${Math.random() * 5}s`;
    container.appendChild(flake);
  }
}

function getDayData(day) {
  const custom = savedMediaMap[day];
  const base = DEFAULT_CONTENT[day] || { message: `Sorpresa del ${day} de diciembre`, mediaUrl: '', mediaType: '' };

  if (custom) {
    let url = base.mediaUrl;
    let type = base.mediaType;
    if (custom.mediaUrl) {
      url = custom.mediaUrl;
      type = custom.mediaType || '';
    } else if (custom.blob) {
      url = URL.createObjectURL(custom.blob);
      activeObjectUrls.push(url);
      type = custom.mediaType;
    } else if (custom.cleared) {
      url = '';
      type = '';
    }
    return {
      message: custom.message !== undefined ? custom.message : base.message,
      mediaUrl: url,
      mediaType: type
    };
  }
  return base;
}

function renderCalendar() {
  // Limpiar URLs anteriores
  while (activeObjectUrls.length) URL.revokeObjectURL(activeObjectUrls.pop());

  if (isDecember) {
    dateBadge.textContent = `📅 Hoy es ${currentDay} de diciembre • Días 1 al ${currentDay} disponibles`;
  } else {
    dateBadge.textContent = `📅 Esperando diciembre (Las tarjetas se abren del 1 al 31 de dic.)`;
  }

  calendarGrid.innerHTML = '';

  for (let day = 1; day <= 31; day++) {
    const isUnlocked = isDecember && day <= currentDay;
    const isToday = isDecember && day === currentDay;
    const isOpened = isUnlocked && openedDays.includes(day);
    const data = getDayData(day);

    const card = document.createElement('article');
    const sizeClass = CARD_SIZES[day] || 'size-sm';
    const themeClass = CARD_THEMES[(day - 1) % CARD_THEMES.length];

    card.className = `gift-card ${sizeClass} ${themeClass} ${isUnlocked ? 'unlocked' : 'locked'} ${isToday ? 'today' : ''} ${isOpened ? 'opened' : ''}`;
    card.dataset.day = day;

    // Vista previa interior (debajo del envoltorio)
    let insideMediaHTML = '';
    if (data.mediaUrl && data.mediaType === 'image') {
      insideMediaHTML = `<img src="${data.mediaUrl}" alt="Día ${day}" />`;
    } else if (data.mediaUrl && data.mediaType === 'video') {
      insideMediaHTML = `<video src="${data.mediaUrl}" muted preload="metadata"></video>`;
    }

    card.innerHTML = `
      <div class="gift-inside">
        ${insideMediaHTML}
        <div class="gift-inside-overlay">
          <span class="gift-inside-day">${day} Dic</span>
          <span class="gift-inside-status">${data.mediaUrl ? (data.mediaType === 'video' ? '🎬 Video listo' : '🖼️ Foto lista') : '✨ Abierto'}</span>
        </div>
      </div>

      <div class="wrapper-layer">
        <div class="wrapper-half left"></div>
        <div class="wrapper-half right"></div>
      </div>
      <div class="ribbon-v"></div>
      <div class="ribbon-h"></div>
      <div class="day-seal">${day}</div>
      ${!isUnlocked ? `<span class="lock-badge">🔒</span>` : ''}
      ${isUnlocked && data.mediaUrl ? `<span class="media-badge">${data.mediaType === 'video' ? '🎬' : '📷'}</span>` : ''}
    `;

    card.addEventListener('click', () => handleCardClick(day, card, isUnlocked));
    calendarGrid.appendChild(card);
  }
}

function handleCardClick(day, cardElement, isUnlocked) {
  if (!isUnlocked) {
    cardElement.classList.remove('shake');
    void cardElement.offsetWidth; // Reinicia animación
    cardElement.classList.add('shake');
    showToast(`🔒 ¡Todavía no! Esta caja se desbloquea el ${day} de diciembre.`);
    return;
  }

  const wasAlreadyOpened = openedDays.includes(day);

  if (!wasAlreadyOpened) {
    openedDays.push(day);
    localStorage.setItem('adviento_opened_days', JSON.stringify(openedDays));
    if (CloudSync.enabled) CloudSync.saveOpenedDays(openedDays).catch(() => {});
    cardElement.classList.add('opened');
    // Esperar a que se abra el envoltorio antes de mostrar el modal
    setTimeout(() => openSurpriseModal(day), 520);
  } else {
    openSurpriseModal(day);
  }
}

function openSurpriseModal(day) {
  activeDay = day;
  pendingFile = null;
  mediaInput.value = '';
  fileLabelText.textContent = 'Subir imagen o video (con audio)';

  const data = getDayData(day);
  modalDayPill.textContent = `${day} de Diciembre`;
  modalTitle.textContent = day === 24 ? '¡Feliz Nochebuena! 🎄' : day === 31 ? '¡Feliz Año Nuevo! 🎆' : `Sorpresa del Día ${day}`;
  modalMessage.textContent = data.message;
  messageInput.value = data.message;

  // Resetear reproductores
  modalVideo.pause();
  modalVideo.removeAttribute('src');
  modalImage.classList.add('hidden');
  modalVideo.classList.add('hidden');
  mediaPlaceholder.classList.add('hidden');

  if (data.mediaUrl && data.mediaType === 'image') {
    modalImage.src = data.mediaUrl;
    modalImage.classList.remove('hidden');
  } else if (data.mediaUrl && data.mediaType === 'video') {
    modalVideo.src = data.mediaUrl;
    modalVideo.muted = false; // Asegura audio activo
    modalVideo.volume = 1.0;
    modalVideo.classList.remove('hidden');
    modalVideo.play().catch(() => {
      // Si el navegador requiere play manual, los controles ya están visibles
    });
  } else {
    mediaPlaceholder.classList.remove('hidden');
  }

  editorPanel.classList.toggle('hidden', !editMode);
  surpriseModal.classList.add('active');
  surpriseModal.setAttribute('aria-hidden', 'false');
}

function closeSurpriseModal() {
  modalVideo.pause();
  surpriseModal.classList.remove('active');
  surpriseModal.setAttribute('aria-hidden', 'true');
  activeDay = null;
}

// Eventos del modal y subida de archivos
closeModalBtn.addEventListener('click', closeSurpriseModal);
surpriseModal.addEventListener('click', (e) => {
  if (e.target === surpriseModal) closeSurpriseModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && surpriseModal.classList.contains('active')) {
    closeSurpriseModal();
  }
});

mediaInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  pendingFile = file;
  fileLabelText.textContent = `Seleccionado: ${file.name}`;

  // Previsualización inmediata
  const tempUrl = URL.createObjectURL(file);
  activeObjectUrls.push(tempUrl);
  mediaPlaceholder.classList.add('hidden');
  modalVideo.pause();

  if (file.type.startsWith('video/')) {
    modalImage.classList.add('hidden');
    modalVideo.src = tempUrl;
    modalVideo.muted = false;
    modalVideo.classList.remove('hidden');
    modalVideo.play().catch(() => {});
  } else {
    modalVideo.classList.add('hidden');
    modalImage.src = tempUrl;
    modalImage.classList.remove('hidden');
  }
});

editorPanel.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!activeDay) return;

  const existing = savedMediaMap[activeDay] || {};
  let mediaUrl = existing.mediaUrl || '';
  let mediaType = existing.mediaType || '';
  let blob = existing.blob || null;

  if (pendingFile) {
    if (CloudSync.enabled) {
      try {
        showToast('⏳ Subiendo archivo a la nube...');
        const uploaded = await CloudSync.uploadFile(pendingFile);
        mediaUrl = uploaded.url;
        mediaType = uploaded.type;
        blob = null;
      } catch (err) {
        console.error('❌ Error subiendo a Cloudinary:', err);
        alert('Error al subir el archivo: ' + err.message);
        return;
      }
    } else {
      blob = pendingFile;
      mediaUrl = '';
      mediaType = pendingFile.type.startsWith('video/') ? 'video' : 'image';
    }
  }

  const record = {
    day: activeDay,
    message: messageInput.value.trim(),
    mediaUrl,
    mediaType,
    blob,
    cleared: false
  };

  if (CloudSync.enabled) {
    record.blob = null; // Firestore no soporta Blob
    await CloudSync.saveDay(activeDay, record);
  } else {
    await CalendarDB.save(record);
  }
  savedMediaMap[activeDay] = record;

  renderCalendar();
  openSurpriseModal(activeDay);
  showToast(`✅ ¡Sorpresa del día ${activeDay} guardada!`);
});

clearMediaBtn.addEventListener('click', async () => {
  if (!activeDay) return;
  const record = {
    day: activeDay,
    message: messageInput.value.trim(),
    mediaUrl: '',
    mediaType: '',
    blob: null,
    cleared: true
  };
  if (CloudSync.enabled) {
    await CloudSync.saveDay(activeDay, record);
  } else {
    await CalendarDB.save(record);
  }
  savedMediaMap[activeDay] = record;
  pendingFile = null;

  renderCalendar();
  openSurpriseModal(activeDay);
  showToast(`🗑️ Archivo quitado del día ${activeDay}`);
});

toggleEditBtn.addEventListener('click', () => {
  editMode = !editMode;
  toggleEditBtn.textContent = editMode ? '✏️ Modo Edición: Activado' : '👁️ Vista Regalo (Edición Oculta)';
  if (activeDay) {
    editorPanel.classList.toggle('hidden', !editMode);
  }
});

// Inicialización
(async function init() {
  createSnow();
  const cloudOk = await CloudSync.init();
  if (cloudOk) {
    try {
      const data = await CloudSync.load();
      if (data && data.days) savedMediaMap = data.days;
      if (data && Array.isArray(data.openedDays)) {
        openedDays = data.openedDays;
        localStorage.setItem('adviento_opened_days', JSON.stringify(openedDays));
      }
      console.log('☁️ Datos cargados de Firestore');
    } catch (e) {
      console.error('❌ Error leyendo Firestore:', e.message);
    }
  } else {
    savedMediaMap = await CalendarDB.getAll();
  }
  renderCalendar();
})();