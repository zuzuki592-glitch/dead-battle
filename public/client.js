const socket = io();

let roomId = null;
let roomState = null;
let selectedAvatar = '👑';
let selectedRegionId = null;

const urlParams = new URLSearchParams(window.location.search);
const inviteRoom = urlParams.get('room');
if (inviteRoom) {
  roomId = inviteRoom.toUpperCase();
  document.getElementById('create-options').style.display = 'none';
  document.getElementById('join-options').style.display = 'block';
  document.getElementById('join-room-code').textContent = roomId;
}

document.querySelectorAll('.av-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.av-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedAvatar = btn.dataset.av;
  });
});

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

document.getElementById('btn-open-tutorial-start').onclick = () => {
  document.getElementById('modal-tutorial').classList.add('open');
};

document.getElementById('btn-help-game').onclick = () => {
  document.getElementById('modal-tutorial').classList.add('open');
};

document.getElementById('btn-host-panel').onclick = () => {
  document.getElementById('modal-host').classList.add('open');
};

document.getElementById('btn-create-room').onclick = () => {
  const nickname = document.getElementById('input-nick').value.trim() || 'Хост Империи';
  const maxPlayers = document.getElementById('select-size').value;
  const turnMode = document.getElementById('select-mode').value;
  const hostPlays = document.getElementById('check-host-plays').checked;

  socket.emit('create_room', { nickname, avatar: selectedAvatar, maxPlayers, turnMode, hostPlays });
};

document.getElementById('btn-join-room').onclick = () => {
  const nickname = document.getElementById('input-nick').value.trim();
  socket.emit('join_room', { roomId, nickname, avatar: selectedAvatar });
};

socket.on('room_created', (data) => {
  roomId = data.roomId;
  const newUrl = `${window.location.origin}/?room=${roomId}`;
  window.history.replaceState({}, '', newUrl);
});

document.getElementById('btn-copy-link').onclick = () => {
  const link = `${window.location.origin}/?room=${roomId}`;
  navigator.clipboard.writeText(link).then(() => {
    alert('Ссылка скопирована! Отправьте её друзьям:\n' + link);
  });
};

document.getElementById('btn-start-game').onclick = () => {
  socket.emit('start_game', { roomId });
};

document.getElementById('btn-end-turn').onclick = () => {
  socket.emit('end_turn', { roomId });
};
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

document.getElementById('btn-send-chat').onclick = () => {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  const target = document.getElementById('chat-target').value;
  if (!text) return;

  if (target === 'public') {
    socket.emit('send_chat', { roomId, channel: 'public', text });
  } else {
    socket.emit('send_chat', { roomId, channel: 'private', targetId: target, text });
  }
  input.value = '';
};

function convertRes(target, amount) {
  socket.emit('game_action', { roomId, action: 'convert', payload: { target, amount } });
}

function lowerRiot() {
  socket.emit('game_action', { roomId, action: 'lower_riot', payload: {} });
}

function buildInRegion(regionId, buildingType) {
  socket.emit('game_action', { roomId, action: 'build_in_region', payload: { regionId, buildingType } });
}

function recruitUnit(regionId, unitType) {
  socket.emit('game_action', { roomId, action: 'recruit_unit', payload: { regionId, unitType, count: 1 } });
}

function declareWar(targetId, explain) {
  socket.emit('game_action', { roomId, action: 'declare_war', payload: { targetId, explain } });
}

function attackRegion(toRegionId) {
  if (!roomState) return;
  const me = roomState.players[socket.id];
  const myRegs = Object.values(roomState.regions).filter(r => r.ownerCountryId === me.countryId);
  const fromReg = myRegs.find(r => Object.values(r.army || {}).some(q => q > 0)) || myRegs[0];
  if (!fromReg) return alert('У вас нет регионов для атаки!');
  socket.emit('game_action', { roomId, action: 'attack_region', payload: { fromRegionId: fromReg.id, toRegionId } });
}

function launchMissile(toRegionId, missileType) {
  const me = roomState.players[socket.id];
  const mySiloReg = Object.values(roomState.regions).find(r => r.ownerCountryId === me.countryId && (r.buildings?.silos || 0) > 0);
  if (!mySiloReg) return alert('Сначала постройте Ракетную шахту в одном из своих городов!');
  socket.emit('game_action', { roomId, action: 'launch_missile', payload: { fromRegionId: mySiloReg.id, toRegionId, missileType } });
}

function hostCmd(command, extra = {}) {
  socket.emit('host_command', { roomId, command, ...extra });
}

function hostAddRestriction() {
  const targetCountryId = document.getElementById('host-country-select').value;
  const value = document.getElementById('host-restriction-text').value.trim();
  if (!value) return;
  hostCmd('add_restriction', { targetCountryId, value });
  document.getElementById('host-restriction-text').value = '';
}

socket.on('room_state', (state) => {
  roomState = state;
  roomId = state.id;
  const me = state.players[socket.id];
  if (!me) return;

  if (state.status === 'lobby') {
    showScreen('screen-lobby');
    renderLobby(state, me);
  } else {
    showScreen('screen-game');
    renderGame(state, me);
  }
});
function renderLobby(state, me) {
  document.getElementById('lobby-room-id').textContent = state.id;
  document.getElementById('host-lobby-controls').style.display = me.isHost ? 'block' : 'none';

  const mapList = document.getElementById('map-votes-list');
  mapList.innerHTML = '';
  state.availableMaps.forEach(m => {
    const btn = document.createElement('button');
    btn.className = `btn full ${state.selectedMapId === m.id ? 'primary' : 'secondary'}`;
    btn.style.marginBottom = '6px';
    btn.textContent = `${state.selectedMapId === m.id ? '✅ ' : ''}${m.name}`;
    btn.onclick = () => socket.emit('vote_map', { roomId, mapId: m.id });
    mapList.appendChild(btn);
  });

  const pList = document.getElementById('lobby-players-list');
  pList.innerHTML = '';
  Object.values(state.players).forEach(p => {
    const cObj = state.allCountries.find(c => c.id === p.countryId);
    const div = document.createElement('div');
    div.style.padding = '6px 0';
    div.innerHTML = `${p.avatar} <b>${p.nickname}</b> ${p.isHost ? '👑' : ''} — <span class="muted">${p.isSpectator ? 'Наблюдатель' : (cObj ? cObj.name : 'Выбирает страну...')}</span>`;
    pList.appendChild(div);
  });

  const currentMap = state.availableMaps.find(m => m.id === state.selectedMapId) || state.availableMaps[0];
  const cGrid = document.getElementById('lobby-countries-grid');
  cGrid.innerHTML = '';
  currentMap.countries.forEach(cId => {
    const c = state.allCountries.find(x => x.id === cId);
    const holder = Object.values(state.players).find(p => p.countryId === cId);
    const card = document.createElement('div');
    card.className = `country-card ${me.countryId === cId ? 'selected' : ''} ${holder && holder.id !== socket.id ? 'taken' : ''}`;
    card.style.borderLeft = `6px solid ${c.color}`;
    card.innerHTML = `
      <div><b>${c.name}</b></div>
      <div style="font-size:12px; color:#3fb950; margin-top:4px;">➕ ${c.bonusText}</div>
      <div style="font-size:12px; color:#f85149;">➖ ${c.malusText}</div>
      <div style="font-size:11px; color:#8b949e; margin-top:4px;">${holder ? `Занято: ${holder.avatar} ${holder.nickname}` : 'Свободно'}</div>
    `;
    card.onclick = () => {
      if (!holder) socket.emit('select_country', { roomId, countryId: cId });
    };
    cGrid.appendChild(card);
  });
}

function renderGame(state, me) {
  document.getElementById('game-round').textContent = `Круг: ${state.round}`;
  document.getElementById('btn-host-panel').style.display = me.isHost ? 'inline-block' : 'none';

  const currentNation = state.nations[state.currentTurnCountryId];
  const isMyTurn = state.turnMode === 'parallel' || state.currentTurnCountryId === me.countryId;
  const turnBadge = document.getElementById('game-turn-indicator');
  if (state.status === 'finished') {
    turnBadge.textContent = '🏁 ИГРА ОКОНЧЕНА';
  } else if (state.turnMode === 'parallel') {
    turnBadge.textContent = '⚡ Параллельный ход';
  } else {
    turnBadge.textContent = isMyTurn ? '🟢 ВАШ ХОД!' : `⏳ Ходит: ${currentNation ? currentNation.name : '...'}`;
  }

  const myNation = state.nations[me.countryId];
  if (myNation) {
    document.getElementById('res-dk').textContent = myNation.dk;
    document.getElementById('res-vm').textContent = myNation.vm;
    document.getElementById('res-sci').textContent = myNation.sci;
    document.getElementById('res-dip').textContent = myNation.dip;
    document.getElementById('res-riot').textContent = myNation.inRiot ? '🔥 БУНТ!' : `${myNation.riotLevel}/6`;
  } else {
    document.getElementById('my-resources').innerHTML = '<span>👁️ Режим Наблюдателя (Хост)</span>';
  }

  const mapGrid = document.getElementById('world-map-grid');
  mapGrid.innerHTML = '';
  Object.values(state.nations).forEach(nation => {
    const cluster = document.createElement('div');
    cluster.className = 'nation-cluster';
    cluster.style.borderColor = nation.color;

    const nationRegs = Object.values(state.regions).filter(r => r.ownerCountryId === nation.id);
    cluster.innerHTML = `<div class="nation-header"><span>${nation.ownerAvatar} ${nation.name}</span><span class="muted" style="font-size:11px;">${nation.ownerName}</span></div><div class="regions-subgrid" id="regs-${nation.id}"></div>`;
    mapGrid.appendChild(cluster);

    const sub = cluster.querySelector(`#regs-${nation.id}`);
    nationRegs.forEach(reg => {
      const tile = document.createElement('div');
      tile.className = `region-tile ${selectedRegionId === reg.id ? 'active-reg' : ''}`;
      const armyTotal = Object.values(reg.army || {}).reduce((a, b) => a + b, 0);
      tile.innerHTML = `<div><b>${reg.initialCapitalOf ? '⭐ ' : (reg.hasCity ? '🏙️ ' : '')}${reg.name}</b></div><div class="muted" style="font-size:11px;">${reg.hasRiver ? '🌊 Река ' : ''}${reg.fortification ? '🛡️ Укр. ' : ''}⚔️ Войск: ${armyTotal}</div>`;
      tile.onclick = () => {
        selectedRegionId = reg.id;
        renderInspector(state, me, reg);
        renderGame(state, me);
      };
      sub.appendChild(tile);
    });
  });

  if (selectedRegionId && state.regions[selectedRegionId]) {
    renderInspector(state, me, state.regions[selectedRegionId]);
  }

  const chatSelect = document.getElementById('chat-target');
  const prevVal = chatSelect.value;
  chatSelect.innerHTML = '<option value="public">📢 В общий канал</option>';
  Object.values(state.players).forEach(p => {
    if (p.id !== socket.id) {
      const n = state.nations[p.countryId];
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = `✉️ Лично: ${p.avatar} ${p.nickname} ${n ? '(' + n.name + ')' : ''}`;
      chatSelect.appendChild(opt);
    }
  });
  chatSelect.value = prevVal || 'public';

  if (me.isHost) {
    const hSelect = document.getElementById('host-country-select');
    hSelect.innerHTML = '';
    Object.values(state.nations).forEach(n => {
      const opt = document.createElement('option');
      opt.value = n.id;
      opt.textContent = n.name;
      hSelect.appendChild(opt);
    });

    const kickList = document.getElementById('host-players-kick-list');
    kickList.innerHTML = '';
    Object.values(state.players).forEach(p => {
      if (p.id !== socket.id) {
        const row = document.createElement('div');
        row.style.marginTop = '4px';
        row.innerHTML = `${p.avatar} ${p.nickname} <button class="btn small warn" onclick="hostCmd('kick', {targetPlayerId:'${p.id}'})">Кикнуть</button>`;
        kickList.appendChild(row);
      }
    });
  }
}

function renderInspector(state, me, reg) {
  const box = document.getElementById('inspector-content');
  const ownerNation = state.nations[reg.ownerCountryId];
  const myNation = state.nations[me.countryId];
  const isMine = myNation && reg.ownerCountryId === myNation.id;
  const atWar = myNation && ownerNation && myNation.wars.includes(ownerNation.id);

  const warNames = (ownerNation.wars || []).map(wId => state.nations[wId]?.name || wId).join(', ') || 'Нет';
  const armyList = Object.entries(reg.army || {}).filter(([, q]) => q > 0).map(([k, q]) => `${state.unitsDef[k]?.name || k}: ${q}`).join(', ') || 'Нет войск';

  let html = `<div style="border-left:4px solid ${ownerNation.color}; padding-left:8px; margin-bottom:10px;">
    <h4>${ownerNation.ownerAvatar} ${ownerNation.name}</h4>
    <div class="muted">Правитель: <b>${ownerNation.ownerName}</b></div>
    <div class="muted">Войны: <b>${warNames}</b> | Бунт: <b>${ownerNation.riotLevel}/6</b></div>
    <div style="font-size:11px; color:#3fb950;">➕ ${ownerNation.bonusText}</div>
    <div style="font-size:11px; color:#f85149;">➖ ${ownerNation.malusText}</div>
    ${ownerNation.restrictions?.length ? `<div style="font-size:11px; color:#ffd166;">⚠️ Условия хоста: ${ownerNation.restrictions.join('; ')}</div>` : ''}
  </div>
  <hr style="border-color:#30363d; margin:8px 0;" />
  <div><b>Регион:</b> ${reg.name} ${reg.hasCity ? '(Город 🏙️)' : '(Без города)'}</div>
  <div class="muted">Защита: ${reg.hasRiver ? '🌊 Река (-25%) ' : ''}${reg.fortification ? '🛡️ Укрепление (-15%) ' : ''}ПВО: ${reg.pvoCount}</div>
  <div class="muted" style="margin-top:4px;">Гарнизон: ${armyList}</div>`;

  if (isMine) {
    html += `<h5 style="margin-top:10px; color:#f0883e;">🏗️ Строительство (1000 ДК)</h5><div class="action-row">`;
    if (!reg.hasCity) {
      html += `<button class="btn small primary" onclick="buildInRegion('${reg.id}','new_city')">🏙️ Новый город (${myNation.cityBuildCost} ДК)</button>`;
    } else {
      html += `<button class="btn small secondary" onclick="buildInRegion('${reg.id}','factories')">🏭 Завод (+300 ДК)</button>
               <button class="btn small secondary" onclick="buildInRegion('${reg.id}','pvo')">🚀 ПВО</button>
               <button class="btn small secondary" onclick="buildInRegion('${reg.id}','silos')">☢️ Ракетная шахта</button>`;
    }
    html += `<button class="btn small secondary" onclick="buildInRegion('${reg.id}','fortification')">🛡️ Укрепление</button></div>`;

    if (reg.hasCity) {
      html += `<h5 style="margin-top:8px; color:#f0883e;">🪖 Наём войск (за ВМ)</h5><div class="action-row">`;
      Object.entries(state.unitsDef).forEach(([uKey, uVal]) => {
        html += `<button class="btn small secondary" onclick="recruitUnit('${reg.id}','${uKey}')">${uVal.name} (${uVal.costVm} ВМ)</button>`;
      });
      html += `</div>`;
    }
  } else if (myNation) {
    html += `<h5 style="margin-top:10px; color:#ff4d4d;">⚔️ Действия против державы</h5><div class="action-row">`;
    if (!atWar) {
      html += `<button class="btn small warn" onclick="declareWar('${ownerNation.id}', false)">Объявить войну (5 Д, +2 бунт)</button>
               <button class="btn small warn" onclick="declareWar('${ownerNation.id}', true)">Война с поводом (10 Д)</button>`;
    } else {
      html += `<button class="btn small warn" onclick="attackRegion('${reg.id}')">⚔️ Атаковать регион!</button>
               <button class="btn small secondary" onclick="launchMissile('${reg.id}','medium')">🚀 Ракетный удар (1000 ДК)</button>`;
    }
    html += `</div>`;
  }

  box.innerHTML = html;
}

socket.on('news_update', (msg) => {
  const feed = document.getElementById('news-feed');
  const div = document.createElement('div');
  div.className = 'news-item';
  div.innerHTML = `<span class="muted">[${msg.time}]</span> ${msg.text}`;
  feed.appendChild(div);
  feed.scrollTop = feed.scrollHeight;
});

socket.on('private_message', (data) => {
  const feed = document.getElementById('news-feed');
  const div = document.createElement('div');
  div.className = 'news-item';
  div.style.color = '#ffd166';
  div.innerHTML = `✉️ <b>Личное письмо от ${data.fromName}:</b> ${data.text}`;
  feed.appendChild(div);
  feed.scrollTop = feed.scrollHeight;
});

socket.on('private_message_sent', (data) => {
  const feed = document.getElementById('news-feed');
  const div = document.createElement('div');
  div.className = 'news-item';
  div.style.color = '#79c0ff';
  div.innerHTML = `📤 <i>Вы отправили тайное письмо:</i> ${data.text}`;
  feed.appendChild(div);
  feed.scrollTop = feed.scrollHeight;
});

socket.on('error_msg', (text) => alert(text));
socket.on('kicked', () => {
  alert('Хост исключил вас из комнаты.');
  window.location.href = '/';
});
