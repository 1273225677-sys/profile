"use client";
import {createContext,useContext,useState,useEffect} from 'react';
import solar from './solar-assets.json';

export const groups=[
 {name:'交互艺术',en:'Interaction',items:[12,4,1,5,10]},
 {name:'材料与身体',en:'Body & Material',items:[3,14,13]},
 {name:'数字与未来',en:'Digital Futures',items:[15,7,9,8]},
 {name:'空间与叙事',en:'Spatial Stories',items:[2,6,11]},
 {name:'视觉与出版',en:'Visual & Print',items:[0,16,17]},
];
const features=[12,3,14,4,1,17];
const rooms=[['archive','文件柜','Archive'],['selected','精选','Selected'],['index','索引','Index'],['research','研究','Research'],['play','在线体验','Playground'],['about','关于','About']];
const notes=[
 ['把石头里的水纹印在纸上，带到日常使用的杯套和包装中。','Water patterns in Tao inkstone become screen-printed marks on paper, sleeves and packaging.'],
 ['当几个人同时呼吸，水面会浮现怎样的藻井？','A projection study imagines how several breaths might redraw a Dunhuang ceiling on water.'],
 ['让九个透明容器漂入黄河支流，沿途收集一条河的声音与记忆。','An exhibition proposal follows nine drifting vessels through tributaries of the Yellow River.'],
 ['一针有多重？用针脚的疏密，记录劳动与疼痛在身体上留下的痕迹。','Stitch density, colour and oral histories trace the marks that labour and pain leave on the body.'],
 ['把一句关于未来的提问，交给磁场、流体和一卷热敏纸。','A question about the future takes physical form in magnetic fluid, projections and thermal prints.'],
 ['人群慢慢聚拢，金属城市在灯下逐渐融化。','As a crowd gathers, heat lamps slowly melt a miniature metal city.'],
 ['一滴雨如何穿过展馆，抵达植物与人的餐桌？','An exhibition plan connects rainwater, plants, nutrients and a shared table.'],
 ['在虚拟空间里，人们的聚散改变了不同声音的可见度。','How do our positions in a virtual crowd make some opinions visible and silence others?'],
 ['把心跳的间隔，写进曼陀罗的纹路和纸带乐谱。','Pulse intervals become radial patterns and a score on paper tape.'],
 ['一道打不开的门，一段反复出现的楼梯。游戏让两代人走进独居者的日常。','A game and wearable concept invites two generations into the experience of living alone.'],
 ['手在空中比画，机械臂提笔，在纸上留下动作的轨迹。','A robotic arm translates gestures into ink traces with a brush.'],
 ['参与中国花卉纹样设计，探索线稿如何融入开幕式舞台影像。','I helped design Chinese floral motifs and integrate them into the opening ceremony visuals.'],
 ['一个人离开之后，最后留给我们的，可能是一张纸。','When someone leaves, the last thing we hold may be a sheet of paper.'],
 ['从一只气囊到一段发光的绣线，记录材料如何回应信号。','Inflatable structures, pump circuits and illuminated thread document how materials respond to signals.'],
 ['金鱼静止在绣面上，周围的光随情绪改变颜色与节奏。','An embroidered fish stays still as shifting bands of light suggest different emotional states.'],
 ['一条能弯折的机器人链，如何进入月球洞穴深处？','A team concept for a jointed robot that bends to explore and sample lunar caves.'],
 ['用二十四组字形，记录一年里颜色与轮廓的变化。','Twenty-four typographic studies trace the changing colours and contours of the solar year.'],
 ['同一只猫，经过摄影、手绘与重组，在三本书里长出不同的形状。','Across three books, one cat is photographed, redrawn and reassembled into new forms.']
];
const english=[
 'Calligraphic strokes and river currents form a visual identity for Tao inkstone. A booklet and exhibition bring together the printed objects.',
 'AquaMirror explores collective viewing through water and projected light. The design maps physiological rhythms to generated patterns inspired by the painted ceilings of Dunhuang.',
 'Live images, sounds and drifting trajectories connect personal memory with the changing ecology of a river. The proposal brings these records into a site-specific exhibition.',
 'The participatory project connects floral embroidery with body maps through XiuTrace. A textile becomes a tactile record that participants can revisit as they tell their stories.',
 'The installation explores a chain of transformations from brain signals to generated answers, electromagnetic motion and printed symbols. Try the sound-driven web interpretation in Playground.',
 'A camera counts faces. An Arduino and relay translate that count into a change in heating, linking each visitor to a small physical change in the city.',
 'Four installations trace the circulation of light, water and nutrients. Visitors follow the growth cycle through the pavilion and into a restaurant.',
 'Inspired by the spiral of silence, this proposal uses wearable positioning to change digital forms as participants draw close or move apart.',
 'The installation concept approaches self-observation through sound and geometry. A bodily rhythm can be read as an image or heard as music.',
 'A recurring staircase and a door that will not open make isolation part of the game mechanics. The design explores communication between players of different ages.',
 'The installation connects hand movements to mechanical writing and invites visitors to consider communication beyond speech.',
 'The archive moves from pattern drawings to views of the stage. My contribution focused on motif design and visual integration within the wider production team.',
 'The work began when I obtained a death certificate for my grandfather. At a table covered in white cloth, visitors type a certificate for a death yet to occur. What remains of a life once it fits the fields of a form?',
 'The photographs and video follow the construction of pneumatic prototypes, from flat bags to rounded forms, alongside textile lighting tests.',
 'Programmable light surrounds a permanent hand-stitched motif. This design study leaves the meaning of each colour and rhythm open to interpretation. The Research section includes the manuscript.',
 'Sensor modules sit near the ground for close observation. The team tested basic movement with Arduino and documented the concept in boards, cards and a booklet.',
 'Layered colours move from pale spring greens through bright summer and warm autumn tones to cool winter blues. Individual glyphs sit alongside spreads and a yearly chart.',
 'The main volume follows observation and making. The grey supplement enlarges and repeats images, while the square book gathers drawings. Select any of the three covers to turn its pages.'
];
type Work={cover:string;name:string;en:string;year:string;type:string;desc:string};
export type Library={demo:number;setDemo:(n:number)=>void;works:Work[];titles:string[];en:boolean;open:(id:number)=>void;toggle:()=>void};
export const Language=createContext(false);
const order=groups.flatMap(g=>g.items);
const number=(i:number)=>String(i+1).padStart(2,'0');
const title=(lib:Library,i:number)=>lib.en?lib.works[i].en:lib.titles[i];
const group=(i:number)=>groups.find(g=>g.items.includes(i))!;
const category=(i:number,en:boolean)=>en?group(i).en:group(i).name;
const imageFor=(i:number,w:Work)=>i===12?'/lastline/photo-01.jpg':i===17?'/cat-book/preview.jpg':i===14?'/rippleglow/state-10.jpg':i===4?'/prediction/intro-1440.jpg':i===1?'/aqua/scene.jpg':i===3?'/stitching/intro-1440.jpg':w.cover;
export function Nav({room,lib}:{room:string;lib:Library}){
 const {en,toggle}=lib;
 return <header className="folio-nav"><a className="signature" href="#archive"><i aria-hidden="true">✳</i> YUQI ZHANG <span>张雨琦</span></a>
 <nav aria-label={en?'Sections':'网站导航'}>{rooms.map(([id,cn,us])=><a key={id} href={'#'+id} aria-current={room===id?'page':undefined}>{en?us:cn}</a>)}</nav>
 <button onClick={toggle} lang={en?'zh-CN':'en'}>{en?'中文':'EN'}</button></header>
}
export function Spotlight({lib,i,change}:{lib:Library;i:number;change:(n:number)=>void}){
 const {en,works,open}=lib,w=works[i],idx=features.indexOf(i);
 return <aside className="spotlight">
 <div className="folio-meta"><span>{idx<0?'FILE '+number(i):'SELECTED  /  '+number(idx)+' — 06'}</span><div>{[-1,1].map(d=><button key={d} aria-label={d<0?(en?'Previous':'上一件'):(en?'Next':'下一件')} onClick={()=>change(features[((idx<0&&d>0?-1:Math.max(idx,0))+d+6)%6])}>{d<0?'←':'→'}</button>)}</div></div>
 <button className="spot-open" onClick={()=>open(i)}>
 <div className="folio-frame"><img key={i} data-art={i} src={imageFor(i,w)} alt={title(lib,i)} fetchPriority="high"/></div>
 <div className="spot-title"><strong>{title(lib,i)}</strong><span>↗</span></div>
 <div className="folio-meta">{category(i,en)} {w.year!=='—'&&' / '+w.year}</div>
 <p>{notes[i][+en]}</p></button></aside>
}
export function Listing({lib,filter,setFilter,compact=false}:{lib:Library;filter:string;setFilter:(q:string)=>void;compact?:boolean}){
 const {works,en,open}=lib;
 const [active,focus]=useState(12);
 const found=order.filter(i=>[works[i].name,works[i].en,works[i].type,group(i).name,group(i).en,works[i].desc,notes[i][1]].join(' ').toLowerCase().includes(filter.trim().toLowerCase()));
 const show=found.includes(active)?active:found[0];
 return <div className={'catalogue-list'+(compact?' phone-list':'')}><div>
 {!compact&&<label className="find-work"><input aria-label={en?'Search works':'搜索作品'} placeholder={en?'Search title, material or subject':'搜索题目、材料或主题'} type="search" value={filter} onChange={e=>setFilter(e.target.value)}/><span aria-live="polite">{found.length} / {works.length}</span></label>}
 {!found.length&&<button className="folio-link" onClick={()=>setFilter('')}>{en?'No matches · Clear search':'没有匹配的作品 · 清空搜索'}</button>}
 {groups.map(g=>{const ids=g.items.filter(i=>found.includes(i));return ids.length>0&&<section key={g.name}><h3>{en?g.en:g.name}　{ids.length}</h3>{ids.map(i=>
 <button className="index-row" key={i} onMouseEnter={()=>focus(i)} onFocus={()=>focus(i)} onClick={()=>open(i)}><small>{number(i)}</small><img src={works[i].cover} alt="" loading="lazy"/><span>{title(lib,i)}</span><small>{works[i].year!=='—'?works[i].year:''}</small>↗</button>)}</section>})}
 </div>{!compact&&show!==undefined&&<button className="index-preview" onClick={()=>open(show)}><img src={imageFor(show,works[show])} alt={title(lib,show)}/><p>{notes[show][+en]}</p></button>}</div>
}
const bio=[
 ['2025 —','兰州大学','Lanzhou University'],
 ['2025–26','兰州大学 × 釜山大学 · 古建筑数字复原，模型训练与交互场景开发','Lanzhou University × Pusan National University · Digital reconstruction, model training and interactive scenes'],
 ['2025–26','兰山数字孪生 · 测绘、建模与交互环境','Lanshan digital twin · Surveying, modelling and interactive environments'],
 ['2023','百度校园元宇宙 · Unity 交互设计','Baidu campus metaverse · Unity interaction design'],
 ['2022','新疆库尔勒民俗文化博物馆 · 主案设计','Korla Folk Culture Museum · Lead designer'],
 ['2021','北京冬奥会开幕式 · 参与中国纹样设计与视觉融合','Beijing Winter Olympics opening ceremony · Pattern design and visual integration']
];
function About({en}:{en:boolean}){
 return <div className="folio-about"><div><h2>张雨琦<br/>Yuqi Zhang</h2><p>{en?'I work with installations, textiles and books. I am interested in what a body remembers, and how a stitch, a keystroke or a change in light can make that memory tangible.':'我用装置、织物与书籍记录身体的记忆。一针刺绣、一次落键、一段光的变化，能让哪些难以说出的经验被看见、被触摸？'}</p>
 <a className="folio-link" href="mailto:zhangyuqi2025@lzu.edu.cn">zhangyuqi2025@lzu.edu.cn ↗</a><br/><a className="folio-link" href="/castaway/cv.png" download="Yuqi-Zhang-CV.png">{en?'Download CV (中文)':'下载简历'} ↓</a></div>
 <section><h3>{en?'Selected experience':'学习与实践'}</h3>{bio.map(([y,cn,us])=><p key={cn}><small>{y}</small>{en?us:cn}</p>)}<h3>{en?'Selected awards':'部分获奖'}</h3><p>{en?'CADA International Conceptual Art & Design Award · Bronze':'CADA 国际概念艺术设计奖 · 铜奖'}<br/>{en?'Milan Design Week · Second Prize':'米兰设计周 · 二等奖'}<br/>{en?'Hong Kong Emerging Design Awards · Silver':'香港新锐设计奖 · 银奖'}</p></section></div>
}
export function Room({lib,room,filter,setFilter}:{lib:Library;room:string;filter:string;setFilter:(q:string)=>void}){
 const {works,en,open}=lib;
 const research=room==='research';
 const list=research?[3,13,14]:features;
 return <section className="folio-room">
 <div className="room-title"><h1>{rooms.find(a=>a[0]===room)?.[en?2:1]}</h1><small>{research?'RESEARCH NOTES':room==='play'?'WEB STUDIES':room==='about'?'PROFILE':room==='selected'?'06 / 18':'01 — 18'}</small></div>
 {room==='about'?<About en={en}/>:room==='play'?<Play lib={lib}/>:room==='index'?<Listing {...{lib,filter,setFilter}}/>:
 <div className="folio-grid">{list.map((i,k)=><article key={i}><button onClick={()=>open(i)}>
 <div className="folio-frame"><img data-art={i} src={imageFor(i,works[i])} alt="" loading={k<3?'eager':'lazy'} decoding="async"/></div>
 <div className="folio-meta">{number(k)}　/　{category(i,en)}</div><h2>{title(lib,i)} ↗</h2>
 <p>{research?(en?english[i]:works[i].desc):notes[i][+en]}</p></button>
 {research&&<a className="folio-link" href={i===3?'/stitching/booklet.pdf':i===13?'/experiments/experiment.mp4':'/rippleglow/stitching-affective-light.pdf'} target="_blank" rel="noreferrer">{(en?['Project book · PDF','Prototype video','Research manuscript · PDF']:['共创项目册 · PDF','原型实验录像','研究稿 · PDF'])[k]} ↗</a>}</article>)}</div>}
 </section>
}

const tests=[4,12,14,1,5,8,16,17];
const prompts=[
 ['声音驱动的磁流体模拟，可选静音测试。','A sound-driven ferrofluid simulation with a silent test option.'],
 ['留下一行想被记住的话。文字只留在此页。','Type a line to remember. It stays on this page.'],
 ['滑动切换刺绣的光色记录。','Slide between photographed light states.'],
 ['在水面滑动，改变波纹的中心。','Move across the water to shift the ripples.'],
 ['调整人数，观察热量如何改变城市轮廓。','Adjust the crowd to see a skyline soften with heat.'],
 ['调整模拟心率，观察纹样的频率。','Change the simulated pulse to set the rhythm.'],
 ['沿着一年的顺序切换字形。','Follow the type series through the solar year.'],
 ['从任意一本封面开始翻阅。','Choose a cover and turn its pages.']
];
function Play({lib}:{lib:Library}){
 const {en,open,works}=lib;
 const {demo:k,setDemo:set}=lib;const [value,adjust]=useState(0),[line,type]=useState(''),[point,move]=useState([300,190]);
 const id=tests[k],max=k===2?9:k===6?23:100;
 return <div className="playground"><div className="play-menu">{tests.map((i,n)=><button key={i} aria-pressed={n===k} onClick={()=>{set(n);adjust(0)}}>{number(n)}　{title(lib,i)}</button>)}</div>
 <div className="play-work"><div className={'play-stage study-'+k}>
 {k===0||k===7?<><img src={imageFor(id,works[id])} alt=""/>{k===0?<a href="/prediction/Prediction-4x4.html" target="_blank" rel="noreferrer">{en?'Launch 4 × 4':'进入 4 × 4 体验'} ↗</a>:<button onClick={()=>open(17)}>{en?'Open books':'翻阅套书'} ↗</button>}</>:
 k===1?<label className="type-study">THE LAST LINE　/　01<input value={line} onChange={e=>type(e.target.value)} maxLength={32} placeholder={en?'Type here…':'在这里打字…'} /></label>:
 k===2?<img src={'/rippleglow/state-'+number(value)+'.jpg'} alt={'RippleGlow '+number(value)}/>:
 k===6?<img src={solar[value].src} alt={solar[value].title}/>:
 <svg viewBox="0 0 600 380" onPointerMove={e=>{if(k!==3)return;const svg=e.currentTarget,mat=svg.getScreenCTM();if(mat){const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(mat.inverse());move([p.x,p.y])}}}>
 {k===3?Array.from({length:28},(_,i)=><ellipse key={i} cx={point[0]} cy={point[1]} rx={8+i*i*1.5} ry={5+i*i} fill="none" stroke="currentColor" opacity={.95-i*.026}/>):
 k===4?Array.from({length:30},(_,i)=>{const h=(85+Math.sin(i*29)*56+(i%6)*22)*(1-value/110);return <rect key={i} x={35+i*17.5-value*.03} y={320-h} width={15+value*.06} height={h} rx={value*.13} fill={'hsl('+(45-value*.4)+' 90% '+(60+i%4*6)+'%)'}/>}) :
 <g className="pulse-flower" style={{animationDuration:60/(50+value)+'s'}}>{Array.from({length:18+Math.floor(value/5)},(_,i)=><ellipse key={i} cx="300" cy="127" rx={22+value*.52} ry="101" fill="none" stroke="currentColor" transform={'rotate('+i*360/(18+Math.floor(value/5))+' 300 190)'}/>)}</g>}
 </svg>}
 </div>
 <p>{[1,3,4,5].includes(k)&&(en?'Web interpretation · ':'网页模拟 · ')}{prompts[k][+en]}</p>
 {[2,4,5,6].includes(k)&&<label className="study-range"><input aria-label={prompts[k][+en]} type="range" min={0} max={max} value={value} onChange={e=>adjust(+e.target.value)}/><output>{k===2?number(value)+' / 10':k===6?solar[value].title:k===5?value+50+' BPM':value+(en?' people':' 人')}</output></label>}
 <button className="folio-link" onClick={()=>open(id)}>{en?'Project archive':'作品档案'} ↗</button></div></div>
}
const tabs:Record<string,string>={return:'Back',reset:'Reset',flip:'Select a cover to open a book',help:'Click, swipe or use arrow keys to turn pages. Double-click to zoom.',intro:'Overview',exhibition:'Exhibition',photos:'Images',poster:'Poster',booklet:'Booklet',video:'Video',installation:'Installation',research:'Research',materials:'Materials',cv:'CV',boards:'Boards',process:'Process',artefact:'Reflection',live:'Live demo',flow:'Interaction',making:'Making',experience:'Experience',concept:'Concept',publication:'Publication',pneumatic:'Pneumatics',embroidery:'Embroidery',states:'Light studies',board:'Board',archive:'Archive',cards:'Cards',book:'Booklet',spring:'Spring',summer:'Summer',autumn:'Autumn',winter:'Winter',stack:'Covers',main:'Main book',grey:'Supplement',square:'Drawings',display:'Book views'};
export function Label({id,text}:{id:string;text:string}){return <>{useContext(Language)?tabs[id]||text:text}</>}
export function EnglishIntro({id,name}:{id:number;name:string}){
 if(!useContext(Language))return null;
 return <div className="english-intro" lang="en"><h2>{name}</h2><p>{notes[id][1]}</p><p>{english[id]}</p><small>Original project documentation in Chinese below ↓</small></div>
}
export function ProjectNav({id,lib,back}:{id:number;lib:Library;back:()=>void}){
 const {en,open,toggle}=lib;
 const [copied,copy]=useState(false);
 useEffect(()=>{if(!copied)return;const t=setTimeout(()=>copy(false),1800);return()=>clearTimeout(t)},[copied]);
 const seq=order.indexOf(id),related=group(id).items.find(n=>n!==id)!;
 return <nav className="project-nav" aria-label={en?'Project navigation':'项目导航'}>
 <button onClick={back}>← {en?'Back':'返回'}</button>
 <button onClick={()=>open(order[(seq+order.length-1)%order.length])}>{en?'Prev':'上一件'}</button>
 <button onClick={()=>open(order[(seq+1)%order.length])}>{en?'Next':'下一件'}</button>
 <button onClick={()=>open(related)}>{en?'Related':'相关'} · {title(lib,related)} ↗</button>
 <button onClick={async()=>{try{await navigator.clipboard.writeText(location.href);copy(true)}catch{window.prompt(en?'Copy link':'复制链接',location.href)}}}>{copied?(en?'Copied':'已复制'):(en?'Share':'分享')}</button>
 <button onClick={toggle}>{en?'中文':'EN'}</button></nav>
}
