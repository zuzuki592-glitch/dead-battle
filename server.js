const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

const COUNTRIES = [
  { id: 'hizervia', name: 'Пепельная Конфедерация', color: '#8d99ae', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 200, dipCost: 100, warCost: 2000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, bonusText: 'Дешёвая дипломатия (100 ДК = 1 Д)', malusText: 'Потеря 2000 ДК за ход в войне вместо 1000 ДК' },
  { id: 'falgots', name: 'Аметистовый Легион', color: '#9b5de5', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 100, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: false, slots: 10, cityBuildCost: 8000, bonusText: 'Дешёвая военная мощь (100 ДК = 1 ВМ)', malusText: 'Запрещено вступать в союзы' },
  { id: 'devasi', name: 'Лазурная Талассократия', color: '#0077b6', startDk: 6000, cityInc: 2000, factoryInc: 200, sciCost: 200, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, bonusText: 'Города приносят 2000 ДК вместо 1500 ДК', malusText: 'Заводы приносят 200 ДК вместо 300 ДК' },
  { id: 'ivild', name: 'Обсидиановая Орда', color: '#343a40', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 200, dipCost: 200, warCost: 0, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, nukeStepCost: 10000, bonusText: 'Не теряет ДК пассивно во время войны', malusText: 'Этапы ядерной программы стоят 10 000 ДК вместо 6 000' },
  { id: 'riforia', name: 'Золотой Синдикат', color: '#e9c46a', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 2, canAlly: true, slots: 10, cityBuildCost: 8000, fastMove: true, bonusText: 'Перемещение войск по своей стране в 2 раза быстрее', malusText: 'Бунт растёт на 2 планки за ход' },
  { id: 'kvincia', name: 'Терракотовая Империя', color: '#bc6c25', startDk: 4000, cityInc: 1000, factoryInc: 400, sciCost: 200, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, bonusText: 'Заводы приносят 400 ДК вместо 300 ДК', malusText: 'Доход городов снижен с 1500 до 1000 ДК' },
  { id: 'amnestis', name: 'Янтарный Архипелаг', color: '#f77f00', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 300, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, fishInc: 500, bonusText: 'Рыбацкие суда приносят 500 ДК вместо 400 ДК', malusText: 'Наука дороже (300 ДК = 1 Н)' },
  { id: 'enistomia', name: 'Изумрудный Протекторат', color: '#2a9d8f', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 0, canAlly: true, slots: 10, cityBuildCost: 8000, tradeMult: 0.5, bonusText: 'Бунт не поднимается пассивно', malusText: 'Прибыль от торговли снижена вдвое' },
  { id: 'cestilia', name: 'Алый Доминион', color: '#e63946', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 200, dipCost: 300, warCost: 1000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, freeWar: true, bonusText: 'Объявление войны бесплатно и без роста бунта', malusText: 'Дипломатия дороже (300 ДК = 1 Д)' },
  { id: 'miyandia', name: 'Солнечный Гегемонат', color: '#ffd166', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 100, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, cantBreakTreaty: true, bonusText: 'Дешёвая наука (100 ДК = 1 Н)', malusText: 'Нельзя разрывать или нарушать договоры' },
  { id: 'overgelb', name: 'Багряный Торговый Союз', color: '#800f2f', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 300, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: true, slots: 10, cityBuildCost: 8000, tradeMult: 2, bonusText: 'Прибыль от торговли увеличена вдвое', malusText: 'Военная мощь дороже (300 ДК = 1 ВМ)' },
  { id: 'andekor', name: 'Белоснежная Цитадель', color: '#f8f9fa', startDk: 5000, cityInc: 1500, factoryInc: 300, sciCost: 200, milCost: 200, dipCost: 200, warCost: 1000, riotStep: 1, canAlly: true, slots: 20, cityBuildCost: 13000, bonusText: 'В городах изначально 20 ячеек застройки', malusText: 'Основание нового города стоит 13 000 ДК' }
];

const UNITS = {
  rifle: { name: 'Стрелки', cat: 'infantry', costVm: 1, atk: 1, def: 2, armor: 0, pierce: 0 },
  mg: { name: 'Пулемётчики', cat: 'infantry', costVm: 1, atk: 1, def: 3, armor: 0, pierce: 0 },
  rpg: { name: 'Отряд РПГ', cat: 'infantry', costVm: 1, atk: 1, def: 1, armor: 0, pierce: 2 },
  tank: { name: 'Танки ОБТ', cat: 'armor', costVm: 3, atk: 3, def: 3, armor: 3, pierce: 2 },
  mech: { name: 'Мотопехота', cat: 'armor', costVm: 2, atk: 2, def: 2, armor: 1, pierce: 1 },
  atgm: { name: 'Отряд ПТРК', cat: 'armor', costVm: 2, atk: 1, def: 1, armor: 1, pierce: 10 },
  heli: { name: 'Вертолёты', cat: 'air', costVm: 1, atk: 3, def: 3, armor: 0, pierce: 0 },
  fighter: { name: 'Истребители', cat: 'air', costVm: 2, atk: 3, def: 3, armor: 0, pierce: 0 },
  attacker: { name: 'Штурмовики', cat: 'air', costVm: 2, atk: 4, def: 4, armor: 0, pierce: 0 },
  bomber: { name: 'Бомбардировщики', cat: 'air', costVm: 3, atk: 1, def: 1, armor: 0, pierce: 0 },
  sub: { name: 'Подлодки', cat: 'navy', costVm: 2, atk: 4, def: 4, armor: 0, pierce: 0 },
  frigate: { name: 'Фрегаты', cat: 'navy', costVm: 3, atk: 5, def: 5, armor: 0, pierce: 0 },
  destroyer: { name: 'Эсминцы', cat: 'navy', costVm: 4, atk: 9, def: 9, armor: 0, pierce: 0 },
  cruiser: { name: 'Крейсеры', cat: 'navy', costVm: 5, atk: 11, def: 11, armor: 0, pierce: 0 }
};

const MAPS = {
  6: [
    { id: 'shattered_6', name: 'Континент Аргордис (6)', countries: ['hizervia', 'falgots', 'devasi', 'ivild', 'riforia', 'kvincia'] },
    { id: 'minsachis_6', name: 'Континент Минсачис (6)', countries: ['amnestis', 'enistomia', 'cestilia', 'miyandia', 'overgelb', 'andekor'] }
  ],
  8: [
    { id: 'great_ring_8', name: 'Великое Кольцо (8)', countries: ['hizervia', 'falgots', 'devasi', 'ivild', 'riforia', 'kvincia', 'amnestis', 'enistomia'] }
  ],
  10: [
    { id: 'imperial_10', name: 'Имперские Земли (10)', countries: ['hizervia', 'falgots', 'devasi', 'ivild', 'riforia', 'kvincia', 'amnestis', 'enistomia', 'cestilia', 'miyandia'] }
  ],
  12: [
    { id: 'dead_world_12', name: 'Мир Dead Battle: Современность (12)', countries: COUNTRIES.map(c => c.id) }
  ]
};

const rooms = {};

function generateRoomId() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function generateRegionsForCountries(countryIds) {
  const regions = {};
  countryIds.forEach((cId) => {
    for (let r = 0; r < 4; r++) {
      const regId = `${cId}_r${r}`;
      regions[regId] = {
        id: regId,
        name: r === 0 ? 'Столичный округ' : `Регион ${r + 1}`,
        ownerCountryId: cId,
        initialCapitalOf: r === 0 ? cId : null,
        hasCity: r === 0 || r === 1,
        hasRiver: r === 2,
        fortification: false,
        pvoCount: 0,
        buildings: { factories: r === 0 ? 1 : 0, hospitals: 0, labs: 0, academies: 0, silos: 0 },
        army: r === 0 ? { rifle: 4, mg: 2, rpg: 1, tank: 1 } : { rifle: 2, mg: 1 }
      };
    }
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
    declaredWarsCount: 0,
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

    room.regions = generateRegionsForCountries(mapCountryIds);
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
      myNation.turnSpentDk += totalCost;
      if (myNation.turnSpentDk >= 5000 && !myNation.reportedBigSpend) {
        myNation.reportedBigSpend = true;
        addNews(room, `💰 ${myNation.name} вложила более 5 000 ДК за ход!`);
      }
    }

    if (action === 'build_in_region') {
      const { regionId, buildingType } = payload;
      const reg = room.regions[regionId];
      if (!reg || reg.ownerCountryId !== myNation.id) return;

      if (buildingType === 'new_city') {
        if (reg.hasCity) return socket.emit('error_msg', 'Здесь уже есть город!');
        if (myNation.dk < myNation.cityBuildCost) return socket.emit('error_msg', `Нужно ${myNation.cityBuildCost} ДК!`);
        myNation.dk -= myNation.cityBuildCost;
        reg.hasCity = true;
        addNews(room, `🏙️ ${myNation.name} основала новый город в регионе ${reg.name}!`);
      } else if (buildingType === 'fortification') {
        if (myNation.dk < 1000) return socket.emit('error_msg', 'Нужно 1000 ДК!');
        myNation.dk -= 1000;
        reg.fortification = true;
      } else if (buildingType === 'pvo') {
        if (!reg.hasCity || myNation.dk < 1000) return socket.emit('error_msg', 'ПВО строится в городе за 1000 ДК!');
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
      if (!reg || reg.ownerCountryId !== myNation.id || !reg.hasCity || !uDef) {
        return socket.emit('error_msg', 'Нанимать войска можно только в своих городах!');
      }
      const totalVm = uDef.costVm * qty;
      if (myNation.vm < totalVm) return socket.emit('error_msg', 'Недостаточно Военной Мощи!');
      myNation.vm -= totalVm;
      reg.army[unitType] = (reg.army[unitType] || 0) + qty;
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
      myNation.declaredWarsCount += 1;
      target.wars.push(myNation.id);
      addNews(room, `⚔️ ВОЙНА! ${myNation.name} объявила войну стране ${target.name}!`);
    }

    if (action === 'attack_region') {
      const { fromRegionId, toRegionId } = payload;
      const fromReg = room.regions[fromRegionId];
      const toReg = room.regions[toRegionId];
      if (!fromReg || !toReg || fromReg.ownerCountryId !== myNation.id) return;

      const defenderNation = room.nations[toReg.ownerCountryId];
      if (!defenderNation || !myNation.wars.includes(defenderNation.id)) {
        return socket.emit('error_msg', 'Сначала объявите войну владельцу региона!');
      }

      let atkPower = 0, atkArmor = 0, atkPierce = 0;
      for (const [uType, qty] of Object.entries(fromReg.army)) {
        const u = UNITS[uType];
        if (u && qty > 0) {
          atkPower += u.atk * qty;
          atkArmor += u.armor * qty;
          atkPierce += u.pierce * qty;
        }
      }
      if (atkPower <= 0) return socket.emit('error_msg', 'В атакующем регионе нет войск!');

      let defPower = 0, defArmor = 0, defPierce = 0;
      for (const [uType, qty] of Object.entries(toReg.army)) {
        const u = UNITS[uType];
        if (u && qty > 0) {
          defPower += u.def * qty;
          defArmor += u.armor * qty;
          defPierce += u.pierce * qty;
        }
      }

      atkPower += Math.max(0, atkArmor - defPierce);
      defPower += Math.max(0, defArmor - atkPierce);

      if (toReg.hasRiver) atkPower = Math.round(atkPower * 0.75);
      if (toReg.fortification) {
        atkPower = Math.round(atkPower * 0.85);
        toReg.fortification = false;
      }

      const roulette = [0.85, 0.95, 1.0, 1.1, 1.2][Math.floor(Math.random() * 5)];
      const finalAtk = Math.round(atkPower * roulette);

      if (finalAtk > defPower) {
        const survivingRatio = Math.max(0.2, (finalAtk - defPower) / finalAtk);
        const movedArmy = {};
        for (const [uType, qty] of Object.entries(fromReg.army)) {
          movedArmy[uType] = Math.floor(qty * survivingRatio);
          fromReg.army[uType] = 0;
        }

        const remainingForce = finalAtk - defPower;
        if (toReg.hasCity && remainingForce < 70) {
          toReg.hasCity = false;
          toReg.buildings = { factories: 0, hospitals: 0, labs: 0, academies: 0, silos: 0 };
          addNews(room, `💥 Город в регионе ${toReg.name} был разрушен при штурме силами ${myNation.name}!`);
        }

        toReg.ownerCountryId = myNation.id;
        toReg.army = movedArmy;
        addNews(room, `🚩 ЗАХВАТ РЕГИОНА: ${myNation.name} (сила ${finalAtk}) захватила ${toReg.name} у ${defenderNation.name} (сила ${defPower})!`);

        checkCapitalAndVictory(room, defenderNation, myNation);
      } else {
        for (const uType of Object.keys(fromReg.army)) {
          fromReg.army[uType] = Math.floor(fromReg.army[uType] * 0.25);
        }
        addNews(room, `🛡️ ОБОРОНА: ${defenderNation.name} отбила атаку ${myNation.name} на ${toReg.name}!`);
      }
    }

    if (action === 'launch_missile') {
      const { fromRegionId, toRegionId, missileType } = payload;
      const fromReg = room.regions[fromRegionId];
      const toReg = room.regions[toRegionId];
      if (!fromReg || !toReg || fromReg.ownerCountryId !== myNation.id || (fromReg.buildings.silos || 0) < 1) {
        return socket.emit('error_msg', 'Нужна ракетная шахта в вашем городе!');
      }
      const specs = { small: { cost: 500, dmg: 1 }, medium: { cost: 1000, dmg: 2 }, large: { cost: 2000, dmg: 4 } };
      const mSpec = specs[missileType];
      if (!mSpec || myNation.dk < mSpec.cost) return socket.emit('error_msg', 'Недостаточно ДК для запуска ракеты!');
      myNation.dk -= mSpec.cost;

      if (toReg.pvoCount > 0) {
        addNews(room, `🚀 ПВО в регионе ${toReg.name} перехватило вражескую ракету ${myNation.name}!`);
      } else {
        toReg.buildings.factories = Math.max(0, (toReg.buildings.factories || 0) - mSpec.dmg);
        addNews(room, `💥 РАКЕТНЫЙ УДАР! ${myNation.name} нанесла удар по ${toReg.name} и уничтожила инфраструктуру!`);
      }
    }

    if (action === 'lower_riot') {
      if (myNation.inRiot) {
        if (myNation.vm < 50) return socket.emit('error_msg', 'Для подавления бунта нужно 50 ВМ!');
        myNation.vm -= 50;
        myNation.inRiot = false;
        myNation.riotLevel = 1;
        addNews(room, `🛡️ ${myNation.name} подавила бунт!`);
      } else {
        const myCities = Object.values(room.regions).filter(r => r.ownerCountryId === myNation.id && r.hasCity).length;
        const cost = Math.max(500, Math.round(myCities * myNation.cityInc * 0.25));
        if (myNation.dk < cost || myNation.riotLevel <= 0) return socket.emit('error_msg', `Нужно ${cost} ДК!`);
        myNation.dk -= cost;
        myNation.riotLevel -= 1;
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
        activePlayers.forEach(p => {
          p.ready = false;
          if (room.nations[p.countryId]) processEndOfNationTurn(room, room.nations[p.countryId]);
        });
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
  const allRegs = Object.values(room.regions);
  const defRegs = allRegs.filter(r => r.ownerCountryId === defenderNation.id);
  const defCapital = allRegs.find(r => r.initialCapitalOf === defenderNation.id);

  if (defRegs.length <= 1 || (defCapital && defCapital.ownerCountryId !== defenderNation.id && defRegs.length <= 2)) {
    defenderNation.alive = false;
    defRegs.forEach(r => { r.ownerCountryId = attackerNation.id; });
    addNews(room, `🏳️ КАПИТУЛЯЦИЯ! ${defenderNation.name} пала и полностью аннексирована державой ${attackerNation.name}!`);
  }

  const atkRegs = allRegs.filter(r => r.ownerCountryId === attackerNation.id);
  const allCapitals = allRegs.filter(r => r.initialCapitalOf !== null);
  const ownsAllCapitals = allCapitals.every(c => c.ownerCountryId === attackerNation.id);
  const controlPercent = atkRegs.length / allRegs.length;

  if (ownsAllCapitals || controlPercent >= 0.85) {
    room.status = 'finished';
    const reason = ownsAllCapitals ? 'захват всех столиц мира' : 'контроль 85% территории мира';
    addNews(room, `👑 ПОБЕДА В DEAD BATTLE! ${attackerNation.name} (${attackerNation.ownerName}) одержала победу (${reason})!`);
  }
}

function processEndOfNationTurn(room, nation) {
  if (!nation || !nation.alive) return;
  nation.reportedBigSpend = false;
  nation.turnSpentDk = 0;

  const myRegions = Object.values(room.regions).filter(r => r.ownerCountryId === nation.id);
  const citiesCount = myRegions.filter(r => r.hasCity).length;
  const factoriesCount = myRegions.reduce((sum, r) => sum + (r.buildings.factories || 0), 0);

  let income = citiesCount * nation.cityInc + factoriesCount * nation.factoryInc;
  if (nation.wars.length > 0) income -= nation.warCost * nation.wars.length;
  nation.dk += income;

  if (nation.id !== 'enistomia') {
    nation.riotLevel += nation.riotStep;
    if (nation.riotLevel >= 6) {
      nation.inRiot = true;
      nation.riotTurns += 1;
      nation.vm -= 15;
      nation.sci -= 20;
      nation.dk = Math.round(nation.dk * 0.7);
      addNews(room, `🔥 В стране ${nation.name} вспыхнул БУНТ! (Ход ${nation.riotTurns}/3)`);
      if (nation.riotTurns >= 3) {
        nation.alive = false;
        addNews(room, `💀 ${nation.name} развалилась от бунта и выбыла из игры!`);
      }
    }
  }
}

function getSanitizedRoomState(room, viewerSocketId) {
  const isHost = room.hostId === viewerSocketId;
  const viewerPlayer = room.players[viewerSocketId];
  const viewerCountryId = viewerPlayer?.countryId;

  const nationsPublic = {};
  for (const [id, n] of Object.entries(room.nations)) {
    const canSeeSecret = isHost || id === viewerCountryId;
    nationsPublic[id] = {
      id: n.id,
      name: n.name,
      color: n.color,
      ownerId: n.ownerId,
      ownerName: n.ownerName,
      ownerAvatar: n.ownerAvatar,
      alive: n.alive,
      riotLevel: n.riotLevel,
      inRiot: n.inRiot,
      wars: n.wars,
      allianceId: n.allianceId,
      restrictions: n.restrictions,
      bonusText: n.bonusText,
      malusText: n.malusText,
      dk: canSeeSecret ? n.dk : '???',
      vm: canSeeSecret ? n.vm : '???',
      sci: canSeeSecret ? n.sci : '???',
      dip: canSeeSecret ? n.dip : '???',
      costs: canSeeSecret ? { sci: n.sciCost, mil: n.milCost, dip: n.dipCost, city: n.cityBuildCost } : null
    };
  }

  return {
    id: room.id,
    hostId: room.hostId,
    maxPlayers: room.maxPlayers,
    turnMode: room.turnMode,
    status: room.status,
    selectedMapId: room.selectedMapId,
    availableMaps: MAPS[room.maxPlayers],
    players: room.players,
    nations: nationsPublic,
    regions: room.regions,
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
server.listen(PORT, () => {
  console.log(`Dead Battle Modern server running on port ${PORT}`);
});
