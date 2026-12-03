/* SelfieTalk: portfolio demo by Sabahat Atta. Front-end only, all data stays in localStorage. */
const BRAND={name:'SelfieTalk',repo:'SelfieTalk',key:'selfietalk',theme:'dark',demoUser:'ayla.talks',demoEmail:'ayla@selfietalk.test',demoPass:'talk1234',cardPalette:['#4F5BD5','#2FA8E0','#2EC4A0','#7A86F0']};
function brandIcon(){const id='brandG'+(brandIcon.n=(brandIcon.n||0)+1);return `<svg class="ui-brand-mark" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="brandG" x1="6" y1="6" x2="42" y2="40" gradientUnits="userSpaceOnUse"><stop stop-color="#4F5BD5"/><stop offset="1" stop-color="#2FA8E0"/></linearGradient></defs><path d="M11 7h26a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7H23l-9 7v-7h-3a7 7 0 0 1-7-7V14a7 7 0 0 1 7-7Z" fill="url(#brandG)"/><circle cx="24" cy="21" r="7.2" fill="none" stroke="#fff" stroke-width="3"/><circle cx="24" cy="21" r="2.5" fill="#fff"/><circle cx="35.5" cy="13.5" r="1.9" fill="#fff"/></svg>`.replace(/brandG/g,id)}
const DEMO_DATA = {
  users: [
    {id:'me',name:'Ayla Noor',username:BRAND.demoUser,avatar:'images/avatars/demo.jpg',bio:'Camera roll full of small moments ✨',sparkScore:42816},
    {id:'maya',name:'Hania Shah',username:'hania.s',avatar:'images/avatars/maya.jpg',bio:'Coffee, city walks, good light.',flow:124},
    {id:'hamza',name:'Zain Raza',username:'zain.r',avatar:'images/avatars/hamza.jpg',bio:'Weekend rides + roadside stops.',flow:58},
    {id:'sarah',name:'Meher Khan',username:'meher.k',avatar:'images/avatars/sarah.jpg',bio:'Design, travel, golden hour.',flow:203},
    {id:'alex',name:'Ayan Sheikh',username:'ayan.s',avatar:'images/avatars/alex.jpg',bio:'Frames from the road.',flow:0},
    {id:'lina',name:'Rida Ahmed',username:'rida.a',avatar:'images/avatars/lina.jpg',bio:'Good food and better sunsets.',flow:91},
    {id:'emma',name:'Sara Ali',username:'sara.a',avatar:'images/avatars/emma.jpg',bio:'Little joys, every day.',flow:0},
    {id:'noah',name:'Omar Farooq',username:'omar.f',avatar:'images/avatars/noah.jpg',bio:'Music, motion, moments.',flow:12},
    {id:'sophia',name:'Imaan Tariq',username:'imaan.t',avatar:'images/avatars/sophia.jpg',bio:'Creative diary.',flow:0},
    {id:'daniel',name:'Daniyal Qureshi',username:'daniyal.q',avatar:'images/avatars/daniel.jpg',bio:'Always outside.',flow:0},
    {id:'zayn',name:'Rayyan Malik',username:'rayyan.m',avatar:'images/avatars/zayn.jpg',bio:'Night drives, no destination.',flow:0}
  ],
  publicMoments: [
    {id:'st_maya',user:'maya',media:'images/moments/maya-carter.jpg',caption:'Coffee before the city wakes up ☕',place:'Downtown',ageMins:12,type:'image'},
    {id:'st_sarah',user:'sarah',media:'images/moments/sarah-wilson.jpg',caption:'Golden hour did all the work',place:'Riverside',ageMins:24,type:'image'},
    {id:'st_hamza',user:'hamza',media:'images/moments/hamza-malik.jpg',caption:'Quick stop before sunset',place:'Hill Road',ageMins:31,type:'image'},
    {id:'st_emma',user:'emma',media:'images/moments/emma-brooks.jpg',caption:'Today felt soft 🌿',place:'Old Town',ageMins:45,type:'image'},
    {id:'st_alex',user:'alex',media:'images/moments/alex-reed.jpg',caption:'Found a quiet corner',place:'City Center',ageMins:68,type:'image'},
    {id:'st_lina',user:'lina',media:'images/moments/lina-ahmed.jpg',caption:'Dinner plans are looking good',place:'Market Street',ageMins:79,type:'image'},
    {id:'st_sophia',user:'sophia',media:'images/moments/sophia-khan.jpg',caption:'Mood board in real life',place:'Studio District',ageMins:112,type:'image'},
    {id:'st_noah',user:'noah',media:'images/moments/noah-james.jpg',caption:'Playlist on repeat 🎧',place:'West Side',ageMins:138,type:'image'},
    {id:'st_daniel',user:'daniel',media:'images/moments/daniel-lee.jpg',caption:'Long day. Good view.',place:'North Trail',ageMins:166,type:'image'}
  ],
  pulse: [
    {id:'sp2',img:'images/pulse/cat.jpg',video:'videos/pulse/cat.mp4',user:'emma',title:'He really thinks this couch is his 😭',topic:'#catsoftheday',trend:'Pets',likes:35600,comments:1204,views:611000},
    {id:'sp3',img:'images/pulse/coffee.jpg',video:'videos/pulse/coffee.mp4',user:'maya',title:'The ten-second coffee reset.',topic:'#coffeetime',trend:'Morning Reset',likes:12200,comments:311,views:174000},
    {id:'sp4',img:'images/pulse/camera.jpg',video:'videos/pulse/camera.mp4',user:'alex',title:'One tiny framing trick I use every time.',topic:'#phototip',trend:'Creator Tips',likes:9400,comments:207,views:129000},
    {id:'sp5',img:'images/pulse/space.jpg',video:'videos/pulse/space.mp4',user:'noah',title:'This is what I want my ceiling to look like.',topic:'#space',trend:'Space',likes:27700,comments:689,views:402000},
    {id:'sp7',img:'images/pulse/rocket.jpg',video:'videos/pulse/rocket.mp4',user:'daniel',title:'Never gets old watching this leave the ground.',topic:'#launchday',trend:'Launch Day',likes:42100,comments:1560,views:803000},
    {id:'sp8',img:'images/pulse/clock.jpg',video:'videos/pulse/clock.mp4',user:'zayn',title:'POV: you said “five more minutes.”',topic:'#latenight',trend:'Late Night',likes:7100,comments:182,views:94000}
  ]
};

function chatAvatar(userOrId){
  const u=typeof userOrId==='string'?getUser(userOrId):userOrId;
  return (u&&u.avatar)||'images/avatars/demo.jpg';
}

const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const APP_KEY=BRAND.key+'_state_v1';
const ACCOUNTS_KEY=BRAND.key+'_accounts_v1';
const SESSION_KEY=BRAND.key+'_session_v1';

function icon(name){
  const p={
    hide:'<path d="M3 3l18 18"/><path d="M10.6 6.1A9.8 9.8 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3 3.6M6.4 7.6A16.5 16.5 0 0 0 2.5 12s3.5 6 9.5 6a9.4 9.4 0 0 0 4.2-1"/><path d="M9.9 10a2.6 2.6 0 0 0 3.7 3.7"/>',
    share:'<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/>',
    bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/>',
    map:'<path d="M12 21c4-4.3 6-7.7 6-10.6a6 6 0 1 0-12 0C6 13.3 8 16.7 12 21Z"/><circle cx="12" cy="10.4" r="2.25"/>',
    chat:'<path d="M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6.5a3 3 0 0 1-3 3h-6.2l-4.7 3v-3H7a3 3 0 0 1-3-3Z"/>',
    camera:'<path d="M4 9a1.5 1.5 0 0 1 1.5-1.5h2.1L9.1 5h5.8l1.5 2.5h2.1A1.5 1.5 0 0 1 20 9v8.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5Z"/><circle cx="12" cy="13" r="3.5"/>',
    moments:'<circle cx="8.3" cy="8" r="2.7"/><circle cx="16.3" cy="8.5" r="2.35"/><path d="M3.3 19c.1-3.4 2-5.4 5-5.4s4.9 2 5 5.4"/><path d="M13.3 14.2c.9-.7 1.9-1 3-1 2.6 0 4.2 1.8 4.4 4.8"/>',
    spot:'<path d="M8 5.2c0-.9 1-1.4 1.8-.9l9.2 6.8c.6.5.6 1.4 0 1.8l-9.2 6.8c-.8.6-1.8 0-1.8-.9Z"/>',
    memory:'<rect x="4.3" y="6" width="10.5" height="13" rx="2" transform="rotate(-7 4.3 6)"/><rect x="9.2" y="5" width="10.5" height="13" rx="2" transform="rotate(7 9.2 5)"/><circle cx="14" cy="10" r="1.4"/><path d="m10.8 15 2.4-2.5 1.9 1.8 2.1-2.2 2.2 2.3"/>',
    friends:'<circle cx="9" cy="8" r="3"/><path d="M3.5 20c0-4 2.3-6.2 5.5-6.2s5.5 2.2 5.5 6.2"/><path d="M18 7v6M15 10h6"/>',
    profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8"/>',
    bell:'<path d="M6.5 9.5a5.5 5.5 0 0 1 11 0v3.7l2 2.8h-15l2-2.8Z"/><path d="M10 19.5h4"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M19 13.5 21 15l-2 3.5-2.5-1a8 8 0 0 1-2.5 1.5l-.5 3h-4l-.5-3a8 8 0 0 1-2.5-1.5l-2.5 1L2 15l2-1.5a8 8 0 0 1 0-3L2 9l2-3.5 2.5 1A8 8 0 0 1 9 5l.5-3h4l.5 3a8 8 0 0 1 2.5 1.5l2.5-1L21 9l-2 1.5a8 8 0 0 1 0 3Z"/>',
    moon:'<path d="M20 15.2A8.3 8.3 0 0 1 8.8 4 8.7 8.7 0 1 0 20 15.2Z"/>',
    sun:'<circle cx="12" cy="12" r="3.5"/><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>',
    search:'<circle cx="10.8" cy="10.8" r="6.7"/><path d="m16 16 4.2 4.2"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    upload:'<path d="M12 16V4M7.5 8.5 12 4l4.5 4.5M5 20h14"/>',
    switch:'<path d="M7.2 7.2A7 7 0 0 1 18.4 9M18 5.5V9h-3.5"/><path d="M16.8 16.8A7 7 0 0 1 5.6 15M6 18.5V15h3.5"/><circle cx="12" cy="12" r="2.6"/>',
    flash:'<path d="m13 2.5-7 11h6l-1 8 7-11h-6Z"/>',
    music:'<path d="M9 18V6.5l10-2v11.5M9 18a3 3 0 1 1-3-3h3M19 16a3 3 0 1 1-3-3h3"/>',
    text:'<path d="M5 6V4h14v2M9 20h6M12 4v16"/>',
    smile:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r=".7" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r=".7" fill="currentColor" stroke="none"/><path d="M8.5 14c1 1.7 2.1 2.5 3.5 2.5s2.5-.8 3.5-2.5"/>',
    back:'<path d="m15 18-6-6 6-6"/>',
    phone:'<path d="M7 3h4l1 4-2.5 1.5a15 15 0 0 0 6 6L17 12l4 1v4c0 2.2-1.8 4-4 4C9.3 21 3 14.7 3 7c0-2.2 1.8-4 4-4Z"/>',
    video:'<rect x="3.5" y="6" width="12" height="12" rx="2.5"/><path d="m15.5 10 5-3v10l-5-3Z"/>',
    image:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 20"/>',
    send:'<path d="M4 12h15"/><path d="m13 6 6 6-6 6"/>',
    heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8Z"/>',
    comment:'<path d="M4 5h16v11.5H10L5 20v-3.5H4Z"/>',
    star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z"/>',
    more:'<circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    trash:'<path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/>',
    edit:'<path d="m4 16-1 5 5-1L19 9l-4-4Z"/><path d="m13 7 4 4"/>',
    download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    chevron:'<path d="m9 5 7 7-7 7"/>',
    data:'<ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5"/><path d="M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 14h3v3M14 18v3h3M19 19h2v2"/>',
    eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.6"/>',
    logout:'<path d="M10 4H5v16h5M14 8l4 4-4 4M8 12h10"/>'
  };
  return `<svg class="fx-icon fx-icon-${name}" viewBox="0 0 24 24" aria-hidden="true">${p[name]||p.info}</svg>`;
}

function esc(s=''){return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function fmt(n){return n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(n>=1e4?0:1)+'K':String(n)}
function timeAgo(ts){const m=Math.max(0,Math.floor((Date.now()-ts)/60000));if(m<1)return 'now';if(m<60)return `${m}m`;const h=Math.floor(m/60);if(h<24)return `${h}h`;return `${Math.floor(h/24)}d`}
function uid(prefix='id'){return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}
function copyOf(v){return JSON.parse(JSON.stringify(v))}

const FLOW_DAY_MS=24*60*60*1000;
const FLOW_WARNING_MS=20*60*60*1000;
const STANDARD_FLOW_START_DAYS=3;
function flowDayKey(ts=Date.now()){const d=new Date(ts);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}

const DEFAULT_STATE={
  profile:{name:'Ayla Noor',username:BRAND.demoUser,avatar:'images/avatars/demo.jpg',bio:'Camera roll full of small moments ✨',sparkScore:42816},
  friends:['maya','hamza','sarah','alex','lina','emma','noah'],
  incoming:['sophia','daniel'],
  flows:{
    maya:{days:124,lastSentAt:Date.now()-1000*60*60*7,lastReceivedAt:Date.now()-1000*60*60*5,lastQualifiedDay:flowDayKey()},
    hamza:{days:58,lastSentAt:Date.now()-1000*60*60*12,lastReceivedAt:Date.now()-1000*60*60*9,lastQualifiedDay:flowDayKey()},
    sarah:{days:203,lastSentAt:Date.now()-1000*60*60*21.5,lastReceivedAt:Date.now()-1000*60*60*20.5,lastQualifiedDay:flowDayKey()},
    alex:{days:0,lastSentAt:0,lastReceivedAt:0,lastQualifiedDay:''},
    lina:{days:91,lastSentAt:Date.now()-1000*60*60*4,lastReceivedAt:Date.now()-1000*60*60*3,lastQualifiedDay:flowDayKey()},
    emma:{days:0,lastSentAt:Date.now()-1000*60*60*19,lastReceivedAt:0,lastQualifiedDay:''},
    noah:{days:12,lastSentAt:Date.now()-1000*60*60*10,lastReceivedAt:Date.now()-1000*60*60*8,lastQualifiedDay:flowDayKey()}
  },
  chatMeta:{
    maya:{unread:2,pinned:true},
    sarah:{unread:1},
    hamza:{unread:0},alex:{unread:0},lina:{unread:0},emma:{unread:0},noah:{unread:0}
  },
  messages:{
    maya:[
      {id:'m1',from:'maya',text:'Coffee later?',time:'4:12 PM',createdAt:Date.now()-1000*60*80},
      {id:'m2',from:'me',text:'Yes — 6 works 👌',time:'4:13 PM',createdAt:Date.now()-1000*60*79},
      {id:'m3',from:'maya',text:'Perfect. Same place?',time:'4:14 PM',createdAt:Date.now()-1000*60*78}
    ],
    sarah:[
      {id:'s1',from:'sarah',text:'Sent you a Shot',clip:'images/moments/sarah-wilson.jpg',type:'image',time:'2:08 PM',createdAt:Date.now()-1000*60*190}
    ],
    hamza:[
      {id:'h1',from:'hamza',text:'That road was crazy today 😂',time:'Yesterday',createdAt:Date.now()-1000*60*60*25}
    ],
    alex:[{id:'a1',from:'me',text:'Send me that camera setting when you get a chance',time:'Mon',createdAt:Date.now()-1000*60*60*48}],
    lina:[{id:'l1',from:'lina',text:'We found the noodle spot!',time:'Sun',createdAt:Date.now()-1000*60*60*72}],
    emma:[{id:'e1',from:'emma',text:'Look who stole my seat again',clip:'images/pulse/cat.jpg',type:'image',time:'Sat',createdAt:Date.now()-1000*60*60*96}],
    noah:[{id:'n1',from:'noah',text:'This song is stuck in my head now',time:'Fri',createdAt:Date.now()-1000*60*60*120}]
  },
  myMoments:[],
  memories:[
    {id:'mem1',media:'images/pulse/coffee.jpg',type:'image',caption:'Slow morning',location:'Downtown',createdAt:Date.now()-1000*60*60*3},
    {id:'mem2',media:'images/moments/maya-carter.jpg',type:'image',caption:'Latte + sunlight',location:'7th Avenue',createdAt:Date.now()-1000*60*60*5},
    {id:'memv1',media:'videos/pulse/camera.mp4',poster:'images/pulse/camera.jpg',type:'video',caption:'Tiny camera trick',location:'Studio',duration:'0:05',createdAt:Date.now()-1000*60*60*7},
    {id:'mem3',media:'images/moments/alex-reed.jpg',type:'image',caption:'Night portrait',location:'City Center',createdAt:Date.now()-1000*60*60*23},
    {id:'mem4',media:'videos/pulse/cat.mp4',poster:'images/pulse/cat.jpg',type:'video',caption:'He stole my chair again',location:'Living Room',duration:'0:05',createdAt:Date.now()-1000*60*60*18},
    {id:'mem5',media:'images/pulse/space.jpg',type:'image',caption:'Late-night sky',location:'North Hill',createdAt:Date.now()-1000*60*60*51},
    {id:'mem6',media:'images/moments/noah-james.jpg',type:'image',caption:'Playlist on repeat',location:'West Side',createdAt:Date.now()-1000*60*60*60},
    {id:'memv3',media:'videos/pulse/coffee.mp4',poster:'images/pulse/coffee.jpg',type:'video',caption:'Coffee reset',location:'Old Town',duration:'0:05',createdAt:Date.now()-1000*60*60*76},
    {id:'mem7',media:'images/moments/lina-ahmed.jpg',type:'image',caption:'Dinner plans',location:'Market Street',createdAt:Date.now()-1000*60*60*101},
    {id:'mem8',media:'images/moments/sarah-wilson.jpg',type:'image',caption:'Golden hour',location:'Riverside',createdAt:Date.now()-1000*60*60*128},
    {id:'mem10',media:'videos/pulse/rocket.mp4',poster:'images/pulse/rocket.jpg',type:'video',caption:'Launch day replay',location:'Space Center',duration:'0:05',createdAt:Date.now()-1000*60*60*24*6},
    {id:'mem11',media:'images/moments/emma-brooks.jpg',type:'image',caption:'Soft morning light',location:'Old Town',createdAt:Date.now()-1000*60*60*24*8},
    {id:'mem12',media:'videos/pulse/clock.mp4',poster:'images/pulse/clock.jpg',type:'video',caption:'Five more minutes',location:'Bedroom',duration:'0:05',createdAt:Date.now()-1000*60*60*24*10},
    {id:'mem13',media:'images/moments/hamza-malik.jpg',type:'image',caption:'Roadside stop',location:'Coastal Route',createdAt:Date.now()-1000*60*60*24*14},
    {id:'mem14',media:'images/pulse/camera.jpg',type:'image',caption:'Behind the camera',location:'Studio District',createdAt:Date.now()-1000*60*60*24*18},
    {id:'mem15',media:'videos/pulse/space.mp4',poster:'images/pulse/space.jpg',type:'video',caption:'Ceiling galaxy loop',location:'Home',duration:'0:05',createdAt:Date.now()-1000*60*60*24*24},
    {id:'mem16',media:'images/moments/zayn-parker.jpg',type:'image',caption:'Night drive',location:'Ring Road',createdAt:Date.now()-1000*60*60*24*35},
    {id:'mem17',media:'images/moments/sophia-khan.jpg',type:'image',caption:'Studio notes',location:'Arts District',createdAt:Date.now()-1000*60*60*24*45}
  ],
  cameraRoll:[
    {id:'cr1',media:'images/moments/maya-carter.jpg',type:'image',caption:'Morning coffee',createdAt:Date.now()-1000*60*42},
    {id:'cr2',media:'videos/pulse/cat.mp4',poster:'images/pulse/cat.jpg',type:'video',caption:'Cat being dramatic',duration:'0:05',createdAt:Date.now()-1000*60*75},
    {id:'cr3',media:'images/moments/emma-brooks.jpg',type:'image',caption:'A soft day',createdAt:Date.now()-1000*60*60*6},
    {id:'cr4',media:'videos/pulse/rocket.mp4',poster:'images/pulse/rocket.jpg',type:'video',caption:'Launch clip',duration:'0:05',createdAt:Date.now()-1000*60*60*11},
    {id:'cr5',media:'images/moments/hamza-malik.jpg',type:'image',caption:'Roadside stop',createdAt:Date.now()-1000*60*60*26},
    {id:'cr7',media:'videos/pulse/space.mp4',poster:'images/pulse/space.jpg',type:'video',caption:'Space loop',duration:'0:05',createdAt:Date.now()-1000*60*60*52},
    {id:'cr8',media:'images/moments/sophia-khan.jpg',type:'image',caption:'Studio mood',createdAt:Date.now()-1000*60*60*73},
    {id:'cr9',media:'images/pulse/clock.jpg',type:'image',caption:'Late night',createdAt:Date.now()-1000*60*60*96},
    {id:'cr11',media:'images/moments/noah-james.jpg',type:'image',caption:'Headphones on',createdAt:Date.now()-1000*60*60*24*2},
    {id:'cr12',media:'videos/pulse/coffee.mp4',poster:'images/pulse/coffee.jpg',type:'video',caption:'Morning pour',duration:'0:05',createdAt:Date.now()-1000*60*60*24*3},
    {id:'cr13',media:'images/moments/daniel-lee.jpg',type:'image',caption:'Trail stop',createdAt:Date.now()-1000*60*60*24*4},
    {id:'cr15',media:'images/moments/lina-ahmed.jpg',type:'image',caption:'Dinner clip',createdAt:Date.now()-1000*60*60*24*9},
    {id:'cr16',media:'images/pulse/camera.jpg',type:'image',caption:'Camera shelf',createdAt:Date.now()-1000*60*60*24*12},
    {id:'cr17',media:'videos/pulse/clock.mp4',poster:'images/pulse/clock.jpg',type:'video',caption:'Late-night timer',duration:'0:05',createdAt:Date.now()-1000*60*60*24*16},
    {id:'cr18',media:'images/moments/zayn-parker.jpg',type:'image',caption:'After-dark drive',createdAt:Date.now()-1000*60*60*24*21}
  ],
  memoryFavorites:['mem1','mem4','mem8','mem14'],
  privateLocker:{enabled:false,passcode:'',items:[]},
  pulseLikes:{},
  pulseFavorites:[],
  pulseComments:{},
  pulseFollowing:['maya','alex'],
  pulseHidden:[],
  notifications:[
    {id:'n1',user:'maya',text:'Hania Shah added you back',createdAt:Date.now()-1000*60*12,read:false},
    {id:'n2',user:'sarah',text:'Meher Khan sent you a Shot',createdAt:Date.now()-1000*60*28,read:false},
    {id:'n3',user:'hamza',text:'Zain Raza shared a Buzz with you',createdAt:Date.now()-1000*60*67,read:true},
    {id:'n4',user:'sophia',text:'Imaan Tariq added you',createdAt:Date.now()-1000*60*150,read:false},
    {id:'n5',user:'emma',text:'Sara Ali replied to your Moment',createdAt:Date.now()-1000*60*60*8,read:true}
  ],
  settings:{appearance:BRAND.theme,notifications:true,momentReplies:true,hideMode:false,friendRequests:true}
};

function getState(){
  try{
    const raw=JSON.parse(localStorage.getItem(APP_KEY)||'null');
    if(!raw)return copyOf(DEFAULT_STATE);
    return {...copyOf(DEFAULT_STATE),...raw,profile:{...DEFAULT_STATE.profile,...(raw.profile||{})},settings:{...DEFAULT_STATE.settings,...(raw.settings||{})},flows:{...copyOf(DEFAULT_STATE.flows),...(raw.flows||{})}};
  }catch{return copyOf(DEFAULT_STATE)}
}
let state=getState();
function applyTheme(theme=state?.settings?.appearance||BRAND.theme){
  const next=theme==='light'?'light':'dark';
  state.settings.appearance=next;
  document.documentElement.dataset.theme=next;
  if(document.body)document.body.dataset.theme=next;
  try{localStorage.setItem(BRAND.key+'_theme',next)}catch{}
  return next;
}
applyTheme(state.settings.appearance);
function saveState(){try{localStorage.setItem(APP_KEY,JSON.stringify(state));return true}catch(e){toast('Browser storage is full. Remove a large upload and try again.');return false}}
function resetState(){state=copyOf(DEFAULT_STATE);localStorage.setItem(APP_KEY,JSON.stringify(state));saveAccounts([{username:BRAND.demoUser,email:BRAND.demoEmail,password:BRAND.demoPass,name:'Ayla Noor'}]);setSession({username:BRAND.demoUser,name:'Ayla Noor',loginAt:Date.now()})}
function accounts(){try{return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)||'null')||[{username:BRAND.demoUser,email:BRAND.demoEmail,password:BRAND.demoPass,name:'Ayla Noor'}]}catch{return [{username:BRAND.demoUser,email:BRAND.demoEmail,password:BRAND.demoPass,name:'Ayla Noor'}]}}
function saveAccounts(v){localStorage.setItem(ACCOUNTS_KEY,JSON.stringify(v))}
function session(){try{return JSON.parse(localStorage.getItem(SESSION_KEY)||'null')}catch{return null}}
function setSession(v){v?localStorage.setItem(SESSION_KEY,JSON.stringify(v)):localStorage.removeItem(SESSION_KEY)}
function isAuth(){return !!session()}
function pageName(){return document.body.dataset.page||(location.pathname.split('/').pop()||'index.html').replace('.html','')}
const PUBLIC=['index','signup','forgot-password'];
function guard(){const p=pageName();if(!PUBLIC.includes(p)&&!isAuth()){location.href='index.html';return false}if(p==='index'&&isAuth()){location.href='capture.html';return false}return true}
guard();

function activeMoments(){
  const fresh=state.myMoments.filter(s=>Date.now()-s.createdAt<24*60*60*1000);
  if(fresh.length!==state.myMoments.length){state.myMoments=fresh;saveState()}
  return fresh;
}
function unreadCount(){return state.notifications.filter(n=>!n.read).length}

function flowInfo(id){
  state.flows=state.flows||{};
  if(!state.friends.includes(id))return {days:0,displayDays:0,status:'none',progressDays:0};
  const now=Date.now();
  const s=state.flows[id]||(state.flows[id]={days:0,lastSentAt:0,lastReceivedAt:0,lastQualifiedDay:'',expiredAt:0});
  s.days=Math.max(0,Number(s.days||0));
  if(!s.lastQualifiedDay&&s.lastIncrementDay)s.lastQualifiedDay=s.lastIncrementDay;
  const sentAge=s.lastSentAt?now-s.lastSentAt:Infinity;
  const receivedAge=s.lastReceivedAt?now-s.lastReceivedAt:Infinity;
  const oldest=Math.max(sentAge,receivedAge);
  let status='none';
  if(s.days>0){
    if(oldest>=FLOW_DAY_MS){
      s.expiredAt=s.expiredAt||now;
      s.days=0;
      s.lastQualifiedDay='';
      status='expired';
      saveState();
    }else status=oldest>=FLOW_WARNING_MS?'warning':'active';
  }
  const instant=false;
  const displayDays=s.days>=(instant?1:STANDARD_FLOW_START_DAYS)?s.days:0;
  const progressDays=s.days>0&&!displayDays?s.days:0;
  return {...s,status:displayDays?status:(status==='expired'?'expired':'none'),days:s.days,displayDays,progressDays,instant};
}
function flowLabel(id,long=false){
  const s=flowInfo(id);
  if(!s.displayDays){
    if(s.progressDays)return long?`Building a Chain · day ${s.progressDays}`:`Day ${s.progressDays}`;
    return long?'No active Chain':'No Chain';
  }
  return `⚡ ${s.displayDays}${long?` day${s.displayDays===1?'':'s'}${s.status==='warning'?' · ends soon':''}`:''}`;
}
function qualifyFlowDay(id){
  const s=state.flows[id];
  if(!s)return;
  const now=Date.now(),today=flowDayKey(now);
  const mutual=(now-(s.lastSentAt||0)<FLOW_DAY_MS)&&(now-(s.lastReceivedAt||0)<FLOW_DAY_MS);
  if(!mutual||s.lastQualifiedDay===today)return;
  s.days=Math.max(0,Number(s.days||0))+1;
  s.lastQualifiedDay=today;
  s.expiredAt=0;
}
function recordClipSent(id){
  if(!state.friends.includes(id))return flowInfo(id);
  const now=Date.now();
  const before=flowInfo(id);
  const s=state.flows[id]||(state.flows[id]={days:0,lastSentAt:0,lastReceivedAt:0,lastQualifiedDay:'',expiredAt:0});
  if(before.status==='expired'){s.days=0;s.lastQualifiedDay=''}
  s.lastSentAt=now;
  qualifyFlowDay(id);
  return flowInfo(id);
}
function recordClipReceived(id){
  if(!state.friends.includes(id))return flowInfo(id);
  const now=Date.now();
  const before=flowInfo(id);
  const s=state.flows[id]||(state.flows[id]={days:0,lastSentAt:0,lastReceivedAt:0,lastQualifiedDay:'',expiredAt:0});
  if(before.status==='expired'){s.days=0;s.lastQualifiedDay=''}
  s.lastReceivedAt=now;
  qualifyFlowDay(id);
  return flowInfo(id);
}
function flowPanelMarkup(id){
  const s=flowInfo(id);
  if(s.status==='warning'&&s.displayDays)return `<div class="flow-banner warning"><div class="flow-fire">${icon('info')}</div><div><b>⚡ ${s.displayDays} day${s.displayDays===1?'':'s'}</b><span>This Chain is about to expire. Both people need to exchange a photo or video Shot.</span></div><button class="btn accent" id="sendFlowClip" type="button">Send Shot</button></div>`;
  if(s.displayDays)return `<div class="flow-strip"><span>⚡</span><b>${s.displayDays} day Chain</b><span>Both of you need to send a photo or video Shot every day</span><button id="sendFlowClip" class="flow-camera" aria-label="Send Shot">${icon('camera')}</button></div>`;
  if(s.progressDays)return `<div class="flow-strip flow-building"><span>⚡</span><b>Building a Chain · day ${s.progressDays}</b><span>Keep exchanging photo/video Shots daily${s.instant?'':' — the standard Chain appears after a few days'}</span><button id="sendFlowClip" class="flow-camera" aria-label="Send Shot">${icon('camera')}</button></div>`;
  return `<div class="flow-strip flow-none"><span>⚡</span><b>No active Chain</b><span>Exchange photo or video Shots every day to start one</span><button id="sendFlowClip" class="flow-camera" aria-label="Send Shot">${icon('camera')}</button></div>`;
}

function toast(msg){
  const old=$('.toast');if(old)old.remove();
  const el=document.createElement('div');el.className='toast';el.textContent=msg;document.body.appendChild(el);setTimeout(()=>el.remove(),2200);
}
function modal(title,body){
  const wrap=document.createElement('div');wrap.className='modal-backdrop';
  wrap.innerHTML=`<section class="modal"><div class="modal-head"><h3>${title}</h3><button class="icon-btn" data-close aria-label="Close">${icon('close')}</button></div><div class="modal-body">${body}</div></section>`;
  document.body.appendChild(wrap);wrap.addEventListener('click',e=>{if(e.target===wrap||e.target.closest('[data-close]'))wrap.remove()});return wrap;
}

function bindBrand(){$$('[data-brand-icon]').forEach(el=>el.innerHTML=brandIcon())}
function bindAuth(){
  bindBrand();
  const toggle=$('#togglePassword'),pass=$('#password');
  if(toggle&&pass)toggle.onclick=()=>{pass.type=pass.type==='password'?'text':'password';toggle.textContent=pass.type==='password'?'Show':'Hide'};
  const fill=$('[data-fill-demo]');
  if(fill)fill.onclick=()=>{$('#identity').value=BRAND.demoEmail;$('#password').value=BRAND.demoPass;$('#identity').focus()};
  const login=$('#loginForm');
  if(login)login.onsubmit=e=>{
    e.preventDefault();const identity=$('#identity').value.trim(),password=$('#password').value;
    const found=accounts().find(a=>(a.username.toLowerCase()===identity.toLowerCase()||a.email.toLowerCase()===identity.toLowerCase())&&a.password===password);
    if(!found){const er=$('#authError');er.textContent='No demo account in this browser matches that email/username and password.';er.classList.remove('hidden');return}
    setSession({username:found.username,name:found.name,loginAt:Date.now()});
    if(found.username!==BRAND.demoUser){
      state.profile.name=found.name;state.profile.username=found.username;saveState();
    }
    location.href='capture.html';
  };
  const sign=$('#signupForm');
  if(sign)sign.onsubmit=e=>{
    e.preventDefault();let list=accounts();const name=$('#name').value.trim(),username=$('#username').value.trim(),email=$('#email').value.trim(),password=$('#password').value;
    if(!/^[a-zA-Z0-9._]{3,28}$/.test(username)){const er=$('#authError');er.textContent='Use 3–28 letters, numbers, dots or underscores for the username.';er.classList.remove('hidden');return}
    if(list.some(a=>a.username.toLowerCase()===username.toLowerCase()||a.email.toLowerCase()===email.toLowerCase())){const er=$('#authError');er.textContent='That username or email already exists in this browser.';er.classList.remove('hidden');return}
    list.push({name,username,email,password});saveAccounts(list);state.profile={...state.profile,name,username};saveState();setSession({username,name,loginAt:Date.now()});location.href='capture.html';
  };
  const forgot=$('#forgotForm');
  if(forgot)forgot.onsubmit=e=>{
    e.preventDefault();const q=$('#forgotIdentity').value.trim().toLowerCase();const found=accounts().find(a=>a.username.toLowerCase()===q||a.email.toLowerCase()===q);const out=$('#forgotResult');
    out.classList.remove('hidden');out.innerHTML=found?(found.username===BRAND.demoUser?'<b>Demo account found.</b><br>Use the demo password shown on the login page. No email is ever sent.':'<b>Local account found.</b><br>This demo cannot send emails. Set a new demo password below.<div class="field" style="margin-top:10px"><label for="resetPass">New demo password</label><input id="resetPass" type="password" minlength="6"></div><button class="btn accent full" type="button" id="resetPassBtn">Reset demo password</button>'):'No local demo account matched that username or email.';
    const rb=$('#resetPassBtn');if(rb&&found)rb.onclick=()=>{const v=$('#resetPass').value;if(v.length<6){toast('Use at least 6 characters.');return}saveAccounts(accounts().map(a=>a.username===found.username?{...a,password:v}:a));out.innerHTML='<b>Demo password updated.</b><br><a class="auth-link" href="index.html">Back to the demo login</a>'};
  };
}

async function fileToMedia(file){
  if(!file)return null;
  if(file.type.startsWith('image/'))return compressImage(file,1400,.82);
  if(file.type.startsWith('video/')){
    if(file.size>2.7*1024*1024){toast('For this offline demo, use a video under 2.7 MB.');return null}
    return await readAsDataURL(file);
  }
  toast('Choose an image or video file.');return null;
}
function readAsDataURL(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)})}
function compressImage(file,max=1400,quality=.82){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{let w=im.width,h=im.height;const scale=Math.min(1,max/Math.max(w,h));w=Math.round(w*scale);h=Math.round(h*scale);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);resolve(c.toDataURL('image/jpeg',quality))};im.onerror=reject;im.src=r.result};r.onerror=reject;r.readAsDataURL(file)})}

function renderCamera(){
  const me=getUser('me'),friends=state.friends.slice(0,7).map(getUser);
  $('#app').innerHTML=desktopRail('camera')+`<main class="camera-layout">
    <section class="camera-stage" id="cameraStage">
      <div class="camera-empty" id="cameraEmpty"><div class="camera-empty-inner"><div class="camera-empty-symbol">${icon('camera')}</div><h2>Camera ready when you are</h2><p>Start the camera (HTTPS or localhost only), upload a photo or video, or try a sample photo. Everything stays inside this browser.</p><div class="camera-empty-actions"><button class="btn accent" type="button" id="emptyStart">Start camera</button><button class="btn white" type="button" id="emptyUpload">Upload</button><button class="btn white" type="button" id="demoPhoto">Use a sample photo</button></div></div></div>
      <div class="camera-media hidden" id="cameraMedia"></div>
      <video id="liveVideo" class="hidden" autoplay muted playsinline></video>
      <img id="effectOverlay" class="effect-overlay hidden" alt="" aria-hidden="true">
      <div class="camera-caption hidden" id="cameraCaption"></div>
      <div class="camera-top"><div class="camera-top-left"><a href="me.html"><img class="camera-mini-avatar" src="${me.avatar}" alt="${esc(me.name)}"></a><a class="icon-btn dark" href="people.html?focus=1" aria-label="Search">${icon('search')}</a></div><div class="camera-top-right"><button class="icon-btn dark" id="uploadClip" aria-label="Upload">${icon('upload')}</button><input id="clipFile" type="file" accept="image/*,video/*" hidden></div></div>
      <div class="camera-tools">
        <button class="icon-btn dark" id="switchCamera" aria-label="Switch camera">${icon('switch')}</button>
        <button class="icon-btn dark" id="flashDemo" aria-label="Flash">${icon('flash')}</button>
        <button class="icon-btn dark" id="textTool" aria-label="Text">${icon('text')}</button>
        <button class="icon-btn dark" id="effectDemo" aria-label="Effects">${icon('smile')}</button>
      </div>
      <div class="camera-bottom" id="captureControls">
        <div class="effect-row" id="effectRow" aria-label="Camera effects"></div>
        <div class="capture-row"><button class="icon-btn dark" id="openMemories" aria-label="Album">${icon('memory')}</button><button class="capture-btn" id="captureBtn" aria-label="Camera Shot"></button><button class="icon-btn dark" id="startCamera" aria-label="Start camera">${icon('camera')}</button></div>
      </div>
      <div class="preview-actions hidden" id="previewActions"><button class="icon-btn dark" id="retake" aria-label="Retake">${icon('close')}</button><button class="icon-btn dark" id="saveMemory" aria-label="Save to Album">${icon('download')}</button><button class="icon-btn dark" id="postMoment" aria-label="Add to My Moment">${icon('moments')}</button></div>
      <div class="fx-filter-controls hidden" id="clipFilterControls" aria-label="Shot photo filters">
        <button class="filter-step" id="prevClipFilter" aria-label="Previous filter">${icon('back')}</button>
        <div class="fx-filter-pill"><strong id="clipFilterName">Original</strong><span>Use the arrows to change the filter</span></div>
        <button class="filter-step next" id="nextClipFilter" aria-label="Next filter">${icon('back')}</button>
      </div>
      <div class="preview-sendbar hidden" id="previewSendbar"><button class="btn accent" id="sendClip">Share ${icon('send')}</button></div>
    </section>
    <aside class="camera-side">
      <div class="section-head"><div><h3>Create a Shot</h3><div class="small muted">Photo or short video</div></div></div>
      <div class="camera-mode-tabs"><button class="active">Photo</button><button id="videoHint">Video</button></div>
      <div class="field" style="margin-top:16px"><label for="captionText">Text overlay</label><input id="captionText" maxlength="80" placeholder="Type on your Shot..."></div>
      <div class="fx-hint">Pick an effect before you shoot. After capture, use the arrows to try colour filters, then save, share or post it.</div>
      <div class="section-head" style="margin-top:20px"><h3>Quick send</h3><a class="small bold" href="people.html">See all</a></div>
      <div class="quick-friends">${friends.map(u=>`<a class="quick-friend" href="conversation.html?id=${u.id}"><img src="${u.avatar}" alt="${esc(u.name)}"><span>${esc(u.name.split(' ')[0])}</span></a>`).join('')}</div>
      <div class="camera-side-actions"><a class="btn white" href="vault.html">${icon('memory')} Album</a><a class="btn white" href="moments.html">${icon('moments')} Moments</a><a class="btn white" href="pulse.html">${icon('spot')} Buzz</a></div>
    </aside>
  </main>`+siteFooter()+mobileNav('camera');

  const EFFECTS=[
    {id:'none',name:'No Effect',overlay:'',thumb:me.avatar},
    {id:'hearts',name:'Hearts',overlay:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPgogIDxnIGZpbGw9IiNmZjRmODciIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KICAgIDxwYXRoIGQ9Ik0yNDUgMjM1Yy01NS01Ni0xNDggMjAtNzMgODlsNzMgNjggNzMtNjhjNzUtNjktMTgtMTQ1LTczLTg5WiIvPgogICAgPHBhdGggZD0iTTUwMCAxNTBjLTUwLTUxLTEzNSAxOC02NyA4MGw2NyA2MiA2Ny02MmM2OC02Mi0xNy0xMzEtNjctODBaIi8+CiAgICA8cGF0aCBkPSJNNzU1IDIzNWMtNTUtNTYtMTQ4IDIwLTczIDg5bDczIDY4IDczLTY4Yzc1LTY5LTE4LTE0NS03My04OVoiLz4KICA8L2c+CiAgPGcgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iLjkiPjxjaXJjbGUgY3g9IjE4MiIgY3k9IjE4MCIgcj0iOSIvPjxjaXJjbGUgY3g9IjY2NSIgY3k9IjE0MCIgcj0iMTEiLz48Y2lyY2xlIGN4PSI4NDAiIGN5PSIxOTAiIHI9IjciLz48Y2lyY2xlIGN4PSIzODAiIGN5PSIxMTIiIHI9IjciLz48L2c+Cjwvc3ZnPgo=',thumb:'images/effects/hearts.svg'},
    {id:'flowers',name:'Flowers',overlay:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPgogIDxnIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI3Ij4KICAgIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI1MCAyMzUpIj48ZyBmaWxsPSIjZmY3OWFlIj48Y2lyY2xlIGN5PSItNDIiIHI9IjM4Ii8+PGNpcmNsZSBjeD0iNDAiIGN5PSItMTIiIHI9IjM4Ii8+PGNpcmNsZSBjeD0iMjUiIGN5PSIzNSIgcj0iMzgiLz48Y2lyY2xlIGN4PSItMjUiIGN5PSIzNSIgcj0iMzgiLz48Y2lyY2xlIGN4PSItNDAiIGN5PSItMTIiIHI9IjM4Ii8+PC9nPjxjaXJjbGUgcj0iMjgiIGZpbGw9IiNmZmQ5NGEiLz48L2c+CiAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0MDUgMTUwKSBzY2FsZSguNzgpIj48ZyBmaWxsPSIjYTk4NWZmIj48Y2lyY2xlIGN5PSItNDIiIHI9IjM4Ii8+PGNpcmNsZSBjeD0iNDAiIGN5PSItMTIiIHI9IjM4Ii8+PGNpcmNsZSBjeD0iMjUiIGN5PSIzNSIgcj0iMzgiLz48Y2lyY2xlIGN4PSItMjUiIGN5PSIzNSIgcj0iMzgiLz48Y2lyY2xlIGN4PSItNDAiIGN5PSItMTIiIHI9IjM4Ii8+PC9nPjxjaXJjbGUgcj0iMjgiIGZpbGw9IiNmZmU1NmEiLz48L2c+CiAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1NjUgMTQ1KSBzY2FsZSguOTIpIj48ZyBmaWxsPSIjZmY4YjVmIj48Y2lyY2xlIGN5PSItNDIiIHI9IjM4Ii8+PGNpcmNsZSBjeD0iNDAiIGN5PSItMTIiIHI9IjM4Ii8+PGNpcmNsZSBjeD0iMjUiIGN5PSIzNSIgcj0iMzgiLz48Y2lyY2xlIGN4PSItMjUiIGN5PSIzNSIgcj0iMzgiLz48Y2lyY2xlIGN4PSItNDAiIGN5PSItMTIiIHI9IjM4Ii8+PC9nPjxjaXJjbGUgcj0iMjgiIGZpbGw9IiNmZmYwNmIiLz48L2c+CiAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3NDAgMjM1KSI+PGcgZmlsbD0iIzY1ZDVmZiI+PGNpcmNsZSBjeT0iLTQyIiByPSIzOCIvPjxjaXJjbGUgY3g9IjQwIiBjeT0iLTEyIiByPSIzOCIvPjxjaXJjbGUgY3g9IjI1IiBjeT0iMzUiIHI9IjM4Ii8+PGNpcmNsZSBjeD0iLTI1IiBjeT0iMzUiIHI9IjM4Ii8+PGNpcmNsZSBjeD0iLTQwIiBjeT0iLTEyIiByPSIzOCIvPjwvZz48Y2lyY2xlIHI9IjI4IiBmaWxsPSIjZmZlNzdhIi8+PC9nPgogIDwvZz4KICA8cGF0aCBkPSJNMTkyIDI4MmMxNjUtMTIwIDQ1Ni0xMjQgNjIwLTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzRmYmY3OCIgc3Ryb2tlLXdpZHRoPSIxNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBvcGFjaXR5PSIuOCIvPgo8L3N2Zz4K',thumb:'images/effects/flowers.svg'},
    {id:'butterflies',name:'Butterflies',overlay:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPgogIDxnIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI3IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KICAgIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIzMCAyMTApIHJvdGF0ZSgtMTgpIj48cGF0aCBkPSJNMCAwYy05Mi04MC0xNTAgNjAtMzcgMTAxQy01IDc3IDEwIDQxIDAgMFoiIGZpbGw9IiNmZmUxNWMiLz48cGF0aCBkPSJNOCAwYzkyLTgwIDE1MCA2MCAzNyAxMDFDMTMgNzctMiA0MSA4IDBaIiBmaWxsPSIjZmY4YmQxIi8+PHJlY3QgeD0iLTMiIHk9Ii0xNSIgd2lkdGg9IjE0IiBoZWlnaHQ9IjExNiIgcng9IjciIGZpbGw9IiM0NzMxNWYiIHN0cm9rZT0ibm9uZSIvPjwvZz4KICAgIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDc2MCAyMzUpIHJvdGF0ZSgyMikgc2NhbGUoLjkpIj48cGF0aCBkPSJNMCAwYy05Mi04MC0xNTAgNjAtMzcgMTAxQy01IDc3IDEwIDQxIDAgMFoiIGZpbGw9IiM4MmQ3ZmYiLz48cGF0aCBkPSJNOCAwYzkyLTgwIDE1MCA2MCAzNyAxMDFDMTMgNzctMiA0MSA4IDBaIiBmaWxsPSIjYWQ4YWZmIi8+PHJlY3QgeD0iLTMiIHk9Ii0xNSIgd2lkdGg9IjE0IiBoZWlnaHQ9IjExNiIgcng9IjciIGZpbGw9IiM0NzMxNWYiIHN0cm9rZT0ibm9uZSIvPjwvZz4KICAgIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUwMCAxMTApIHJvdGF0ZSg0KSBzY2FsZSguNjUpIj48cGF0aCBkPSJNMCAwYy05Mi04MC0xNTAgNjAtMzcgMTAxQy01IDc3IDEwIDQxIDAgMFoiIGZpbGw9IiNmZjlmNjgiLz48cGF0aCBkPSJNOCAwYzkyLTgwIDE1MCA2MCAzNyAxMDFDMTMgNzctMiA0MSA4IDBaIiBmaWxsPSIjZmY2ZjlkIi8+PHJlY3QgeD0iLTMiIHk9Ii0xNSIgd2lkdGg9IjE0IiBoZWlnaHQ9IjExNiIgcng9IjciIGZpbGw9IiM0NzMxNWYiIHN0cm9rZT0ibm9uZSIvPjwvZz4KICA8L2c+Cjwvc3ZnPgo=',thumb:'images/effects/butterflies.svg'},
    {id:'sparkles',name:'Sparkles',overlay:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPgogIDxnIGZpbGw9IiNmZmY4YjIiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI1Ij4KICAgIDxwYXRoIGQ9Im0xOTAgMTcwIDIyIDU2IDU2IDIyLTU2IDIyLTIyIDU2LTIyLTU2LTU2LTIyIDU2LTIyWiIvPgogICAgPHBhdGggZD0ibTgwNSAyMDUgMTcgNDMgNDMgMTctNDMgMTctMTcgNDMtMTctNDMtNDMtMTcgNDMtMTdaIi8+CiAgICA8cGF0aCBkPSJtNzIwIDUyMCAxMyAzMyAzMyAxMy0zMyAxMy0xMyAzMy0xMy0zMy0zMy0xMyAzMy0xM1oiLz4KICAgIDxwYXRoIGQ9Im0yNTUgNTc1IDEzIDMzIDMzIDEzLTMzIDEzLTEzIDMzLTEzLTMzLTMzLTEzIDMzLTEzWiIvPgogICAgPHBhdGggZD0ibTUwMCAxMDUgMTQgMzYgMzYgMTQtMzYgMTQtMTQgMzYtMTQtMzYtMzYtMTQgMzYtMTRaIi8+CiAgPC9nPgogIDxnIGZpbGw9IiNmZmQ2ZWYiPjxjaXJjbGUgY3g9IjMzNSIgY3k9IjE4MCIgcj0iMTAiLz48Y2lyY2xlIGN4PSI2NjUiIGN5PSIxNTUiIHI9IjkiLz48Y2lyY2xlIGN4PSI4MzUiIGN5PSI0NDAiIHI9IjExIi8+PGNpcmNsZSBjeD0iMTU1IiBjeT0iNDI1IiByPSI5Ii8+PC9nPgo8L3N2Zz4K',thumb:'images/effects/sparkles.svg'}
  ];

  const PHOTO_FILTERS=[
    {id:'original',name:'Original',css:'none'},
    {id:'bright',name:'Bright',css:'brightness(1.1) contrast(1.03) saturate(1.04)'},
    {id:'warm',name:'Warm',css:'brightness(1.03) sepia(.17) saturate(1.18) hue-rotate(-5deg)'},
    {id:'cool',name:'Cool',css:'brightness(1.04) saturate(1.06) hue-rotate(10deg)'},
    {id:'vivid',name:'Vivid',css:'contrast(1.1) saturate(1.38) brightness(1.02)'},
    {id:'mono',name:'B&W',css:'grayscale(1) contrast(1.15) brightness(1.02)'},
    {id:'film',name:'Film',css:'sepia(.24) saturate(.86) contrast(1.08) brightness(.98)'},
    {id:'sunset',name:'Sunset',css:'sepia(.2) saturate(1.3) hue-rotate(-10deg) contrast(1.04)'}
  ];

  let currentMedia=null,currentType='image',stream=null,facing='user';
  let activeEffect=EFFECTS.find(f=>f.id===state.settings.cameraEffect)||EFFECTS[0];
  let filterIndex=0,activePhotoFilter=PHOTO_FILTERS[0];
  const live=$('#liveVideo'),media=$('#cameraMedia'),empty=$('#cameraEmpty'),cap=$('#cameraCaption'),effectOverlay=$('#effectOverlay');

  function renderEffects(){
    const row=$('#effectRow');
    row.innerHTML=EFFECTS.map(f=>`<button class="effect-filter ${f.id===activeEffect.id?'active':''}" data-effect="${f.id}" aria-label="${f.name} Effect"><img src="${f.thumb}" alt=""><span>${f.name}</span></button>`).join('');
    $$('.effect-filter',row).forEach(b=>b.onclick=()=>{
      activeEffect=EFFECTS.find(f=>f.id===b.dataset.effect)||EFFECTS[0];
      state.settings.cameraEffect=activeEffect.id;saveState();renderEffects();applyEffectOverlay();
      toast(`${activeEffect.name} effect selected`);
    });
  }

  function applyEffectOverlay(){
    if(activeEffect.overlay){effectOverlay.src=activeEffect.overlay;effectOverlay.classList.remove('hidden')}
    else{effectOverlay.removeAttribute('src');effectOverlay.classList.add('hidden')}
  }

  function updateFilterUI(){
    const label=$('#clipFilterName');if(label)label.textContent=activePhotoFilter.name;
    const preview=media.querySelector('img,video');if(preview)preview.style.filter=activePhotoFilter.css;
  }

  function setPhotoFilter(index,announce=true){
    filterIndex=(index+PHOTO_FILTERS.length)%PHOTO_FILTERS.length;
    activePhotoFilter=PHOTO_FILTERS[filterIndex];
    state.settings.photoFilter=activePhotoFilter.id;saveState();updateFilterUI();
    if(announce)toast(`${activePhotoFilter.name} Filter`);
  }

  function loadImage(src){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src})}

  async function applyEffectsToImage(src){
    if(!src)return src;
    const im=await loadImage(src);
    const c=document.createElement('canvas');c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;
    const ctx=c.getContext('2d');
    ctx.filter=activePhotoFilter.css==='none'?'none':activePhotoFilter.css;
    ctx.drawImage(im,0,0,c.width,c.height);
    ctx.filter='none';
    if(activeEffect.overlay){
      try{const overlay=await loadImage(activeEffect.overlay);ctx.drawImage(overlay,0,0,c.width,c.height)}catch(e){}
    }
    return c.toDataURL('image/jpeg',.88);
  }

  async function processedMedia(){if(currentType!=='image')return currentMedia;try{return await applyEffectsToImage(currentMedia)}catch(e){return currentMedia}}

  function showPreview(src,type='image'){
    currentMedia=src;currentType=type;empty.classList.add('hidden');live.classList.add('hidden');
    media.classList.remove('hidden');media.innerHTML=type==='video'?`<video src="${src}" autoplay loop muted playsinline></video>`:`<img src="${src}" alt="Shot preview">`;
    filterIndex=0;activePhotoFilter=PHOTO_FILTERS[0];updateFilterUI();applyEffectOverlay();
    $('#captureControls').classList.add('hidden');$('#previewActions').classList.remove('hidden');$('#previewSendbar').classList.remove('hidden');
    $('#clipFilterControls').classList.toggle('hidden',type!=='image');updateCaption();
  }

  function clearPreview(){
    currentMedia=null;media.innerHTML='';media.classList.add('hidden');cap.classList.add('hidden');$('#previewActions').classList.add('hidden');$('#previewSendbar').classList.add('hidden');$('#clipFilterControls').classList.add('hidden');$('#captureControls').classList.remove('hidden');
    filterIndex=0;activePhotoFilter=PHOTO_FILTERS[0];
    if(stream){live.classList.remove('hidden');empty.classList.add('hidden')}else empty.classList.remove('hidden');applyEffectOverlay();
  }

  function updateCaption(){const txt=$('#captionText')?.value.trim()||cap.dataset.mobileText||'';cap.textContent=txt;cap.classList.toggle('hidden',!txt)}

  async function startCam(){
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('Camera is not available here. Use Upload or the sample photo.');return}
    try{if(stream)stream.getTracks().forEach(t=>t.stop());stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing},audio:false});live.srcObject=stream;live.classList.remove('hidden');empty.classList.add('hidden');media.classList.add('hidden');currentMedia=null;applyEffectOverlay();toast('Camera started')}catch{toast('Camera permission was blocked or no camera was found. Upload still works.')}
  }

  $('#startCamera').onclick=startCam;
  $('#emptyStart').onclick=startCam;
  $('#emptyUpload').onclick=()=>$('#clipFile').click();
  $('#demoPhoto').onclick=()=>{showPreview(DEMO_DATA.publicMoments[0].media,'image');toast('Sample photo loaded')};
  $('#switchCamera').onclick=async()=>{facing=facing==='user'?'environment':'user';if(stream)await startCam();else toast('Camera will switch when started')};
  $('#captureBtn').onclick=()=>{if(live.srcObject&&live.videoWidth){const c=document.createElement('canvas');c.width=live.videoWidth;c.height=live.videoHeight;const ctx=c.getContext('2d');ctx.drawImage(live,0,0);showPreview(c.toDataURL('image/jpeg',.88),'image')}else $('#clipFile').click()};
  $('#uploadClip').onclick=()=>$('#clipFile').click();
  $('#clipFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;const src=await fileToMedia(f);if(src)showPreview(src,f.type.startsWith('video/')?'video':'image');e.target.value=''};
  $('#captionText').oninput=updateCaption;
  $('#textTool').onclick=()=>{const txt=prompt('Text on your Shot',cap.dataset.mobileText||$('#captionText')?.value||'');if(txt!==null){cap.dataset.mobileText=txt.slice(0,80);if($('#captionText'))$('#captionText').value=cap.dataset.mobileText;updateCaption()}};
  $('#retake').onclick=clearPreview;$('#openMemories').onclick=()=>location.href='vault.html';
  $('#flashDemo').onclick=()=>toast('Flash depends on your device camera, so it is only simulated here.');
  $('#effectDemo').onclick=()=>{const row=$('#effectRow');row.classList.toggle('filters-open');row.scrollIntoView({behavior:'smooth',block:'nearest'});toast('Pick an effect before taking your Shot')};
  $('#videoHint').onclick=()=>toast('Upload a short video to preview a video Shot.');

  $('#prevClipFilter').onclick=()=>setPhotoFilter(filterIndex-1);
  $('#nextClipFilter').onclick=()=>setPhotoFilter(filterIndex+1);
  let swipeX=null;
  media.addEventListener('touchstart',e=>{if(currentType==='image')swipeX=e.changedTouches[0].clientX},{passive:true});
  media.addEventListener('touchend',e=>{if(swipeX===null||currentType!=='image')return;const dx=e.changedTouches[0].clientX-swipeX;swipeX=null;if(Math.abs(dx)>38)setPhotoFilter(filterIndex+(dx<0?1:-1))},{passive:true});
  media.addEventListener('mousedown',e=>{if(currentType==='image')swipeX=e.clientX});
  media.addEventListener('mouseup',e=>{if(swipeX===null||currentType!=='image')return;const dx=e.clientX-swipeX;swipeX=null;if(Math.abs(dx)>55)setPhotoFilter(filterIndex+(dx<0?1:-1))});

  $('#saveMemory').onclick=async()=>{if(!currentMedia)return;const output=await processedMedia();state.memories.unshift({id:uid('mem'),media:output,type:currentType,caption:cap.textContent,filter:activePhotoFilter.id,effect:activeEffect.id,createdAt:Date.now()});if(saveState())toast(`Saved to Album with ${activePhotoFilter.name}`)};
  $('#postMoment').onclick=async()=>{if(!currentMedia)return;const output=await processedMedia();state.myMoments.unshift({id:uid('moment'),media:output,type:currentType,caption:cap.textContent,place:'My Moment',filter:activePhotoFilter.id,effect:activeEffect.id,createdAt:Date.now()});if(saveState())toast(`Added to My Moment with ${activePhotoFilter.name}`)};
  $('#sendClip').onclick=async()=>{if(currentMedia){const output=await processedMedia();openSendModal(output,currentType,cap.textContent)}};

  renderEffects();applyEffectOverlay();updateFilterUI();
  addEventListener('beforeunload',()=>{if(stream)stream.getTracks().forEach(t=>t.stop())},{once:true});
}

function openSendModal(media,type,caption){
  const friends=state.friends.map(getUser);
  const wrap=modal('Share with',`<div class="recipient-row"><label><span class="icon-btn accent">${icon('moments')}</span><span><b>My Moment</b><span class="small muted" style="display:block">Visible for 24 hours in this demo</span></span><input type="checkbox" value="moment" data-special></label></div>
    <div class="recipient-row"><label><span class="icon-btn">${icon('spot')}</span><span><b>Buzz</b><span class="small muted" style="display:block">Adds this Shot to your local Buzz demo</span></span><input type="checkbox" value="pulse" data-special></label></div>
    <div class="section-head" style="margin:18px 0 5px"><h3>People</h3></div>
    ${friends.map(u=>`<div class="recipient-row"><label><img class="avatar chat-avatar-img" src="${chatAvatar(u)}" alt="${esc(u.name)}"><span style="flex:1"><b>${esc(u.name)}</b><span class="small muted" style="display:block">${esc(u.username)}${flowInfo(u.id).displayDays?` · ${flowLabel(u.id)}`:''}</span></span><input type="checkbox" value="${u.id}" data-friend></label></div>`).join('')}
    <button class="btn accent full" id="confirmSend" style="margin-top:16px">Send Shot ${icon('send')}</button>`);
  $('#confirmSend',wrap).onclick=()=>{
    const friendIds=$$('input[data-friend]:checked',wrap).map(x=>x.value),special=$$('input[data-special]:checked',wrap).map(x=>x.value);
    if(!friendIds.length&&!special.length){toast('Choose a friend, My Moment, or Buzz.');return}
    const now=Date.now();
    friendIds.forEach(id=>{state.messages[id]=state.messages[id]||[];state.messages[id].push({id:uid('msg'),from:'me',text:caption||'Sent a Shot',clip:media,type,time:'Now',createdAt:now});recordClipSent(id)});
    if(special.includes('moment'))state.myMoments.unshift({id:uid('moment'),media,type,caption,place:'My Moment',createdAt:now});
    if(special.includes('pulse'))state.memories.unshift({id:uid('spotdraft'),media,type,caption:caption||'My Buzz Shot',createdAt:now,pulse:true});
    if(saveState()){wrap.remove();toast(`Sent${friendIds.length?` to ${friendIds.length} friend${friendIds.length>1?'s':''}`:''}`)}
  };
}

function ensureChatMeta(){
  state.chatMeta=state.chatMeta||{};
  state.friends.forEach(id=>{state.chatMeta[id]=state.chatMeta[id]||{unread:0}});
  return state.chatMeta;
}
function messageStatus(id,last){
  ensureChatMeta();
  const meta=state.chatMeta[id]||{},incoming=last&&last.from!=='me',unread=Number(meta.unread||0);
  if(!last)return {color:'blue',shape:'dot',label:'Start a Message',unread:0};
  const color=last.clip?(last.type==='video'?'purple':'red'):'blue';
  if(incoming&&unread)return {color,shape:'dot',label:last.clip?'New Shot':'New Message',unread};
  if(incoming)return {color,shape:'dot',label:'Seen',unread:0};
  return {color,shape:'dot',label:'Sent',unread:0};
}
function chatListMarkup(activeId=''){
  ensureChatMeta();
  const users=state.friends.map(getUser).sort((a,b)=>{
    const aa=state.messages[a.id]||[],bb=state.messages[b.id]||[];
    const at=aa[aa.length-1]?.createdAt||0,bt=bb[bb.length-1]?.createdAt||0;
    return bt-at;
  });
  return users.map(u=>{
    const arr=state.messages[u.id]||[],last=arr[arr.length-1],status=messageStatus(u.id,last),st=flowInfo(u.id),meta=state.chatMeta[u.id]||{};
    const incoming=last&&last.from!=='me';
    const isClip=!!last?.clip;
    let label='Start a Message';
    if(last){
      if(isClip&&incoming&&status.unread) label='New Shot';
      else if(isClip&&incoming) label='Received';
      else if(!isClip&&incoming&&status.unread) label='New Message';
      else if(!isClip&&incoming) label='Received';
      else label='Sent';
    }
    const actionView=isClip&&incoming&&status.unread;
    const actionColor=actionView?'red':status.color;
    const time=last?.time||'';
    return `<a class="chat-item fx-chat-row ${u.id===activeId?'active':''} ${status.unread?'unread':''}" href="conversation.html?id=${u.id}" data-chat-name="${esc((u.name+' '+u.username).toLowerCase())}" data-unread="${status.unread?1:0}" data-flow="${st.displayDays?1:0}">
      <div class="chat-avatar-wrap fx-avatar-wrap"><img class="avatar chat-avatar-img" src="${chatAvatar(u)}" alt="${esc(u.name)}">${meta.pinned?'<span class="chat-pin">★</span>':''}</div>
      <div class="chat-meta fx-chat-meta"><b>${esc(u.name)}</b><div class="chat-preview fx-chat-preview"><span class="chat-state-icon ${actionColor} ${status.shape}"></span><span class="fx-status-copy ${status.unread?'fresh':''}">${esc(label)}</span>${time?`<span class="fx-status-dot">•</span><span class="fx-time">${esc(time)}</span>`:''}${st.displayDays?`<span class="fx-flow ${st.status==='warning'?'warning':''}">⚡ ${st.displayDays}</span>`:''}</div></div>
      <div class="row-end">${status.unread?`<span class="row-unread">${status.unread}</span>`:icon('chevron')}</div>
    </a>`;
  }).join('');
}
function openNewChat(){
  const w=modal('New Message',`<div class="new-chat-search"><input class="search-input" id="newChatSearch" placeholder="Search friends"></div><div class="new-chat-list" id="newChatList"></div>`);
  const draw=(q='')=>{const ids=state.friends.filter(id=>{const u=getUser(id);return (u.name+' '+u.username).toLowerCase().includes(q.toLowerCase())});$('#newChatList',w).innerHTML=ids.map(id=>{const u=getUser(id);return `<a class="new-chat-row" href="conversation.html?id=${u.id}"><img class="avatar chat-avatar-img" src="${chatAvatar(u)}" alt="${esc(u.name)}"><span><b>${esc(u.name)}</b><small>${esc(u.username)}${flowInfo(id).displayDays?` · ${flowLabel(id)}`:''}</small></span><span class="new-chat-open">${icon('chat')}</span></a>`}).join('')};
  draw();$('#newChatSearch',w).oninput=e=>draw(e.target.value);setTimeout(()=>$('#newChatSearch',w)?.focus(),40);
}
function renderChats(){
  ensureChatMeta();
  mountStandard('chat',`<section class="chat-shell chat-feed-shell fx-dark-chat"><aside class="chat-sidebar"><div class="chat-sidebar-head fx-chat-head"><div class="chat-search-row fx-chat-search"><span>${icon('search')}</span><input class="search-input" id="chatSearch" placeholder="Search"><button class="idea-pill" id="ideaBtn" type="button">${icon('bulb')}<span>Ideas</span></button></div></div><div class="chat-list" id="chatList">${chatListMarkup()}</div><button class="fx-new-chat" id="newChatBtn" type="button" aria-label="New chat">${icon('edit')}</button></aside><div class="conversation-empty fx-dark-empty"><div><div class="empty-icon">${icon('chat')}</div><h2>Your Conversations</h2><p>Pick a conversation to read messages, share a Shot or keep a Chain going.</p><button class="btn accent" id="newChatEmpty">New Message</button></div></div></section>`,{narrow:false});
  let query='';
  const apply=()=>$$('.chat-item').forEach(x=>{const name=x.dataset.chatName||'';x.classList.toggle('hidden',!name.includes(query))});
  $('#chatSearch').oninput=e=>{query=e.target.value.toLowerCase();apply()};
  $('#newChatBtn')?.addEventListener('click',openNewChat);$('#newChatEmpty')?.addEventListener('click',openNewChat);
  $('#ideaBtn')?.addEventListener('click',()=>{
    const w=modal('Idea helper',`<div class="idea-demo"><div class="idea-hero"><span class="idea-big">${icon('bulb')}</span><div><b>Idea helper</b><span>Offline prompt cards, no AI service</span></div></div><div class="idea-bubble" id="ideaBubble">Pick a prompt below. The answers are pre-written and stay in your browser.</div><div class="idea-prompts"><button type="button" data-ai="photo">Give me a photo idea</button><button type="button" data-ai="caption">Suggest a caption</button><button type="button" data-ai="plans">What should I do today?</button></div></div>`);
    const replies={photo:'Try a low-angle golden-hour shot with one strong foreground object and lots of sky.',caption:'Small moment, big mood ✨',plans:'Pick one friend, send one Shot, take a short walk, and save one photo you actually like.'};
    $$('[data-ai]',w).forEach(b=>b.onclick=()=>{$('#ideaBubble',w).textContent=replies[b.dataset.ai]||'Try something creative today.'});
  });
}
function renderChat(){
  const id=new URLSearchParams(location.search).get('id')||state.friends[0],u=getUser(id);ensureChatMeta();
  state.chatMeta[id]=state.chatMeta[id]||{unread:0};state.chatMeta[id].unread=0;saveState();
  const currentFlow=flowInfo(id),isRisk=currentFlow.status==='warning'&&!!currentFlow.displayDays;
  mountStandard('chat',`${pageTop('Message','Your conversations')}<section class="chat-shell has-conversation"><aside class="chat-sidebar"><div class="chat-sidebar-head"><div class="chat-search-row"><span>${icon('search')}</span><input class="search-input" id="chatSearch" placeholder="Search Conversations"></div></div><div class="chat-list" id="chatList">${chatListMarkup(id)}</div></aside><div class="conversation"><div class="conversation-head"><div class="conversation-user"><a class="icon-btn chat-back" href="inbox.html" aria-label="Back">${icon('back')}</a><span class="conversation-avatar"><img class="avatar chat-avatar-img" src="${chatAvatar(u)}" alt="${esc(u.name)}"><i></i></span><div class="conversation-name"><strong>${esc(u.name)}</strong><span class="small muted">${isRisk?'Chain expiring soon':'Active now'} · ${flowLabel(id,true)}</span></div></div><div class="conversation-actions"><button class="icon-btn" id="callDemo" aria-label="Voice call">${icon('phone')}</button><button class="icon-btn" id="videoDemo" aria-label="Video call">${icon('video')}</button><button class="icon-btn" id="chatMore" aria-label="Message options">${icon('more')}</button></div></div>${flowPanelMarkup(id)}<div class="messages-stream" id="messagesStream"></div><div class="typing-line hidden" id="typingLine"><img class="avatar xs chat-avatar-img" src="${chatAvatar(u)}" alt=""><span><i></i><i></i><i></i></span><small>${esc(u.name.split(' ')[0])} is typing…</small></div><div class="quick-reactions hidden" id="quickReactions"><button type="button">❤️</button><button type="button">😂</button><button type="button">⚡</button><button type="button">👍</button><button type="button">✨</button></div><form class="message-compose" id="messageForm"><a class="icon-btn composer-camera" href="capture.html" aria-label="Camera">${icon('camera')}</a><button type="button" class="icon-btn" id="chatPhoto" aria-label="Photo or video">${icon('image')}</button><input type="file" id="chatFile" accept="image/*,video/*" hidden><div class="message-input-wrap"><input id="messageInput" autocomplete="off" placeholder="Write a message"><button type="button" id="emojiBtn" aria-label="Emoji">☺</button></div><button class="icon-btn accent send-chat" aria-label="Send">${icon('send')}</button></form></div></section>`);
  const draw=()=>{
    const arr=state.messages[id]||[],lastMine=[...arr].reverse().find(m=>m.from==='me');
    $('#messagesStream').innerHTML=`<div class="message-day"><span>Today</span></div>`+arr.map((m,i)=>{const mine=m.from==='me',reaction=m.reaction?`<span class="message-reaction">${esc(m.reaction)}</span>`:'';return `<div class="message-row ${mine?'me':''}" data-msg="${m.id}">${mine?'':`<img class="avatar sm message-avatar chat-avatar-img" src="${chatAvatar(u)}" alt="${esc(u.name)}">`}<div class="message-stack">${m.clip?`<button class="fx-chat-card ${m.type==='video'?'video-clip':'photo-clip'}" data-open-clip="${m.id}">${m.type==='video'?`<video src="${m.clip}" muted playsinline preload="metadata"></video>`:`<img src="${m.clip}" alt="Shared Shot">`}<span class="fx-chat-badge">${m.from==='me'?'Your Shot':'Open'}</span></button>`:''}<button class="message-bubble" type="button" data-react="${m.id}">${esc(m.text||'')}${reaction}<span class="msg-time">${esc(m.time||timeAgo(m.createdAt))}</span></button></div></div>`}).join('')+(lastMine?`<div class="read-receipt"><img class="chat-avatar-img" src="${chatAvatar(u)}" alt=""><span>Seen</span></div>`:'');
    $('#messagesStream').scrollTop=$('#messagesStream').scrollHeight;
    $$('[data-open-clip]').forEach(b=>b.onclick=()=>{const m=arr.find(x=>x.id===b.dataset.openClip);if(!m)return;const w=modal('Shot from Message',`${m.type==='video'?`<video src="${m.clip}" controls autoplay muted playsinline class="chat-media-view"></video>`:`<img src="${m.clip}" alt="Shot" class="chat-media-view">`}<p class="muted small">${esc(m.text||'Saved in Message')}</p>`)});
    $$('[data-react]').forEach(b=>b.ondblclick=()=>{const m=arr.find(x=>x.id===b.dataset.react);if(!m)return;m.reaction=m.reaction==='❤️'?'':'❤️';saveState();draw()});
  };draw();
  const autoReplies=['😂 okay that actually made me laugh','Send me a Shot 👀','I was literally about to message you','Deal — see you soon!','⚡ keeping the flow alive'];
  $('#messageForm').onsubmit=e=>{e.preventDefault();const inp=$('#messageInput'),text=inp.value.trim();if(!text)return;state.messages[id]=state.messages[id]||[];state.messages[id].push({id:uid('msg'),from:'me',text,time:'Now',createdAt:Date.now()});saveState();inp.value='';draw();const typing=$('#typingLine');typing.classList.remove('hidden');setTimeout(()=>{typing.classList.add('hidden');if(!document.hidden&&location.pathname.endsWith('conversation.html')){state.messages[id].push({id:uid('msg'),from:id,text:autoReplies[Math.floor(Math.random()*autoReplies.length)],time:'Now',createdAt:Date.now()});saveState();draw()}},1300)};
  $('#messageInput').onfocus=()=>$('#quickReactions').classList.add('hidden');
  $('#emojiBtn').onclick=()=>$('#quickReactions').classList.toggle('hidden');
  $$('#quickReactions button').forEach(b=>b.onclick=()=>{const inp=$('#messageInput');inp.value+=b.textContent;inp.focus();$('#quickReactions').classList.add('hidden')});
  $('#chatPhoto').onclick=()=>$('#chatFile').click();$('#sendFlowClip').onclick=()=>$('#chatFile').click();
  $('#chatFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;const src=await fileToMedia(f);if(src){state.messages[id]=state.messages[id]||[];state.messages[id].push({id:uid('msg'),from:'me',text:'Sent a Shot',clip:src,type:f.type.startsWith('video/')?'video':'image',time:'Now',createdAt:Date.now()});const flow=recordClipSent(id);saveState();draw();toast(flow.displayDays?`⚡ ${flow.displayDays} day Chain with ${u.name}`:flow.progressDays?`Shot sent · building a Chain (day ${flow.progressDays})`:'Shot sent')}e.target.value=''};
  $('#callDemo').onclick=()=>toast(`Voice call with ${u.name} is represented in this offline demo.`);$('#videoDemo').onclick=()=>toast(`Video call with ${u.name} is represented in this offline demo.`);
  $('#chatMore').onclick=()=>{const w=modal('Message Preferences',`<div class="settings-group compact"><div class="setting-row"><div class="setting-copy"><b>Pin Conversation</b><span>Keep this Message near the top</span></div><button class="toggle ${state.chatMeta[id].pinned?'on':''}" id="pinChat"></button></div><div class="setting-row"><div class="setting-copy"><b>Clear Conversation</b><span>Remove local demo messages</span></div><button class="btn danger" id="clearChat">Clear</button></div></div>`);$('#pinChat',w).onclick=e=>{state.chatMeta[id].pinned=!state.chatMeta[id].pinned;e.currentTarget.classList.toggle('on',state.chatMeta[id].pinned);saveState()};$('#clearChat',w).onclick=()=>{if(confirm('Clear this local demo conversation?')){state.messages[id]=[];saveState();w.remove();draw();toast('Conversation cleared')}}};
  $('#chatSearch').oninput=e=>{const q=e.target.value.toLowerCase();$$('.chat-item').forEach(x=>x.classList.toggle('hidden',!x.dataset.chatName.includes(q)))};
}

function allMoments(){
  const mine=activeMoments().map(s=>({...s,user:'me',ageMins:Math.floor((Date.now()-s.createdAt)/60000),mine:true}));return [...mine,...DEMO_DATA.publicMoments]
}
function discoverCards(){
  const cards=[
    ['images/pulse/coffee.jpg','Food & Drink','5 tiny coffee rituals worth stealing'],
    ['images/moments/hamza-malik.jpg','Popular','Weekend rides from around the community'],
    ['images/pulse/cat.jpg','Pets','The funniest faces cats made today'],
    ['images/pulse/space.jpg','Science','Deep-space images you can get lost in'],
    ['images/pulse/camera.jpg','Creators','Simple photo tricks that actually help'],
    ['images/pulse/rocket.jpg','Trending','Launch-day clips and reactions'],
    ['images/moments/sophia-khan.jpg','Throwback','Big dreams, old photos, good moments'],
    ['images/moments/lina-ahmed.jpg','Lifestyle','Dinner plans, city walks and late nights']
  ];return cards.map(([img,k,t])=>`<article class="discover-card"><img src="${img}" alt="${esc(t)}"><div class="discover-overlay"><p>${k}</p><h3>${t}</h3></div></article>`).join('')
}
function renderMoment(){
  const list=allMoments();let idx=Math.max(0,Math.min(list.length-1,Number(new URLSearchParams(location.search).get('i')||0)));const s=list[idx],u=getUser(s.user);
  if(!s){location.href='moments.html';return}
  $('#app').innerHTML=`<a class="icon-btn dark moment-close" href="moments.html" aria-label="Close">${icon('close')}</a><main class="moment-view-shell"><section class="moment-frame"><div class="moment-progress"><span></span></div>${s.type==='video'?`<video src="${s.media}" autoplay muted playsinline></video>`:`<img src="${s.media}" alt="Moment from ${esc(u.name)}">`}<div class="moment-shade"></div><div class="moment-userbar"><div class="moment-userinfo"><img class="avatar sm" src="${u.avatar}" alt=""><div><b>${esc(u.name)}</b> <span class="small">${s.mine?timeAgo(s.createdAt):`${s.ageMins<60?s.ageMins+'m':Math.floor(s.ageMins/60)+'h'}`}</span><div class="small">${esc(s.place||'')}</div></div></div>${s.mine?`<button class="icon-btn dark" id="deleteMoment" aria-label="Delete moment">${icon('trash')}</button>`:''}</div><div class="moment-caption">${esc(s.caption||'')}</div><a class="moment-click-prev" id="momentPrev" href="${idx>0?`moment.html?i=${idx-1}`:'moments.html'}"></a><a class="moment-click-next" id="momentNext" href="${idx<list.length-1?`moment.html?i=${idx+1}`:'moments.html'}"></a><div class="moment-reply"><input id="momentReply" placeholder="Reply to ${esc(u.name.split(' ')[0])}" ${s.mine?'disabled':''}><button class="icon-btn dark" id="replyMoment" ${s.mine?'disabled':''} aria-label="Reply">${icon('send')}</button></div></section></main>${siteFooter('dark')}`;
  if(s.mine)$('#deleteMoment').onclick=()=>{state.myMoments=state.myMoments.filter(x=>x.id!==s.id);saveState();toast('Moment deleted');setTimeout(()=>location.href='moments.html',500)};
  if(!s.mine)$('#replyMoment').onclick=()=>{const inp=$('#momentReply'),text=inp.value.trim();if(!text)return;state.messages[s.user]=state.messages[s.user]||[];state.messages[s.user].push({id:uid('msg'),from:'me',text:`Replied to your Moment: ${text}`,time:'Now',createdAt:Date.now()});saveState();inp.value='';toast('Reply sent')};
  setTimeout(()=>{if(document.visibilityState==='visible')location.href=idx<list.length-1?`moment.html?i=${idx+1}`:'moments.html'},6000);
}

function renderPulse(){
  state.pulseFollowing=state.pulseFollowing||['maya','alex'];state.pulseHidden=state.pulseHidden||[];state.pulseComments=state.pulseComments||{};
  const sampleComments={
    sp1:[['alex','That road looks unreal ⚡'],['maya','Okay adding this to the weekend list']],
    sp2:[['sarah','The side eye 😭'],['noah','He absolutely owns that couch']],
    sp3:[['lina','Need this coffee right now'],['emma','The foam is perfect']],
    sp4:[['sophia','Trying this framing trick today'],['hamza','Simple but so good']],
    sp5:[['daniel','This would be an elite ceiling'],['maya','Instant calm']],
    sp6:[['emma','Eight-year-old you had taste'],['alex','Still a valid dream']],
    sp7:[['noah','That launch never gets old'],['sarah','The scale of it 😳']],
    sp8:[['maya','This is painfully accurate'],['hamza','Five minutes = forty minutes']]
  };
  const visible=DEMO_DATA.pulse.filter(x=>!state.pulseHidden.includes(x.id));
  mountStandard('spot',`<section class="pulse-shell"><div class="pulse-feed" id="spotFeed"><div class="pulse-topbar"><div class="pulse-tabs"><button class="active">Popular</button><button id="followingSpotTab">Following</button></div><div class="pulse-top-actions"><button class="spot-top-btn" id="spotSearch" aria-label="Search Buzz">${icon('search')}</button><a class="spot-top-btn" href="capture.html" aria-label="Create Buzz">${icon('plus')}</a></div></div>${visible.map((x,index)=>{const u=getUser(x.user),fav=!!state.pulseLikes[x.id]||state.pulseFavorites.includes(x.id),following=state.pulseFollowing.includes(x.user),extra=(state.pulseComments[x.id]||[]).length;return `<article class="spot-card" data-id="${x.id}" data-user="${x.user}" data-index="${index}"><video class="spot-video" src="${x.video}" poster="${x.img}" muted loop playsinline preload="metadata"></video><div class="spot-shade"></div><div class="spot-progress"><i></i></div><button class="spot-play-flash hidden" aria-hidden="true">▶</button><div class="spot-info"><button class="spot-trend" data-trend="${esc(x.trend)}">⌕ ${esc(x.trend)}</button><div class="spot-creator"><img class="avatar sm" src="${u.avatar}" alt="${esc(u.name)}"><div><b>${esc(u.name)}</b><span>@${esc(u.username)}</span></div><button class="spot-follow ${following?'following':''}" data-follow>${following?'Following':'Follow'}</button></div><h2>${esc(x.title)}</h2><p>${esc(x.topic)} <span>· ${fmt(x.views)} views</span></p><button class="spot-sound" data-sound>${icon('music')} Audio by ${esc(u.username)}</button></div><div class="spot-actions"><div class="spot-action creator-action"><button class="creator-avatar-btn" data-profile><img src="${u.avatar}" alt="${esc(u.name)}"></button><span class="creator-plus ${following?'hidden':''}">+</span></div><div class="spot-action"><button data-favorite class="${fav?'active':''}" aria-label="Favorite">${icon('star')}</button><span data-favorite-count>${fmt(x.likes+(fav?1:0))}</span></div><div class="spot-action"><button data-comment aria-label="Comments">${icon('comment')}</button><span data-comment-count>${fmt(x.comments+extra)}</span></div><div class="spot-action"><button data-share aria-label="Share">${icon('share')}</button><span>Share</span></div><div class="spot-action"><button data-more aria-label="More">${icon('more')}</button></div></div></article>`}).join('')||`<div class="spot-empty"><div class="empty-icon">${icon('spot')}</div><h2>You’re all caught up</h2><p>Reset the demo from Preferences to restore hidden Buzz posts.</p></div>`}</div></section>`);
  const feed=$('#spotFeed'),cards=$$('.spot-card');
  const setFollowingFilter=(on)=>{cards.forEach(c=>c.classList.toggle('spot-filtered',on&&!state.pulseFollowing.includes(c.dataset.user)));$('#followingSpotTab').classList.toggle('active',on);$('.pulse-tabs button:first-child').classList.toggle('active',!on);if(on){const first=cards.find(c=>!c.classList.contains('spot-filtered'));first?.scrollIntoView({behavior:'smooth'})}};
  $('#followingSpotTab').onclick=()=>setFollowingFilter(!$('#followingSpotTab').classList.contains('active'));$('.pulse-tabs button:first-child').onclick=()=>setFollowingFilter(false);
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{const v=$('video',entry.target);if(!v)return;if(entry.isIntersecting&&entry.intersectionRatio>.62){$$('.spot-video').forEach(o=>{if(o!==v)o.pause()});v.play().catch(()=>{});}else v.pause()}),{root:feed,threshold:[.2,.62,.9]});cards.forEach(c=>observer.observe(c));
  cards.forEach(card=>{
    const id=card.dataset.id,x=DEMO_DATA.pulse.find(s=>s.id===id),video=$('video',card);
    video.addEventListener('timeupdate',()=>{const bar=$('.spot-progress i',card);if(bar&&video.duration)bar.style.width=`${(video.currentTime/video.duration)*100}%`});
    video.onclick=()=>{if(video.paused)video.play().catch(()=>{});else video.pause();const flash=$('.spot-play-flash',card);flash.textContent=video.paused?'▶':'Ⅱ';flash.classList.remove('hidden');setTimeout(()=>flash.classList.add('hidden'),450)};
    $('[data-favorite]',card).onclick=()=>{const on=!(state.pulseLikes[id]||state.pulseFavorites.includes(id));state.pulseLikes[id]=on;state.pulseFavorites=on?[...new Set([...state.pulseFavorites,id])]:state.pulseFavorites.filter(v=>v!==id);saveState();const b=$('[data-favorite]',card);b.classList.toggle('active',on);$('[data-favorite-count]',card).textContent=fmt(x.likes+(on?1:0));toast(on?'Added to Favorites':'Removed from Favorites')};
    $('[data-follow]',card).onclick=()=>{const on=!state.pulseFollowing.includes(x.user);state.pulseFollowing=on?[...state.pulseFollowing,x.user]:state.pulseFollowing.filter(v=>v!==x.user);saveState();$$(`[data-user="${x.user}"] [data-follow]`).forEach(b=>{b.classList.toggle('following',on);b.textContent=on?'Following':'Follow'});$$(`[data-user="${x.user}"] .creator-plus`).forEach(p=>p.classList.toggle('hidden',on));toast(on?`Following ${getUser(x.user).name}`:`Unfollowed ${getUser(x.user).name}`)};
    $('[data-profile]',card).onclick=()=>toast(`${getUser(x.user).name} · @${getUser(x.user).username}`);
    $('[data-trend]',card).onclick=()=>{const trend=$('[data-trend]',card).dataset.trend;const w=modal(trend,`<p class="muted">More Buzz Shots related to <b>${esc(trend)}</b> would appear here in a full build.</p><div class="discover-grid mini">${DEMO_DATA.pulse.filter(s=>s.trend===trend||s.id!==id).slice(0,4).map(s=>`<button class="trend-result" data-jump="${s.id}"><img src="${s.img}" alt="${esc(s.title)}"><span>${esc(s.title)}</span></button>`).join('')}</div>`);$$('[data-jump]',w).forEach(b=>b.onclick=()=>{w.remove();$(`.spot-card[data-id="${b.dataset.jump}"]`)?.scrollIntoView({behavior:'smooth'})})};
    $('[data-comment]',card).onclick=()=>openSpotComments(x,card,sampleComments[id]||[]);
    $('[data-share]',card).onclick=()=>openSpotShare(x);
    $('[data-more]',card).onclick=()=>{const w=modal('Buzz',`<div class="spot-menu"><button data-hide>Not interested</button><button data-report>Report</button><button data-copy>Copy caption</button></div>`);$('[data-hide]',w).onclick=()=>{state.pulseHidden.push(id);saveState();w.remove();card.remove();toast('We’ll show fewer posts like this')};$('[data-report]',w).onclick=()=>{w.remove();toast('Report submitted in this local demo')};$('[data-copy]',w).onclick=async()=>{try{await navigator.clipboard.writeText(`${x.title} ${x.topic}`);toast('Caption copied')}catch{toast('Copy unavailable in this browser')}}};
  });
  function openSpotComments(x,card,seed){
    const own=state.pulseComments[x.id]||[],u=getUser('me');
    const rows=[...seed.map(([uid,text],i)=>({id:`seed_${i}`,user:uid,text,createdAt:Date.now()-1000*60*(15+i*12),status:'live'})),...own.map(c=>({...c,user:'me'}))];
    const w=modal('Comments',`<div class="spot-comment-list" id="spotCommentList">${rows.map(c=>{const cu=getUser(c.user);return `<div class="spot-comment"><img class="avatar sm" src="${cu.avatar}" alt="${esc(cu.name)}"><div><b>${esc(cu.name.split(' ')[0])}</b><p>${esc(c.text)}</p><span>${timeAgo(c.createdAt)}${c.status==='pending'?' · Pending':''}</span></div>${c.user==='me'?`<button class="comment-delete" data-delete-comment="${c.id}">${icon('close')}</button>`:''}</div>`}).join('')}</div><form class="spot-comment-form" id="spotCommentForm"><img class="avatar sm" src="${u.avatar}" alt=""><input id="spotCommentInput" maxlength="180" placeholder="Add a comment…"><button class="btn accent" type="submit">Post</button></form><p class="comment-note">Your new demo comment is marked Pending, like comments that may require creator approval.</p>`);
    $('#spotCommentForm',w).onsubmit=e=>{e.preventDefault();const inp=$('#spotCommentInput',w),text=inp.value.trim();if(!text)return;state.pulseComments[x.id]=state.pulseComments[x.id]||[];state.pulseComments[x.id].push({id:uid('c'),text,createdAt:Date.now(),status:'pending'});saveState();$('[data-comment-count]',card).textContent=fmt(x.comments+state.pulseComments[x.id].length);w.remove();toast('Comment submitted · Pending')};
    $$('[data-delete-comment]',w).forEach(b=>b.onclick=()=>{state.pulseComments[x.id]=(state.pulseComments[x.id]||[]).filter(c=>c.id!==b.dataset.deleteComment);saveState();w.remove();$('[data-comment-count]',card).textContent=fmt(x.comments+state.pulseComments[x.id].length);toast('Comment deleted')});
  }
  function openSpotShare(x){
    const people=state.friends.slice(0,6).map(getUser),w=modal('Send Buzz',`<div class="share-friends">${people.map(u=>`<button data-send-friend="${u.id}"><img src="${u.avatar}" alt="${esc(u.name)}"><span>${esc(u.name.split(' ')[0])}</span></button>`).join('')}</div><div class="share-actions"><button class="btn white" id="copySpot">Copy caption</button><button class="btn white" id="nativeShare">Share…</button></div>`);
    $$('[data-send-friend]',w).forEach(b=>b.onclick=()=>{const id=b.dataset.sendFriend;state.messages[id]=state.messages[id]||[];state.messages[id].push({id:uid('msg'),from:'me',text:`Shared a Buzz: ${x.title}`,time:'Now',createdAt:Date.now()});saveState();w.remove();toast(`Sent to ${getUser(id).name}`)});
    $('#copySpot',w).onclick=async()=>{try{await navigator.clipboard.writeText(`${x.title} ${x.topic}`);toast('Buzz caption copied')}catch{toast('Copy unavailable')}};
    $('#nativeShare',w).onclick=async()=>{try{if(navigator.share)await navigator.share({title:'Buzz',text:`${x.title} ${x.topic}`});else toast('Use Copy caption on this browser')}catch{}};
  }
  $('#spotSearch').onclick=()=>{const w=modal('Search Buzz',`<div class="chat-search-row"><span>${icon('search')}</span><input class="search-input" id="spotSearchInput" placeholder="Search creators, topics or trends"></div><div class="spot-search-results" id="spotSearchResults"></div>`);const draw=q=>{$('#spotSearchResults',w).innerHTML=DEMO_DATA.pulse.filter(s=>`${s.title} ${s.topic} ${s.trend} ${getUser(s.user).name}`.toLowerCase().includes(q.toLowerCase())).map(s=>`<button data-jump="${s.id}"><img src="${s.img}" alt=""><span><b>${esc(s.trend)}</b><small>${esc(s.title)}</small></span></button>`).join('')||'<p class="muted">No Buzz results.</p>';$$('[data-jump]',w).forEach(b=>b.onclick=()=>{w.remove();$(`.spot-card[data-id="${b.dataset.jump}"]`)?.scrollIntoView({behavior:'smooth'})})};draw('');$('#spotSearchInput',w).oninput=e=>draw(e.target.value);setTimeout(()=>$('#spotSearchInput',w)?.focus(),50)};
  document.onkeydown=e=>{if(!['ArrowDown','ArrowUp'].includes(e.key)||$('.modal-backdrop'))return;const visibleCard=cards.find(c=>{const r=c.getBoundingClientRect();return r.top<innerHeight*.45&&r.bottom>innerHeight*.55});if(!visibleCard)return;const i=cards.indexOf(visibleCard),next=cards[Math.max(0,Math.min(cards.length-1,i+(e.key==='ArrowDown'?1:-1)))];next?.scrollIntoView({behavior:'smooth'})};
}


function renderMemories(){
  state.memories=Array.isArray(state.memories)?state.memories:copyOf(DEFAULT_STATE.memories);
  state.cameraRoll=Array.isArray(state.cameraRoll)?state.cameraRoll:copyOf(DEFAULT_STATE.cameraRoll);
  state.memoryFavorites=Array.isArray(state.memoryFavorites)?state.memoryFavorites:[];
  state.privateLocker=state.privateLocker&&typeof state.privateLocker==='object'?state.privateLocker:copyOf(DEFAULT_STATE.privateLocker);
  if(!state.memoriesUpgradeV2){
    const existing=new Set(state.memories.map(x=>x.id));
    DEFAULT_STATE.memories.filter(x=>x.type==='video').forEach(x=>{if(!existing.has(x.id))state.memories.push(copyOf(x))});
    state.memoriesUpgradeV2=true;saveState();
  }
  if(!state.memoriesUpgradeV3){
    const existingMem=new Set(state.memories.map(x=>x.id));
    DEFAULT_STATE.memories.forEach(x=>{if(!existingMem.has(x.id))state.memories.push(copyOf(x))});
    const existingCamera=new Set(state.cameraRoll.map(x=>x.id));
    DEFAULT_STATE.cameraRoll.forEach(x=>{if(!existingCamera.has(x.id))state.cameraRoll.push(copyOf(x))});
    state.memoryFavorites=Array.from(new Set([...(state.memoryFavorites||[]),...DEFAULT_STATE.memoryFavorites]));
    state.memoriesUpgradeV3=true;saveState();
  }
  const me=getUser('me');
  mountStandard('memory',`<section class="memories-app">
    <header class="memories-header">
      <div class="memories-title-row"><a class="memories-back" href="capture.html" aria-label="Back to Camera">${icon('back')}</a><h1>Album</h1><div class="memories-actions"><button class="memories-round" id="memorySelect" aria-label="Select">${icon('check')}</button><button class="memories-round" id="memoryMore" aria-label="More">${icon('more')}</button></div></div>
      <label class="memories-search">${icon('search')}<input id="memorySearch" placeholder="Search Album" autocomplete="off"></label>
      <nav class="memories-tabs" aria-label="Album sections">
        <button class="memories-tab active" data-tab="home">Home</button>
        <button class="memories-tab" data-tab="clips">Saved</button>
        <button class="memories-tab" data-tab="camera">Gallery</button>
        <button class="memories-tab" data-tab="locker">Locker</button>
      </nav>
    </header>
    <main id="memoryContent" class="memories-content"></main>
    <input id="cameraRollImport" type="file" accept="image/*,video/*" multiple hidden>
  </section>`,{full:true});

  let tab='home',search='',selectMode=false,selected=new Set();
  const allMemoryItems=()=>state.memories.map(x=>({...x,kind:'memory'}));
  const allCameraItems=()=>state.cameraRoll.map(x=>({...x,kind:'camera'}));
  const favoriteItems=()=>allMemoryItems().filter(x=>state.memoryFavorites.includes(x.id));
  const mediaPoster=x=>x.poster||x.media;
  const itemMatches=x=>!search||`${x.caption||''} ${x.location||''} ${new Date(x.createdAt||Date.now()).toLocaleDateString()}`.toLowerCase().includes(search.toLowerCase());
  const dateLabel=ts=>{
    const d=new Date(ts),now=new Date(),y=new Date(Date.now()-86400000);
    if(d.toDateString()===now.toDateString())return 'Today';
    if(d.toDateString()===y.toDateString())return 'Yesterday';
    return d.toLocaleDateString(undefined,{month:'long',year:'numeric'});
  };
  const grouped=items=>items.sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)).reduce((m,x)=>{const k=dateLabel(x.createdAt||Date.now());(m[k]||(m[k]=[])).push(x);return m},{});
  const tile=x=>`<button class="memory-tile ${selected.has(`${x.kind}:${x.id}`)?'selected':''}" data-id="${x.id}" data-kind="${x.kind}" aria-label="${esc(x.caption||'Memory')}">
      ${x.type==='video'?`<video src="${x.media}" poster="${mediaPoster(x)}" muted playsinline preload="metadata"></video>`:`<img src="${x.media}" alt="${esc(x.caption||'Memory')}">`}
      ${x.type==='video'?`<span class="memory-video-badge">${icon('video')} ${esc(x.duration||'0:05')}</span>`:''}
      ${x.kind==='memory'&&state.memoryFavorites.includes(x.id)?`<span class="memory-fav-badge">★</span>`:''}
      <span class="memory-check">${icon('check')}</span>
    </button>`;
  const grid=items=>items.length?`<div class="memories-grid">${items.map(tile).join('')}</div>`:`<div class="memories-empty"><div>${icon('memory')}</div><h3>Nothing saved here yet</h3><p>Try another search or save a new Shot.</p></div>`;
  const section=(title,items,action='')=>`<section class="memories-section"><div class="memories-section-head"><h2>${title}</h2>${action}</div>${grid(items)}</section>`;

  function homeMarkup(){
    const recent=[...allMemoryItems(),...allCameraItems()].filter(itemMatches).sort((a,b)=>b.createdAt-a.createdAt).slice(0,8);
    const flash=state.memories.filter(x=>x.type==='image').slice(-3);
    return `${!search?`<section class="memory-featured"><button class="flashback-card" id="flashbackCard"><div class="flashback-collage">${flash.map(x=>`<img src="${mediaPoster(x)}" alt="">`).join('')}</div><div class="flashback-shade"></div><div class="flashback-copy"><span>Featured Moment</span><strong>A few favorite moments ✨</strong><small>${flash.length} Shots · Tap to replay</small></div></button></section>`:''}
      ${section(search?'Search results':'Recent',recent,`<button class="memories-text-btn" data-go="clips">See All</button>`)}
      ${!search?section('Gallery',allCameraItems().slice(0,6),`<button class="memories-text-btn" data-go="camera">See All</button>`):''}
      ${!search&&favoriteItems().length?section('Favorites',favoriteItems().slice(0,6),`<button class="memories-text-btn" id="showFavorites">See All</button>`):''}`;
  }
  function clipsMarkup(){
    const groups=grouped(allMemoryItems().filter(itemMatches));
    return Object.keys(groups).length?Object.entries(groups).map(([label,items])=>section(label,items)).join(''):`<div class="memories-empty"><div>${icon('memory')}</div><h3>No saved Shots</h3><p>Save a Shot from the Camera and it will show up here.</p><a class="btn accent" href="capture.html">Open Camera</a></div>`;
  }
  function cameraMarkup(){
    const items=allCameraItems().filter(itemMatches);
    return `<div class="camera-roll-note"><div><b>Gallery</b><span>Demo media stored locally in this project. Imported files stay in this browser.</span></div><button class="btn white" id="importCamera">${icon('upload')} Import</button></div>${section('All Media',items)}`;
  }
  function momentsMarkup(){
    const own=activeMoments().map(x=>({...x,kind:'moment'})).filter(itemMatches);
    const saved=state.memories.filter(itemMatches);
    const albums=[
      {title:'Weekend',items:saved.filter((_,i)=>i%2===0).slice(0,5)},
      {title:'City Nights',items:saved.filter((_,i)=>i%2===1).slice(0,5)}
    ].filter(a=>a.items.length);
    return `${own.length?section('My Moment · Last 24 Hours',own):''}<section class="memory-moment-section"><div class="memories-section-head"><h2>Moments from Album</h2></div><div class="memory-moment-grid">${albums.map(a=>`<button class="memory-moment-card" data-moment-album="${esc(a.title)}"><div class="moment-stack">${a.items.slice(0,3).map((x,i)=>`<img style="--i:${i}" src="${mediaPoster(x)}" alt="">`).join('')}</div><b>${esc(a.title)}</b><span>${a.items.length} Shots</span></button>`).join('')}</div></section>${!own.length&&!albums.length?`<div class="memories-empty"><div>${icon('moments')}</div><h3>No saved Moments yet</h3><p>Create a Moment from your saved moments.</p></div>`:''}`;
  }
  function lockerMarkup(){
    if(!state.privateLocker.enabled)return `<div class="locker-only-setup"><div class="locker-lock">🔒</div><h2>Private Locker</h2><p>Keep selected Shots extra private with a local 4-digit demo passcode.</p><button class="btn accent" id="setupLocker">Set Up Private Locker</button><small>This is a standalone demo. Your passcode and media never leave this browser.</small></div>`;
    return `<div class="locker-only-unlock"><div class="locker-lock">🔒</div><h2>Enter Passcode</h2><div class="locker-code"><input id="lockerPass" inputmode="numeric" maxlength="4" placeholder="••••"></div><button class="btn accent" id="unlockLocker">Unlock</button><button class="memories-text-btn" id="forgetLocker">Reset Private Locker</button></div>`;
  }
  function lockerItemsMarkup(){
    const items=(state.privateLocker.items||[]).filter(itemMatches).map(x=>({...x,kind:'locker'}));
    return `<div class="locker-unlocked-head"><span>🔓 Private Locker</span><button class="memories-text-btn" id="lockLocker">Lock</button></div>${grid(items)}${!items.length?`<div class="memories-empty compact"><p>No hidden Shots yet. Open a saved Shot and choose “Private Locker”.</p></div>`:''}`;
  }

  function bindTiles(){
    $$('.memory-tile').forEach(el=>el.onclick=()=>{
      const key=`${el.dataset.kind}:${el.dataset.id}`;
      if(selectMode){selected.has(key)?selected.delete(key):selected.add(key);draw();return}
      openMemoryViewer(el.dataset.id,el.dataset.kind);
    });
  }
  function draw(){
    let html=tab==='home'?homeMarkup():tab==='clips'?clipsMarkup():tab==='camera'?cameraMarkup():tab==='moments'?momentsMarkup():lockerMarkup();
    $('#memoryContent').innerHTML=html;
    bindTiles();
    $$('[data-go]').forEach(b=>b.onclick=()=>switchTab(b.dataset.go));
    const flash=$('#flashbackCard');if(flash)flash.onclick=()=>openFlashback();
    const imp=$('#importCamera');if(imp)imp.onclick=()=>$('#cameraRollImport').click();
    const setup=$('#setupLocker');if(setup)setup.onclick=setupLocker;
    const unlock=$('#unlockLocker');if(unlock)unlock.onclick=()=>{if($('#lockerPass').value===state.privateLocker.passcode){$('#memoryContent').innerHTML=lockerItemsMarkup();bindTiles();const l=$('#lockLocker');if(l)l.onclick=draw}else toast('Incorrect passcode')};
    const forget=$('#forgetLocker');if(forget)forget.onclick=()=>{if(confirm('Reset Private Locker in this demo? Hidden items will return to Album.')){state.memories.unshift(...(state.privateLocker.items||[]).map(x=>({...x,kind:undefined})));state.privateLocker={enabled:false,passcode:'',items:[]};saveState();draw()}};
    const fav=$('#showFavorites');if(fav)fav.onclick=()=>{search='__favorites__';$('#memorySearch').value='';$('#memoryContent').innerHTML=section('Favorites',favoriteItems());bindTiles()};
    $$('[data-moment-album]').forEach(b=>b.onclick=()=>openMomentAlbum(b.dataset.momentAlbum));
  }
  function switchTab(next){tab=next;search='';$('#memorySearch').value='';$$('.memories-tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));draw()}
  $$('.memories-tab').forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
  $('#memorySearch').oninput=e=>{search=e.target.value.trim();draw()};
  $('#memorySelect').onclick=()=>{selectMode=!selectMode;selected.clear();$('#memorySelect').classList.toggle('active',selectMode);toast(selectMode?'Select items':'Selection cleared');draw()};
  $('#memoryMore').onclick=()=>{const w=modal('Album',`<button class="settings-row" id="openCameraFromMem">${icon('camera')}<span>Open Camera</span>${icon('chevron')}</button><button class="settings-row" id="importFromMenu">${icon('upload')}<span>Import from Gallery</span>${icon('chevron')}</button><button class="settings-row" id="clearSearchMem">${icon('search')}<span>Clear Search</span>${icon('chevron')}</button>`);$('#openCameraFromMem',w).onclick=()=>location.href='capture.html';$('#importFromMenu',w).onclick=()=>{$('#cameraRollImport').click();w.remove()};$('#clearSearchMem',w).onclick=()=>{search='';$('#memorySearch').value='';w.remove();draw()}};

  $('#cameraRollImport').onchange=async e=>{
    const files=[...e.target.files].slice(0,8);if(!files.length)return;
    for(const f of files){
      try{
        if(f.type.startsWith('image/')){const media=await compressImage(f,1280,.78);state.cameraRoll.unshift({id:uid('cr'),media,type:'image',caption:f.name.replace(/\.[^.]+$/,''),createdAt:Date.now()})}
        else if(f.type.startsWith('video/')){
          if(f.size>1200000){toast(`${f.name} is too large for this offline demo`);continue}
          const media=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)});
          state.cameraRoll.unshift({id:uid('cr'),media,type:'video',caption:f.name.replace(/\.[^.]+$/,''),duration:'Video',createdAt:Date.now()});
        }
      }catch{toast(`Could not import ${f.name}`)}
    }
    saveState();e.target.value='';switchTab('camera');toast('Added to Gallery')
  };

  function getItem(id,kind){
    if(kind==='memory')return state.memories.find(x=>x.id===id);
    if(kind==='camera')return state.cameraRoll.find(x=>x.id===id);
    if(kind==='moment')return activeMoments().find(x=>x.id===id);
    if(kind==='locker')return (state.privateLocker.items||[]).find(x=>x.id===id);
    return null;
  }
  function openMemoryViewer(id,kind){
    const x=getItem(id,kind);if(!x)return;
    const isFav=kind==='memory'&&state.memoryFavorites.includes(id);
    const overlay=document.createElement('div');overlay.className='memory-viewer';overlay.innerHTML=`<div class="memory-viewer-top"><button data-close-view>${icon('close')}</button><div><b>${esc(x.caption||'Saved Shot')}</b><span>${new Date(x.createdAt||Date.now()).toLocaleString()}</span></div><button id="viewerMore">${icon('more')}</button></div><div class="memory-viewer-stage">${x.type==='video'?`<video src="${x.media}" poster="${mediaPoster(x)}" controls autoplay loop playsinline></video>`:`<img src="${x.media}" alt="${esc(x.caption||'Memory')}">`}</div><div class="memory-viewer-caption"><b>${esc(x.caption||'Saved Shot')}</b>${x.location?`<span>${esc(x.location)}</span>`:''}</div><div class="memory-viewer-actions"><button id="viewerSend">${icon('send')}<span>Send</span></button>${kind==='memory'?`<button id="viewerFav">${icon('star')}<span>${isFav?'Unfavorite':'Favorite'}</span></button>`:''}${kind==='camera'?`<button id="saveToMemories">${icon('download')}<span>Save</span></button>`:''}${kind==='memory'&&state.privateLocker.enabled?`<button id="hideLocker">🔒<span>Private Locker</span></button>`:''}<button id="viewerDelete">${icon('trash')}<span>Delete</span></button></div>`;
    document.body.appendChild(overlay);document.body.style.overflow='hidden';
    const close=()=>{overlay.remove();document.body.style.overflow=''};overlay.querySelector('[data-close-view]').onclick=close;
    $('#viewerSend',overlay).onclick=()=>openSendModal(x.media,x.type,x.caption||'');
    const fv=$('#viewerFav',overlay);if(fv)fv.onclick=()=>{state.memoryFavorites.includes(id)?state.memoryFavorites=state.memoryFavorites.filter(v=>v!==id):state.memoryFavorites.push(id);saveState();close();draw();toast(state.memoryFavorites.includes(id)?'Added to Favorites':'Removed from Favorites')};
    const save=$('#saveToMemories',overlay);if(save)save.onclick=()=>{state.memories.unshift({...x,id:uid('mem'),createdAt:Date.now(),kind:undefined});saveState();toast('Saved to Album');close();switchTab('clips')};
    const hide=$('#hideLocker',overlay);if(hide)hide.onclick=()=>{state.privateLocker.items.unshift({...x});state.memories=state.memories.filter(v=>v.id!==id);state.memoryFavorites=state.memoryFavorites.filter(v=>v!==id);saveState();close();draw();toast('Moved to Private Locker')};
    $('#viewerDelete',overlay).onclick=()=>{if(!confirm('Delete this item from the demo?'))return;if(kind==='memory'){state.memories=state.memories.filter(v=>v.id!==id);state.memoryFavorites=state.memoryFavorites.filter(v=>v!==id)}else if(kind==='camera')state.cameraRoll=state.cameraRoll.filter(v=>v.id!==id);else if(kind==='moment')state.myMoments=state.myMoments.filter(v=>v.id!==id);else state.privateLocker.items=state.privateLocker.items.filter(v=>v.id!==id);saveState();close();draw();toast('Deleted')};
    $('#viewerMore',overlay).onclick=()=>toast('Press and hold / select mode is simulated in this demo');
  }
  function openFlashback(){
    const items=state.memories.filter(x=>x.type==='image').slice(-3);if(!items.length)return;
    let i=0;const overlay=document.createElement('div');overlay.className='memory-flashback-view';const paint=()=>{const x=items[i];overlay.innerHTML=`<div class="flashback-progress">${items.map((_,n)=>`<i class="${n<=i?'active':''}"></i>`).join('')}</div><button class="flashback-close">${icon('close')}</button><img src="${x.media}" alt=""><div class="flashback-view-copy"><span>Featured Moment</span><b>${esc(x.caption||'Memory')}</b><small>${i+1} of ${items.length}</small></div>`;overlay.querySelector('.flashback-close').onclick=()=>overlay.remove();overlay.onclick=e=>{if(e.target.closest('button'))return;i=(i+1)%items.length;paint()}};paint();document.body.appendChild(overlay)
  }
  function openMomentAlbum(title){
    const items=title==='Weekend'?state.memories.filter((_,i)=>i%2===0).slice(0,5):state.memories.filter((_,i)=>i%2===1).slice(0,5);if(items[0])openMemoryViewer(items[0].id,'memory')
  }
  function setupLocker(){
    const w=modal('Set Up Private Locker',`<div class="settings-detail"><p class="muted">Choose a 4-digit passcode for this offline demo. If you reset it, hidden items return to Album.</p><div class="field"><label>4-digit passcode</label><input id="newLockerCode" inputmode="numeric" maxlength="4" placeholder="••••"></div><button class="btn accent full" id="saveLockerCode">Set Passcode</button></div>`);$('#saveLockerCode',w).onclick=()=>{const code=$('#newLockerCode',w).value.trim();if(!/^\d{4}$/.test(code)){toast('Enter exactly 4 digits');return}state.privateLocker={enabled:true,passcode:code,items:state.privateLocker.items||[]};saveState();w.remove();draw();toast('Private Locker is ready')}
  }
  draw();
}


function settingsMenuRow(id,iconName,title,sub=''){
  return `<button class="account-menu-row" id="${id}" type="button"><span class="account-menu-icon">${icon(iconName)}</span><span class="account-menu-copy"><b>${title}</b>${sub?`<span>${sub}</span>`:''}</span><span class="account-chevron">${icon('chevron')}</span></button>`;
}
function downloadBlob(name,blob){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},150);
}
function renderSettings(){
  const me=getUser('me'),s=state.settings;
  mountStandard('settings',`${pageTop('Preferences','Account, privacy and demo controls')}
    <section class="account-hub">
      <div class="account-identity"><div class="mini-idcard">${idCardSVG(me)}</div><div><h2>${esc(me.name)}</h2><p>${esc(me.username)}</p></div></div>
      <section class="account-menu-card">
        ${settingsMenuRow('appearance',s.appearance==='dark'?'moon':'sun','Appearance',`Using ${s.appearance==='dark'?'Dark':'Light'} mode across the whole app`)}
        ${settingsMenuRow('myIdCard','qr','Profile card','View or save your decorative profile card')}
        ${settingsMenuRow('myData','data','Export my data','Download the demo data saved in this browser')}
        ${settingsMenuRow('changePassword','lock','Change demo password','Update the password saved in this browser')}
        ${settingsMenuRow('resetDemo','switch','Reset demo','Restore the sample people, chats and media')}
      </section>
      <section class="account-menu-card danger-card">
        ${settingsMenuRow('deleteAccount','trash','Delete local account','Remove this account from this browser')}
        ${settingsMenuRow('logout','logout','Log out','End this local demo session')}
      </section>
      <section class="account-privacy-quick">
        <h3>Quick privacy controls</h3>
        ${settingToggle('notifications','Alerts','Show local activity alerts',s.notifications)}
        ${settingToggle('momentReplies','Moment replies','Allow people to reply to your Moments',s.momentReplies)}
        ${settingToggle('friendRequests','People requests','Show new people requests',s.friendRequests)}
        ${settingToggle('hideMode','Hide my pin','Hide your demo pin on Nearby',s.hideMode)}
      </section>
      <section class="panel demo-note"><b>Portfolio demo by Sabahat Atta</b><p class="small muted">These controls only change data saved in this browser. Nothing is sent to a server.</p></section>
    </section>`,{narrow:true});

  $$('.toggle').forEach(t=>t.onclick=()=>{const k=t.dataset.key;state.settings[k]=!state.settings[k];saveState();t.classList.toggle('on',state.settings[k])});

  $('#myData').onclick=()=>{const w=modal('Export my data',`<div class="settings-detail"><p class="muted">This export contains only the ${BRAND.name} demo data saved in this browser.</p><div class="data-stats"><div><b>${state.friends.length}</b><span>People</span></div><div><b>${Object.values(state.messages).reduce((a,v)=>a+v.length,0)}</b><span>Messages</span></div><div><b>${state.memories.length}</b><span>Album</span></div><div><b>${state.myMoments.length}</b><span>Your Moments</span></div></div><button class="btn black full" id="downloadMyData">${icon('download')} Download My Data (.json)</button></div>`);$('#downloadMyData',w).onclick=()=>{const payload={exportedAt:new Date().toISOString(),profile:state.profile,friends:state.friends,messages:state.messages,moments:state.myMoments,memories:state.memories,settings:state.settings,reports:state.reports};downloadBlob(`${BRAND.key}-${state.profile.username}-data.json`,new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));toast('Data export created')};};

  $('#myIdCard').onclick=()=>{const code=idCardSVG(me);const w=modal('Profile card',`<div class="idcard-modal"><div class="idcard-large">${code}</div><h3>${esc(me.name)}</h3><p class="muted">@${esc(me.username)}</p><div class="modal-actions"><button class="btn white" id="copyUsername">Copy username</button><button class="btn black" id="saveIdCard">${icon('download')} Save card</button></div></div>`);$('#copyUsername',w).onclick=async()=>{try{await navigator.clipboard.writeText(me.username);toast('Username copied')}catch{toast(`Username: ${me.username}`)}};$('#saveIdCard',w).onclick=()=>{const svg=$('.idcard-large svg',w).outerHTML;downloadBlob(`${me.username}-profile-card.svg`,new Blob([svg],{type:'image/svg+xml'}));toast('Profile card saved')};};

  $('#appearance').onclick=()=>{const current=state.settings.appearance||BRAND.theme;const w=modal('Appearance',`<div class="appearance-picker"><p class="muted small">Choose one theme for the whole ${BRAND.name} demo. Your choice applies to every screen and stays after refresh.</p><button class="theme-choice ${current==='dark'?'selected':''}" data-theme-choice="dark"><span class="theme-preview dark-preview">${icon('moon')}</span><span><b>Dark</b><small>Dark surfaces across Message, Camera, Moments, Buzz, Profile and Preferences</small></span><i>${current==='dark'?'✓':''}</i></button><button class="theme-choice ${current==='light'?'selected':''}" data-theme-choice="light"><span class="theme-preview light-preview">${icon('sun')}</span><span><b>Light</b><small>Bright surfaces across the complete app</small></span><i>${current==='light'?'✓':''}</i></button></div>`);$$('.theme-choice',w).forEach(b=>b.onclick=()=>{state.settings.appearance=b.dataset.themeChoice;saveState();applyTheme(state.settings.appearance);w.remove();renderSettings();toast(`${state.settings.appearance==='dark'?'Dark':'Light'} mode applied across the app`)})};









  $('#changePassword').onclick=()=>{const w=modal('Change demo password',`<form id="passwordChangeForm"><div class="field"><label>Current password</label><input id="currentPassword" type="password" autocomplete="current-password" required></div><div class="field"><label>New password</label><input id="newPassword" type="password" minlength="6" autocomplete="new-password" required></div><div class="field"><label>Confirm new password</label><input id="confirmPassword" type="password" minlength="6" autocomplete="new-password" required></div><div class="auth-error hidden" id="passwordError"></div><button class="btn black full" type="submit">Change password</button></form>`);$('#passwordChangeForm',w).onsubmit=e=>{e.preventDefault();const cur=$('#currentPassword',w).value,nw=$('#newPassword',w).value,cf=$('#confirmPassword',w).value;const ses=session(),list=accounts(),idx=list.findIndex(a=>a.username===ses.username);const er=$('#passwordError',w);if(idx<0||list[idx].password!==cur){er.textContent='Current password is incorrect.';er.classList.remove('hidden');return}if(nw!==cf){er.textContent='New passwords do not match.';er.classList.remove('hidden');return}if(nw.length<6){er.textContent='Use at least 6 characters.';er.classList.remove('hidden');return}list[idx].password=nw;saveAccounts(list);w.remove();toast('Password changed')};};

  $('#deleteAccount').onclick=()=>{const w=modal('Delete local account',`<div class="delete-warning"><h3>Delete this local account?</h3><p>This removes this profile, chats, Album, Moments and settings from this browser. It cannot be undone.</p><div class="field"><label>Type ${esc(me.username)} to confirm</label><input id="deleteConfirm" autocomplete="off"></div><button class="btn danger full" id="confirmDelete" disabled>Delete local account</button></div>`);const inp=$('#deleteConfirm',w),btn=$('#confirmDelete',w);inp.oninput=()=>btn.disabled=inp.value.trim()!==me.username;btn.onclick=()=>{const ses=session();if(ses?.username&&ses.username!==BRAND.demoUser)saveAccounts(accounts().filter(a=>a.username!==ses.username));localStorage.removeItem(APP_KEY);if(ses?.username===BRAND.demoUser)localStorage.removeItem(ACCOUNTS_KEY);setSession(null);location.href='index.html'};};

  $('#resetDemo').onclick=()=>{if(confirm('Reset all demo data in this browser?')){resetState();toast('Demo data restored');setTimeout(()=>location.reload(),400)}};
  $('#logout').onclick=()=>{setSession(null);location.href='index.html'};
}

function settingToggle(k,title,sub,on){return `<div class="setting-row"><div class="setting-copy"><b>${title}</b><span>${sub}</span></div><button class="toggle ${on?'on':''}" data-key="${k}" aria-label="${title}"></button></div>`}

function getUser(id){
  let u=id==='me'?{...DEMO_DATA.users[0],...state.profile,id:'me'}:(DEMO_DATA.users.find(x=>x.id===id)||DEMO_DATA.users[0]);
  return u;
}
function renderMoments(){
  const moments=allMoments(),me=getUser('me'),friendMoments=moments.filter(s=>!s.mine);
  mountStandard('moments',`${pageTop('Moments','',`<a class="icon-btn" href="capture.html" aria-label="Create Moment">${icon('plus')}</a>`)}<div class="moment-strip fx-moment-strip"><a class="moment-circle" href="capture.html"><div class="moment-ring add"><img src="${chatAvatar(me)}" alt="Your Moment"><span class="moment-plus">+</span></div><span>My Moment</span></a>${friendMoments.slice(0,8).map(s=>{const u=getUser(s.user),idx=moments.indexOf(s);return `<a class="moment-circle" href="moment.html?i=${idx}"><div class="moment-ring"><img src="${chatAvatar(u)}" alt="${esc(u.name)}"></div><span>${esc(u.name.split(' ')[0])}</span></a>`}).join('')}</div><div class="fx-section-title"><h2>People</h2><span>${friendMoments.length} new moments</span></div><div class="friend-moment-grid">${friendMoments.slice(0,6).map(s=>{const u=getUser(s.user),idx=moments.indexOf(s);return `<a class="friend-moment-card" href="moment.html?i=${idx}"><img class="friend-moment-media" src="${s.media}" alt="Moment from ${esc(u.name)}"><div class="friend-moment-shade"></div><img class="friend-moment-avatar" src="${chatAvatar(u)}" alt=""><div class="friend-moment-copy"><b>${esc(u.name)}</b><span>${s.ageMins<60?s.ageMins+'m':Math.floor(s.ageMins/60)+'h'}</span></div></a>`}).join('')}</div><div class="fx-section-title"><h2>Explore</h2><span>Popular</span></div><div class="discover-grid fx-discover">${discoverCards()}</div>`);
}
function renderFriends(){
  const focus=new URLSearchParams(location.search).get('focus');mountStandard('friends',`${pageTop('People','Find people and manage requests')}<div class="friend-toolbar fx-friend-search"><span>${icon('search')}</span><input class="search-input" id="friendSearch" placeholder="Find People"></div><div class="friend-tabs"><button class="friend-tab active" data-tab="suggested">Suggestions</button><button class="friend-tab" data-tab="incoming">Requests <span class="badge">${state.incoming.length}</span></button><button class="friend-tab" data-tab="friends">My Circle <span class="badge">${state.friends.length}</span></button></div><div class="friend-list" id="friendList"></div>`,{narrow:true});let tab='suggested',query='';const draw=()=>{let ids=tab==='friends'?state.friends:tab==='incoming'?state.incoming:DEMO_DATA.users.filter(u=>u.id!=='me'&&!state.friends.includes(u.id)&&!state.incoming.includes(u.id)).map(u=>u.id);ids=ids.filter(id=>{const u=getUser(id);return (u.name+' '+u.username).toLowerCase().includes(query)});$('#friendList').innerHTML=ids.length?ids.map(id=>{const u=getUser(id),isFriend=state.friends.includes(id),incoming=state.incoming.includes(id),st=flowInfo(id);return `<div class="friend-row fx-friend-row"><img class="avatar" src="${chatAvatar(u)}" alt="${esc(u.name)}"><div class="friend-info"><b>${esc(u.name)}</b><div class="muted">${esc(u.username)}${isFriend&&st.displayDays?` · ⚡ ${st.displayDays}`:''}</div></div><div class="friend-actions">${isFriend?`<a class="icon-btn" href="conversation.html?id=${u.id}">${icon('chat')}</a><button class="btn white" data-remove="${u.id}">Remove</button>`:`<button class="btn blue" data-add="${u.id}">${incoming?'Accept':'Add'}</button>`}</div></div>`}).join(''):'<div class="empty-state"><div class="empty-icon">'+icon('friends')+'</div><h3>No people here</h3></div>';$$('[data-add]').forEach(b=>b.onclick=()=>{const id=b.dataset.add;if(!state.friends.includes(id))state.friends.push(id);state.incoming=state.incoming.filter(x=>x!==id);saveState();draw()});$$('[data-remove]').forEach(b=>b.onclick=()=>{const id=b.dataset.remove;if(confirm(`Remove ${getUser(id).name}?`)){state.friends=state.friends.filter(x=>x!==id);saveState();draw()}})};draw();$$('.friend-tab').forEach(b=>b.onclick=()=>{$$('.friend-tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');tab=b.dataset.tab;draw()});$('#friendSearch').oninput=e=>{query=e.target.value.toLowerCase();draw()};if(focus)setTimeout(()=>$('#friendSearch')?.focus(),50)
}
function renderProfile(){
  const me=getUser('me'),moments=activeMoments(),messages=Object.values(state.messages).flat().filter(m=>m.from==='me').length,score=state.profile.sparkScore+messages*7,tiles=[...moments,...state.memories].slice(0,8),best=Math.max(...state.friends.map(id=>flowInfo(id).displayDays||0),0);
  mountStandard('profile',`${pageTop('Profile','',`<a class="icon-btn" href="preferences.html">${icon('settings')}</a>`)}<section class="fx-profile-card"><div class="fx-profile-banner"><img class="profile-photo" src="${chatAvatar(me)}" alt="${esc(me.name)}"></div><div class="fx-profile-copy"><h1>${esc(me.name)}</h1><p>@${esc(me.username)} · ${fmt(score)} points</p><div class="profile-badges"><span>⚡ ${best} best Chain</span><span>◉ ${state.friends.length} people</span></div><p>${esc(me.bio)}</p><button class="btn white" id="editProfile">${icon('edit')} Edit Profile</button></div></section><section class="profile-menu-grid"><a href="moments.html"><span>${icon('moments')}</span><div><b>My Moments</b><small>${moments.length?moments.length+' active':'Add a Moment'}</small></div>${icon('chevron')}</a><a href="vault.html"><span>${icon('memory')}</span><div><b>Album</b><small>${state.memories.length} saved Shots</small></div>${icon('chevron')}</a><a href="people.html"><span>${icon('friends')}</span><div><b>People</b><small>${state.friends.length} people</small></div>${icon('chevron')}</a><a href="nearby.html"><span>${icon('map')}</span><div><b>Nearby</b><small>${state.settings.hideMode?'Invisible Mode on':'Location sharing demo'}</small></div>${icon('chevron')}</a></section><div class="fx-section-title"><h2>My Content</h2><a href="vault.html">See all</a></div><div class="profile-content-grid">${tiles.length?tiles.map(x=>`<div class="profile-tile">${x.type==='video'?`<video src="${x.media}" muted playsinline></video>`:`<img src="${x.media}" alt="${esc(x.caption||'Shot')}">`}</div>`).join(''):`<div class="empty-state"><h3>No Shots yet</h3><a class="btn accent" href="capture.html">Open Camera</a></div>`}</div>`,{narrow:true});$('#editProfile').onclick=()=>{const w=modal('Edit Profile',`<div class="photo-edit-preview"><img src="${chatAvatar(me)}" alt=""><span>Profile photo</span></div><div class="field"><label>Display name</label><input id="editName" value="${esc(me.name)}"></div><div class="field"><label>Username</label><input id="editUsername" value="${esc(me.username)}"></div><div class="field"><label>Bio</label><textarea id="editBio">${esc(me.bio)}</textarea></div><button class="btn accent full" id="saveProfile">Save</button>`);$('#saveProfile',w).onclick=()=>{const name=$('#editName',w).value.trim(),username=$('#editUsername',w).value.trim(),bio=$('#editBio',w).value.trim();if(!name||!/^[a-zA-Z0-9._]{3,28}$/.test(username)){toast('Use a valid name and username.');return}const ses=session(),list=accounts();saveAccounts(list.map(a=>a.username===ses?.username?{...a,name,username}:a));if(ses)setSession({...ses,name,username});state.profile={...state.profile,name,username,bio};saveState();w.remove();renderProfile();toast('Profile updated')}}
}
function renderMap(){
  const ids=state.friends.slice(0,7),pos=[[20,24],[70,20],[36,42],[79,58],[24,72],[58,78],[48,16]],cities=[['Cedar Park',15,35],['Old Town',57,31],['Riverside',76,72],['Market District',38,66],['North Hill',68,9]];mountStandard('map',`<section class="map-shell fx-map"><div class="map-canvas"></div><div class="map-road r1"></div><div class="map-road r2"></div><div class="map-road r3"></div><div class="map-water w1"></div><div class="map-water w2"></div>${cities.map(([n,x,y])=>`<span class="map-city" style="left:${x}%;top:${y}%">${n}</span>`).join('')}<div class="map-controls"><div class="map-search-pill">${icon('search')}<span>Search Nearby</span></div><div class="map-control-card"><button class="icon-btn" id="hideToggle">${icon('hide')}</button><a class="icon-btn" href="preferences.html">${icon('settings')}</a></div></div><a class="map-pin you" href="me.html" style="left:50%;top:50%"><img src="${chatAvatar(getUser('me'))}" alt="You"><span>You</span></a>${ids.map((id,i)=>{const u=getUser(id),p=pos[i];return `<a class="map-pin" href="conversation.html?id=${id}" style="left:${p[0]}%;top:${p[1]}%"><img src="${chatAvatar(u)}" alt="${esc(u.name)}"><span>${esc(u.name.split(' ')[0])}</span></a>`}).join('')}<div class="map-bottom-card"><div><b>${state.settings.hideMode?'Invisible Mode is on':'My Location'}</b><div class="small muted">${state.settings.hideMode?'Only you can see your demo location':'Your circle can see your fictional demo pin'}</div></div><button class="btn ${state.settings.hideMode?'accent':'white'}" id="hideBottom">${state.settings.hideMode?'Turn Off':'Invisible Mode'}</button></div></section>`);const toggle=()=>{state.settings.hideMode=!state.settings.hideMode;saveState();renderMap()};$('#hideToggle').onclick=toggle;$('#hideBottom').onclick=toggle
}
function renderNotifications(){mountStandard('bell',`${pageTop('Alerts','')}<section class="notification-list fx-activity">${state.notifications.map(n=>{const u=getUser(n.user);return `<a class="notification-row ${n.read?'':'unread'}" href="${n.text.includes('Shot')?`conversation.html?id=${u.id}`:'people.html'}"><img class="avatar" src="${chatAvatar(u)}" alt="${esc(u.name)}"><div><div class="event">${esc(n.text)}</div><div class="time">${timeAgo(n.createdAt)} ago</div></div>${n.read?'':'<span class="activity-new">New</span>'}</a>`}).join('')}</section>`,{narrow:true});setTimeout(()=>{state.notifications=state.notifications.map(n=>({...n,read:true}));saveState()},500)}


function boot(){
  applyTheme(state.settings.appearance);
  bindAuth();if(!isAuth())return;
  const p=pageName(),fn={camera:renderCamera,chats:renderChats,chat:renderChat,moments:renderMoments,moment:renderMoment,pulse:renderPulse,friends:renderFriends,profile:renderProfile,memories:renderMemories,map:renderMap,notifications:renderNotifications,settings:renderSettings}[p];if(fn)fn();
}
document.addEventListener('DOMContentLoaded',boot);

function desktopRail(active){
  const me=getUser('me');
  const item=(href,key,label)=>`<a class="rail-link ${key===active?'active':''}" href="${href}" aria-label="${label}" data-tip="${label}">${icon(key)}</a>`;
  return `<nav class="desktop-rail ui-nav" aria-label="Primary">
    <a class="rail-logo" href="pulse.html" aria-label="${BRAND.name} home">${brandIcon()}</a>
    <div class="rail-links primary-links">
      ${item('pulse.html','spot','Buzz')}
      ${item('moments.html','moments','Moments')}
      ${item('capture.html','camera','Camera')}
      ${item('inbox.html','chat','Talks')}
      ${item('nearby.html','map','Nearby')}
    </div>
    <div class="rail-spacer"></div>
    <div class="rail-links utility-links">
      ${item('vault.html','memory','Album')}
      ${item('people.html','friends','People')}
      <a class="rail-link ${active==='bell'?'active':''}" href="alerts.html" aria-label="Alerts" data-tip="Alerts">${unreadCount()?'<span class="notification-dot"></span>':''}${icon('bell')}</a>
      <a class="rail-link profile-link ${active==='profile'?'active':''}" href="me.html" aria-label="Me" data-tip="Me"><img class="rail-avatar" src="${chatAvatar(me)}" alt="${esc(me.name)}"></a>
      ${item('preferences.html','settings','Preferences')}
    </div>
  </nav>`;
}
function mobileNav(active){
  const items=[['pulse.html','spot','Buzz'],['inbox.html','chat','Talks'],['capture.html','camera','Camera'],['vault.html','memory','Album'],['me.html','profile','Me']];
  return `<nav class="mobile-bottom ui-mobile-dock" aria-label="Primary">${items.map(([h,k,l])=>`<a class="mobile-nav-link ${k===active?'active':''} ${k==='camera'?'camera':''}" href="${h}">${k==='profile'?`<img class="mobile-nav-avatar" src="${chatAvatar(getUser('me'))}" alt="">`:icon(k)}<span>${l}</span></a>`).join('')}</nav>`;
}
function mobileHeader(active=''){
  const titles={chat:'Talks',moments:'Moments',memory:'Album',friends:'People',profile:'Me',bell:'Alerts',settings:'Preferences',map:'Nearby'};
  return `<header class="mobile-header ui-mobile-head"><div class="left"><a class="mobile-brand-mini" href="pulse.html">${brandIcon()}</a><div><small>${BRAND.name}</small><strong>${titles[active]||'Explore'}</strong></div></div><div class="right"><a class="icon-btn" href="moments.html" aria-label="Moments">${icon('moments')}</a><a class="icon-btn" href="nearby.html" aria-label="Nearby">${icon('map')}</a></div></header>`;
}
function mountStandard(active,inner,{narrow=false}={}){
  $('#app').innerHTML=desktopRail(active)+`<div class="app-main ui-shell screen-shell screen-shell-${active}">${mobileHeader(active)}<main class="app-page screen-${active} ${narrow?'narrow':''}">${inner}</main>${siteFooter()}</div>`+mobileNav(active);
}
function pageTop(title,subtitle='',actions=''){
  return `<div class="page-top ui-page-top"><div class="page-title"><span class="page-kicker">${BRAND.name} / ${title}</span><h1>${title}</h1>${subtitle?`<p>${subtitle}</p>`:''}</div><div class="top-actions">${actions}<a class="icon-btn" href="people.html?focus=1" aria-label="Search">${icon('search')}</a><a class="icon-btn" href="alerts.html" aria-label="Alerts" style="position:relative">${icon('bell')}${unreadCount()?'<span class="notification-dot" style="right:1px;top:1px"></span>':''}</a></div></div>`;
}
function idCardSVG(user){
  const value=(user?.username||BRAND.key);
  let seed=2166136261;for(const c of value){seed^=c.charCodeAt(0);seed=Math.imul(seed,16777619)>>>0}
  const size=220,pad=18,cols=9,cell=20;
  let tiles='';
  const palette=BRAND.cardPalette;
  for(let y=0;y<cols;y++)for(let x=0;x<cols;x++){
    const center=x>=3&&x<=5&&y>=3&&y<=5;if(center)continue;
    const n=(seed+x*977+y*619+(x*y*37))>>>0;
    if(n%3===0){const rx=pad+x*cell,ry=pad+y*cell,w=n%2?11:15,h=(n>>2)%2?11:15,c=palette[n%palette.length];tiles+=`<rect x="${rx+(cell-w)/2}" y="${ry+(cell-h)/2}" width="${w}" height="${h}" rx="${Math.min(w,h)/3}" fill="${c}" opacity="${.72+((n>>4)%20)/100}"/>`}
  }
  return `<svg class="idcard-svg flickcard-svg" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="fcBg" x1="0" y1="0" x2="220" y2="220"><stop stop-color="#10162b"/><stop offset="1" stop-color="#202a4c"/></linearGradient><linearGradient id="fcCore" x1="80" y1="75" x2="145" y2="145"><stop stop-color="#4f5bd5"/><stop offset=".52" stop-color="#2fa8e0"/><stop offset="1" stop-color="#2ec4a0"/></linearGradient></defs><rect width="220" height="220" rx="38" fill="url(#fcBg)"/><circle cx="28" cy="30" r="7" fill="#2ec4a0" opacity=".8"/><circle cx="194" cy="188" r="10" fill="#2fa8e0" opacity=".55"/>${tiles}<rect x="77" y="77" width="66" height="66" rx="22" fill="url(#fcCore)" stroke="#fff" stroke-width="3"/><path d="M94 112c0-11 7-19 17-19 9 0 15 5 17 13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M128 106v16c0 2-2 3-4 2l-9-5" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="101" cy="119" r="5" fill="#fff"/></svg>`;
}
function siteFooter(tone=''){
  return `<footer class="site-footer ${tone}"><a href="https://sabahatatta200.github.io/Portfolio/">Portfolio</a><a href="https://github.com/sabahatatta200/${BRAND.repo}">Source code</a><span>© 2026 ${BRAND.name}, a portfolio demo by Sabahat Atta</span></footer>`;
}
