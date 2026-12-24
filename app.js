var tg=window.Telegram&&window.Telegram.WebApp;if(tg){tg.ready();tg.expand()}
document.getElementById("bnav").innerHTML=
'<button class="nbtn active" onclick="go(\'base\',this)"><span style="font-size:19px">📚</span><span>База FPV</span></button>'+
'<button class="nbtn" onclick="go(\'build\',this)"><span style="font-size:19px">🧊</span><span>Сборка 3D</span></button>'+
'<button class="nbtn" onclick="go(\'exam\',this)"><span style="font-size:19px">📝</span><span>Экзамен</span></button>'+
'<button class="nbtn" onclick="go(\'auth\',this)"><span style="font-size:19px">🚁</span><span>Автор</span></button>';

var data=[
{ic:"🧠",t:"1. Что такое FPV и принцип работы",s:"Схема связи, отличие от Mavic и устройство дрона",b:'<h4>1. В чём отличие от обычных дронов</h4><div class="grid2"><div class="gbox"><b>Обычный дрон (Mavic)</b>Сам висит на месте по GPS, держит горизонт и тормозит при отпускании стиков.</div><div class="gbox" style="border-color:var(--acc)"><b>FPV-дрон (режим Acro)</b>Нет автопилота и удержания высоты. Полный контроль наклонов и газа в реальном времени через шлем.</div></div><h4>2. Схема цикла работы FPV</h4><div class="schema"><div class="flow"><div class="fbox acc">🎮 Пульт</div><div class="farr">→</div><div class="fbox">📡 Приёмник (RX)</div><div class="farr">→</div><div class="fbox acc">🧠 Контроллер (FC)</div><div class="farr">→</div><div class="fbox">⚙️ ESC + Моторы</div></div><div class="flow" style="margin-top:8px"><div class="fbox">🥽 Шлем пилота</div><div class="farr">←</div><div class="fbox acc">📺 Передатчик (VTX)</div><div class="farr">←</div><div class="fbox">📷 FPV-камера</div></div><div class="schema-cap">Два независимых радиоканала: команды летят к дрону, видео — обратно к пилоту</div></div><h4>3. Из чего состоит сам дрон</h4><ul><li><b>Рама (Frame):</b> карбоновый или пластиковый корпус, защищающий электронику при ударах.</li><li><b>Стек или AIO:</b> «мозг» (полётный контроллер с гироскопом) + регулятор оборотов моторов.</li><li><b>Моторы и пропеллеры:</b> 2 мотора вращаются по часовой стрелке, 2 — против.</li></ul>'},
{ic:"📡",t:"2. Радиопередача (Управление)",s:"Протокол ELRS, сравнение частот и настройки",b:'<h4>1. Принцип работы и стандарт ELRS</h4><p>Сегодня главный стандарт связи в FPV — <b>ExpressLRS (ELRS)</b>. Он передаёт команды от стиков цифровыми пакетами с минимальной задержкой и огромной дальностью.</p><div class="flow"><div class="fbox">Стики пульта</div><div class="farr">→</div><div class="fbox acc">Модуль TX</div><div class="farr">→</div><div class="fbox">Приёмник RX</div><div class="farr">→</div><div class="fbox acc">UART порт FC</div></div><h4>2. Какую частоту выбрать: 2.4 ГГц vs 915 МГц</h4><div class="grid2"><div class="gbox" style="border-color:var(--acc)"><b>ELRS 2.4 ГГц</b>• Короткие удобные антенны<br>• Частота до 500–1000 Гц<br>• <i>Выбор для:</i> фристайла, вупов, гонок и парков.</div><div class="gbox"><b>ELRS 915 / 868 МГц</b>• Длинная волна лучше огибает препятствия<br>• Пробивает лес и холмы<br>• <i>Выбор для:</i> дальних полётов (Long Range).</div></div><h4>3. Важные параметры</h4><ul><li><b>Packet Rate (Гц):</b> частота отправки пакетов. Выше (250–500 Гц) — острее отклик в акробатике; ниже (50–100 Гц) — выше дальность.</li><li><b>Binding Phrase:</b> кодовое слово в прошивке пульта и приёмника для автоматической привязки.</li></ul>'},
{ic:"📺",t:"3. Видеопередача (Аналог и Цифра)",s:"Сравнение систем, антенны и защита VTX",b:'<h4>1. Какую видеосистему выбрать</h4><div class="grid2"><div class="gbox"><b>Аналог (5.8 ГГц)</b>• Задержка минимальная<br>• Дёшево и легко чинить<br>• Картинка с помехами («снег»)</div><div class="gbox" style="border-color:var(--acc)"><b>Цифра DJI O3 / O4</b>• Лучшее HD-качество и пробитие<br>• Встроенная запись 4K<br>• Высокая цена, свой шлем</div><div class="gbox"><b>Walksnail Avatar</b>• Хорошее HD-видео<br>• Лёгкие модули для мелких дронов<br>• Своя экосистема шлемов</div><div class="gbox"><b>HDZero</b>• Фиксированная низкая задержка как у аналога<br>• Выбор для дрон-рейсинга</div></div><div class="tip"><b>Важно:</b> цифровые системы разных брендов <b>несовместимы</b> друг с другом (шлем DJI не увидит Walksnail).</div><h4>2. Поляризация антенн и правило VTX</h4><div class="schema"><div style="font-size:13px;font-weight:700">Антенна дрона (RHCP) <span style="color:var(--ok)">⇄</span> Антенна шлема (RHCP) = Чёткий сигнал</div><div style="font-size:12px;color:var(--hnt);margin-top:4px">Если накрутить разные (RHCP и LHCP), потеряешь до 90% дальности!</div></div><div class="warn"><b>Никогда не включай батарею без прикрученной антенны VTX!</b> Без нагрузки передатчик сгорит от перегрева за 30 секунд.</div>'},
{ic:"📊",t:"4. Телеметрия и показатели (OSD)",s:"Макет экрана очков, вольтаж 3.30–3.35V, LQ и KV",b:'<h4>1. Что ты видишь в шлеме (Экран OSD)</h4><div class="osd-mock"><div class="osd-row"><span style="color:#22c55e">LQ 99%  -65dBm</span><span>01:45</span></div><div class="osd-row" style="justify-content:center;color:var(--acc)">[ + ] ЦЕНТР ГОРИЗОНТА</div><div class="osd-row"><span style="color:#fbbf24">15.2V (3.80V)</span><span>850 mAh</span></div></div><ul><li><b>LQ (Link Quality):</b> главный датчик связи (0–100%). Упало ниже <b>70%</b> — срочно разворачивай дрон домой!</li><li><b>Avg Cell Voltage (3.80V):</b> среднее напряжение на 1 банку аккумулятора.</li></ul><h4>2. Шкала напряжения 1 банки (LiPo / LiHV)</h4><div class="vbar"><div style="background:#16a34a">4.35V / 4.20V<br>Полный</div><div style="background:#2563eb">3.80V<br>Хранение</div><div style="background:#d97706">3.30–3.35V<br>САДИСЬ!</div><div style="background:#dc2626">3.00V<br>Смерть АКБ</div></div><div class="tip">Сажаем банку при <b>3.30–3.35 В</b> под нагрузкой — после выключения моторов напряжение немного восстановится до безопасных ~3.5–3.6 В.</div><h4>3. Характеристики батарей и моторов</h4><ul><li><b>mAh и C-рейтинг:</b> mAh — ёмкость (время полёта), C — токоотдача (способность отдавать ток без просадки <b>Sag</b>).</li><li><b>KV моторов:</b> обороты на 1 Вольт. Чем меньше пропеллер и ниже напряжение, тем выше KV (на 1S вупах — <b>19000–27000KV</b>, на 5-дюймовых 6S — <b>1700–1950KV</b>).</li></ul>'},
{ic:"🎯",t:"5. Что выбрать новичку",s:"Пошаговый маршрут покупки и классы дронов",b:'<h4>1. Правильный порядок старта</h4><div class="flow"><div class="fbox acc">1. Пульт ELRS</div><div class="farr">→</div><div class="fbox">2. Симулятор (15–20 ч)</div><div class="farr">→</div><div class="fbox acc">3. Первый дрон</div></div><ul><li><b>Пульт:</b> бери сразу на <b>ELRS 2.4 ГГц</b> в раскладке <b>Mode 2</b> (левый стик — газ и поворот, правый — наклон вперёд/назад и крен). Примеры: RadioMaster Pocket или Boxer.</li><li><b>Симулятор:</b> VelociDrone, Liftoff или Tryp FPV. Отработай висение, восьмёрку и пролёт в ворота до первого реального вылета.</li></ul><h4>2. Какой дрон выбрать под твои задачи</h4><div class="grid2"><div class="gbox" style="border-color:var(--acc)"><b>Tinywhoop (65–75 мм)</b>Лёгкий дрон с защитой. <b>Лучший первый дрон:</b> не боится падений, безопасен дома.</div><div class="gbox"><b>Cinewhoop (2–3.5")</b>Дрон с защитой винтов для плавной съёмки в помещениях и рядом с людьми.</div><div class="gbox"><b>5" Freestyle / Racing</b>Скорость 120+ км/ч, резкая акробатика, несёт полноценную экшн-камеру.</div><div class="gbox"><b>Long Range (7"+)</b>Дальнолёт на Li-Ion сборках с обязательным <b>GPS</b> и возвратом домой.</div></div>'},
{ic:"⚙️",t:"6. Настройка дрона (Betaflight)",s:"Безопасность, вкладки, моторы и пропеллеры",b:'<div class="warn"><b>ЖЕЛЕЗНОЕ ПРАВИЛО:</b> Подключаешь дрон к ПК или батарее дома — <b>СНИМИ ПРОПЕЛЛЕРЫ!</b> Ошибка в настройках раскрутит моторы за долю секунды.</div><h4>1. Пошаговая настройка в Betaflight</h4><ul><li><b>1. Ports:</b> включи <i>Serial RX</i> на порту UART, куда припаян приёмник ELRS, и выбери протокол VTX (IRC Tramp / SmartAudio / MSP).</li><li><b>2. Receiver:</b> проверь, что при движении стиков полоски Roll, Pitch, Yaw и Throttle двигаются корректно (раскладка AETR1234).</li><li><b>3. Modes:</b> назначь на тумблеры <b>ARM</b> (запуск моторов), <b>ANGLE</b> (автовыравнивание для новичков), <b>BEEPER</b> (пищалка) и <b>FLIP OVER AFTER CRASH</b> (переворот при падении).</li><li><b>4. OSD:</b> выведи напряжение на банку, LQ, таймер и предупреждения (Warnings).</li></ul>'},
{ic:"✅",t:"7. Предполетный чек-лист",s:"Интерактивная проверка перед запуском",b:"<div id='clist'></div>"}
];
var cl=["Пропеллеры затянуты и установлены правильной стороной","Аккумулятор закреплён ремешком, балансирный разъём убран от лопастей","Напряжение батареи 4.20V (или 4.35V LiHV) на банку","На шлеме включена запись видео (DVR) на случай поиска дрона","Антенны на пульте, шлеме и дроне плотно прикручены","Люди и животные находятся на безопасном расстоянии позади пилота"];
var dc=JSON.parse(localStorage.getItem("pf_cl")||"[]");
function renderTopics(){
  document.getElementById("topics").innerHTML=data.map(function(x,i){
    return '<div class="card" id="tc-'+i+'"><div class="chead" onclick="toggleCard('+i+')"><div class="cicon">'+x.ic+'</div><div style="flex:1"><div class="ctitle">'+x.t+'</div><div class="csub">'+x.s+'</div></div><div style="color:var(--acc);font-weight:800">▾</div></div><div class="cbody">'+x.b+'</div></div>';
  }).join("");
  renderCl();
}
function toggleCard(i){document.getElementById("tc-"+i).classList.toggle("open")}
function renderCl(){
  var el=document.getElementById("clist");if(!el)return;
  el.innerHTML=cl.map(function(t,i){var c=dc.indexOf(i)>-1;return'<label class="chk '+(c?'done':'')+'"><input type="checkbox" '+(c?'checked':'')+' onchange="tCl('+i+')"><span>'+t+'</span></label>'}).join("")+'<button class="btn btn-out" onclick="dc=[];localStorage.setItem(\'pf_cl\',\'[]\');renderCl()">Сбросить галочки</button>';
}
function tCl(i){var p=dc.indexOf(i);if(p>-1)dc.splice(p,1);else dc.push(i);localStorage.setItem("pf_cl",JSON.stringify(dc));renderCl()}
#### Часть 2 из 3 (3D взрыв-схемы Tinywhoop, Cinewhoop и 5" с подсветкой деталей — вставьте сразу после Части 1)

```javascript
var scene,camera,renderer,droneGroup,raycaster,mouse,partMeshes={},rotX=0.42,rotY=0.55,isDrag=false,downX=0,downY=0,prevX=0,prevY=0,curType='whoop';
var builds={
  whoop:{
    title:"Сборка Tinywhoop (65–75 мм, 1S)",
    desc:"Главная особенность — плата <b>AIO (All-in-One)</b>, где полётный контроллер, регулятор моторов (ESC), приёмник ELRS и аналоговый VTX объединены в одну лёгкую плату весом ~4 г.",
    parts:[
      {id:"frame",name:"1. Пластиковая рама с дактами (75 мм)",info:"Лёгкая полипропиленовая рама с защитой винтов (например, Air75 / Meteor75). Защищает пропеллеры при ударах о стены и мебель."},
      {id:"aio",name:"2. Плата AIO 5-в-1 (FC + ESC + ELRS + VTX)",info:"«Мозг» и силовая часть на одной плате 25.5×25.5 мм. К ней паяются только 4 мотора и разъём питания."},
      {id:"motors",name:"3. Моторы 0802 (23000–27000KV) + Пропы",info:"Микромоторы под 1S батарею. Прямая пайка к плате экономит 1–1.5 г веса по сравнению с разъёмами."},
      {id:"cam",name:"4. Микро-камера (14×14 мм) + Канопа",info:"Лёгкая аналоговая камера (Caddx Ant / Pinch) в мягкой TPU-канопе, защищающей линзу при переворотах."},
      {id:"bat",name:"5. Аккумулятор 1S LiHV (450–550 mAh)",info:"Вставляется в отсек снизу рамы. Разъём BT2.0 или A30 даёт меньше просадок напряжения, чем старый PH2.0."}
    ]
  },
  cine:{
    title:"Сборка Cinewhoop (2.5–3 дюйма, 4S)",
    desc:"Карбоновая рама в защитных бамперах (дактах). Моторы часто ставятся <b>перевёрнутыми (Pusher)</b> для тяги, спереди стоит FPV-камера, а сверху — экшн-камера.",
    parts:[
      {id:"frame",name:"1. Карбоновая рама + защитные дакты",info:"Жёсткая база с мягкой защитой пропеллеров для безопасных полётов в помещениях и рядом с людьми."},
      {id:"aio",name:"2. Стек 20×20 мм или плата AIO",info:"Полётный контроллер F722/F405 + регулятор 35–45A. Управляет моторами и обрабатывает сигналы с пульта ELRS."},
      {id:"motors",name:"3. Моторы 1404 / 1505 (3500–4500KV)",info:"Тяговитые моторы под 4S батарею и 3-лопастные пропеллеры 2.5–3 дюйма для плавного полёта."},
      {id:"cam",name:"4. FPV-камера + Экшн-камера сверху",info:"Курсовая камера передаёт картинку в шлем пилота, а экшн-камера сверху (Naked GoPro / Action) пишет кино."},
      {id:"vtx",name:"5. Цифровой VTX (DJI O3 / O4 Pro / Walksnail)",info:"Передатчик в хвосте рамы — отправляет чёткое HD-видео с курсовой камеры прямо в шлем пилота."},
      {id:"bat",name:"6. Аккумулятор 4S LiPo (650–850 mAh)",info:"Крепится сверху на ремешок, силовой разъём XT30. Даёт 4–6 минут плавного полёта."}
    ]
  },
  five:{
    title:"Сборка 5\" Freestyle / Racing (6S)",
    desc:"Классическая мощная сборка с раздельным <b>двойным стеком (30.5×30.5 мм)</b>. Снизу стоит силовой регулятор с конденсатором, сверху — полётный контроллер.",
    parts:[
      {id:"frame",name:"1. Карбоновая рама 5\" (True-X / DeadCat)",info:"Толщина лучей 5–6 мм. В геометрии DeadCat передние лучи разведены шире, чтобы пропеллеры не лезли в кадр."},
      {id:"esc",name:"2. Регулятор оборотов ESC 4-в-1 (50–65A)",info:"Нижняя плата стека. Распределяет ток от батареи на 4 мотора. Сюда же паяется конденсатор 35V 1000uF от помех."},
      {id:"fc",name:"3. Полётный контроллер FC (F722 / H743)",info:"Верхняя плата стека с гироскопом. К ней паяются приёмник ELRS, GPS-модуль и видеопередатчик."},
      {id:"motors",name:"4. Моторы 2207 / 2306 (1750–1950KV)",info:"Мощные моторы под 6S аккумулятор и 5-дюймовые пропеллеры для резкой акробатики и скорости 120+ км/ч."},
      {id:"cam",name:"5. FPV-камера (19×19 мм) + Экшн-камера",info:"FPV-камера защищена в передних стойках рамы, а сверху на наклонном TPU-подиуме крепится GoPro."},
      {id:"vtx",name:"6. Мощный VTX (1.6W–2.5W или DJI O3/O4)",info:"Устанавливается в задней части рамы, антенна выводится сзади на TPU-креплении."},
      {id:"bat",name:"7. Аккумулятор 6S LiPo (1100–1400 mAh)",info:"Тяжёлая батарея с разъёмом XT60 крепится сверху по центру тяжести дрона."}
    ]
  }
};
function init3D(){
  var box=document.getElementById("canvas3d");
  if(!box||typeof THREE==="undefined")return;
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(45,box.clientWidth/box.clientHeight,0.1,100);
  camera.position.set(0,3.6,6.2);camera.lookAt(0,0.1,0);
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setSize(box.clientWidth,box.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  box.insertBefore(renderer.domElement,box.firstChild);
  raycaster=new THREE.Raycaster();mouse=new THREE.Vector2();
  scene.add(new THREE.AmbientLight(0xffffff,0.8));
  var dir=new THREE.DirectionalLight(0xff8844,0.95);dir.position.set(4,6,5);scene.add(dir);
  var dir2=new THREE.DirectionalLight(0x88aaff,0.6);dir2.position.set(-4,-3,-5);scene.add(dir2);
  droneGroup=new THREE.Group();scene.add(droneGroup);
  box.addEventListener("pointerdown",function(e){isDrag=true;downX=prevX=e.clientX;downY=prevY=e.clientY});
  window.addEventListener("pointerup",function(e){
    if(isDrag&&Math.hypot(e.clientX-downX,e.clientY-downY)<6)onTap3D(e);
    isDrag=false;
  });
  box.addEventListener("pointermove",function(e){
    if(!isDrag)return;
    rotY+=(e.clientX-prevX)*0.012;rotX+=(e.clientY-prevY)*0.012;
    rotX=Math.max(-1.2,Math.min(1.2,rotX));prevX=e.clientX;prevY=e.clientY;
  });
  buildDroneMesh('whoop');
  animate3D();
}
function onTap3D(e){
  var box=document.getElementById("canvas3d"),rect=box.getBoundingClientRect();
  mouse.x=((e.clientX-rect.left)/rect.width)*2-1;
  mouse.y=-((e.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(mouse,camera);
  var hits=raycaster.intersectObjects(droneGroup.children,true);
  if(hits.length>0){
    var obj=hits[0].object;
    while(obj&&!obj.userData.partId)obj=obj.parent;
    if(obj&&obj.userData.partId)selectPart(obj.userData.partId);
  }
}
function selectPart(id){
  var listEl=document.querySelector('.part-item[data-id="'+id+'"]');
  document.querySelectorAll(".part-item").forEach(function(p){p.classList.remove("sel")});
  if(listEl)listEl.classList.add("sel");
  Object.keys(partMeshes).forEach(function(k){
    partMeshes[k].forEach(function(m){
      m.traverse(function(c){
        if(c.material&&c.material.emissive){
          c.material.emissive.setHex(k===id?0xff5500:0x000000);
          c.material.emissiveIntensity=k===id?0.75:0;
        }
      });
    });
  });
  var part=builds[curType].parts.find(function(p){return p.id===id});
  var pop=document.getElementById("pop3d");
  if(part&&pop){
    pop.style.display="block";
    pop.innerHTML='<span class="xbtn" onclick="closePop(event)">✕</span><b>'+part.name+'</b><span>'+part.info+'</span>';
  }
}
function closePop(e){if(e)e.stopPropagation();document.getElementById("pop3d").style.display="none";}
function addPart(id,mesh){
  mesh.traverse(function(c){c.userData.partId=id});
  if(!partMeshes[id])partMeshes[id]=[];
  partMeshes[id].push(mesh);
  droneGroup.add(mesh);
}
function makeCameraUnit(scale,isAction){
  var g=new THREE.Group();
  var mBody=new THREE.MeshStandardMaterial({color:isAction?0x22252a:0x141619,roughness:0.3});
  var mLens=new THREE.MeshStandardMaterial({color:0x050505,metalness:0.8,roughness:0.1});
  var mGlass=new THREE.MeshStandardMaterial({color:0x1d4ed8,metalness:0.9,roughness:0.1});
  var body=new THREE.Mesh(new THREE.BoxGeometry(isAction?0.52:0.28,isAction?0.38:0.26,isAction?0.26:0.24),mBody);g.add(body);
  var barrel=new THREE.Mesh(new THREE.CylinderGeometry(isAction?0.13:0.09,isAction?0.13:0.09,0.12,16),mLens);
  barrel.rotation.x=Math.PI/2;barrel.position.set(isAction?-0.1:0,0,isAction?0.16:0.14);g.add(barrel);
  var glass=new THREE.Mesh(new THREE.CylinderGeometry(isAction?0.1:0.07,isAction?0.1:0.07,0.02,16),mGlass);
  glass.rotation.x=Math.PI/2;glass.position.set(isAction?-0.1:0,0,isAction?0.22:0.2);g.add(glass);
  g.scale.set(scale,scale,scale);return g;
}
function buildDroneMesh(type){
  if(!droneGroup)return;
  while(droneGroup.children.length>0)droneGroup.remove(droneGroup.children[0]);
  partMeshes={};closePop();
  var mCarbon=new THREE.MeshStandardMaterial({color:0x22262e,roughness:0.5});
  var mPlastic=new THREE.MeshStandardMaterial({color:0x2b303a,roughness:0.6});
  var mOrange=new THREE.MeshStandardMaterial({color:0xff6600,roughness:0.3});
  var mPCB=new THREE.MeshStandardMaterial({color:0x15803d,roughness:0.4});
  var mMotor=new THREE.MeshStandardMaterial({color:0xd97706,metalness:0.6,roughness:0.3});
  var mBat=new THREE.MeshStandardMaterial({color:0x2563eb,roughness:0.4});
  var pos=[[-1.25,0,-1.25],[1.25,0,-1.25],[-1.25,0,1.25],[1.25,0,1.25]];
  if(type==='whoop'){
    var base=new THREE.Mesh(new THREE.BoxGeometry(0.95,0.07,0.95),mPlastic);base.position.y=-0.15;addPart('frame',base);
    pos.forEach(function(p){
      var duct=new THREE.Mesh(new THREE.TorusGeometry(0.68,0.06,10,24),mPlastic);
      duct.rotation.x=Math.PI/2;duct.position.set(p[0]*0.78,-0.1,p[2]*0.78);addPart('frame',duct);
      var mot=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.18,16),mMotor);
      mot.position.set(p[0]*0.78,0.22,p[2]*0.78);addPart('motors',mot);
      var prop=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.02,0.14),mOrange);
      prop.position.set(p[0]*0.78,0.42,p[2]*0.78);addPart('motors',prop);
    });
    var aio=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.07,0.72),mPCB);aio.position.y=0.25;addPart('aio',aio);
    var can=new THREE.Mesh(new THREE.ConeGeometry(0.38,0.45,16),mOrange);can.position.set(0,0.68,-0.06);addPart('cam',can);
    var fpvCam=makeCameraUnit(0.9,false);fpvCam.position.set(0,0.62,0.45);fpvCam.rotation.x=-0.3;addPart('cam',fpvCam);
    var bat=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.18,1.15),mBat);bat.position.y=-0.62;addPart('bat',bat);
  }else if(type==='cine'){
    var pl=new THREE.Mesh(new THREE.BoxGeometry(1.25,0.08,1.7),mCarbon);pl.position.y=-0.18;addPart('frame',pl);
    var topP=new THREE.Mesh(new THREE.BoxGeometry(1.08,0.07,1.5),mCarbon);topP.position.y=0.52;addPart('frame',topP);
pos.forEach(function(p){
var duct=new THREE.Mesh(new THREE.CylinderGeometry(0.76,0.76,0.24,24,1,true),mOrange);
duct.position.set(p[0]*0.86,-0.12,p[2]*0.86);addPart('frame',duct);
var mot=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.24,16),mMotor);
mot.position.set(p[0]*0.86,-0.45,p[2]*0.86);addPart('motors',mot);
var prop=new THREE.Mesh(new THREE.BoxGeometry(1.25,0.02,0.18),mPlastic);
prop.position.set(p[0]*0.86,-0.66,p[2]*0.86);addPart('motors',prop);
});
var aio=new THREE.Mesh(new THREE.BoxGeometry(0.78,0.1,0.78),mPCB);aio.position.set(0,0.15,0.12);addPart('aio',aio);
var vtx=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.16,0.72),mCarbon);vtx.position.set(0,0.2,-0.52);addPart('vtx',vtx);
var fpvCam=makeCameraUnit(1.05,false);fpvCam.position.set(0,0.18,1.08);fpvCam.rotation.x=-0.25;addPart('cam',fpvCam);
var actCam=makeCameraUnit(0.95,true);actCam.position.set(0,0.96,0.52);actCam.rotation.x=-0.35;addPart('cam',actCam);
var bat=new THREE.Mesh(new THREE.BoxGeometry(0.68,0.4,0.95),mBat);bat.position.set(0,0.98,-0.28);addPart('bat',bat);
}else{
var arm1=new THREE.Mesh(new THREE.BoxGeometry(3.5,0.09,0.28),mCarbon);arm1.rotation.y=Math.PI/4;arm1.position.y=-0.2;addPart('frame',arm1);
var arm2=new THREE.Mesh(new THREE.BoxGeometry(3.5,0.09,0.28),mCarbon);arm2.rotation.y=-Math.PI/4;arm2.position.y=-0.2;addPart('frame',arm2);
var body=new THREE.Mesh(new THREE.BoxGeometry(0.95,0.1,2.15),mCarbon);body.position.y=-0.12;addPart('frame',body);
pos.forEach(function(p){
var mot=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.3,16),mMotor);
mot.position.set(p[0]*1.04,0.18,p[2]*1.04);addPart('motors',mot);
var prop=new THREE.Mesh(new THREE.BoxGeometry(1.75,0.02,0.22),mOrange);
prop.position.set(p[0]*1.04,0.48,p[2]*1.04);addPart('motors',prop);
});
var esc=new THREE.Mesh(new THREE.BoxGeometry(0.86,0.09,0.86),mPCB);esc.position.set(0,0.12,0.12);addPart('esc',esc);
var fc=new THREE.Mesh(new THREE.BoxGeometry(0.86,0.09,0.86),mPCB);fc.position.set(0,0.42,0.12);addPart('fc',fc);
var vtx=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.18,0.7),mCarbon);vtx.position.set(0,0.22,-0.72);addPart('vtx',vtx);
var topP=new THREE.Mesh(new THREE.BoxGeometry(0.92,0.07,1.95),mCarbon);topP.position.y=0.72;addPart('frame',topP);
var fpvCam=makeCameraUnit(1.15,false);fpvCam.position.set(0,0.28,1.25);fpvCam.rotation.x=-0.35;addPart('cam',fpvCam);
var actCam=makeCameraUnit(1.1,true);actCam.position.set(0,1.18,0.65);actCam.rotation.x=-0.45;addPart('cam',actCam);
var bat=new THREE.Mesh(new THREE.BoxGeometry(0.78,0.5,1.15),mBat);bat.position.set(0,1.22,-0.32);addPart('bat',bat);
}
}
function animate3D(){
requestAnimationFrame(animate3D);
if(!droneGroup||!renderer)return;
if(!isDrag)rotY+=0.004;
droneGroup.rotation.x=rotX;droneGroup.rotation.y=rotY;
renderer.render(scene,camera);
}
function setBuild(type,btn){
curType=type;
if(btn){
document.querySelectorAll(".sbtn").forEach(function(b){b.classList.remove("active")});
btn.classList.add("active");
}
buildDroneMesh(type);
var b=builds[type];
document.getElementById("buildInfo").innerHTML=''+b.title+''+b.desc+''+
b.parts.map(function(p){
return ''+p.name+''+p.info+'';
}).join("");
}

#### Часть 3 из 3 (Экзамен на 25 вопросов, переключение вкладок и запуск — вставьте в самом конце)

```javascript
var qq=[
{q:"1. Чем FPV-дрон в основном режиме Acro отличается от обычного дрона с GPS (например, Mavic)?",o:["Сам удерживает высоту и тормозит при отпускании стиков","Не удерживает горизонт и высоту сам — пилот полностью контролирует наклоны и газ","Летает только по заранее заданным точкам на карте","Не использует радиоуправление"],a:1},
{q:"2. Как работает цикл связи при полёте на FPV-дроне?",o:["Один кабель соединяет пульт и дрон","Команды с пульта идут в приёмник и полётный контроллер, а камера и VTX передают видео обратно в шлем","Видео передаётся через Bluetooth телефона","Полётный контроллер сам снимает видео без камеры"],a:1},
{q:"3. За что отвечает полётный контроллер (FC) на дроне?",o:["Только за зарядку аккумулятора","Считывает данные с гироскопа, обрабатывает команды с приёмника и управляет моторами через ESC","Передаёт видео в шлем без передатчика","Охлаждает раму в полёте"],a:1},
{q:"4. Какой протокол радиоуправления сегодня является главным стандартом в FPV?",o:["ExpressLRS (ELRS)","Wi-Fi 5 ГГц","Bluetooth 5.0","ИК-порт"],a:0},
{q:"5. В чём главное преимущество частоты ELRS 915 МГц перед 2.4 ГГц?",o:["Меньше размер антенны","Выше частота пакетов (1000 Гц)","Длинная волна лучше огибает препятствия и пробивает деревья на дальних дистанциях","Передаёт HD-видео"],a:2},
{q:"6. Для каких задач лучше подходит частота ELRS 2.4 ГГц?",o:["Для фристайла, вупов и гонок (компактные антенны и высокая частота обновления до 500–1000 Гц)","Только для подводных аппаратов","Только для полётов на 50 км","Для зарядки батарей"],a:0},
{q:"7. Что означает параметр Packet Rate (Гц) в настройках ELRS?",o:["Ёмкость аккумулятора","Частоту отправки пакетов управления от пульта к дрону","Температуру моторов","Разрешение камеры"],a:1},
{q:"8. Главное преимущество аналоговой видеосвязи перед цифровой?",o:["Картинка в разрешении 4K","Минимальная и постоянная задержка, низкая цена и плавное появление помех («снег»)","Полное отсутствие помех за бетонными стенами","Совместимость со шлемами DJI без переходников"],a:1},
{q:"9. Совместимы ли цифровые видеосистемы DJI, Walksnail и HDZero между собой напрямую?",o:["Да, любой шлем видит любой передатчик","Нет, системы разных брендов несовместимы между собой","Совместимы только на частоте 915 МГц","Совместимы после обновления Betaflight"],a:1},
{q:"10. Что произойдёт, если включить питание дрона без прикрученной антенны на видеопередатчике (VTX)?",o:["Увеличится дальность связи","Ничего не произойдёт","Передатчик перегреется и сгорит за полминуты","Дрон перейдёт в режим хранения"],a:2},
{q:"11. Что будет, если на дрон поставить антенну с правой поляризацией (RHCP), а на шлем — с левой (LHCP)?",o:["Картинка станет в 2 раза чётче","Потеряется до 90% дальности и качества видеосигнала","Увеличится время полёта","Изменится раскладка стиков"],a:1},
{q:"12. Какой показатель в шлеме (OSD) точнее всего говорит о стабильности радиосвязи ELRS?",o:["LQ (Link Quality)","KV моторов","mAh батареи","Угол наклона камеры"],a:0},
{q:"13. Что нужно делать, если показатель LQ (Link Quality) в полёте упал ниже 70%?",o:["Добавить газ на максимум","Срочно разворачивать дрон в сторону пилота","Выключить пульт","Переключить режим в Acro"],a:1},
{q:"14. Какое напряжение соответствует полностью заряженной 1 банке обычного LiPo-аккумулятора?",o:["3.50 В","3.80 В","4.20 В","4.35 В"],a:2},
{q:"15. При каком напряжении на 1 банку (под нагрузкой) нужно срочно сажать LiPo-батарею?",o:["4.20 В","3.85 В","3.30–3.35 В","2.50 В"],a:2},
{q:"16. Какое напряжение считается режимом хранения (Storage) для LiPo-аккумуляторов?",o:["3.80 В на банку","4.20 В на банку","3.20 В на банку","4.35 В на банку"],a:0},
{q:"17. Что такое Sag (просадка) аккумулятора?",o:["Вздутие батареи после удара","Временное падение напряжения под нагрузкой при резком газе","Полный выход батареи из строя","Потеря видеосигнала"],a:1},
{q:"18. Что означает параметр KV у бесколлекторных моторов?",o:["Вес мотора в граммах","Количество оборотов в минуту на 1 Вольт напряжения без нагрузки","Максимальный ток регулятора","Диаметр пропеллера"],a:1},
{q:"19. Какие моторы ставят на маленькие 1S Tinywhoop по сравнению с 5-дюймовыми 6S дронами?",o:["С гораздо более высоким KV (19000–27000KV)","С более низким KV (1000KV)","С одинаковым KV","Коллекторные без магнитов"],a:0},
{q:"20. С чего правильнее всего начать практику новичка после изучения теории?",o:["С покупки 5-дюймового дрона","С покупки пульта ELRS и 15–20 часов тренировок в симуляторе","С покупки дальнолёта с GPS","С полётов в квартире на 6S дроне"],a:1},
{q:"21. За что отвечает левый стик в стандартной раскладке Mode 2?",o:["Крен и тангаж (Roll / Pitch)","Газ и поворот вокруг оси (Throttle / Yaw)","Только переключение режимов","Мощность видеопередатчика"],a:1},
{q:"22. Какой класс дронов лучше всего подходит как первый реальный дрон для дома и тренировок?",o:["7-дюймовый Long Range","5-дюймовый Freestyle","Tinywhoop (65–75 мм)","Гоночный 6S коптер"],a:2},
{q:"23. Какое главное правило безопасности нужно соблюдать при настройке дрона дома?",o:["Включить VTX на максимальную мощность","Обязательно снять пропеллеры перед подключением батареи","Держать дрон в руке при включении","Калибровать гироскоп при работающих моторах"],a:1},
{q:"24. В чём главное конструктивное отличие сборки Tinywhoop от 5-дюймового дрона?",o:["У Tinywhoop используется единая плата AIO (всё в одном), а у 5\" — раздельный стек из ESC 4-в-1 и полётного контроллера","На Tinywhoop не ставят моторы","У 5-дюймового дрона нет полётного контроллера","Tinywhoop летает без аккумулятора"],a:0},
{q:"25. Как правильно устанавливаются пропеллеры на моторы дрона?",o:["Любой стороной, разницы нет","Высокой закруглённой кромкой лопасти вперёд по направлению вращения мотора","Острой тонкой кромкой вперёд по ходу вращения","Надписью вниз"],a:1}
];
var qa={};
function renderExam(){
  document.getElementById("qlist").innerHTML=qq.map(function(x,i){
    return '<div class="card"><div class="qq">'+x.q+'</div>'+x.o.map(function(o,j){
      var s="qopt";
      if(qa[i]!==undefined){if(j===x.a)s+=" ok";else if(j===qa[i])s+=" err"}
      return '<button class="'+s+'" onclick="ans('+i+','+j+')">'+o+'</button>';
    }).join("")+'</div>';
  }).join("");
}
function ans(i,j){
  if(qa[i]!==undefined)return;
  qa[i]=j;
  var answered=Object.keys(qa).length;
  document.getElementById("qstat").textContent="Отвечено: "+answered+" / "+qq.length;
  renderExam();
  if(answered===qq.length){
    var sc=0;qq.forEach(function(x,k){if(qa[k]===x.a)sc++});
    var r=document.getElementById("qres");r.style.display="block";
    var msg=sc>=22?"Блестяще! Ты отлично знаешь теорию FPV и готов к полётам!":(sc>=16?"Хороший результат! Повтори темы, где были ошибки, и будешь профи.":"Стоит ещё раз внимательно прочитать разделы в «Базе FPV» и пересдать.");
    r.innerHTML='<div style="font-size:34px;margin-bottom:8px">🏆</div><div style="font-weight:900;font-size:20px;margin-bottom:6px">Результат: '+sc+' из '+qq.length+'</div><p style="font-size:14px;color:#d1d5db;margin-bottom:14px">'+msg+'</p><button class="btn" onclick="resetExam()">Пройти экзамен заново</button>';
    r.scrollIntoView({behavior:"smooth"});
  }
}
function resetExam(){qa={};document.getElementById("qstat").textContent="Отвечено: 0 / 25";document.getElementById("qres").style.display="none";renderExam()}
function go(t,b){
  document.querySelectorAll(".tab").forEach(function(e){e.classList.remove("active")});
  document.querySelectorAll(".nbtn").forEach(function(e){e.classList.remove("active")});
  document.getElementById("t-"+t).classList.add("active");
  b.classList.add("active");
  window.scrollTo(0,0);
  if(t==='build'){
    if(!renderer)init3D();
    else{
      var box=document.getElementById("canvas3d");
      camera.aspect=box.clientWidth/box.clientHeight;camera.updateProjectionMatrix();
      renderer.setSize(box.clientWidth,box.clientHeight);
    }
  }
}
function openCh(){
  var link="https://t."+"me/proga_fpv_life";
  if(tg&&tg.openTelegramLink)tg.openTelegramLink(link);
  else window.open(link,"_blank");
}
renderTopics();setBuild('whoop');renderExam();
