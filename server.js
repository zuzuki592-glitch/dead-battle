const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

const COUNTRIES = [
  { id: 'hizervia', name: 'Пепельная Конфедерация', color: '#6c757d', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 200, dipCost: 100, warCost: 2000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, bonusText: 'Дешёвая дипломатия (100 ДК = 1 Д)', malusText: 'Потеря 2000 ДК за ход в войне' },
  { id: 'falgots', name: 'Аметистовый Легион', color: '#8338ec', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 100, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: false, slots: 10, cityBuildCost: 8000, bonusText: 'Дешёвая военная мощь (100 ДК = 1 ВМ)', malusText: 'Запрещено вступать в союзы' },
  { id: 'devasi', name: 'Лазурная Талассократия', color: '#0077b6', startDk: 6000, cityInc: 2000, factoryInc: 200, sciCost: 200, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, bonusText: 'Города приносят 2000 ДК/ход', malusText: 'Заводы приносят 200 ДК/ход' },
  { id: 'ivild', name: 'Обсидиановая Орда', color: '#343a40', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 200, dipCost: 200, warCost: 0, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, nukeStepCost: 10000, bonusText: 'Не теряет ДК пассивно в войне', malusText: 'Этапы ядерки стоят 10 000 ДК' },
  { id: 'riforia', name: 'Золотой Синдикат', color: '#d4a373', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 2, canAlly: true, slots: 10, cityBuildCost: 8000, fastMove: true, bonusText: 'Переброска войск в 2 раза быстрее', malusText: 'Бунт растёт на 2 планки за ход' },
  { id: 'kvincia', name: 'Терракотовая Империя', color: '#bc6c25', startDk: 4000, cityInc: 1000, factoryInc: 400, sciCost: 200, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, bonusText: 'Заводы приносят 400 ДК/ход', malusText: 'Доход городов снижен до 1000 ДК' },
  { id: 'amnestis', name: 'Янтарный Архипелаг', color: '#fb8500', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 300, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, bonusText: 'Морской бонус к торговле и флоту', malusText: 'Наука дороже (300 ДК = 1 Н)' },
  { id: 'enistomia', name: 'Изумрудный Протекторат', color: '#2a9d8f', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 0, canAlly: true, slots: 10, cityBuildCost: 8000, bonusText: 'Бунт не растёт пассивно', malusText: 'Прибыль от торговли снижена вдвое' },
  { id: 'cestilia', name: 'Алый Доминион', color: '#d90429', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 200, dipCost: 300, warCost: 1000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, freeWar: true, bonusText: 'Объявление войны бесплатно и без бунта', malusText: 'Дипломатия дороже (300 ДК = 1 Д)' },
  { id: 'miyandia', name: 'Солнечный Гегемонат', color: '#e9c46a', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 100, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, bonusText: 'Дешёвая наука (100 ДК = 1 Н)', malusText: 'Нельзя разрывать договоры' },
  { id: 'overgelb', name: 'Багряный Торговый Союз', color: '#9b2226', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 300, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, bonusText: 'Двойная прибыль от сделок', malusText: 'Военная мощь дороже (300 ДК = 1 ВМ)' },
  { id: 'andekor', name: 'Белоснежная Цитадель', color: '#adb5bd', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: true, slots: 20, cityBuildCost: 13000, bonusText: 'В городах 20 ячеек застройки', malusText: 'Новый город стоит 13 000 ДК' }
];

const UNITS = {
  rifle: { name: 'Стрелки', costVm: 1, atk: 1, def: 2, armor: 0, pierce: 0 },
  mg: { name: 'Пулемётчики', costVm: 1, atk: 1, def: 3, armor: 0, pierce: 0 },
  rpg: { name: 'Отряд РПГ', costVm: 1, atk: 1, def: 1, armor: 0, pierce: 2 },
  tank: { name: 'Танки ОБТ', costVm: 3, atk: 3, def: 3, armor: 3, pierce: 2 },
  mech: { name: 'Мотопехота', costVm: 2, atk: 2, def: 2, armor: 1, pierce: 1 },
  atgm: { name: 'Отряд ПТРК', costVm: 2, atk: 1, def: 1, armor: 1, pierce: 10 },
  heli: { name: 'Вертолёты', costVm: 1, atk: 3, def: 3, armor: 0, pierce: 0 },
  fighter: { name: 'Истребители', costVm: 2, atk: 3, def: 3, armor: 0, pierce: 0 },
  attacker: { name: 'Штурмовики', costVm: 2, atk: 4, def: 4, armor: 0, pierce: 0 },
  sub: { name: 'Подлодки', costVm: 2, atk: 4, def: 4, armor: 0, pierce: 0 },
  destroyer: { name: 'Эсминцы', costVm: 4, atk: 9, def: 9, armor: 0, pierce: 0 }
};

// По 2 уникальные карты для 6, 8, 10 и 12 игроков с типами ландшафта
const MAPS = {
  6: [
    { id: 'argordis_6', name: 'Континент Аргордис (6)', theme: 'continent', countries: ['hizervia', 'falgots', 'devasi', 'ivild', 'riforia', 'kvincia'] },
    { id: 'minsachis_6', name: 'Архипелаг Минсачис (6)', theme: 'archipelago', countries: ['amnestis', 'enistomia', 'cestilia', 'miyandia', 'overgelb', 'andekor'] }
  ],
  8: [
    { id: 'great_ring_8', name: 'Великое Кольцо (8)', theme: 'ring', countries: ['hizervia', 'falgots', 'devasi', 'ivild', 'riforia', 'kvincia', 'amnestis', 'enistomia'] },
    { id: 'shattered_empire_8', name: 'Расколотая Империя (8)', theme: 'continent', countries: ['cestilia', 'miyandia', 'overgelb', 'andekor', 'devasi', 'ivild', 'falgots', 'kvincia'] }
  ],
  10: [
    { id: 'imperial_10', name: 'Имперские Земли (10)', theme: 'continent', countries: ['hizervia', 'falgots', 'devasi', 'ivild', 'riforia', 'kvincia', 'amnestis', 'enistomia', 'cestilia', 'miyandia'] },
    { id: 'two_oceans_10', name: 'Война Двух Океанов (10)', theme: 'archipelago', countries: ['overgelb', 'andekor', 'devasi', 'ivild', 'riforia', 'kvincia', 'amnestis', 'enistomia', 'cestilia', 'miyandia'] }
  ],
  12: [
    { id: 'dead_world_12', name: 'Мир Dead Battle: Пангея (12)', theme: 'continent', countries: COUNTRIES.map(c => c.id) },
    { id: 'apocalypse_12', name: 'Апокалипсис 12 Держав (12)', theme: 'ring', countries: [...COUNTRIES.map(c => c.id)].reverse() }
  ]
};

const rooms = {};

function generateRoomId() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

// Генерация реалистичных стыкующихся континентов и островов с общими границами
function generateRegionsForMap(mapObj) {
  const regions = {};
  const countryIds = mapObj.countries;
  const count = countryIds.length;
  const cols = count <= 6 ? 3 : 4;
  const rows = Math.ceil(count / cols);
  const stepX = 240;
  const stepY = 190;
  const startX = 110;
  const startY = 85;

  // Создаём единую сетку вершин (каждая внутренняя точка сдвинута, чтобы границы были живыми и общими)
  const gridCols = cols * 2;
  const gridRows = rows * 2;
  const seedOffset = mapObj.theme === 'archipelago' ? 19 : (mapObj.theme === 'ring' ? 31 : 7);

  const pts = [];
  for (let gy = 0; gy <= gridRows; gy++) {
    pts[gy] = [];
    for (let gx = 0; gx <= gridCols; gx++) {
      // Искажаем координаты по синусоиде для эффекта реальной береговой линии и границ
      const jitterX = Math.sin(gx * 2.1 + gy * 1.7 + seedOffset) * 24 + Math.cos(gy * 3.1) * 10;
      const jitterY = Math.cos(gx * 1.9 + gy * 2.3 + seedOffset) * 20 + Math.sin(gx * 2.7) * 10;

      // Для карт типа "кольцо" или "архипелаг" слегка раздвигаем центральные зоны под внутреннее море
      let seaGapX = 0;
      let seaGapY = 0;
      if (mapObj.theme === 'archipelago' && gx % 2 === 0 && gx > 0 && gx < gridCols) {
        seaGapX = (gx < gridCols / 2 ? -12 : 12);
      }

      pts[gy][gx] = {
        x: Math.round(startX + gx * (stepX / 2) + jitterX + seaGapX),
        y: Math.round(startY + gy * (stepY / 2) + jitterY + seaGapY)
      };
    }
  }

  // Строим 4 плотно прилегающих друг к другу региона для каждой страны
  countryIds.forEach((cId, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const baseGx = col * 2;
    const baseGy = row * 2;

    const regOffsets = [
      { dx: 0, dy: 0, name: 'Столичный округ' },
      { dx: 1, dy: 0, name: 'Восточный край' },
      { dx: 0, dy: 1, name: 'Речная долина' },
      { dx: 1, dy: 1, name: 'Южный рубеж' }
    ];

    regOffsets.forEach((off, r) => {
      const gx = baseGx + off.dx;
      const gy = baseGy + off.dy;

      const p1 = pts[gy][gx];
      const p2 = pts[gy][gx + 1];
      const p3 = pts[gy + 1][gx + 1];
      const p4 = pts[gy + 1][gx];

      // Добавляем промежуточные изломы на сторонах полигона для естественного контура
      const midTop = { x: Math.round((p1.x + p2.x) / 2), y: Math.round((p1.y + p2.y) / 2 + Math.sin(gx + gy + seedOffset) * 8) };
      const midRight = { x: Math.round((p2.x + p3.x) / 2 + Math.cos(gx + gy + seedOffset) * 8), y: Math.round((p2.y + p3.y) / 2) };
      const midBot = { x: Math.round((p3.x + p4.x) / 2), y: Math.round((p3.y + p4.y) / 2 + Math.sin(gx + gy + 1 + seedOffset) * 8) };
      const midLeft = { x: Math.round((p4.x + p1.x) / 2 + Math.cos(gx - 1 + gy + seedOffset) * 8), y: Math.round((p4.y + p1.y) / 2) };

      const polyStr = `${p1.x},${p1.y} ${midTop.x},${midTop.y} ${p2.x},${p2.y} ${midRight.x},${midRight.y} ${p3.x},${p3.y} ${midBot.x},${midBot.y} ${p4.x},${p4.y} ${midLeft.x},${midLeft.y}`;
      const cx = Math.round((p1.x + p2.x + p3.x + p4.x) / 4);
      const cy = Math.round((p1.y + p2.y + p3.y + p4.y) / 4);

      const regId = `${cId}_r${r}`;
      regions[regId] = {
        id: regId,
        name: off.name,
        ownerCountryId: cId,
        initialCapitalOf: r === 0 ? cId : null,
        hasCity: r === 0 || r === 1,
        hasRiver: r === 2,
        fortification: false,
        pvoCount: 0,
        polygon: polyStr,
        cx,
        cy,
        buildings: { factories: r === 0 ? 1 : 0, hospitals: 0, labs: 0, academies: 0, silos: 0 },
        army: r === 0 ? { rifle: 4, mg: 2, rpg: 1, tank: 1 } : { rifle: 2, mg: 1 }
      };
    });
  });

  return regions;
}

function createInitialNationState(countryDef, ownerId, ownerName, ownerAvatar) {
  return {
    ...countryDef,
    ownerId,
    ownerName,
    ownerAvatar,
    alive: true,
    dk: countryDef.startDk,
    vm: 25,
    sci: 25,
    dip: 0,
    riotLevel: countryDef.id === 'enistomia' ? 0 : 2,
    inRiot: false,
    riotTurns: 0,
    infected: false,
    hasVirus: false,
    nukeStage: 0,
    nukeBombs: 0,
    diplomaticWins: 0,
    wars: [],
    allianceId: null,
    restrictions: [],
    turnSpentDk: 0
  };
}

function addNews(room, text, type = 'public') {
  const msg = {
    id: Date.now() + Math.random(),
    time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
    text,
    type
  };
  room.news.push(msg);
  io.to(room.id).emit('news_update', msg);
}

io.on('connection', (socket) => {
  socket.on('create_room', ({ nickname, avatar, maxPlayers, turnMode, hostPlays }) => {
    const roomId = generateRoomId();
    const size = [6, 8, 10, 12].includes(Number(maxPlayers)) ? Number(maxPlayers) : 6;
    const availableMaps = MAPS[size];

    rooms[roomId] = {
      id: roomId,
      hostId: socket.id,
      maxPlayers: size,
      turnMode: turnMode === 'parallel' ? 'parallel' : 'sequential',
      hostPlays: Boolean(hostPlays),
      status: 'lobby',
      selectedMapId: availableMaps[0].id,
      votes: {},
      players: {},
      nations: {},
      regions: {},
      alliances: {},
      turnOrder: [],
      currentTurnIndex: 0,
      round: 1,
      news: []
    };

    rooms[roomId].players[socket.id] = {
      id: socket.id,
      nickname: nickname || 'Хост Империи',
      avatar: avatar || '👑',
      isHost: true,
      isSpectator: !hostPlays,
      countryId: null,
      ready: false
    };

    socket.join(roomId);
    socket.emit('room_created', { roomId });
    broadcastRoomState(rooms[roomId]);
  });

  socket.on('join_room', ({ roomId, nickname, avatar }) => {
    const room = rooms[roomId];
    if (!room) return socket.emit('error_msg', 'Комната не найдена.');

    const activePlayersCount = Object.values(room.players).filter(p => !p.isSpectator).length;
    const isSpectator = room.status !== 'lobby' || activePlayersCount >= room.maxPlayers;

    room.players[socket.id] = {
      id: socket.id,
      nickname: nickname || `Правитель_${Math.floor(Math.random() * 999)}`,
      avatar: avatar || '🎖️',
      isHost: false,
      isSpectator,
      countryId: null,
      ready: false
    };

    socket.join(roomId);
    addNews(room, `${room.players[socket.id].nickname} вошёл в лобби.`);
    broadcastRoomState(room);
  });

  socket.on('vote_map', ({ roomId, mapId }) => {
    const room = rooms[roomId];
    if (!room || room.status !== 'lobby') return;
    room.votes[socket.id] = mapId;
    const tally = {};
    Object.values(room.votes).forEach(m => { tally[m] = (tally[m] || 0) + 1; });
    let bestMap = room.selectedMapId;
    let maxV = -1;
    for (const [m, count] of Object.entries(tally)) {
      if (count > maxV) { maxV = count; bestMap = m; }
    }
    room.selectedMapId = bestMap;
    broadcastRoomState(room);
  });

  socket.on('select_country', ({ roomId, countryId }) => {
    const room = rooms[roomId];
    const player = room?.players[socket.id];
    if (!room || !player || player.isSpectator || room.status !== 'lobby') return;

    const taken = Object.values(room.players).some(p => p.countryId === countryId && p.id !== socket.id);
    if (taken) return socket.emit('error_msg', 'Эта страна уже занята!');

    player.countryId = countryId;
    broadcastRoomState(room);
  });

  socket.on('start_game', ({ roomId }) => {
    const room = rooms[roomId];
    if (!room || room.hostId !== socket.id || room.status !== 'lobby') return;

    const mapObj = MAPS[room.maxPlayers].find(m => m.id === room.selectedMapId) || MAPS[room.maxPlayers][0];
    const mapCountryIds = [...mapObj.countries];

    const activePlayers = Object.values(room.players).filter(p => !p.isSpectator);
    const usedCountries = new Set(activePlayers.map(p => p.countryId).filter(Boolean));
    const freeCountries = mapCountryIds.filter(id => !usedCountries.has(id));

    activePlayers.forEach(p => {
      if (!p.countryId && freeCountries.length > 0) {
        const randIdx = Math.floor(Math.random() * freeCountries.length);
        p.countryId = freeCountries.splice(randIdx, 1)[0];
      }
    });

    mapCountryIds.forEach(cId => {
      const cDef = COUNTRIES.find(c => c.id === cId);
      const owner = activePlayers.find(p => p.countryId === cId);
      room.nations[cId] = createInitialNationState(
        cDef,
        owner ? owner.id : 'BOT',
        owner ? owner.nickname : 'ИИ Регент',
        owner ? owner.avatar : '🤖'
      );
    });

    room.regions = generateRegionsForMap(mapObj);
    room.turnOrder = [...mapCountryIds].sort(() => Math.random() - 0.5);
    room.currentTurnIndex = 0;
    room.status = 'playing';

    addNews(room, `🔥 ИГРА НАЧАЛАСЬ! Карта: ${mapObj.name}.`);
    broadcastRoomState(room);
  });
  socket.on('game_action', ({ roomId, action, payload }) => {
    const room = rooms[roomId];
    if (!room || room.status !== 'playing') return;
    const player = room.players[socket.id];
    if (!player) return;

    const myNation = room.nations[player.countryId];
    const isMyTurn = room.turnMode === 'parallel' || room.turnOrder[room.currentTurnIndex] === player.countryId;
    if (!myNation || !myNation.alive || !isMyTurn) return socket.emit('error_msg', 'Сейчас не ваш ход!');

    if (action === 'convert') {
      const { target, amount } = payload;
      const qty = Math.max(1, Number(amount) || 1);
      const rate = target === 'vm' ? myNation.milCost : target === 'sci' ? myNation.sciCost : myNation.dipCost;
      const totalCost = qty * rate;
      if (myNation.dk < totalCost) return socket.emit('error_msg', 'Недостаточно ДК!');
      myNation.dk -= totalCost;
      myNation[target] += qty;
    }

    if (action === 'build_in_region') {
      const { regionId, buildingType } = payload;
      const reg = room.regions[regionId];
      if (!reg || reg.ownerCountryId !== myNation.id) return;

      if (buildingType === 'new_city') {
        if (reg.hasCity || myNation.dk < myNation.cityBuildCost) return socket.emit('error_msg', 'Нельзя построить город!');
        myNation.dk -= myNation.cityBuildCost;
        reg.hasCity = true;
        addNews(room, `🏙️ ${myNation.name} основала новый город (${reg.name})!`);
      } else if (buildingType === 'fortification') {
        if (myNation.dk < 1000) return socket.emit('error_msg', 'Нужно 1000 ДК!');
        myNation.dk -= 1000;
        reg.fortification = true;
      } else if (buildingType === 'pvo') {
        if (!reg.hasCity || myNation.dk < 1000) return socket.emit('error_msg', 'Нужен город и 1000 ДК!');
        myNation.dk -= 1000;
        reg.pvoCount += 1;
      } else {
        if (!reg.hasCity || myNation.dk < 1000) return socket.emit('error_msg', 'Нужен город и 1000 ДК!');
        myNation.dk -= 1000;
        reg.buildings[buildingType] = (reg.buildings[buildingType] || 0) + 1;
      }
    }

    if (action === 'recruit_unit') {
      const { regionId, unitType, count } = payload;
      const reg = room.regions[regionId];
      const uDef = UNITS[unitType];
      const qty = Math.max(1, Number(count) || 1);
      if (!reg || reg.ownerCountryId !== myNation.id || !reg.hasCity || !uDef) return socket.emit('error_msg', 'Наём только в своих городах!');
      if (myNation.vm < uDef.costVm * qty) return socket.emit('error_msg', 'Недостаточно ВМ!');
      myNation.vm -= uDef.costVm * qty;
      reg.army[unitType] = (reg.army[unitType] || 0) + qty;
    }

    if (action === 'move_army') {
      const { fromRegionId, toRegionId } = payload;
      const fromReg = room.regions[fromRegionId];
      const toReg = room.regions[toRegionId];
      if (!fromReg || !toReg || fromReg.ownerCountryId !== myNation.id || toReg.ownerCountryId !== myNation.id) {
        return socket.emit('error_msg', 'Переброска возможна только между своими регионами!');
      }
      for (const [uType, qty] of Object.entries(fromReg.army)) {
        if (qty > 0) {
          toReg.army[uType] = (toReg.army[uType] || 0) + qty;
          fromReg.army[uType] = 0;
        }
      }
    }

    if (action === 'create_alliance') {
      if (!myNation.canAlly) return socket.emit('error_msg', 'Вашей стране запрещено вступать в союзы!');
      if (myNation.dip < 10) return socket.emit('error_msg', 'Для создания союза нужно 10 Дипломатии!');
      myNation.dip -= 10;
      const allyId = 'ally_' + myNation.id;
      room.alliances[allyId] = { id: allyId, name: payload.name || `Пакт ${myNation.name}`, members: [myNation.id] };
      myNation.allianceId = allyId;
      addNews(room, `🤝 СОЮЗ: ${myNation.name} основала альянс «${room.alliances[allyId].name}»!`);
    }

    if (action === 'join_alliance') {
      const { allyId } = payload;
      if (!myNation.canAlly || !room.alliances[allyId]) return socket.emit('error_msg', 'Нельзя вступить в этот союз!');
      myNation.allianceId = allyId;
      if (!room.alliances[allyId].members.includes(myNation.id)) room.alliances[allyId].members.push(myNation.id);
      addNews(room, `🤝 ${myNation.name} вступила в альянс «${room.alliances[allyId].name}»!`);
    }

    if (action === 'spy_recon') {
      const { targetId } = payload;
      const target = room.nations[targetId];
      if (!target || myNation.sci < 15) return socket.emit('error_msg', 'Для разведки нужно 15 Науки!');
      myNation.sci -= 15;
      socket.emit('error_msg', `🕵️ РАЗВЕДКА (${target.name}): Казна ${target.dk} ДК, ВМ ${target.vm}, Наука ${target.sci}, Бунт ${target.riotLevel}/6.`);
    }

    if (action === 'virus_attack') {
      const { targetId } = payload;
      const target = room.nations[targetId];
      if (!target || myNation.sci < 40) return socket.emit('error_msg', 'Для био-атаки нужно 40 Науки!');
      myNation.sci -= 40;
      target.infected = true;
      io.to(target.ownerId).emit('error_msg', '☣️ ВНИМАНИЕ! В вашей стране вспыхнула эпидемия!');
    }

    if (action === 'virus_cure') {
      if (!myNation.infected || myNation.sci < 50) return socket.emit('error_msg', 'Для вакцины нужно 50 Науки!');
      myNation.sci -= 50;
      myNation.infected = false;
      addNews(room, `💉 ${myNation.name} победила эпидемию!`);
    }

    if (action === 'nuke_step') {
      const cost = myNation.nukeStepCost || 6000;
      if (myNation.dk < cost || myNation.sci < 30) return socket.emit('error_msg', `Нужно ${cost} ДК и 30 Науки!`);
      myNation.dk -= cost;
      myNation.sci -= 30;
      myNation.nukeStage += 1;
      if (myNation.nukeStage >= 3) {
        myNation.nukeStage = 0;
        myNation.nukeBombs += 1;
        addNews(room, `☢️ ТРЕВОГА! ${myNation.name} завершила ядерную программу и создала атомную бомбу!`);
      }
    }

    if (action === 'nuke_strike') {
      const { toRegionId } = payload;
      const toReg = room.regions[toRegionId];
      if (!toReg || myNation.nukeBombs < 1) return socket.emit('error_msg', 'У вас нет готовой ядерной бомбы!');
      myNation.nukeBombs -= 1;
      toReg.hasCity = false;
      toReg.army = {};
      toReg.buildings = { factories: 0, hospitals: 0, labs: 0, academies: 0, silos: 0 };
      addNews(room, `☢️💥 ЯДЕРНЫЙ УДАР! ${myNation.name} стёрла с лица земли регион ${toReg.name}!`);
      checkCapitalAndVictory(room, room.nations[toReg.ownerCountryId], myNation);
    }

    if (action === 'declare_war') {
      const { targetId, explain } = payload;
      const target = room.nations[targetId];
      if (!target || !target.alive || myNation.wars.includes(targetId)) return;
      if (!myNation.freeWar) {
        const dipCost = explain ? 10 : 5;
        if (myNation.dip < dipCost) return socket.emit('error_msg', `Нужно ${dipCost} Дипломатии!`);
        myNation.dip -= dipCost;
        if (!explain && myNation.id !== 'enistomia') myNation.riotLevel = Math.min(6, myNation.riotLevel + 2);
      }
      myNation.wars.push(targetId);
      target.wars.push(myNation.id);
      addNews(room, `⚔️ ВОЙНА! ${myNation.name} объявила войну стране ${target.name}!`);
    }

    if (action === 'attack_region') {
      const { fromRegionId, toRegionId } = payload;
      const fromReg = room.regions[fromRegionId];
      const toReg = room.regions[toRegionId];
      if (!fromReg || !toReg || fromReg.ownerCountryId !== myNation.id) return;

      const defenderNation = room.nations[toReg.ownerCountryId];
      if (!defenderNation || !myNation.wars.includes(defenderNation.id)) return socket.emit('error_msg', 'Сначала объявите войну!');

      let atkPower = 0, atkArmor = 0, atkPierce = 0;
      for (const [uType, qty] of Object.entries(fromReg.army)) {
        const u = UNITS[uType];
        if (u && qty > 0) { atkPower += u.atk * qty; atkArmor += u.armor * qty; atkPierce += u.pierce * qty; }
      }
      if (atkPower <= 0) return socket.emit('error_msg', 'В атакующем регионе нет войск!');

      let defPower = 0, defArmor = 0, defPierce = 0;
      for (const [uType, qty] of Object.entries(toReg.army)) {
        const u = UNITS[uType];
        if (u && qty > 0) { defPower += u.def * qty; defArmor += u.armor * qty; defPierce += u.pierce * qty; }
      }

      atkPower += Math.max(0, atkArmor - defPierce);
      defPower += Math.max(0, defArmor - atkPierce);
      if (toReg.hasRiver) atkPower = Math.round(atkPower * 0.75);
      if (toReg.fortification) { atkPower = Math.round(atkPower * 0.85); toReg.fortification = false; }

      const roulette = [0.85, 0.95, 1.0, 1.1, 1.2][Math.floor(Math.random() * 5)];
      const finalAtk = Math.round(atkPower * roulette);

      if (finalAtk > defPower) {
        const survivingRatio = Math.max(0.2, (finalAtk - defPower) / finalAtk);
        const movedArmy = {};
        for (const [uType, qty] of Object.entries(fromReg.army)) {
          movedArmy[uType] = Math.floor(qty * survivingRatio);
          fromReg.army[uType] = 0;
        }
        if (toReg.hasCity && (finalAtk - defPower) < 70) {
          toReg.hasCity = false;
          toReg.buildings = { factories: 0, hospitals: 0, labs: 0, academies: 0, silos: 0 };
        }
        toReg.ownerCountryId = myNation.id;
        toReg.army = movedArmy;
        addNews(room, `🚩 ЗАХВАТ РЕГИОНА: ${myNation.name} (${finalAtk}) захватила ${toReg.name} у ${defenderNation.name} (${defPower})!`);
        checkCapitalAndVictory(room, defenderNation, myNation);
      } else {
        for (const uType of Object.keys(fromReg.army)) fromReg.army[uType] = Math.floor(fromReg.army[uType] * 0.25);
        addNews(room, `🛡️ ОБОРОНА: ${defenderNation.name} отбила атаку ${myNation.name} на ${toReg.name}!`);
      }
    }

    if (action === 'launch_missile') {
      const { fromRegionId, toRegionId } = payload;
      const fromReg = room.regions[fromRegionId];
      const toReg = room.regions[toRegionId];
      if (!fromReg || !toReg || (fromReg.buildings.silos || 0) < 1) return socket.emit('error_msg', 'Нужна ракетная шахта!');
      if (myNation.dk < 1000) return socket.emit('error_msg', 'Нужно 1000 ДК!');
      myNation.dk -= 1000;
      if (toReg.pvoCount > 0) {
        addNews(room, `🚀 ПВО в регионе ${toReg.name} сбило ракету ${myNation.name}!`);
      } else {
        toReg.buildings.factories = Math.max(0, (toReg.buildings.factories || 0) - 2);
        addNews(room, `💥 РАКЕТНЫЙ УДАР! ${myNation.name} поразила ${toReg.name}!`);
      }
    }

    if (action === 'lower_riot') {
      if (myNation.inRiot) {
        if (myNation.vm < 50) return socket.emit('error_msg', 'Нужно 50 ВМ!');
        myNation.vm -= 50; myNation.inRiot = false; myNation.riotLevel = 1;
      } else {
        if (myNation.dk < 1000 || myNation.riotLevel <= 0) return socket.emit('error_msg', 'Нужно 1000 ДК!');
        myNation.dk -= 1000; myNation.riotLevel -= 1;
      }
    }

    broadcastRoomState(room);
  });

  socket.on('end_turn', ({ roomId }) => {
    const room = rooms[roomId];
    if (!room || room.status !== 'playing') return;
    const player = room.players[socket.id];
    if (!player || player.isSpectator) return;

    if (room.turnMode === 'sequential') {
      const currentCountryId = room.turnOrder[room.currentTurnIndex];
      if (player.countryId !== currentCountryId) return;
      processEndOfNationTurn(room, room.nations[currentCountryId]);
      room.currentTurnIndex++;
      if (room.currentTurnIndex >= room.turnOrder.length) {
        room.currentTurnIndex = 0;
        room.round++;
        addNews(room, `🔄 Круг ${room.round - 1} завершён! Начинается круг ${room.round}.`);
      }
      const nextNation = room.nations[room.turnOrder[room.currentTurnIndex]];
      if (nextNation) addNews(room, `👉 Ход переходит к державе ${nextNation.name}.`);
    } else {
      player.ready = true;
      const activePlayers = Object.values(room.players).filter(p => !p.isSpectator);
      if (activePlayers.every(p => p.ready)) {
        activePlayers.forEach(p => { p.ready = false; if (room.nations[p.countryId]) processEndOfNationTurn(room, room.nations[p.countryId]); });
        room.round++;
        addNews(room, `🔄 Все правители завершили ход! Начинается круг ${room.round}.`);
      }
    }
    broadcastRoomState(room);
  });

  socket.on('send_chat', ({ roomId, channel, targetId, text }) => {
    const room = rooms[roomId];
    const player = room?.players[socket.id];
    if (!room || !player || !text || !text.trim()) return;

    const myNation = room.nations[player.countryId];
    const isMyTurn = room.status === 'lobby' || room.turnMode === 'parallel' || (myNation && room.turnOrder[room.currentTurnIndex] === myNation.id);
    const isHost = player.isHost;

    if (channel === 'alliance') {
      if (!myNation || !myNation.allianceId) return socket.emit('error_msg', 'Вы не состоите в союзе!');
      const ally = room.alliances[myNation.allianceId];
      ally.members.forEach(mId => {
        const memberNation = room.nations[mId];
        if (memberNation && memberNation.ownerId !== 'BOT') {
          io.to(memberNation.ownerId).emit('alliance_message', {
            fromName: `${myNation.ownerAvatar} ${myNation.name}`,
            text: text.trim()
          });
        }
      });
      return;
    }

    if (channel === 'public') {
      if (!isMyTurn && !isHost) return socket.emit('error_msg', 'Писать в общий канал можно только в свой ход!');
      const senderLabel = isHost && player.isSpectator ? `👑 Хост (${player.nickname})` : `${myNation ? myNation.name : player.nickname}`;
      addNews(room, `💬 ${senderLabel}: ${text.trim()}`);
    }

    if (channel === 'private' && targetId) {
      if (!isMyTurn && !isHost) return socket.emit('error_msg', 'Отправлять письма можно только в свой ход!');
      io.to(targetId).emit('private_message', {
        fromId: socket.id,
        fromName: isHost ? `👑 Хост (${player.nickname})` : `${myNation?.name || player.nickname}`,
        text: text.trim()
      });
      socket.emit('private_message_sent', { toId: targetId, text: text.trim() });
    }
  });

  socket.on('host_command', ({ roomId, command, targetPlayerId, targetCountryId, value }) => {
    const room = rooms[roomId];
    if (!room || room.hostId !== socket.id) return;
    if (command === 'kick' && targetPlayerId && targetPlayerId !== socket.id) {
      io.to(targetPlayerId).emit('kicked');
      delete room.players[targetPlayerId];
      addNews(room, '🔨 Хост исключил игрока из комнаты.');
    }
    if (command === 'skip_turn' && room.status === 'playing' && room.turnMode === 'sequential') {
      room.currentTurnIndex = (room.currentTurnIndex + 1) % room.turnOrder.length;
      addNews(room, '⏩ Хост принудительно передал ход следующей стране.');
    }
    if (command === 'add_restriction' && targetCountryId && room.nations[targetCountryId]) {
      room.nations[targetCountryId].restrictions.push(value);
      addNews(room, `⚠️ Хост наложил условие на ${room.nations[targetCountryId].name}: "${value}"`);
    }
    broadcastRoomState(room);
  });
});

function checkCapitalAndVictory(room, defenderNation, attackerNation) {
  if (!defenderNation || !attackerNation) return;
  const allRegs = Object.values(room.regions);
  const defRegs = allRegs.filter(r => r.ownerCountryId === defenderNation.id);
  const defCapital = allRegs.find(r => r.initialCapitalOf === defenderNation.id);

  if (defRegs.length <= 1 || (defCapital && defCapital.ownerCountryId !== defenderNation.id && defRegs.length <= 2)) {
    defenderNation.alive = false;
    defRegs.forEach(r => { r.ownerCountryId = attackerNation.id; });
    addNews(room, `🏳️ КАПИТУЛЯЦИЯ! ${defenderNation.name} пала и аннексирована державой ${attackerNation.name}!`);
  }

  const atkRegs = allRegs.filter(r => r.ownerCountryId === attackerNation.id);
  const allCapitals = allRegs.filter(r => r.initialCapitalOf !== null);
  if (allCapitals.every(c => c.ownerCountryId === attackerNation.id) || (atkRegs.length / allRegs.length) >= 0.85) {
    room.status = 'finished';
    addNews(room, `👑 ПОБЕДА В DEAD BATTLE! ${attackerNation.name} (${attackerNation.ownerName}) одержала абсолютную победу!`);
  }
}

function processEndOfNationTurn(room, nation) {
  if (!nation || !nation.alive) return;
  const myRegions = Object.values(room.regions).filter(r => r.ownerCountryId === nation.id);
  const citiesCount = myRegions.filter(r => r.hasCity).length;
  const factoriesCount = myRegions.reduce((sum, r) => sum + (r.buildings.factories || 0), 0);

  let income = citiesCount * nation.cityInc + factoriesCount * nation.factoryInc;
  if (nation.wars.length > 0) income -= nation.warCost * nation.wars.length;
  if (nation.infected) { income -= 1500; nation.vm -= 10; }
  nation.dk += income;

  if (nation.id !== 'enistomia') {
    nation.riotLevel += nation.riotStep;
    if (nation.riotLevel >= 6) {
      nation.inRiot = true;
      nation.riotTurns += 1;
      nation.dk = Math.round(nation.dk * 0.7);
      addNews(room, `🔥 В стране ${nation.name} полыхает БУНТ! (Ход ${nation.riotTurns}/3)`);
      if (nation.riotTurns >= 3) {
        nation.alive = false;
        addNews(room, `💀 ${nation.name} развалилась от бунта!`);
      }
    }
  }
}

function getSanitizedRoomState(room, viewerSocketId) {
  const isHost = room.hostId === viewerSocketId;
  const viewerCountryId = room.players[viewerSocketId]?.countryId;
  const currentMap = MAPS[room.maxPlayers].find(m => m.id === room.selectedMapId) || MAPS[room.maxPlayers][0];

  const nationsPublic = {};
  for (const [id, n] of Object.entries(room.nations)) {
    const canSee = isHost || id === viewerCountryId;
    nationsPublic[id] = {
      ...n,
      dk: canSee ? n.dk : '???',
      vm: canSee ? n.vm : '???',
      sci: canSee ? n.sci : '???',
      dip: canSee ? n.dip : '???'
    };
  }

  return {
    id: room.id,
    hostId: room.hostId,
    maxPlayers: room.maxPlayers,
    turnMode: room.turnMode,
    status: room.status,
    selectedMapId: room.selectedMapId,
    mapTheme: currentMap.theme,
    availableMaps: MAPS[room.maxPlayers],
    players: room.players,
    nations: nationsPublic,
    regions: room.regions,
    alliances: room.alliances,
    allCountries: COUNTRIES,
    unitsDef: UNITS,
    turnOrder: room.turnOrder,
    currentTurnCountryId: room.turnOrder[room.currentTurnIndex] || null,
    round: room.round,
    news: room.news.slice(-50)
  };
}

function broadcastRoomState(room) {
  for (const socketId of Object.keys(room.players)) {
    io.to(socketId).emit('room_state', getSanitizedRoomState(room, socketId));
  }
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Dead Battle server on ${PORT}`));
