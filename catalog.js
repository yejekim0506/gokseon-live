const TRACKS = [
      {
        id: "plastic-love", routeId: "route-01", num: "01",
        title: "Plastic Love", artist: "Mariya Takeuchi", genreKr: "시티팝", genreEn: "City Pop",
        harmony: "재즈 코드", rhythm: "베이스 중심", instruments: "신스 · 베이스", vocal: "매끈한 팔세토", mood: "도시의 밤",
        harmonyVal: 82, rhythmVal: 74, instVal: 68,
        note: "베이스가 같은 자리로 돌아오는 순간을 들어보세요.",
        appleUrl: "https://music.apple.com/kr/song/plastic-love/1591437487",
        nextId: "summer-connection"
      },
      {
        id: "summer-connection", routeId: "route-01", num: "02",
        title: "Summer Connection", artist: "Taeko Onuki", genreKr: "시티팝", genreEn: "City Pop",
        harmony: "재즈 코드", rhythm: "건반 중심", instruments: "건반 · 기타", vocal: "담백한 호흡", mood: "햇살의 오후",
        harmonyVal: 84, rhythmVal: 78, instVal: 72,
        note: "Summer Connection의 건반이 베이스가 만들던 리듬을 이어받아요.",
        appleUrl: "https://music.apple.com/us/song/summer-connection/1481223998",
        nextId: "desafinado"
      },
      {
        id: "desafinado", routeId: "route-01", num: "03",
        title: "Desafinado", artist: "Stan Getz & Charlie Byrd", genreKr: "보사노바 재즈", genreEn: "Bossa Nova Jazz",
        harmony: "반음계 전조", rhythm: "싱코페이션", instruments: "기타 · 테너 색소폰", vocal: "기악 호흡", mood: "유연한 스윙",
        harmonyVal: 88, rhythmVal: 70, instVal: 80,
        note: "기타의 짧은 꾸밈과 색소폰의 긴 호흡을 번갈아 들어보세요.",
        appleUrl: "https://music.apple.com/kr/song/desafinado/1469580649",
        nextId: "girl-from-ipanema"
      },
      {
        id: "girl-from-ipanema", routeId: "route-01", num: "04",
        title: "The Girl from Ipanema", artist: "Stan Getz & João Gilberto", genreKr: "보사노바", genreEn: "Bossa Nova",
        harmony: "메이저 7th", rhythm: "보사노바 클라베", instruments: "나일론 기타 · 색소폰", vocal: "속삭이는 보컬", mood: "바닷바람",
        harmonyVal: 80, rhythmVal: 76, instVal: 74,
        note: "목소리가 들어온 뒤에도 기타가 지키는 리듬을 따라가 보세요.",
        appleUrl: "https://music.apple.com/us/song/the-girl-from-ipanema/1434898107?l=ko",
        nextId: "wave"
      },
      {
        id: "wave", routeId: "route-01", num: "05",
        title: "Wave", artist: "Antônio Carlos Jobim", genreKr: "보사노바", genreEn: "Bossa Nova",
        harmony: "오케스트라 재즈", rhythm: "파도 박자", instruments: "피아노 · 현악 · 플루트", vocal: "기악 서정성", mood: "넓은 여운",
        harmonyVal: 92, rhythmVal: 66, instVal: 86,
        note: "선율이 파도처럼 밀려왔다 잦아드는 화성의 흐름에 귀를 맡겨보세요.",
        appleUrl: "https://music.apple.com/kr/album/wave/1484688152",
        nextId: "plastic-love"
      },
      {
        id: "good-times", routeId: "route-02", num: "01",
        title: "Good Times", artist: "CHIC", genreKr: "디스코", genreEn: "Disco",
        harmony: "펑키 마이너", rhythm: "16비트 베이스", instruments: "베이스 · 클린 기타", vocal: "합창 챈트", mood: "낙관적 그루브",
        harmonyVal: 72, rhythmVal: 94, instVal: 76,
        note: "버나드 에드워즈의 베이스라인이 곡 전체의 심장처럼 뛰는 구조를 들어보세요.",
        appleUrl: "https://music.apple.com/us/song/good-times/1437139402?l=ko",
        nextId: "i-feel-love"
      },
      {
        id: "i-feel-love", routeId: "route-02", num: "02",
        title: "I Feel Love", artist: "Donna Summer", genreKr: "신스 디스코", genreEn: "Synth Disco",
        harmony: "미니멀 루프", rhythm: "시퀀서 펄스", instruments: "모듈러 신스", vocal: "소프라노 에코", mood: "미래적 도취",
        harmonyVal: 68, rhythmVal: 92, instVal: 88,
        note: "어쿠스틱 드럼 대신 신시사이저 시퀀서가 리듬을 밀고 나가는 전환점입니다.",
        appleUrl: "https://music.apple.com/kr/music-video/i-feel-love/1693665690",
        nextId: "music-sounds-better"
      },
      {
        id: "music-sounds-better", routeId: "route-02", num: "03",
        title: "Music Sounds Better With You", artist: "Stardust", genreKr: "프렌치 하우스", genreEn: "French House",
        harmony: "루프 코드", rhythm: "포온더플로어", instruments: "샘플링 기타 · 필터", vocal: "필터링 후크", mood: "밤의 빛",
        harmonyVal: 70, rhythmVal: 90, instVal: 74,
        note: "짧은 기타 샘플 하나가 필터를 통과하며 하우스 리듬으로 거듭나는 순간을 느껴보세요.",
        appleUrl: "https://music.apple.com/kr/album/music-sounds-better-with-you-single/1463775966",
        nextId: "lady-hear-me-tonight"
      },
      {
        id: "lady-hear-me-tonight", routeId: "route-02", num: "04",
        title: "Lady (Hear Me Tonight)", artist: "Modjo", genreKr: "프렌치 하우스", genreEn: "French House",
        harmony: "디스코 샘플링", rhythm: "탄력 있는 하우스", instruments: "어쿠스틱 기타 · 신스", vocal: "부드러운 테너", mood: "새벽의 설렘",
        harmonyVal: 76, rhythmVal: 88, instVal: 78,
        note: "CHIC의 기타 리프를 재해석해 2000년대 하우스의 감성으로 이어 붙였습니다.",
        appleUrl: "https://music.apple.com/us/song/lady-hear-me-tonight/692624266",
        nextId: "one-more-time"
      },
      {
        id: "one-more-time", routeId: "route-02", num: "05",
        title: "One More Time", artist: "Daft Punk", genreKr: "하우스", genreEn: "House",
        harmony: "브라스 루프", rhythm: "4/4 댄스 그루브", instruments: "샘플러 · 보코더", vocal: "오토튠 보코더", mood: "축제의 절정",
        harmonyVal: 78, rhythmVal: 96, instVal: 84,
        note: "디스코의 환희가 전자음과 만나 완성된 하우스 클래식입니다.",
        appleUrl: "https://music.apple.com/jp/album/one-more-time-single/697401639",
        nextId: "good-times"
      },
      {
        id: "pink-moon", routeId: "route-03", num: "01",
        title: "Pink Moon", artist: "Nick Drake", genreKr: "포크", genreEn: "Indie Folk",
        harmony: "오픈 튜닝", rhythm: "핑거피킹", instruments: "어쿠스틱 기타 · 피아노", vocal: "속삭이는 중저음", mood: "고요한 밤",
        harmonyVal: 78, rhythmVal: 60, instVal: 70,
        note: "기타 한 대와 피아노 단음만으로 빚어낸 극도의 미니멀리즘을 들어보세요.",
        appleUrl: "https://music.apple.com/us/album/pink-moon/1567147188?l=ko",
        nextId: "between-the-bars"
      },
      {
        id: "between-the-bars", routeId: "route-03", num: "02",
        title: "Between the Bars", artist: "Elliott Smith", genreKr: "인디 포크", genreEn: "Indie Folk",
        harmony: "반음 하행", rhythm: "왈츠 3/4박", instruments: "어쿠스틱 기타", vocal: "이중 녹음 미성", mood: "다정한 위로",
        harmonyVal: 84, rhythmVal: 58, instVal: 66,
        note: "겹쳐 녹음된 보컬이 기타의 여린 잔향 위로 겹겹이 쌓입니다.",
        appleUrl: "https://music.apple.com/us/song/between-the-bars-remastered/1195209924",
        nextId: "mystery-of-love"
      },
      {
        id: "mystery-of-love", routeId: "route-03", num: "03",
        title: "Mystery of Love", artist: "Sufjan Stevens", genreKr: "챔버 포크", genreEn: "Acoustic",
        harmony: "투명한 아르페지오", rhythm: "미세한 변박", instruments: "만돌린 · 피아노 · 기타", vocal: "섬세한 팔세토", mood: "햇빛의 기억",
        harmonyVal: 86, rhythmVal: 64, instVal: 84,
        note: "어쿠스틱 현악과 만돌린의 잔향이 공간을 넓혀가며 드림 팝의 문턱에 닿습니다.",
        appleUrl: "https://music.apple.com/kr/song/mystery-of-love-from-call-me-by-your-name/1318774079",
        nextId: "fade-into-you"
      },
      {
        id: "fade-into-you", routeId: "route-03", num: "04",
        title: "Fade Into You", artist: "Mazzy Star", genreKr: "드림 팝", genreEn: "Dream Pop",
        harmony: "서스테인 코드", rhythm: "느린 6/8박", instruments: "슬라이드 기타 · 탬버린", vocal: "몽환적인 알토", mood: "안개 낀 황혼",
        harmonyVal: 74, rhythmVal: 56, instVal: 82,
        note: "어쿠스틱 기타의 질감이 리버브에 젖은 슬라이드 기타로 번지는 순간을 들어보세요.",
        appleUrl: "https://music.apple.com/us/song/fade-into-you/1440848810?l=ko",
        nextId: "space-song"
      },
      {
        id: "space-song", routeId: "route-03", num: "05",
        title: "Space Song", artist: "Beach House", genreKr: "드림 팝", genreEn: "Dream Pop",
        harmony: "신스 패드", rhythm: "드럼 머신 펄스", instruments: "드림 신스 · 슬라이드 기타", vocal: "공간감 멜로디", mood: "우주의 잔향",
        harmonyVal: 82, rhythmVal: 68, instVal: 90,
        note: "포크의 내밀한 선율이 신시사이저의 거대한 잔향으로 확장됩니다.",
        appleUrl: "https://music.apple.com/kr/song/space-song/1247704673",
        nextId: "pink-moon"
      }
    ];

    
const audioLinks=[["https://music.apple.com/gb/album/plastic-love/1591437245?i=1591437487&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/64/ac/8e/64ac8e18-6229-2d19-ec7e-894ea3fac7b4/mzaf_4049677654337797391.plus.aac.p.m4a"], ["https://music.apple.com/gb/album/summer-connection/1481223997?i=1481223998&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6c/61/1a/6c611adc-445e-2bfd-02da-66d17deaf399/mzaf_14234753331663801238.plus.aac.p.m4a"], ["https://music.apple.com/us/album/desafinado/1469580375?i=1469580649&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e3/85/f6/e385f62a-30c6-6527-ff40-049c57b7abc7/mzaf_12568580102885401580.plus.aac.p.m4a"], ["https://music.apple.com/us/album/the-girl-from-ipanema/1422655717?i=1422656474&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e9/3b/27/e93b2721-7cac-6bdf-99ff-3a8d82bfb047/mzaf_5923480656059840825.plus.aac.p.m4a"], ["https://music.apple.com/us/album/wave/1484688152?i=1484688971&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/83/ba/5d/83ba5d49-7653-0bef-b8c3-9f6ab7860845/mzaf_2858694914923001373.plus.aac.p.m4a"], ["https://music.apple.com/us/album/good-times/734291580?i=734292146&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/80/af/0c/80af0ca9-6f52-c53e-9627-ddb0e180200d/mzaf_1875887553101897560.plus.aac.p.m4a"], ["https://music.apple.com/us/album/i-feel-love/1442959303?i=1442959426&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f6/f2/f0/f6f2f08a-a788-a354-b5ed-b4a71f8a58da/mzaf_11155681679719877923.plus.aac.p.m4a"], ["https://music.apple.com/gb/album/music-sounds-better-with-you/1472251125?i=1472251299&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview123/v4/48/37/0a/48370a8e-7800-a8e3-bb0c-870049366529/mzaf_11073762965865818798.plus.aac.p.m4a"], ["https://music.apple.com/us/album/lady-hear-me-tonight/692624255?i=692624266&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/39/a0/2a/39a02a04-7e77-c309-9128-02e61098a7b7/mzaf_7220909039799435982.plus.aac.p.m4a"], ["https://music.apple.com/us/album/one-more-time/697194953?i=697195462&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5d/93/d8/5d93d83f-ad1e-da4d-1d79-9937bdff24ec/mzaf_14396932211949300852.plus.aac.p.m4a"], ["https://music.apple.com/us/album/pink-moon/1440822546?i=1440822691&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7a/69/ed/7a69ed33-dc4e-0426-d3b6-2f765f4087b1/mzaf_17112261571749634789.plus.aac.p.m4a"], ["https://music.apple.com/us/album/between-the-bars/313302066?i=313302072&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/56/a7/df/56a7df52-3fb4-1c49-11e7-72438cb07330/mzaf_11460446142122429949.plus.aac.p.m4a"], ["https://music.apple.com/us/album/mystery-of-love-from-call-me-by-your-name/1318981693?i=1318981699&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/73/5f/3d/735f3ddf-b063-1f18-db94-ab20e888edb3/mzaf_16854351342495465745.plus.aac.p.m4a"], ["https://music.apple.com/us/album/fade-into-you/1440848808?i=1440848810&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4c/db/e8/4cdbe88c-b737-617d-0c1c-35ba36445750/mzaf_4038354414747356567.plus.aac.p.m4a"], ["https://music.apple.com/us/album/space-song/997913392?i=997914096&uo=4", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/41/61/14/416114cc-282e-4c76-2808-a3eb9c3f973d/mzaf_6665874998714897722.plus.aac.p.m4a"]];
const covers=["media/0a07d5d8debbfd.png", "media/ac1177f82bb2aa.png", "media/c92835324eb723.png", "media/c92835324eb723.png", "media/3f75d6a3eeaadc.png", "media/69e9c977e5ca8a.png", "media/42939b2c36c5d8.png", "media/28e0ad7d2f4c30.png", "media/a35bea99796e46.png", "media/43b6f3dadbb35e.png", "media/91c22a89b536f1.png", "media/c186c9af3e019b.png", "media/64f41ae684c0c4.png", "media/30ae61c98e94c0.png", "media/d9e04f1bfa7c15.png"];