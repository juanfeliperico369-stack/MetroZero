/* IDIOMAS (4.0) · la interfaz. Clave: la frase en español (las cifras son «#»). «t»: lo esencial en los doce idiomas. «en»: el resto en inglés. */
const IDIOMAS = { orden: ['en', 'pt', 'fr', 'de', 'it', 'ru', 'tr', 'id', 'ja', 'zh', 'ko'], t: `
Así se ve la ciudad~How the city looks~Como a cidade aparece~L’aspect de la ville~So sieht die Stadt aus~Come si vede la città~Как выглядит город~Şehrin görünümü~Tampilan kota~街の見え方~城市画面~도시 모습
Dibujada~Drawn~Desenhada~Dessinée~Gezeichnet~Disegnata~Рисованный~Çizim~Gambar~イラスト~手绘~그림
En 3D~In 3D~Em 3D~En 3D~In 3D~In 3D~В 3D~3D~3D~3D~3D~3D
Liviana~Light~Leve~Légère~Schlank~Leggera~Лёгкий~Hafif~Ringan~軽い~轻便~가벼움
Maqueta~Model~Maquete~Maquette~Modell~Plastico~Макет~Maket~Maket~ジオラマ~模型~디오라마
El valle en 3D~The valley in 3D~O vale em 3D~La vallée en 3D~Das Tal in 3D~La valle in 3D~Долина в 3D~Vadi 3D~Lembah dalam 3D~3Dの谷~3D山谷~3D 계곡
Preparando la ciudad…~Getting the city ready…~Preparando a cidade…~Préparation de la ville…~Die Stadt wird vorbereitet…~Preparo la città…~Готовим город…~Şehir hazırlanıyor…~Menyiapkan kota…~街を準備中…~正在准备城市…~도시 준비 중…
Interfaz~Interface~Interface~Interface~Oberfläche~Interfaccia~Интерфейс~Arayüz~Antarmuka~画面表示~界面~화면
Completa~Full~Completa~Complète~Vollständig~Completa~Полный~Tam~Lengkap~フル~完整~전체
Limpia~Clean~Limpa~Épurée~Aufgeräumt~Pulita~Чистый~Sade~Bersih~すっきり~简洁~깔끔하게
La campaña: cien niveles~The campaign: a hundred levels~A campanha: cem fases~La campagne : cent niveaux~Die Kampagne: hundert Level~La campagna: cento livelli~Кампания: сто уровней~Hikâye: yüz bölüm~Kampanye: seratus level~キャンペーン:全100レベル~战役:一百关~캠페인: 100개 레벨
La Línea Cien~The Hundred Line~A Linha Cem~La Ligne Cent~Die Linie Hundert~La Linea Cento~Линия Сто~Yüzüncü Hat~Jalur Seratus~百号線~百号线~100호선
Ciudad Libre~Free City~Cidade Livre~Ville Libre~Freie Stadt~Città Libera~Свободный город~Serbest Şehir~Kota Bebas~フリーシティ~自由城市~자유 도시
Camina, monta y maneja por el valle~Walk, ride and drive around the valley~Ande, pedale e dirija pelo vale~Marchez, roulez et conduisez dans la vallée~Geh, fahr und lenk durchs Tal~Cammina, pedala e guida per la valle~Ходи, катайся и води по долине~Vadide yürü, bin ve sür~Jalan, naik, dan menyetir di lembah~歩いて、乗って、谷を走ろう~在山谷里步行、骑行、驾驶~계곡을 걷고, 타고, 운전하세요
Sigue donde quedaste~Pick up where you left off~Continue de onde parou~Reprenez où vous en étiez~Mach weiter, wo du warst~Riprendi da dove eri~Продолжи с того же места~Kaldığın yerden devam et~Lanjutkan dari tempat terakhir~続きから~从上次的位置继续~이어서 하기
Todos los modos~All modes~Todos os modos~Tous les modes~Alle Modi~Tutte le modalità~Все режимы~Tüm modlar~Semua mode~すべてのモード~全部模式~모든 모드
Metro, Metroplús, Metrocable, bus, carrera y más~Metro, Metroplús, Metrocable, bus, race and more~Metrô, Metroplús, Metrocable, ônibus, corrida e mais~Métro, Metroplús, Metrocable, bus, course et plus~Metro, Metroplús, Metrocable, Bus, Rennen und mehr~Metro, Metroplús, Metrocable, bus, corsa e altro~Метро, Metroplús, Metrocable, автобус, гонка и другое~Metro, Metroplús, Metrocable, otobüs, yarış ve dahası~Metro, Metroplús, Metrocable, bus, balap, dan lainnya~メトロ、メトロプルス、ロープウェイ、バス、レースほか~地铁、快速公交、缆车、巴士、竞速等~지하철, 메트로플루스, 케이블카, 버스, 레이스 등
Tu red~Your Network~Sua Rede~Votre réseau~Dein Netz~La tua rete~Твоя сеть~Senin Ağın~Jaringanmu~きみの路線網~你的线网~나만의 노선망
Traza rutas y maneja el transporte del valle~Draw routes and run the valley's transit~Trace rotas e administre o transporte do vale~Tracez des lignes et gérez les transports~Zeichne Linien und leite den Nahverkehr~Traccia linee e gestisci i trasporti~Прокладывай маршруты и управляй транспортом~Hat çiz, vadinin ulaşımını yönet~Buat rute dan kelola transportasi lembah~路線を引いて谷の交通を運営~规划线路,经营山谷交通~노선을 그리고 교통을 운영하세요
Colección~Collection~Coleção~Collection~Sammlung~Collezione~Коллекция~Koleksiyon~Koleksi~コレクション~收藏~컬렉션
Cien piezas para tu personaje, tus trenes y tu cabina~A hundred pieces for your character, trains and cab~Cem peças para seu personagem, trens e cabine~Cent pièces pour votre personnage, vos trains et votre cabine~Hundert Teile für Figur, Züge und Führerstand~Cento pezzi per personaggio, treni e cabina~Сто предметов для героя, поездов и кабины~Karakterin, trenlerin ve kabinin için yüz parça~Seratus barang untuk karakter, kereta, dan kabinmu~キャラ・列車・運転台のための100アイテム~一百件物品,装扮角色、列车与驾驶室~캐릭터, 열차, 운전실을 위한 100개 아이템
La última vuelta~The Last Loop~A Última Volta~Le dernier tour~Die letzte Runde~L'ultimo giro~Последний круг~Son Tur~Putaran Terakhir~最後のひと回り~最后一圈~마지막 한 바퀴
Aprende a usar el Metro~Learn to use the Metro~Aprenda a usar o Metrô~Apprendre à utiliser le métro~Lerne, die Metro zu nutzen~Impara a usare la metro~Как пользоваться метро~Metroyu kullanmayı öğren~Belajar naik Metro~メトロの乗り方~学会乘坐地铁~지하철 이용법 배우기
Jugar juntos~Play together~Jogar juntos~Jouer ensemble~Zusammen spielen~Gioca insieme~Играть вместе~Birlikte oyna~Main bersama~いっしょに遊ぶ~一起玩~함께 하기
Apóyanos~Support us~Apoie-nos~Soutenez-nous~Unterstütze uns~Sostienici~Поддержать нас~Bize destek ol~Dukung kami~応援する~支持我们~후원하기
Tienda~Shop~Loja~Boutique~Shop~Negozio~Магазин~Mağaza~Toko~ショップ~商店~상점
Donar, descargar y dónde jugar~Donate, download and where to play~Doar, baixar e onde jogar~Dons, téléchargements et où jouer~Spenden, Downloads und wo du spielen kannst~Dona, scarica e dove giocare~Пожертвовать, скачать и где играть~Bağış, indirme ve nerede oynanır~Donasi, unduh, dan tempat bermain~寄付・ダウンロード・遊べる場所~捐助、下载与游玩平台~후원, 다운로드, 플레이할 곳
Piezas sueltas y versión desbloqueada~Single pieces and the unlocked version~Peças avulsas e versão desbloqueada~Pièces à l'unité et version débloquée~Einzelteile und Vollversion~Pezzi singoli e versione sbloccata~Отдельные предметы и полная версия~Tek parçalar ve kilitsiz sürüm~Barang satuan dan versi terbuka~単品アイテムと全解放版~单件物品与完整解锁版~개별 아이템과 잠금 해제판
Ajustes~Settings~Configurações~Réglages~Einstellungen~Impostazioni~Настройки~Ayarlar~Pengaturan~設定~设置~설정
Idioma~Language~Idioma~Langue~Sprache~Lingua~Язык~Dil~Bahasa~言語~语言~언어
Nombre~Name~Nome~Nom~Name~Nome~Имя~Ad~Nama~名前~名字~이름
Sonido~Sound~Som~Son~Ton~Audio~Звук~Ses~Suara~サウンド~声音~소리
Música~Music~Música~Musique~Musik~Musica~Музыка~Müzik~Musik~音楽~音乐~음악
Vibración~Vibration~Vibração~Vibration~Vibration~Vibrazione~Вибрация~Titreşim~Getaran~振動~震动~진동
Sí~Yes~Sim~Oui~Ja~Sì~Да~Evet~Ya~はい~是~예
No~No~Não~Non~Nein~No~Нет~Hayır~Tidak~いいえ~否~아니요
Encendido~On~Ligado~Activé~An~Attivo~Вкл.~Açık~Nyala~オン~开~켜짐
Apagado~Off~Desligado~Désactivé~Aus~Spento~Выкл.~Kapalı~Mati~オフ~关~꺼짐
Listo~Done~Pronto~Terminé~Fertig~Fatto~Готово~Tamam~Selesai~完了~完成~완료
Cerrar~Close~Fechar~Fermer~Schließen~Chiudi~Закрыть~Kapat~Tutup~閉じる~关闭~닫기
Cancelar~Cancel~Cancelar~Annuler~Abbrechen~Annulla~Отмена~İptal~Batal~キャンセル~取消~취소
Después~Later~Depois~Plus tard~Später~Dopo~Позже~Sonra~Nanti~あとで~以后再说~나중에
Seguir~Continue~Continuar~Continuer~Weiter~Avanti~Дальше~Devam~Lanjut~つづける~继续~계속
Seguir (#)~Continue (#)~Continuar (#)~Continuer (#)~Weiter (#)~Avanti (#)~Дальше (#)~Devam (#)~Lanjut (#)~つづける (#)~继续 (#)~계속 (#)
Saltar~Skip~Pular~Passer~Überspringen~Salta~Пропустить~Atla~Lewati~スキップ~跳过~건너뛰기
Empezar~Start~Começar~Commencer~Los geht's~Inizia~Начать~Başla~Mulai~はじめる~开始~시작
Empezar la historia~Start the story~Começar a história~Commencer l'histoire~Geschichte beginnen~Inizia la storia~Начать историю~Hikâyeye başla~Mulai cerita~物語をはじめる~开始故事~이야기 시작
Pausa~Paused~Pausa~Pause~Pause~Pausa~Пауза~Duraklatıldı~Jeda~ポーズ~暂停~일시정지
▶ Continuar~▶ Resume~▶ Continuar~▶ Reprendre~▶ Fortsetzen~▶ Riprendi~▶ Продолжить~▶ Devam et~▶ Lanjutkan~▶ 再開~▶ 继续~▶ 계속하기
↻ Reiniciar~↻ Restart~↻ Reiniciar~↻ Recommencer~↻ Neu starten~↻ Ricomincia~↻ Заново~↻ Yeniden başlat~↻ Ulangi~↻ やり直す~↻ 重新开始~↻ 다시 시작
Salir~Quit~Sair~Quitter~Beenden~Esci~Выйти~Çık~Keluar~やめる~退出~나가기
Volver~Back~Voltar~Retour~Zurück~Indietro~Назад~Geri~Kembali~戻る~返回~뒤로
Nivel #~Level #~Fase #~Niveau #~Level #~Livello #~Уровень #~Bölüm #~Level #~レベル #~第#关~레벨 #
Seguir · nivel #~Continue · level #~Continuar · fase #~Continuer · niveau #~Weiter · Level #~Continua · livello #~Дальше · уровень #~Devam · bölüm #~Lanjut · level #~つづき · レベル #~继续 · 第#关~계속 · 레벨 #
Temporada #~Season #~Temporada #~Saison #~Staffel #~Stagione #~Сезон #~Sezon #~Musim #~シーズン #~第#季~시즌 #
Temporada # de #~Season # of #~Temporada # de #~Saison # sur #~Staffel # von #~Stagione # di #~Сезон # из #~Sezon # / #~Musim # dari #~シーズン # / #~第#季,共#季~시즌 # / #
Nivel # terminado~Level # complete~Fase # concluída~Niveau # terminé~Level # geschafft~Livello # completato~Уровень # пройден~Bölüm # tamamlandı~Level # selesai~レベル # クリア~第#关完成~레벨 # 완료
Todavía no~Not yet~Ainda não~Pas encore~Noch nicht~Non ancora~Ещё нет~Henüz değil~Belum~あと少し~还没成功~아직이에요
Otra vez~Try again~De novo~Réessayer~Nochmal~Riprova~Ещё раз~Tekrar dene~Coba lagi~もう一度~再试一次~다시 하기
Seguir la historia~Go on with the story~Seguir a história~Continuer l'histoire~Geschichte fortsetzen~Continua la storia~Продолжить историю~Hikâyeye devam et~Lanjutkan cerita~物語をすすめる~继续故事~이야기 계속
Volver a la campaña~Back to the campaign~Voltar à campanha~Retour à la campagne~Zurück zur Kampagne~Torna alla campagna~Вернуться к кампании~Hikâyeye dön~Kembali ke kampanye~キャンペーンへ戻る~返回战役~캠페인으로 돌아가기
Experiencia~Experience~Experiência~Expérience~Erfahrung~Esperienza~Опыт~Deneyim~Pengalaman~経験値~经验~경험치
Pasajes~Tickets~Passagens~Tickets~Fahrscheine~Biglietti~Билеты~Biletler~Tiket~きっぷ~车票~승차권
# pasajes~# tickets~# passagens~# tickets~# Fahrscheine~# biglietti~Билеты: #~# bilet~# tiket~きっぷ #枚~#张车票~승차권 #장
Usar ya~Use now~Usar agora~Utiliser~Jetzt benutzen~Usa ora~Надеть~Şimdi kullan~Pakai sekarang~今すぐ使う~立即使用~지금 사용
Cambiar~Change~Mudar~Changer~Ändern~Cambia~Изменить~Değiştir~Ubah~変更~更换~바꾸기
Tuya~Yours~Sua~À vous~Deins~Tuo~Твоё~Senin~Milikmu~入手済み~已拥有~보유 중
Mi personaje~My character~Meu personagem~Mon personnage~Meine Figur~Il mio personaggio~Мой герой~Karakterim~Karakterku~マイキャラ~我的角色~내 캐릭터
Tu personaje~Your character~Seu personagem~Votre personnage~Deine Figur~Il tuo personaggio~Твой герой~Karakterin~Karaktermu~きみのキャラ~你的角色~내 캐릭터
🎲 Al azar~🎲 Random~🎲 Aleatório~🎲 Au hasard~🎲 Zufall~🎲 A caso~🎲 Случайно~🎲 Rastgele~🎲 Acak~🎲 ランダム~🎲 随机~🎲 무작위
Camisetas~T-shirts~Camisetas~T-shirts~T-Shirts~Magliette~Футболки~Tişörtler~Kaus~Tシャツ~T恤~티셔츠
Pantalones~Trousers~Calças~Pantalons~Hosen~Pantaloni~Брюки~Pantolonlar~Celana~ズボン~裤子~바지
Zapatos~Shoes~Sapatos~Chaussures~Schuhe~Scarpe~Обувь~Ayakkabılar~Sepatu~くつ~鞋子~신발
Gorros y sombreros~Caps and hats~Bonés e chapéus~Casquettes et chapeaux~Mützen und Hüte~Berretti e cappelli~Кепки и шляпы~Kepler ve şapkalar~Topi~ぼうし~帽子~모자
Accesorios~Accessories~Acessórios~Accessoires~Accessoires~Accessori~Аксессуары~Aksesuarlar~Aksesori~アクセサリー~配饰~액세서리
Colores de pelo~Hair colours~Cores de cabelo~Couleurs de cheveux~Haarfarben~Colori di capelli~Цвета волос~Saç renkleri~Warna rambut~髪の色~发色~머리 색
Pinturas~Paints~Pinturas~Peintures~Lacke~Vernici~Краски~Boyalar~Cat~ペイント~涂装~페인트
Libreas de tus trenes y buses~Train and bus liveries~Pinturas de trens e ônibus~Livrées de trains et de bus~Zug- und Buslackierungen~Livree di treni e bus~Раскраски поездов и автобусов~Tren ve otobüs kaplamaları~Corak kereta dan bus~列車とバスの塗装~列车与巴士涂装~열차·버스 도색
Bocinas~Horns~Buzinas~Klaxons~Hupen~Clacson~Гудки~Kornalar~Klakson~警笛~喇叭~경적
Colgantes de cabina~Cab charms~Enfeites de cabine~Pendentifs de cabine~Kabinenanhänger~Ciondoli da cabina~Подвески в кабину~Kabin süsleri~Gantungan kabin~運転台のお守り~驾驶室挂饰~운전실 장식
Marcos de viñeta~Panel frames~Molduras de quadrinho~Cadres de case~Panelrahmen~Cornici delle vignette~Рамки кадров~Çerçeveler~Bingkai panel~コマの枠~分镜边框~컷 테두리
Temas de la interfaz~Interface themes~Temas da interface~Thèmes d'interface~Oberflächenthemen~Temi dell'interfaccia~Темы интерфейса~Arayüz temaları~Tema antarmuka~画面テーマ~界面主题~화면 테마
Títulos~Titles~Títulos~Titres~Titel~Titoli~Звания~Unvanlar~Gelar~称号~称号~칭호
Cinemáticas~Cutscenes~Cinemáticas~Cinématiques~Filmszenen~Filmati~Ролики~Ara sahneler~Sinematik~ムービー~过场动画~시네마틱
Abrir todo~Unlock everything~Abrir tudo~Tout débloquer~Alles freischalten~Sblocca tutto~Открыть всё~Her şeyi aç~Buka semuanya~すべて解放~全部解锁~모두 열기
Versión desbloqueada~Unlocked version~Versão desbloqueada~Version débloquée~Vollversion~Versione sbloccata~Полная версия~Kilitsiz sürüm~Versi terbuka~全解放版~完整解锁版~잠금 해제판
Restaurar compras~Restore purchases~Restaurar compras~Restaurer les achats~Käufe wiederherstellen~Ripristina acquisti~Восстановить покупки~Satın alımları geri yükle~Pulihkan pembelian~購入を復元~恢复购买~구매 복원
Muy pronto~Coming soon~Em breve~Bientôt~Demnächst~Presto~Скоро~Çok yakında~Segera~近日公開~即将推出~곧 출시
Anuncio~Ad~Anúncio~Publicité~Werbung~Pubblicità~Реклама~Reklam~Iklan~広告~广告~광고
Metro~Metro~Metrô~Métro~Metro~Metro~Метро~Metro~Metro~メトロ~地铁~지하철
Tranvía~Tram~Bonde~Tramway~Straßenbahn~Tram~Трамвай~Tramvay~Trem~路面電車~有轨电车~트램
Cable~Cable car~Teleférico~Téléphérique~Seilbahn~Funivia~Канатная дорога~Teleferik~Kereta gantung~ロープウェイ~缆车~케이블카
Bus de ruta~City bus~Ônibus~Bus~Stadtbus~Autobus~Автобус~Otobüs~Bus kota~路線バス~公交车~시내버스
Alimentador~Feeder bus~Alimentador~Navette~Zubringerbus~Navetta~Подвозной автобус~Besleme otobüsü~Bus pengumpan~フィーダーバス~接驳巴士~지선버스
Ruta nueva~New route~Nova rota~Nouvelle ligne~Neue Linie~Nuova linea~Новый маршрут~Yeni hat~Rute baru~新しい路線~新建线路~새 노선
Rutas #~Routes #~Rotas #~Lignes #~Linien #~Linee #~Маршруты #~Hatlar #~Rute #~路線 #~线路 #~노선 #
Taller~Workshop~Oficina~Atelier~Werkstatt~Officina~Мастерская~Atölye~Bengkel~工場~维修~정비소
Ánimo~Mood~Ânimo~Moral~Stimmung~Umore~Настроение~Moral~Suasana hati~気分~民意~민심
Flota~Fleet~Frota~Flotte~Flotte~Flotta~Парк~Filo~Armada~車両~车队~차량
Abrir~Open~Abrir~Ouvrir~Öffnen~Apri~Открыть~Aç~Buka~開業~开通~개통
Deshacer~Undo~Desfazer~Annuler l'arrêt~Rückgängig~Annulla~Отменить~Geri al~Urungkan~元に戻す~撤销~되돌리기
Toca el primer lugar en el mapa~Tap the first place on the map~Toque o primeiro lugar no mapa~Touchez le premier lieu sur la carte~Tippe den ersten Ort auf der Karte an~Tocca il primo luogo sulla mappa~Коснись первой точки на карте~Haritada ilk yere dokun~Ketuk tempat pertama di peta~地図で最初の場所をタップ~点击地图上的第一个地点~지도에서 첫 장소를 누르세요
¿Quién llega a las cuatro y media de la mañana?~Who arrives at half past four in the morning?~Quem chega às quatro e meia da manhã?~Qui arrive à quatre heures et demie du matin ?~Wer kommt um halb fünf Uhr morgens an?~Chi arriva alle quattro e mezza del mattino?~Кто приезжает в половине пятого утра?~Sabahın dört buçuğunda kim geliyor?~Siapa yang tiba pukul setengah lima pagi?~朝四時半に着くのは誰?~清晨四点半,来的是谁?~새벽 네 시 반, 누가 도착하나요?
Alguien que viene de lejos~Someone from far away~Alguém que vem de longe~Quelqu'un qui vient de loin~Jemand von weit her~Qualcuno che viene da lontano~Тот, кто приехал издалека~Uzaktan gelen biri~Seseorang dari jauh~遠くから来た人~远方来客~멀리서 온 사람
Una maleta, una postal de la abuela y ningún contacto.~A suitcase, a postcard from grandma and nobody to call.~Uma mala, um postal da avó e nenhum contato.~Une valise, une carte postale de grand-mère et aucun contact.~Ein Koffer, Omas Postkarte und niemand, den man kennt.~Una valigia, una cartolina della nonna e nessun contatto.~Чемодан, бабушкина открытка и ни одного знакомого.~Bir valiz, büyükanneden bir kartpostal ve tanıdık kimse yok.~Sebuah koper, kartu pos dari nenek, dan tak kenal siapa pun.~スーツケースと祖母の絵はがき。知り合いはいない。~一只箱子,一张外婆的明信片,没有熟人。~여행 가방 하나, 할머니의 엽서, 아는 사람은 없음.
Alguien de aquí~Someone from here~Alguém daqui~Quelqu'un d'ici~Jemand von hier~Qualcuno di qui~Местный житель~Buralı biri~Seseorang dari sini~この街の人~本地人~이곳 사람
Toda la vida en la ciudad y solo conoce tres esquinas.~A whole life in the city and only knows three corners.~A vida toda na cidade e só conhece três esquinas.~Toute une vie en ville et ne connaît que trois coins de rue.~Ein Leben lang in der Stadt und kennt nur drei Ecken.~Una vita in città e conosce solo tre angoli.~Всю жизнь в городе, а знает три перекрёстка.~Ömrü bu şehirde geçmiş ama üç köşe biliyor.~Seumur hidup di kota, hanya tahu tiga sudutnya.~ずっとこの街にいるのに、知っているのは角を三つだけ。~一辈子住在城里,却只认得三个街角。~평생 이 도시에 살았지만 아는 모퉁이는 셋뿐.
¿Qué le sirvo?~What will it be?~O que vai querer?~Je vous sers quoi ?~Was darf's sein?~Cosa ti do?~Что вам подать?~Ne alırsınız?~Mau pesan apa?~何にします?~来点什么?~뭘 드릴까요?
Tiempo~Time~Tempo~Temps~Zeit~Tempo~Время~Süre~Waktu~タイム~时间~시간
Puntos~Points~Pontos~Points~Punkte~Punti~Очки~Puan~Poin~スコア~得分~점수
Pasajeros~Passengers~Passageiros~Passagers~Fahrgäste~Passeggeri~Пассажиры~Yolcular~Penumpang~乗客~乘客~승객
Errores~Mistakes~Erros~Erreurs~Fehler~Errori~Ошибки~Hatalar~Kesalahan~ミス~失误~실수
Créditos~Credits~Créditos~Crédits~Mitwirkende~Riconoscimenti~Авторы~Emeği geçenler~Kredit~クレジット~制作信息~크레딧
Exportar partidas~Export saves~Exportar jogos~Exporter les parties~Spielstände exportieren~Esporta partite~Экспорт сохранений~Kayıtları dışa aktar~Ekspor simpanan~セーブを書き出す~导出存档~저장 내보내기
Importar partidas~Import saves~Importar jogos~Importer les parties~Spielstände importieren~Importa partite~Импорт сохранений~Kayıtları içe aktar~Impor simpanan~セーブを読み込む~导入存档~저장 가져오기
Buenos días~Good morning~Bom dia~Bonjour~Guten Morgen~Buongiorno~Доброе утро~Günaydın~Selamat pagi~おはよう~早上好~좋은 아침이에요
Medellín y el Valle de Aburrá en metro, tranvía, cable y bus~Medellín and the Aburrá Valley by metro, tram, cable car and bus~Medellín e o Vale de Aburrá de metrô, bonde, teleférico e ônibus~Medellín et la vallée d'Aburrá en métro, tram, téléphérique et bus~Medellín und das Aburrá-Tal mit Metro, Tram, Seilbahn und Bus~Medellín e la valle di Aburrá in metro, tram, funivia e bus~Медельин и долина Абурра на метро, трамвае, канатке и автобусе~Metro, tramvay, teleferik ve otobüsle Medellín ve Aburrá Vadisi~Medellín dan Lembah Aburrá dengan metro, trem, kereta gantung, dan bus~メトロ、路面電車、ロープウェイ、バスでめぐるメデジンとアブラ谷~乘地铁、电车、缆车和巴士游历麦德林与阿布拉山谷~지하철, 트램, 케이블카, 버스로 만나는 메데인과 아부라 계곡
`, en: `
La ciudad en 3D se dibuja con Three.js, © Three.js Authors, licencia MIT, incluido dentro del juego.~The 3D city is drawn with Three.js, © Three.js Authors, MIT licence, bundled inside the game.
Windows, macOS y Linux~Windows, macOS and Linux
El juego completo, gratis y sin internet, con la ciudad en 3D.~The full game, free and offline, with the 3D city.
El Valle de Aburrá entero, a tu ritmo. ● sube o aborda, 👁 acerca y aleja, ⏫ deja fijo el acelerador, 📋 abre los modos y tu diario, y el minimapa te lleva a donde quieras.~The whole Aburrá Valley at your own pace. ● gets on or boards, 👁 zooms in and out, ⏫ holds the throttle, 📋 opens the modes and your journal, and the minimap takes you anywhere.
Así se ve la ciudad (Ciudad Libre y buses)~How the city looks (Free City and buses)
Cómo se ve la ciudad~How the city looks
Este aparato no puede mostrar el 3D~This device can’t show 3D
No se pudo abrir el 3D aquí: sigues en la ciudad dibujada~3D couldn’t open here: you’re still in the drawn city
Sin internet para traer esta parte en 3D: sigues en la ciudad dibujada~No internet to load this part in 3D: you’re still in the drawn city
¿Va lento? En Pausa puedes pasar a la ciudad dibujada~Running slow? Switch to the drawn city from Pause
Jugar~Play
Menú principal~Main menu
Elige tu viaje~Choose your trip
Niveles~Levels
Siguiente ▶~Next ▶
Sin conexión~Offline
Ver demostración~Watch demo
Buenos días, Aprendiz~Good morning, Apprentice
Buenas tardes~Good afternoon
Buenas noches~Good evening
Aprendiz~Apprentice
Cívica, líneas, transbordos y Cultura Metro~Travel card, lines, transfers and Metro Culture
La historia de Rosalba, el último viaje antes de jubilarse~Rosalba's story: the last trip before retiring
En el mismo celular o en la misma red Wi‑Fi~On the same phone or the same Wi‑Fi network
En servicio, #~In service, #
Cerrado, abre a las #~Closed, opens at #
Servicio de # a #~Service from # to #
Misiones de hoy~Today's missions
🔥 # días seguidos · 🏅 # de #~🔥 # days in a row · 🏅 # of #
Arma # metrocables~Build # cable cars
Lleva # alimentadores~Dispatch # feeder buses
Cruza # buses de Metroplús~Get # Metroplús buses across
🏅 Logros~🏅 Achievements
📷 Álbum #/#~📷 Album #/#
🎨 Tema~🎨 Theme
Reto del día~Daily challenge
La campaña: cien niveles, diez temporadas y una pregunta que nadie sabe contestar.~The campaign: a hundred levels, ten seasons and one question nobody can answer.
Recorre el Valle de Aburrá real: a pie, en bici, skate, patines, monopatín, carro, taxi o moto, o de pasajero en el metro, el tranvía, los cables y los buses. Oficios por la radio y la gente de EnCicla.~Roam the real Aburrá Valley: on foot, by bike, skateboard, skates, scooter, car, taxi or motorbike, or as a passenger on the metro, the tram, the cable cars and the buses. Jobs come in over the radio.
Abierto~Open
Traza rutas nuevas de metro, cable, Metroplús y bus, remodela las de hoy y haz que la ciudad se mueva.~Draw new metro, cable car, Metroplús and bus routes, rework today's lines and keep the city moving.
Metroplús y alimentadores~Metroplús and feeders
Simulador de bus en vista cenital: de estación a estación por las calles reales, con pasajeros, semáforos y tráfico.~Top-down bus simulator: station to station on the real streets, with passengers, traffic lights and traffic.
Conduce el metro y el tranvía: vista panorámica #D del valle y cabina en primera persona con su consola.~Drive the metro and the tram: a #D panorama of the valley and a first-person cab with its console.
Tranvía de Ayacucho~Ayacucho Tram
Conduce el tranvía por la calle: sube la loma de Ayacucho, toca la campana en los cruces con gente y para en cada estación.~Drive the tram along the street: climb Ayacucho hill, ring the bell at busy crossings and stop at every station.
Metrocable~Metrocable
Opera la línea y viaja sobre la loma: viento, tormentas y miradores.~Run the line and ride over the hillside: wind, storms and lookouts.
Carrera sin fin~Endless Race
Rosalba y su nieta: ahora se juega en el mapa, tomando el metro, los cables y los buses, y manejando cada vehículo. Todos los capítulos abiertos desde el principio.~Rosalba and her granddaughter: played on the map, taking the metro, cable cars and buses and driving every vehicle. All chapters open from the start.
# cap. abiertos~# chapters open
Cívica, cómo viajar, transbordos, horarios, líneas y Cultura Metro.~Travel card, how to ride, transfers, hours, lines and Metro Culture.
🧭 Turismo por el valle~🧭 Sightseeing in the valley
La Red~The Network
Panorámica del valle: líneas, datos curiosos y tu flota.~A panorama of the valley: lines, curious facts and your fleet.
Juntos~Together
Duelo en el mismo celular, Wi‑Fi sin internet o servidor local.~Duel on one phone, over Wi‑Fi without internet or on a local server.
Retos rápidos: agujas del Puesto de Control, semáforos, reparto de buses, armar el cable y bus en #D.~Quick challenges: Control Room switches, traffic lights, bus dispatch, cable building and a #D bus.
Cómo se juega~How to play
Opcional: pasos cortos para cada modo. Se puede saltar.~Optional: short steps for each mode. You can skip it.
¿Primera vez? Abajo en el menú está «❓ Cómo se juega» (opcional).~First time? «❓ How to play» is at the bottom of the menu (optional).
Tu cabina~Your cab
Voz de anuncios (“Próxima estación…”)~Announcements (“Next station…”)
Cabina del Metro y Tranvía~Metro and tram cab
Realista (llave y sentido)~Realistic (key and direction)
Rápida (arranca de una)~Quick (ready to go)
Reloj del juego (día y noche)~Game clock (day and night)
×# (# min = media hora)~×# (# min = half an hour)
Hora real~Real time
Siempre de día~Always day
Siempre de noche~Always night
Ángulo de la cámara (Ciudad Libre y mapas)~Camera angle (Free City and maps)
Clásica~Classic
Más inclinada~More tilted
Casi cenital~Almost top-down
Calidad gráfica~Graphics quality
Normal~Normal
Celular modesto~Modest phone
⚙ Flexibilidad~⚙ Flexibility
Manejo de los modos~Driving style
🎓 Realista~🎓 Realistic
Mano (Ciudad Libre)~Hand (Free City)
Diestra~Right
Zurda: joystick a la derecha~Left: joystick on the right
✂ Pantalla en #D (Ciudad Libre)~✂ #D screen (Free City)
En mitades: arriba cámara, abajo manejo~Split: camera above, controls below
Clásica: joystick amplio~Classic: wide joystick
Joystick (Ciudad Libre)~Joystick (Free City)
Fácil: apunta hacia donde vas~Easy: point where you're going
Clásico: los lados giran~Classic: sides steer
🎯 Giro~🎯 Steering
Suave~Soft
Rápido~Fast
🚗 Velocidad de los vehículos (Ciudad Libre)~🚗 Vehicle speed (Free City)
⏫ Acelerador fijo al subir~⏫ Cruise on when boarding
✨ Gráficos #D (Motor City # Realismo)~✨ #D graphics (Motor City # Realism)
Realista (ladrillo, asfalto y tono)~Realistic (brick, asphalt and tone)
Clásico liviano~Light classic
🔠 Tamaño de botones~🔠 Button size
Pequeño~Small
Mediano~Medium
Grande~Large
📏 Calidad #D~📏 #D quality
Automática~Automatic
Alta~High
Media~Medium
Baja~Low
📏 Medir mi celular~📏 Test my phone
Medir mi celular~Test my phone
🛰 Cenital nuevo · Ciudad Libre y Bus~🛰 New top-down view · Free City and Bus
Borrar progreso~Erase progress
Ofrecer «Cómo se juega» (nunca sale solo)~Offer «How to play» (never pops up by itself)
Datos del mapa~Map data
¿Te gusta pedalear?~Like cycling?
Juega EnCicla~Play EnCicla
, el juego hermano sobre las bicis públicas del valle.~, the sister game about the valley's public bikes.
Extras~Extras
Retos cortos para jugar en familia o en duelo de mesa. Todos abiertos desde el inicio.~Short challenges for the family or a tabletop duel. All open from the start.
Despacho · agujas del Puesto de Control~Dispatch · Control Room switches
Semáforos · cruces de Metroplús (Traffix)~Traffic lights · Metroplús crossings
Reparto · buses por colores~Sorting · buses by colour
Arma el cable · puzle~Build the cable · puzzle
Al volante #D · buses en primera persona~At the wheel #D · first-person buses
Aprendiz · nivel #~Apprentice · level #
En la ciudad~In the city
Historia completa~Story complete
Terminaste la historia~You finished the story
Empezar otra~Start another
¿Otra historia?~Another story?
Vuelves a la primera hoja y puedes decidir distinto. Todo lo que ganaste sigue siendo tuyo.~You go back to page one and can choose differently. Everything you earned stays yours.
Quedarme~Stay
La historia sigue~The story goes on
No salió. La ciudad siguió andando, y tú con ella.~It didn't work out. The city kept moving, and so did you.
La pieza te espera aquí para cuando vuelvas.~The piece waits here for when you come back.
Pasar la hoja~Turn the page
Final · Corazón~Ending · Heart
Final · Cabeza~Ending · Head
Final · Calle~Ending · Street
Fin~The end
Meta extra~Bonus goal
# estrellas~# stars
Nivel de jugador~Player level
Se abrió el modo~Mode unlocked
Tú~You
# de # piezas. Cada nivel de la campaña entrega una; también se cambian por pasajes.~# of # pieces. Each campaign level gives you one; you can also trade tickets for them.
Usar~Use
Quitar~Take off
Puesta~Wearing
Un juego hecho en Medellín, sin cuentas y sin internet. Tu partida es tuya.~A game made in Medellín, with no accounts and no internet. Your save is yours.
Todo abierto, gratis~Everything open, free
En la página puedes ganarte las cien piezas jugando o abrirlas de una vez, junto con los cien niveles.~On this page you can earn the hundred pieces by playing or open them all at once, along with the hundred levels.
Volver a ganármelo jugando~Go back to earning it by playing
Versión completa~Full version
Todo es tuyo y no hay anuncios. Sigue la historia a tu ritmo o salta a donde quieras. Gracias.~Everything is yours and there are no ads. Follow the story at your own pace or jump anywhere. Thank you.
Todas las piezas, todas las temporadas y todos los niveles, para siempre y sin anuncios. Un solo pago.~Every piece, every season and every level, forever and without ads. One payment.
Lo mismo se gana jugando: cada nivel entrega una pieza.~You can earn the same by playing: each level gives you a piece.
La tienda se abre cuando el juego se instala desde Google Play o la App Store.~The shop opens when the game is installed from Google Play or the App Store.
Apoyar~Support
Apoyar sin comprar nada~Support without buying anything
Apoyo desde la página · Muy pronto~Support from this page · Coming soon
Contarle a alguien~Tell someone
Descargar para tu computador~Download for your computer
El juego completo, gratis y sin internet.~The full game, free and offline.
Dónde jugar~Where to play
Comprarlo en una tienda es otra forma de apoyarlo.~Buying it in a store is another way to support it.
Más juegos del valle~More games from the valley
La misma ciudad, en bici.~The same city, by bike.
El valle entero, corriendo.~The whole valley, on the run.
Un anuncio corto al terminar cada nivel nuevo de la campaña: cien en total, y ninguno en el resto del juego.~One short ad after each new campaign level: a hundred in total, and none anywhere else in the game.
Conocerlo~Take a look
La colección~The collection
Cien piezas. Cada una tiene su cuento.~A hundred pieces. Each one has a story.
Mirarla después~Look at it later
Este juego es de una sola persona~This game is one person's work
Si te está gustando, cuéntaselo a alguien. Es el mejor apoyo.~If you're enjoying it, tell someone. That's the best support.
Compartir~Share
Todo, de una vez~Everything, at once
La versión desbloqueada: sin anuncios, para siempre.~The unlocked version: no ads, forever.
Así te ve la ciudad~This is how the city sees you
🙂 Cuerpo~🙂 Body
👕 Ropa~👕 Clothes
🎩 Gorro y más~🎩 Hat and more
Piel~Skin
Peinado~Hairstyle
Color de pelo~Hair colour
Corto~Short
Largo~Long
Rapado~Shaved
Crespo~Curly
Coleta~Ponytail
Trenzas~Braids
▲ acelera (o toca ⏫ Crucero), ▼ frena. Para en cada parada, abre las puertas con ⇆ para que suba la gente, ciérralas y sigue. Respeta los semáforos y las curvas.~▲ accelerates (or tap ⏫ Cruise), ▼ brakes. Stop at each stop, open the doors with ⇆ to let people on, close them and go. Mind the lights and the curves.
Metroplús Línea #~Metroplús Line #
Metroplús Línea O~Metroplús Line O
Ruta completa~Full route
Ruta completa · regreso~Full route · return
Puertas solas en cada parada y más aceleración: solo manejas y paras donde está la gente.~Automatic doors and more power: you just drive and stop where people are.
Metro y tranvía · vista panorámica y cabina~Metro and tram · panorama and cab
Sube la palanca (o toca ▲ / ⏩ Crucero) para avanzar; baja para frenar. Detén el frente del tren en la marca del andén, abre puertas, espera el timbre y cierra.~Push the lever up (or tap ▲ / ⏩ Cruise) to move; pull it down to brake. Stop the nose of the train on the platform mark, open the doors, wait for the chime and close.
Escuela de conducción~Driving school
Línea A · aprende la cabina paso a paso~Line A · learn the cab step by step
Recorrido completo~Full trip
Línea A~Line A
Línea B~Line B
Línea H~Line H
Línea J~Line J
Línea K~Line K
Línea L (Cable Arví)~Line L (Arví cable car)
Línea M~Line M
Línea P (Cable Picacho)~Line P (Picacho cable car)
Tranvía de Ayacucho (T-A)~Ayacucho Tram (T-A)
Línea A · sentido contrario~Line A · other direction
Línea B · sentido contrario~Line B · other direction
Tranvía de Ayacucho (T-A) · sentido contrario~Ayacucho Tram (T-A) · other direction
Cabina lista, señal enseguida, puertas solas del lado del andén y más aceleración. Solo manejas y frenas en la marca.~Cab ready, quick signal, automatic doors and more power. You just drive and brake on the mark.
Por la calle, de San Antonio a Oriente~Along the street, from San Antonio to Oriente
Metrocable · Viaje~Metrocable · Ride
Opera la línea y viaja sobre la loma~Run the line and ride over the hill
Ciclovías · Carrera sin fin~Bike lanes · Endless Race
Por las ciclorrutas reales del valle~Along the valley's real bike lanes
🌅 Domingo zen~🌅 Zen Sunday
Domingo zen~Zen Sunday
Nuevo · la historia en la ciudad~New · the story in the city
▶ Empezar en Niquía~▶ Start in Niquía
O empieza en cualquier capítulo~Or start at any chapter
# capítulos abiertos~# chapters open
Guía del viajero~Traveller's guide
Cívica~Travel card
Cómo viajar~How to ride
Líneas~Lines
Cultura Metro~Metro Culture
¿Sabías?~Did you know?
La tarjeta Cívica~The Cívica card
🚇 Metro~🚇 Metro
🚋 Tranvía~🚋 Tram
🚡 Metrocable~🚡 Metrocable
🛗 Escaleras eléctricas~🛗 Outdoor escalators
Empezar el recorrido ▶~Start the tour ▶
Cables~Cable cars
Futuro~Future
🎫 Flota~🎫 Fleet
⟳ Girar~⟳ Rotate
Crear sala~Create a room
Unirme con código~Join with a code
# · En este celular~# · On this phone
Pongan el celular en la mesa, uno frente al otro. Mismo tablero para los dos: gana quien haga más puntos.~Put the phone on the table, face to face. Same board for both: most points wins.
# · Wi‑Fi sin internet~# · Wi‑Fi without internet
# · Servidor local (PC)~# · Local server (PC)
Buscando servidor…~Looking for a server…
Crear~Create
Entrar~Enter
abordar~board
Frenar~Brake
Freno de mano~Handbrake
fijo~cruise
jugar~play
arreglar~fix
comer~eat
acción~action
hablar~talk
subir~get on
bajar~get off
volver~back
Foto~Photo
Correr~Run
Ritmo del juego~Game speed
Qué ver cerca~What's nearby
Ayuda y rescate~Help and rescue
A pie, en lo que ruede o en metro~On foot, on wheels or by metro
Conducir Metro~Drive the metro
Conducir Tranvía~Drive the tram
Despacho~Dispatch
Tranvía T~Tram T
🎮 En las estaciones puedes jugar sus modos: toca «jugar»~🎮 At stations you can play their modes: tap «play»
Sigue la marca. A pie, en bici, en metro o como quieras: el camino es tuyo.~Follow the marker. On foot, by bike, by metro or however you like: the way is yours.
Un puesto de comida: ● para ver qué hay~A food stand: ● to see the menu
Puesto de #~Stand at #
nuevo~new
invita la casa~on the house
Paso +# % · # s~Pace +# % · # s
# de # sabores probados~# of # flavours tried
Quedaste sin espacio. Camina despacio, eso baja.~No room left. Walk slowly, it settles.
Eso es. En lo que sea que ruede~That's it. On anything that rolls
Sube a una bici, un skate o lo que encuentres parqueado~Hop on a bike, a skateboard or whatever is parked nearby
Rueda # metros~Ride # metres
📖 Prueba # sabores distintos~📖 Try # different flavours
📖 Prueba # sabor~📖 Try # flavour
# de # · busca el puesto de la estación~# of # · look for the station's stand
Metro · Escuela de conducción~Metro · Driving school
TRACCIÓN~POWER
FRENO~BRAKE
Acelerar~Accelerate
Crucero automático~Cruise control
LLAVE~KEY
SENTIDO~DIRECTION
VIGILANTE~VIGILANCE
ANUNCIO~ANNOUNCE
PUERTAS IZQ~DOORS LEFT
PUERTAS DER~DOORS RIGHT
CRUCERO~CRUISE
PITO~HORN
CAMPANA~BELL
PARAR~STOP
⇆ Abrir~⇆ Open
⇆ Cerrar~⇆ Close
Cámara libre: arrastra para mirar~Free camera: drag to look around
Escuela · paso # de #~School · step # of #
Gira la LLAVE 🔑 para activar la cabina~Turn the KEY 🔑 to power up the cab
Paradas~Stops
Precisión media~Average precision
Confort (tinto)~Comfort (coffee cup)
Confort~Comfort
Energía~Energy
Despacho · Patio Bello~Dispatch · Bello Yard
Taller de trenes~Train workshop
Toca las agujas (círculos) para mandar cada tren al andén de su color y letra. Ojo con los cruces: dos trenes juntos chocan. Toca un tren para que espere un momento.~Tap the switches (circles) to send each train to the platform with its colour and letter. Watch the crossings: two trains together collide. Tap a train to make it wait a moment.
Trenes~Trains
Vidas~Lives
Choques~Crashes
ideal~ideal
Toca una pieza para girarla. Conecta todas las estaciones, cables y torres sin dejar puntas sueltas.~Tap a piece to rotate it. Connect every station, cable and tower with no loose ends.
Giros~Turns
# (ideal #)~# (ideal #)
Alimentadores~Feeders
De la loma al cable~From the hill to the cable car
Cada estación pide un color. Desvía los buses de los barrios para llenarla: al completar #, sale el tren y pide otro color.~Each station asks for a colour. Divert the neighbourhood buses to fill it: at # the train leaves and asks for another colour.
Buses~Buses
Bus~Bus
puertas~doors
Asistente de carril~Lane assist
▲ o ⏫ para arrancar~▲ or ⏫ to set off
# a bordo al final~# on board at the end
Pasajes Cívica~Card fares
# validados~# validated
Choques / rojos~Crashes / red lights
Asistente~Assist
encendido~on
apagado~off
Ritmo del viaje~Ride speed
📷 Foto~📷 Photo
■ Detener~■ Stop
Pasajeros movidos~Passengers moved
Fotos~Photos
Cruces seguros~Safe crossings
Frenadas de emergencia~Emergency stops
izq~left
der~right
saltar~jump
Cambiar de vehículo~Change vehicle
Primera o tercera persona~First or third person
Ciclorruta~Bike lane
Recorrido~Distance
Trucos~Tricks
Cruces~Turns taken
Modo~Mode
🌅 Zen: sin vidas ni afán~🌅 Zen: no lives, no rush
Lleva # buses~Get # buses across
Toca un cruce para cambiar el verde entre la avenida y la calle. Los buses de Metroplús valen #. Evita choques y trancones.~Tap a crossing to switch the green light between avenue and street. Metroplús buses are worth #. Avoid crashes and jams.
Buses Metroplús~Metroplús buses
Trancones~Jams
Día~Day
Día #~Day #
Días~Days
Caja~Cash
Toca «Ruta nueva», elige el vehículo y ve tocando lugares. La gente viaja más entre puntos grandes. Las líneas punteadas rosadas son viajes que piden y nadie hace.~Tap «New route», choose the vehicle and tap places. People travel more between big dots. Dotted pink lines are trips people want and nobody runs.
Esta es la red de hoy. Toca un lugar o abre una ruta nueva~This is today's network. Tap a place or open a new route
# personas hoy~# people today
# lugares unidos · récord #~# places connected · record #
Al volante~At the wheel
Frenar · R~Brake · R
⇆ Puertas~⇆ Doors
⏫ Crucero~⏫ Cruise
🛞 Asistente~🛞 Assist
📱 Inclinar~📱 Tilt
📯 Pito~📯 Horn
Un día de operación~A day of operation
Gestiona la demanda del metro, tranvía, bus y cable~Manage demand across metro, tram, bus and cable car
Toca una estación para enviarle un tren de refuerzo (# fichas). Tras cada jornada elige una mejora. Pierdes si una estación se satura.~Tap a station to send a backup train (# tokens). Pick an upgrade after each day. You lose if a station overflows.
Viajes~Trips
Fichas~Tokens
Jornadas~Days
Viajes atendidos~Trips served
Estado~Status
En servicio~In service
Sin plazo y sin límite: la ciudad es tuya~No deadline, no limit: the city is yours
Una ruta de tu puño~A route by your own hand
Abre una ruta y mueve # personas en ella~Open a route and carry # people on it
Números rojos~In the red
La red pierde plata. Cierra un día ganando # millones~The network is losing money. Close a day with # million in profit
Un día difícil~A hard day
Aguanta dos días de lluvia con el ánimo en # o más~Hold out through two rainy days with mood at # or more
Cuentas claras~Clear accounts
Una ruta tuya que en un día gane más de lo que gasta~One route of yours that earns more than it costs in a day
De punta a punta~End to end
Desde cero: # lugares unidos en una sola red~From scratch: # places joined in a single network
Vuelve la luz~The lights come back
Desde cero y con poca plata: mueve # personas~From scratch and short of cash: carry # people
La cuenta del agua~The water bill
La flota quedó mal: cierra tres días con ella en # o más, sin que el ánimo baje de #~The fleet is battered: close three days with it at # or more, without mood dropping below #
Tijera~Scissors
Cierra un día ganando # millones, sin que el ánimo baje de #~Close a day with # million in profit without mood dropping below #
La cobija grande~The big blanket
Tres rutas nuevas de tres clases distintas~Three new routes of three different kinds
Barrio dibuja barrio~Neighbours draw neighbourhoods
Tres rutas nuevas de cuatro paradas o más que lleguen a barrios sin servicio~Three new routes with four or more stops reaching neighbourhoods with no service
Hora de verdad~Moment of truth
Mueve # personas en un solo día~Carry # people in a single day
Cien estaciones~A hundred stations
Desde cero: cien lugares unidos en una sola red~From scratch: a hundred places joined in a single network
Aguacero de tres horas. Las bajadas parecen quebradas.~Three hours of downpour. The slopes look like streams.
Bajar la velocidad de todo~Slow everything down
Tarde, pero secos y enteros.~Late, but dry and in one piece.
Seguir normal~Carry on as usual
Llegaron a tiempo. Los frenos se quejaron.~They got there on time. The brakes complained.
Un colegio pide llevar a # niños gratis al Parque Arví.~A school asks to take # children to Arví Park for free.
Claro que sí~Of course
Trescientos dibujos pegados en la oficina.~Three hundred drawings on the office wall.
Con tarifa de estudiante~At the student fare
Fueron menos. Cantaron igual.~Fewer came. They sang all the same.
Concierto en el Estadio: salen cuarenta mil a las once.~Concert at the stadium: forty thousand leave at eleven.
Alargar el servicio~Extend the service
Todos en la casa antes de la una.~Everyone home before one.
Cerrar a la hora de siempre~Close at the usual time
Caminaron. Cantando, pero caminaron.~They walked. Singing, but they walked.
Los conductores piden una silla que no dañe la espalda.~The drivers ask for a seat that doesn't wreck their backs.
Comprarlas ya~Buy them now
La primera sonrisa del turno de las cuatro.~The four o'clock shift's first smile.
El otro año~Next year
Sonó a lo de siempre.~It sounded like the usual.
Un artista quiere pintar un tren entero. Con guacamayas.~An artist wants to paint a whole train. With macaws.
Que lo pinte~Let them paint
Hay gente que deja pasar dos trenes para subirse a ese.~Some people let two trains go by to ride that one.
Solo un vagón~Just one car
El vagón tres siempre va lleno.~Car three is always full.
Aparecieron grietas en un muro. Pequeñas.~Cracks appeared in a wall. Small ones.
Parar y revisar~Stop and check
No era nada. Ahora se sabe.~It was nothing. Now we know.
Ponerle una cinta~Put some tape on it
La cinta duró más que la calma.~The tape outlasted the calm.
Domingo de ciclovía: media ciudad anda en bici.~Car-free Sunday: half the city is cycling.
Dejar subir bicis todo el día~Allow bikes all day
Un vagón entero con olor a cadena.~A whole car smelling of bike chain.
Solo en las horas quietas~Only at quiet hours
Los de siempre se organizaron.~The regulars sorted themselves out.
Una empresa ofrece plata por ponerle nombre a una estación.~A company offers money to name a station.
Aceptar~Accept
Nadie la llama así.~Nobody calls it that.
Las estaciones ya tienen nombre~Stations already have names
Un abuelo mandó una carta de cuatro hojas.~A grandfather sent a four-page letter.
Los vecinos piden que el último viaje salga media hora más tarde.~Neighbours want the last trip to leave half an hour later.
Media hora más~Half an hour more
Las meseras ya no corren.~The waitresses no longer run.
Estudiarlo~Look into it
Lo siguen estudiando.~They're still looking into it.
Subió el precio de la energía.~Electricity went up.
Asumirlo~Absorb it
La cuenta quedó en la nevera, con imán.~The bill stayed on the fridge, under a magnet.
Apagar la mitad de las luces~Switch off half the lights
Las estaciones se ven más viejas.~The stations look older.
Arepa con quesito~Arepa with fresh cheese
Sabe a la cocina de otra persona.~Tastes like someone else's kitchen.
Empanada con ají~Empanada with chilli
La primera quema. La segunda se piensa.~The first one burns. The second takes some thought.
Buñuelo~Buñuelo (cheese fritter)
Redondo como un domingo.~Round as a Sunday.
Mango biche con sal~Green mango with salt
Los ojos se cierran solos.~Your eyes shut by themselves.
Oblea con arequipe~Wafer with dulce de leche
Imposible comerla con elegancia.~Impossible to eat gracefully.
Tinto~Black coffee
La ciudad se pone en foco.~The city comes into focus.
Guandolo frío~Cold guandolo
Panela y limón: gasolina honrada.~Cane sugar and lime: honest fuel.
Salpicón~Salpicón (fruit punch)
Media plaza de mercado en un vaso.~Half a market in a glass.
Chuzo con arepa~Skewer with arepa
Huele a esquina de viernes.~Smells like a Friday corner.
Sancocho de olla~Pot of sancocho stew
Uno no se levanta igual. Uno se levanta mejor.~You don't get up the same. You get up better.
Chontaduro con miel~Peach palm fruit with honey
Le dicen vitamina. No dicen cuál.~They call it a vitamin. They don't say which.
Solterita con crema~Solterita with cream
Naranja como la línea B.~Orange like Line B.
# paradas~# stops
pasa cada # min~every # min
pasa cada — min~no service
quedan # días~# days left
# personas~# people
Quitar un vehículo~Remove a vehicle
Sumar un vehículo~Add a vehicle
Remodelar~Rework
Cerrar la ruta~Close the route
Dejarla~Keep it
Se vende la flota a mitad de precio. A la gente que la usa no le va a gustar.~The fleet sells for half price. The people who use it won't like it.
Hacer la obra~Build it
Ruta nueva desde aquí~New route from here
Nadie lo atiende todavía~Nobody serves it yet
Barrio~Neighbourhood
Estación~Station
# m de altura~# m altitude
muchísima gente~huge crowds
mucha gente~lots of people
gente de barrio~local residents
Rutas~Routes
Viaje~Ride
Logro~Achievement
Nueva pieza~New piece
# / # personas en tus rutas~# / # people on your routes
# / # millones ganados en un día~# / # million earned in a day
# / # días~# / # days
# / # millones en un día, en una ruta tuya~# / # million in a day, on one of your routes
# / # lugares unidos~# / # places joined
# / # personas~# / # people
# / # días con la flota sana~# / # days with a healthy fleet
# / # clases de ruta~# / # kinds of route
# / # rutas de barrio~# / # neighbourhood routes
# / # personas en un día~# / # people in a day
¿Lo sabías?~Did you know?
Estado~Status
Alumbrados navideños~Christmas lights
el río y los barrios se llenan de luces~the river and the neighbourhoods fill with light
¡Feliz Navidad! El último tren sale más temprano en Nochebuena~Merry Christmas! The last train leaves earlier on Christmas Eve
Hora pico en el valle~Rush hour in the valley
más pasajeros y más trenes en la vía~more passengers and more trains on the track
el Metro va de # a. m. a # p. m.~the Metro runs from # a.m. to # p.m.
El tiempo en el valle~Weather in the valley
Neblina, # °C~Fog, # °C
deja salir antes de entrar~let people off before you get on
cede la silla~give up your seat
no comas en los vagones~don't eat on the trains
Por las ciclorrutas reales del valle, en skate, patines, monopatín, bici o a pie: en los cruces eliges ↰ o ↱, donde se angosta vas al centro, en las zonas de skate hay rampas y barandas, tocas en el aire para un truco y ▼ te agacha. Con imán, turbo y escudo, pasajes y el dato de cada estación.~Along the valley's real bike lanes, on a skateboard, skates, scooter, bike or on foot: pick your turn at crossings, move to the centre where it narrows, use ramps and rails, tap in the air for a trick and ▼ to duck. With magnets, boosts and more.
Para quien no conoce el Valle de Aburrá: # sitios para visitar, cómo llegar a cada uno en metro, cable, tranvía o Metroplús, y un paseo en la Ciudad Libre.~For anyone new to the Aburrá Valley: # places to visit, how to reach each one by metro, cable car, tram or Metroplús, and a ride in Free City.
Llega con # ★ o más~Reach it with # ★ or more
Calles, río y relieve~Streets, river and terrain
Fuente~Source
Casas y edificios~Houses and buildings
Versión #. Funciona sin internet y guarda tus partidas en este dispositivo; exporta una copia para respaldarlas.~Version #. Works offline and keeps your saves on this device; export a copy to back them up.
# km~# km
# estaciones~# stations
En proyecto~Planned
vista al futuro (en obra)~a look at the future (under construction)
vista al futuro (proyecto)~a look at the future (planned)
sentido contrario~other direction
Tren del Río (fase #)~River Train (phase #)
Línea E – Metro de la #~Line E – 80th Avenue Metro
Sube la palanca (o toca ▲ / ⏫ Crucero) para avanzar y baja para frenar. Si ves gente cruzando, toca la campana 🔔 y pasa despacio (# km/h o menos). En cada estación abre puertas.~Push the lever up (or tap ▲ / ⏫ Cruise) to move and down to brake. If you see people crossing, ring the bell 🔔 and go past slowly (# km/h or less). Open the doors at every station.
La cabina ya viene en marcha. Ajusta la velocidad con la palanca o ▲/▼ (hasta # m/s), cambia el ritmo con ⏩, frena en ráfagas fuertes o tormenta y toma fotos en los miradores 📷.~The cabin is already moving. Set the speed with the lever or ▲/▼ (up to # m/s), change the pace with ⏩, brake in strong gusts or storms and take photos at the lookouts 📷.
Por las ciclorrutas reales: desliza a los lados (◀ ▶) para cambiar de carril y, antes de un cruce, para elegir ↰ o ↱. Toca o ▲ para saltar y, en el aire, otra vez para un truco. Desliza ▼ para agacharte bajo los avisos. Donde se angosta, ve al centro. En las zonas de skate, las rampas te lanzan y las barandas dan grind. 🛹 cambia de vehículo (🏃 a pie: parkour).~Along the real bike lanes: swipe sideways (◀ ▶) to change lane and, before a crossing, to choose ↰ or ↱. Tap or ▲ to jump and, in the air, tap again for a trick. Swipe ▼ to duck under signs. Move to the centre where it narrows.
cambia de vehículo (🏃 a pie: parkour).~change vehicle (🏃 on foot: parkour).
Cerca de la Línea A~Near Line A
Cerca de la Línea B~Near Line B
Cerca del tranvía~Near the tram
Cerca del Metroplús #~Near Metroplús #
Cerca de la Línea O~Near Line O
Jardín Botánico~Botanical Garden
Ruta de los campeones~Champions' route
La última vuelta, jugada en el mapa real:~The Last Loop, played on the real map:
camina, toma el metro, los cables y los buses, habla con Rosalba y su gente, orienta pasajeros y pasa a manejar cada vehículo.~walk, take the metro, the cable cars and the buses, talk to Rosalba and her people, guide passengers and drive every vehicle.
Santo Domingo mira al cielo~Santo Domingo looks at the sky
Los que alimentan la red~Those who feed the network
El articulado~The articulated bus
Ayacucho sobre llantas~Ayacucho on tyres
La hora pico~Rush hour
El pasaje doblado~The folded ticket
Epílogo~Epilogue
Capítulos clásicos · todos abiertos desde el principio~Classic chapters · all open from the start
Sesión # : la ciudad y su gente~Session # : the city and its people
Rosalba manejó el primer tren de Medellín. En su última semana te enseña todos los oficios de la red. Puedes abrir cualquier capítulo sin esperar.~Rosalba drove Medellín's first train. In her last week she teaches you every job on the network. You can open any chapter without waiting.
El Puesto de Control~The Control Room
Wílmar presta el timón~Wílmar lends the wheel
Ruedas que conectan el valle~Wheels that connect the valley
Final~Ending
Metro de Medellín~Medellín Metro
Es la tarjeta sin contacto con la que se paga en~It's the contactless card you use to pay across
todo el sistema~the whole system
: metro, tranvía, metrocables, Metroplús y buses integrados. Se acerca al lector del torniquete o del bus y listo.~: metro, tram, cable cars, Metroplús and integrated buses. Hold it to the reader at the gate or on the bus and you're set.
Cívica personal:~Personal Cívica:
gratuita; se tramita con la cédula en los puntos de atención del Metro (por ejemplo en San Antonio, Niquía o Itagüí). Tiene tarifa~free; you get it with your ID at the Metro service points (for example San Antonio, Niquía or Itagüí). It has the
frecuente~frequent
, más barata.~fare, which is cheaper.
Cívica eventual o de turista:~Occasional or tourist Cívica:
se compra en taquillas, para quien viaja pocas veces.~sold at ticket offices, for people who travel now and then.
Recarga:~Top-up:
en taquillas, puntos de recarga y por WhatsApp o apps de bancos.~at ticket offices, top-up points, WhatsApp or bank apps.
Tarifa:~Fare:
cambia cada año en enero (en # el pasaje frecuente quedó cerca de $#). Consulta la vigente en metrodemedellin.gov.co.~it changes every January (in # the frequent fare was about $#). Check the current one at metrodemedellin.gov.co.
En el juego, los 🎫 pasajes que ganas son tu saldo de Cívica.~In the game, the 🎫 tickets you earn are your Cívica balance.
¿Llegas por primera vez al Valle de Aburrá? El sistema integrado une el metro, los cables, el tranvía y los buses de Metroplús: con la tarjeta Cívica pasas de uno a otro. Aquí van sus líneas y # sitios para conocer, con la estación más cercana de cada uno.~First time in the Aburrá Valley? The integrated system joins the metro, the cable cars, the tram and the Metroplús buses: with the Cívica card you go from one to the other. Here are its lines and # places to see, with the nearest station for each.
· desde #~· since #
desde #~since #
🚌 Metroplús~🚌 Metroplús
Para aprender a pagar, hacer transbordos y la Cultura Metro: «Aprende a usar el Metro», en el menú.~To learn about paying, transfers and Metro Culture: «Learn to use the Metro», in the menu.
Mientras no estabas la red movió # pasajeros~While you were away the network moved # passengers: +# 🎫
Los navegadores no permiten jugar por Bluetooth entre celulares. En la app Android llegará un modo “Cerca” (Bluetooth + Wi‑Fi directo, sin internet). Mientras tanto usa el punto de acceso del celular~Browsers don't allow Bluetooth play between phones. Meanwhile, use one phone's hotspot: it works the same and uses no data.
Conecten los celulares a la misma red Wi‑Fi o al punto de acceso de uno de ellos (no gasta datos). Se enlazan con un código QR~Connect the phones to the same Wi‑Fi network or to one phone's hotspot (no data used). They pair with a QR code: up to # players.
Sube la palanca o toca ▲ / ⏫ para salir de Niquía~Push the lever up or tap ▲ / ⏫ to set off
Mantén ACELERAR o toca ⏫ Crucero para arrancar desde U. de M.~Hold ACCELERATE or tap ⏫ Cruise to set off
Un juego independiente hecho en Medellín, para todo público. Se sostiene con anuncios, compras opcionales y donaciones. No es un producto oficial del Metro de Medellín ni de EnCicla.~An independent game made in Medellín, for all ages. It is supported by ads, optional purchases and donations. It is not an official product of the Medellín Metro or EnCicla.
¿Le muestro las estaciones?~Shall I show you the stations?
Muéstreme~Show me
Escoger línea~Choose a line
Ahora no~Not now
Vamos para allá. Siga la flecha.~Let's go there. Follow the arrow.
Voy~On my way
En tren~By train
Cuénteme~Tell me
La que sigue~Next one
Otra~Another
Gracias~Thank you
Esta también tiene cuento.~This one has a story too.
Línea completa: +# 🎫~Line complete: +# 🎫
Sello nuevo: +# 🎫~New stamp: +# 🎫
¿Quién te acompaña?~Who walks with you?
Las estaciones~The stations
La memoria del valle~The memory of the valley
Historia, arte y cultura de Medellín, sin dejar a nadie por fuera.~History, art and culture of Medellín, leaving nobody out.
Caminar sin guía~Walk without a guide
El guía y la memoria~The guide and the memory
Alguien camina contigo, te muestra cada estación y te cuenta la historia, el arte y la cultura de Medellín.~Someone walks with you, shows you every station and tells you about Medellín's history, art and culture.
Mensajera en bici. Sabe de la calle, la música y los muros.~Bike messenger. Knows the streets, the music and the walls.
Condujo el primer tren. Se sabe cada curva.~Drove the first train. Knows every curve.
Vende arepas y conoce a la gente de cada loma.~Sells arepas and knows the people on every hill.
Del Puesto de Control. Fechas, planos y verdades.~From the Control Room. Dates, plans and truths.
Pasaporte · # estaciones · # de # memorias~Passport · # stations · # of # memories
Bájate primero~Get off first
Yo voy con usted. Si se cansa, dice. ¿Le muestro las estaciones?~I'm coming with you. Say so if you get tired. Shall I show you the stations?
Mire arriba, que la ciudad también queda allá. ¿Le muestro las estaciones?~Look up: the city is up there too. Shall I show you the stations?
Por aquí hago entregas. Le muestro. ¿Le muestro las estaciones?~I make deliveries around here. I'll show you. Shall I show you the stations?
Venga con calma. El tren espera, la prisa no. ¿Le muestro las estaciones?~Take it easy. The train waits; hurry doesn't. Shall I show you the stations?
Treinta años pasando por aquí y todavía miro. ¿Le muestro las estaciones?~Thirty years passing by and I still look. Shall I show you the stations?
Le presento la red como me la presentaron a mí: a pie. ¿Le muestro las estaciones?~I'll introduce the network the way I met it: on foot. Shall I show you the stations?
Camine, mijo, que esto se conoce despacio. ¿Le muestro las estaciones?~Come on, dear, you get to know this place slowly. Shall I show you the stations?
Aquí cada puerta tiene su cuento. ¿Le muestro las estaciones?~Every door here has its story. Shall I show you the stations?
Si le da hambre, avise. Eso también es patrimonio. ¿Le muestro las estaciones?~If you get hungry, tell me. That's heritage too. Shall I show you the stations?
Primero el dato. Después la opinión. ¿Le muestro las estaciones?~First the fact. Then the opinion. Shall I show you the stations?
Esta ciudad se explica mejor desde una estación. ¿Le muestro las estaciones?~This city is best explained from a station. Shall I show you the stations?
Apunte, que no repito. ¿Le muestro las estaciones?~Take notes; I don't repeat myself. Shall I show you the stations?
Pasaporte · # estación · # de # memorias~Passport · # station · # of # memories
` };
