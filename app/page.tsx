"use client";
import {ReadingMotion,MaterialMotion,ProjectStudy,openWithMotion,returnWithMotion,useReducedMotion} from "./portfolio-motion";
import ViewingTools from "./viewing-tools";
import BackgroundMusic from "./background-music";
import {Tabs,TabsList,TabsTrigger,TabsContent} from "@/components/ui/tabs";
import bookPages from "./book-pages.json";
import taoAssets from "./tao-assets.json";
import aquaAssets from "./aqua-assets.json";
import aquaBookPages from "./aqua-book-pages.json";
import castawayPages from "./castaway-book-pages.json";
import stitchingPages from "./stitching-book-pages.json";
import predictionAssets from "./prediction-assets.json";
import duneAssets from "./dune-assets.json";
import catAssets from "./cat-assets.json";
import solarAssets from "./solar-assets.json";
import moonlinkAssets from "./moonlink-assets.json";
import rippleglowAssets from "./rippleglow-assets.json";
import experimentAssets from "./experiment-assets.json";
import lastlineAssets from "./lastline-assets.json";
import lastlinePages from "./lastline-book-pages.json";
import winterAssets from "./winter-assets.json";
import signAssets from "./sign-assets.json";
import loneAssets from "./lone-assets.json";
import decodeAssets from "./decode-assets.json";
import spiralAssets from "./spiral-assets.json";
import intergrowthAssets from "./intergrowth-assets.json";
import {useState,useEffect,useRef,type ReactNode,type PointerEvent} from 'react';
const projects=[
{name:'秩序之外',en:'OUT OF ORDER',type:'视觉识别',year:'2026',color:'#e8fc49',word:'Oo',desc:'从规则的边缘开始。以网格、字体与色彩之间的错位，探索一个可以不断生长的视觉识别系统。'},
{name:'日常切片',en:'EVERYDAY FRAGMENTS',type:'编辑设计',year:'2026',color:'#c8d4fb',word:'日',desc:'把被忽略的日常重新编排：一段文字、一处折痕、一张纸，组成关于时间的阅读实验。'},
{name:'流动的边界',en:'FLUID BOUNDARIES',type:'动态实验',year:'2025',color:'#f5ad91',word:'↗',desc:'边界并非固定的线。通过图形的位移与重组，观察秩序如何在运动中发生变化。'},
{name:'未完成的对话',en:'OPEN CONVERSATION',type:'海报设计',year:'2025',color:'#e8fc49',word:'“',desc:'以开放的版面容纳未完成的句子，让观看本身成为对话的一部分。'},
{name:'软性结构',en:'SOFT STRUCTURE',type:'视觉实验',year:'2025',color:'#d8d5ec',word:'S',desc:'在严谨的系统中寻找柔软的空间，通过纸张、透明材料与叠层关系构建视觉结构。'},
{name:'城市采样',en:'CITY SAMPLES',type:'编辑设计',year:'2024',color:'#aecbbc',word:'街',desc:'收集街道上的符号、节奏与间隙，将城市碎片重新组合成一份私人观察档案。'},
{name:'另一种可能',en:'ANOTHER POSSIBILITY',type:'跨媒介',year:'2024',color:'#f0c5d4',word:'?',desc:'一次没有标准答案的形式练习，将相同的视觉线索放进不同媒介，寻找意料之外的连接。'},
{name:'进行时',en:'WORK IN PROGRESS',type:'自由创作',year:'2024',color:'#c8d4fb',word:'*',desc:'尚未被归类的尝试与片段。保存过程中的直觉，也为下一次创作保留入口。'}];
function Paper({id,title,children,className='',x,y,reset,raise}:{id:string,title:string,children:ReactNode,className?:string,x:number,y:number,reset:number,raise:()=>number}){
 const [pos,setPos]=useState({x,y}),[z,setZ]=useState(1),[size,setSize]=useState(1);
 const [handling,setHandling]=useState<"move"|"resize"|null>(null);
 const gesture=useRef<{mode:'move'|'resize';px:number;py:number;x:number;y:number;size:number;zoom:number;width:number;height:number;corner:string}|null>(null);
 useEffect(()=>{setPos({x,y});setZ(1);setSize(1);setHandling(null);gesture.current=null},[reset,x,y]);
 function begin(e:PointerEvent<HTMLElement>,mode:'move'|'resize',corner='se'){
  if(e.button!==0)return;e.preventDefault();e.stopPropagation();setZ(raise());setHandling(mode);
  const card=e.currentTarget.closest('article')!;
  gesture.current={mode,px:e.clientX,py:e.clientY,x:pos.x,y:pos.y,size,zoom:parseFloat(getComputedStyle(document.querySelector('main')!).zoom)||1,width:card.clientWidth,height:card.clientHeight,corner};
  e.currentTarget.setPointerCapture(e.pointerId);
 }
 function move(e:PointerEvent<HTMLElement>){
  const a=gesture.current;if(!a)return;
  const dx=(e.clientX-a.px)/a.zoom,dy=(e.clientY-a.py)/a.zoom;
  if(a.mode==='move'){setPos({x:Math.max(0,a.x+dx),y:Math.max(0,a.y+dy)});return}
  const west=a.corner.includes('w'),north=a.corner.includes('n');
  const delta=((west?-dx:dx)*a.width+(north?-dy:dy)*a.height)/(a.width*a.width+a.height*a.height);
  let next=Math.max(.15,Math.min(4,a.size+delta));
  if(west)next=Math.min(next,a.size+a.x/a.width);if(north)next=Math.min(next,a.size+a.y/a.height);
  setSize(next);setPos({x:west?a.x+(a.size-next)*a.width:a.x,y:north?a.y+(a.size-next)*a.height:a.y});
 }
 function stop(){gesture.current=null;setHandling(null)}
 return <article id={`paper-${id}`} data-handling={handling||undefined} className={'paper direct-paper '+className} style={{left:pos.x,top:pos.y,zIndex:z,transform:`scale(${size})`,transformOrigin:'top left',rotate:handling==='move'?'-.65deg':'0deg'}}
 onPointerDown={e=>{setZ(raise());if((e.target as Element).tagName==='IMG')begin(e,'move')}} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}
 onDragStart={e=>e.preventDefault()} onClickCapture={e=>{if((e.target as Element).tagName==='IMG'){e.preventDefault();e.stopPropagation()}}}>
 <div className="dragbar" role="button" tabIndex={0} aria-label={`拖动${title}，也可使用方向键移动`} onPointerDown={e=>begin(e,'move')} onKeyDown={e=>{const d:Record<string,number[]>={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]};if(d[e.key]){e.preventDefault();setZ(raise());setPos(p=>({x:Math.max(0,p.x+d[e.key][0]),y:Math.max(0,p.y+d[e.key][1])}))}}}><span>{id} / {title}</span><span aria-hidden="true">⠿</span></div>
 {children}
 <div className="paper-size-controls"><span>拖动图片移动 · 拖动四角缩放</span><button aria-label={`缩小${title}`} onClick={()=>setSize(s=>Math.max(.15,s-.1))}>−</button><button aria-label={`恢复${title}大小`} onClick={()=>setSize(1)}>{Math.round(size*100)}%</button><button aria-label={`放大${title}`} onClick={()=>setSize(s=>Math.min(4,s+.1))}>＋</button></div>
 {(['nw','ne','sw','se'] as const).map(c=><button key={c} className={`paper-corner corner-${c}`} aria-label={`拖拽${c}角调整${title}大小`} onPointerDown={e=>begin(e,'resize',c)} onKeyDown={e=>{if(e.key==='ArrowUp'||e.key==='ArrowRight'){e.preventDefault();setSize(s=>Math.min(4,s+.1))}if(e.key==='ArrowDown'||e.key==='ArrowLeft'){e.preventDefault();setSize(s=>Math.max(.15,s-.1))}}}/>)}
 </article>
}

const archiveTitles=['洮砚','境水','漂流者','织隐','预言','沙丘','共生','螺旋','解码','独行','手语','冬奥会开幕式','最后一行','论文实验','RippleGlow','月链','二十四节气','猫的另一种形状','从黄河到白塔'];
const archiveGroups=[
 {name:'交互装置',items:[1,4,5,8,10,12]},
 {name:'展览空间',items:[2,6,18]},
 {name:'数字体验',items:[7,9,15]},
 {name:'视觉设计',items:[0,11,16,17]},
 {name:'材料研究',items:[3,13,14]},
];
// Display order is separate from stable work IDs and detail URLs.
const files:[number|string,string,number,number][]=[];
// Stagger the tabs across three lanes while keeping each category together.
const tabPositions:[number,number][]=[
 [300,151],[540,191],[790,231],[530,278],[790,322],[270,367],[540,411],
 [790,465],[530,512],[270,554],
 [530,610],[790,652],[530,698],
 [270,752],[530,790],[790,834],
 [530,886],[270,934],[790,978],[530,1024],[790,1060],
];
tabPositions.splice(16,0,[270,860]);
tabPositions.splice(17,0,[540,878]);
tabPositions.splice(10,0,[790,582]);
for(const position of tabPositions)position[1]=151+(position[1]-151)*0.96;
for(const group of archiveGroups){
 files.push([group.name,group.name,...tabPositions[files.length]]);
 for(const index of group.items)files.push([94+index,archiveTitles[index],...tabPositions[files.length]]);
}
const works=archiveTitles.map((name,i)=>({...projects[i%projects.length],name,en:name.toUpperCase(),fileNumber:94+i,word:name.charAt(0),cover:'/preview-cover-0.jpg',real:false}));
Object.assign(works[0],{name:'洮砚',en:'ONE INKSTONE, ONE LANDSCAPE',type:'品牌设计 / 丝网印刷',year:'—',desc:'以洮砚文化为主题的丝网印刷品牌设计。将书法笔意与水纹转化为视觉语言，延展到杯套、手提袋、包装盒与纸品，并通过主视觉海报、小册子和展览现场呈现。',cover:'/preview-cover-1.jpg',real:true});
Object.assign(works[1],{name:'境水 AquaMirror',en:'AQUAMIRROR',type:'交互影像 / 装置设计',year:'—',desc:'《境水 AquaMirror》是一件以敦煌藻井与水波为视觉线索的交互影像装置。项目探索将多人呼吸与生理状态转译为生成式光影，通过水面、投影和空间中的共同观看，呈现个体与群体之间的联系。',cover:'/preview-cover-2.jpg',real:true});
Object.assign(works[2],{name:'漂流者 The Castaway',en:'THE CASTAWAY',type:'展览策划 / 交互装置',year:'2026',desc:'《漂流者 The Castaway》是一项结合漂流仪式、实时影像、交互装置与个人记忆的场域特定展览方案。项目设想通过九个透明容器与黄河支流建立联系，以影像、声音和漂流轨迹探索河流的不可见性、不可预测性与生态记忆。',cover:'/preview-cover-3.jpg',real:true});
Object.assign(works[3],{name:'织隐',en:'STITCHING THE INVISIBLE',type:'参与式设计 / 数据刺绣',year:'2026',desc:'《织隐 Stitching the Invisible》探索以刺绣记录身体经验的设计方法。通过色彩、针脚密度与花卉纹样，将劳动、疼痛与个人记忆转化为可以触摸和讲述的实体数据，并以绣迹 XiuTrace 交互系统连接刺绣、身体可视化与口述故事。',cover:'/preview-cover-4.jpg',real:true});
Object.assign(works[4],{name:'预言 Prediction',en:'PREDICTION',type:'交互影像 / 装置艺术',year:'2024',desc:'《预言 Prediction》结合交互影像、铁磁流体与热敏打印，探索语言、人工智能与物质形态之间的关系。作品以脑电信号、生成式回应和电磁控制为线索，将抽象信息转化为流体形态、投影与纸面符号，构建一种关于未来语言的装置体验。',cover:'/preview-cover-5.jpg',real:true});
Object.assign(works[5],{name:'沙丘 Dune',en:'DUNE',type:'交互装置 / 环境议题',year:'—',desc:'《沙丘 Dune》以城市热岛与人与自然的关系为线索，将观众数量转化为装置中的热量变化。摄像头检测到的人脸数量经由 Arduino 控制继电器与加热灯，使金属城市模型逐渐融化，以物质形态的变化呈现人口、城市发展与环境之间的联系。',cover:'/preview-cover-6.jpg',real:true});
Object.assign(works[6],{name:'共生 Intergrowth',en:'INTERGROWTH',type:'展馆设计 / 交互装置',year:'—',desc:'《共生 Intergrowth》以“天人合一”为概念，探索人与植物、空间及生态循环之间的关系。展馆方案将植物、肥料、阳光与集雨四组装置和餐厅相连，通过观众参与、水与养分的循环以及生长影像，呈现相互依存的生命系统。',cover:'/preview-cover-7.jpg',real:true});
Object.assign(works[7],{name:'螺旋',en:'SPIRAL',type:'虚拟空间 / 交互设计',year:'—',desc:'《螺旋》以“沉默的螺旋”为概念起点，探索群体意见、话语权与虚拟空间之间的关系。方案将不同立场转译为数字形态，并设想通过可穿戴设备的位置映射，让用户的靠近、聚集与分离改变虚拟空间中的图像关系。',cover:'/preview-cover-8.jpg',real:true});
Object.assign(works[8],{name:'解码',en:'DECODE',type:'交互装置 / 数据可视化',year:'—',desc:'《解码》是一项结合生理信号、曼陀罗图像与音乐交互的艺术装置设计。作品以心跳等数据为创作线索，探索将身体节奏转译为图形、可视化页面与纸带乐谱，为自我观察和情绪表达提供感官体验。',cover:'/preview-cover-9.jpg',real:true});
Object.assign(works[9],{name:'独行',en:'LONE',type:'代际设计 / 游戏设计',year:'—',desc:'《独行》是一项关注独居、孤独与代际沟通的游戏及可穿戴设计方案。作品将孤独经验转化为循环的楼梯、无法打开的门与不断变化的空间，设想通过易于参与的游戏交互连接不同年龄的玩家，唤起对独居人群的关注。',cover:'/preview-cover-10.jpg',real:true});
Object.assign(works[10],{name:'手语',en:'SIGN LANGUAGE',type:'交互装置 / 非语言沟通',year:'—',desc:'《手语》是一件围绕手势、书写与非语言沟通展开的交互装置作品。设计结合机械臂、毛笔与手势交互，将身体动作与书写动作相联系，探索声音之外的表达方式，并邀请观众关注不同人群的沟通体验。',cover:'/preview-cover-11.jpg',real:true});
Object.assign(works[11],{name:'冬奥会开幕式美术设计',en:'WINTER OLYMPICS',type:'实践项目 / 美术设计',year:'—',desc:'北京冬奥会开幕式美术设计参与项目。作为项目参与者之一，参与中国纹样的设计与视觉融合，探索传统花卉纹样在舞台影像中的呈现。作品档案收录纹样线稿、舞台全景与局部效果图。',cover:'/preview-cover-12.jpg',real:true});
Object.assign(works[12],{name:'最后一行',en:'THE LAST LINE',type:'互动机械装置 / 参与式艺术',year:'2026',desc:'《最后一行》源于艺术家为祖父办理死亡证明的经历。观众坐在覆着白布的桌前，用机械打字机为尚未发生的死亡填写一份证明。每一次落键，都将仍然活着的身体暂时转化为姓名、日期与死因等可以被归档的字段。作品通过机械书写、纸张堆叠与观众参与，追问：我们看见的是一个人，还是一组信息？',cover:'/lastline/cover-thumb.jpg',real:true});
Object.assign(works[13],{name:'论文实验',en:'MATERIAL EXPERIMENTS',type:'研究实践 / 材料与交互实验',year:'—',desc:'论文研究过程中的材料与交互实验记录，收录气动结构原型、气泵与控制电路搭建，以及发光刺绣样本。通过照片与视频呈现不同原型的形态、制作细节和发光状态，为后续研究保留过程档案。',cover:'/experiments/cover.jpg',real:true});
Object.assign(works[14],{name:'RippleGlow',en:'RIPPLEGLOW',type:'发光刺绣 / 情感表达 / 设计研究',year:'2026',desc:'RippleGlow 将金鱼刺绣与可编程发光线结合，探索个人情感如何通过材料、光色与节奏被表达。金鱼作为持续存在的自我隐喻，周围的线性海洋则随光的变化形成不同氛围。作品将稳定的手工纹理与短暂的光场并置，为感受保留个人解释与重新定义的空间。',cover:'/rippleglow/cover.jpg',real:true});
Object.assign(works[15],{name:'月链 MOON-LINK',en:'MOON-LINK',type:'机器人设计 / 月球探索概念',year:'2025',desc:'月链是一项面向月球洞穴探索与采样的仿生可变形链式机器人设计。方案通过关节角度控制，在卷曲滚动与伸展收缩之间切换，以适应开阔地形和狭窄空间；分布于关节的传感模块贴近地面，支持近距离感知与原位采样。项目以 Arduino 实现基础结构运动，并通过展板、档案、卡片与小册子呈现设计构想。',cover:'/moonlink/cover.jpg',real:true});
Object.assign(works[16],{name:'二十四节气',en:'TWENTY-FOUR SOLAR TERMS',type:'字体设计 / 视觉实验',year:'—',desc:'以二十四节气为线索的字体设计系列。字形以流动的轮廓、叠色与柔和光晕呈现四时变化：从春日的浅绿与粉色，经过夏日的明亮色彩、秋日的暖橙，转入冬日的冷蓝。24 组字形按节气顺序展开，并延伸为单组展示、对开版式、横向档案与年度图谱。',cover:'/solar-terms/26.png',real:true});
Object.assign(works[17],{name:'猫的另一种形状',en:'CAT / ANOTHER FORM',type:'书籍设计 / 图像与符号研究',year:'2026',desc:'《猫的另一种形状》是一组围绕猫展开的书籍设计，从图像观察出发，经由单纯手绘、图形异构与材料制作，探索同一主体在不同媒介中的视觉转化。主书册组织观察与创作的叙事，灰色附册呈现重复、放大与重组实验，方形册收录手绘图像。',cover:'/cat-book/main-1.jpg',real:true});
Object.assign(works[18],{name:'从黄河到白塔',en:'FROM THE YELLOW RIVER TO THE WHITE PAGODA',type:'景观设计 / GIS 综合分析',year:'—',desc:'以兰州中山桥与白塔山之间的步行路线为线索，从黄河岸边的历史渡口出发，经过桥头展亭、滨水平台和山间庭院，在白塔下回望城市。',cover:'/lanzhou/cover.jpg',real:true});
function outline(x:number,y:number,left:number,right:number,bottom:number){return `M ${left+14} ${y+48} H ${x-20} Q ${x-9} ${y+48} ${x-4} ${y+34} L ${x+8} ${y+8} Q ${x+12} ${y} ${x+25} ${y} H ${x+188} Q ${x+201} ${y} ${x+207} ${y+13} L ${x+218} ${y+39} Q ${x+223} ${y+48} ${x+235} ${y+48} H ${right-14} Q ${right} ${y+48} ${right} ${y+64} L ${right+5} ${bottom} H ${left-5} L ${left} ${y+64} Q ${left} ${y+48} ${left+14} ${y+48} Z`}
export default function Home(){
 const backAction=useRef<()=>void>(()=>{});
 const categoryMotionUntil=useRef(0);
 const categoryHoverLocked=useRef(false);
 const [groupOpen,setGroupOpen]=useState<string|null>(null),[returning,setReturning]=useState<number|null>(null);
 const [selected,setSelected]=useState<number|null>(null),[hover,setHover]=useState<number|null>(null),[reset,setReset]=useState(0),[width,setWidth]=useState(1400);const z=useRef(5);const mobile=width<760;
 useEffect(()=>{const resize=()=>setWidth(window.innerWidth);resize();window.addEventListener('resize',resize);const hash=()=>{const m=location.hash.match(/^#work-(\d+)$/);setSelected(m&&+m[1]<works.length?+m[1]:null)};hash();window.addEventListener('hashchange',hash);const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){backAction.current()}};document.addEventListener('keydown',key);return()=>{window.removeEventListener('resize',resize);window.removeEventListener('hashchange',hash);document.removeEventListener('keydown',key)}},[]);
 const reducedMotion=useReducedMotion();const arrived=useRef(false);const [arriving,setArriving]=useState(false);
 useEffect(()=>{if(selected!==null||arrived.current||reducedMotion)return;arrived.current=true;setArriving(true);const timer=setTimeout(()=>setArriving(false),1500);return()=>{clearTimeout(timer);setArriving(false)}},[selected,reducedMotion]);
 const p=selected===null?null:works[selected];
 const preview=hover===null?null:works[hover];
 function open(i:number){openWithMotion(i,works[i].cover,()=>{location.hash=`work-${i}`;setSelected(i);setHover(null);setReturning(null);setReset(v=>v+1);window.scrollTo(0,0)})}
 function back(){
  if(selected===null){setGroupOpen(null);setHover(null);return}
  const index=selected;
  returnWithMotion(index,()=>{location.hash='';setSelected(null);setHover(null);setReturning(index);window.scrollTo(0,0)},()=>setReturning(current=>current===index?null:current));
 }
 backAction.current=back;
 function toggleGroup(name:string){categoryHoverLocked.current=true;categoryMotionUntil.current=performance.now()+850;setHover(null);setGroupOpen(current=>current===name?null:name)}
 function resumeCategoryHover(e:React.PointerEvent<SVGSVGElement>){
  if(!categoryHoverLocked.current||performance.now()<categoryMotionUntil.current||!(e.movementX||e.movementY))return;
  categoryHoverLocked.current=false;
  const file=(e.target as Element).closest('.archive-file');
  const index=file?works.findIndex(work=>String(work.fileNumber)===file.getAttribute('data-file-number')):-1;
  if(index>=0)setHover(index);
 }
 const rowGroups=files.map(row=>typeof row[0]==='string'?row[0]:archiveGroups.find(g=>g.items.some(index=>works[index].fileNumber===row[0]))!.name);
 const weights:number[]=files.map((_,i)=>i===0?0:rowGroups[i]===groupOpen?2.2:1);
 const step=(files[files.length-1][3]-files[0][3])/weights.reduce((sum,w)=>sum+w,0);
 let cursor=files[0][3];
 const focusedY=files.map((row,i)=>{cursor+=weights[i]*step;return groupOpen?cursor:row[3]});
 return <><ReadingMotion project={selected}/><MaterialMotion project={selected}/><ViewingTools/><BackgroundMusic/><main className={p?'project-view':'archive-view'}>{!p?<>
 <header className="thin-nav"><a href="#">GG</a><span>theme</span><span>↗↗</span><span>keywords</span><span>↗↗</span><span>［作品档案］</span><span>2024—2026</span><button onClick={()=>open(18)} aria-label="打开最新作品从黄河到白塔">最新作品：从黄河到白塔 ↗</button></header>
 <div className="research-layout"><section className="research-main"><div className="desk-labels"><span>ARCHIVE / {works.length} FILES</span><span>INDEX</span><span>MATERIALS</span></div><div className="archive-surface" data-open-category={groupOpen||undefined}><div className="column-lines"/>
 <svg id="archive-folders" className={`archive-svg${arriving?" archive-arriving":""}`} viewBox="0 0 1290 1283" aria-label="作品文件柜，悬停展开预览，点击打开作品" onPointerMove={resumeCategoryHover} onMouseLeave={()=>{setHover(null);categoryHoverLocked.current=false}}>
 <path d="M214 218 L140 1097 H1150 L1078 218Z" fill="#f5f5f5" stroke="#393939" strokeWidth="2"/>
 {files.map((row,i)=>({row,i})).sort((a,b)=>Number(a.row[0]===(returning!==null?works[returning].fileNumber:preview?.fileNumber))-Number(b.row[0]===(returning!==null?works[returning].fileNumber:preview?.fileNumber))).map(({row,i})=>{
 const [n,label,x,y]=row;
 const left=214-(y-151)*.079,right=1078+(y-151)*.079;
 const marker=typeof n==='string';
 const index=works.findIndex(w=>w.fileNumber===n);
 const expanded=!marker&&index===hover;
 const groupShift=focusedY[i]-y;
 const inGroup=groupOpen===rowGroups[i];
 const lift=expanded?Math.min(340,focusedY[i]-65):0;
 const top=y-lift;
 const bottom=(expanded?Math.min(1085,Math.max(focusedY[i]+60,focusedY[i]-lift+405)):1095)-groupShift;
 const activeRow=hover===null?-1:files.findIndex(row=>row[0]===works[hover].fileNumber);
 const neighbor=activeRow>=0&&!expanded&&Math.abs(i-activeRow)<=2;
 const shift=neighbor?(x<files[activeRow][2]?-10:10):0;
 const fan=inGroup&&!marker?(x<400?-14:x>700?14:0):0;
 return <g key={i} style={{transform:`translate(${shift+fan}px,${groupShift+(neighbor?3:0)}px)`,transitionDelay:groupOpen?`${(inGroup?i-files.findIndex(row=>row[0]===groupOpen):0)*24}ms`:'0ms'}} className={`${marker?'divider-file':expanded?'archive-file expanded-file':'archive-file'}${groupOpen&&!inGroup?' category-receded':''}${returning===index?' returning-file':''}`} data-file-number={n} data-category={rowGroups[i]} data-expanded={expanded} role="button" tabIndex={0} aria-label={marker?`${inGroup?'收拢':'展开'}${label}类别`:`打开 ${label}`} aria-expanded={marker?inGroup:undefined} onMouseEnter={()=>{if(!marker&&!categoryHoverLocked.current&&performance.now()>categoryMotionUntil.current)setHover(index)}} onMouseLeave={()=>{if(expanded)setHover(null)}} onFocus={()=>{if(!marker)setHover(index)}} onBlur={()=>setHover(null)} onClick={()=>{if(marker)toggleGroup(label);else open(index)}} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(marker)toggleGroup(label);else open(index)}}}>
 <g className="file-enter" style={{animationDelay:`${i*32}ms`}}><g className="file-sheet" style={expanded?{'--pull-distance':`${lift}px`} as React.CSSProperties:undefined}>
 <path d={outline(x,top,left,right,bottom)} fill="#f5f5f5" stroke="#393939" strokeWidth="2"/>
 {marker&&<path d={`M ${x-15} ${top+45} L ${x+1} ${top+10} Q ${x+5} ${top} ${x+20} ${top} H ${x+169} Q ${x+185} ${top} ${x+191} ${top+15} L ${x+205} ${top+45}Z`} fill="#000"/>}
 <text className="archive-tab-title" x={x+(marker?95:108)} y={top+31} textAnchor="middle" fill={marker?'white':'#111'} style={{fontSize:24}}>{label}</text>
 {returning===index&&<image className="archive-return-cover" href={works[index].cover} x={x+45} y={top+40} width="130" height="95" preserveAspectRatio="xMidYMid meet"/>}
 {expanded&&<g className="file-preview"><text x={left+28} y={top+90}>{label} — {works[index].year}</text><text className="preview-details" x={left+28} y={top+120}>details ↗</text><image href={works[index].cover} x={left+115} y={top+140} width={right-left-160} height={bottom-top-160} preserveAspectRatio="xMidYMid meet"/></g>}
 </g>
 </g></g>})}
 <path d="M58 1095 H1232 L1236 1115 H55 Z" fill="#f5f5f5" stroke="#393939" strokeWidth="2"/>
 <path d="M55 1115 H1236 L1198 1220 M55 1115 L92 1213" fill="#f5f5f5" stroke="#393939" strokeWidth="2"/>
 <path d="M540 1158 H749 Q762 1158 758 1170 L749 1196 Q747 1202 735 1202 H551 Q542 1202 540 1193 L532 1169 Q527 1158 540 1158Z" fill="#ffff8a" stroke="#393939" strokeWidth="2"/>
 <text className="drawer-label" x="645" y="1189" textAnchor="middle">my secret files</text>
 </svg><p className="archive-caption">作品档案 · 点击黑色标签展开类别 / 悬停预览</p>{groupOpen&&<button className="archive-close-category" onClick={()=>setGroupOpen(null)}>收拢 {groupOpen} ×</button>}</div></section>
 <aside className="research-sidebar"><div className="vertical-year">2024—2026</div><section className="archive-category" aria-label="最新作品"><h2>最新收录</h2><button className="real-project-entry" onClick={()=>open(18)}><img src={works[18].cover} alt="从黄河到白塔"/><span><b>从黄河到白塔</b><br/>景观设计<br/>打开作品档案 ↗</span></button></section>{archiveGroups.map(group=><section className="archive-category" key={group.name} aria-label={group.name}><h2><button className="archive-category-toggle" onClick={()=>toggleGroup(group.name)} aria-expanded={groupOpen===group.name} aria-controls="archive-folders">{group.name}<span aria-hidden="true">{groupOpen===group.name?"−":"＋"}</span></button></h2>{group.items.map(index=><button key={index} className="real-project-entry" onClick={()=>open(index)}><img src={works[index].cover} alt={archiveTitles[index]} loading="lazy" decoding="async"/><span><b>{archiveTitles[index]}</b><br/>打开作品档案 ↗</span></button>)}</section>)}<div className="project-data"><p>*NAME: {preview?.name||'personal archive'}</p><p>*YEAR: {preview?.year||'2024—2026'}</p><p>*TYPE: {preview?.type||'selected works'}</p><p>*INFO: {preview?.desc||'每个文件夹是一份作品档案。悬停查看物料预览，点击进入自由工作台。'}</p><p className="muted">{preview?.real?preview.name:String(works.length)+" 件作品 / "+archiveGroups.length+" 个类别"}</p></div><div className="thumb-index">{works.map((w,i)=><button key={w.fileNumber} title={w.name} aria-label={`打开 ${w.name}`} className={i===hover?'chosen':''} onMouseEnter={()=>setHover(i)} onMouseLeave={()=>setHover(null)} onFocus={()=>setHover(i)} onBlur={()=>setHover(null)} onClick={()=>open(i)}><img src={w.cover} loading="lazy" decoding="async" alt="" style={{objectPosition:`${i%3*50}% 50%`}}/><small>{w.fileNumber}</small></button>)}</div><div className="side-controls"><span>{works.length} files<br/>悬停预览 / 点击进入</span></div></aside></div></>:selected===18?<LanzhouProject onBack={back}/>:selected===17?<CatProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===16?<SolarProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===0?<TaoProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===1?<AquaProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===2?<CastawayProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===3?<StitchingProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===4?<PredictionProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===5?<DuneProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===6?<IntergrowthProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===7?<SpiralProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===8?<DecodeProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===9?<LoneProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===10?<SignProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===11?<WinterProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===12?<LastLineProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===15?<MoonlinkProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===14?<RippleGlowProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:selected===13?<ExperimentProject width={width} reset={reset} onReset={()=>setReset(v=>v+1)} onBack={back}/>:<>
 <header className="thin-nav"><a href="#" onClick={()=>setSelected(null)}>GG</a><span>theme</span><span>↗↗</span><span>keywords</span><span>↗↗</span><span>［{p.type}］</span><button onClick={()=>setReset(v=>v+1)}>恢复排列</button><a href="#">返回文件柜 ↗</a></header>
 <div className="research-layout"><section className="research-main"><div className="desk-labels"><span>PROJECT / {p.fileNumber}</span><span>PROCESS</span><span>MATERIALS</span></div><div className="desk"><div className="column-lines"/>
 <Paper id="01" title="项目简介" className="intro-paper" reset={reset} x={mobile?10:25} y={20} raise={()=>++z.current}><div className="paper-content"><span className="mono">{p.year} / DEMO PROJECT</span><h1>{p.en}</h1><p>{p.desc}</p><dl><dt>TYPE</dt><dd>{p.type}</dd><dt>YEAR</dt><dd>{p.year}</dd></dl></div></Paper>
 <Paper id="02" title="视觉物料" className="image-paper" reset={reset} x={mobile?15:Math.min(335,width*.29)} y={mobile?390:75} raise={()=>++z.current}><img src="/artwork.png" alt="示例海报设计物料" draggable={false}/><div className="image-caption">{p.en} / VISUAL STUDY</div></Paper>
 <Paper id="03" title="创作手记" className="note-paper" reset={reset} x={mobile?10:110} y={mobile?720:535} raise={()=>++z.current}><div className="paper-content"><p>将字母拆解为独立的视觉单元。让理性的结构与偶然的排列，在同一张纸面相遇。</p><span>PROCESS NOTES ↗</span></div></Paper>
 <Paper id="04" title="动态影像" className="video-paper" reset={reset} x={mobile?15:Math.min(580,width*.44)} y={mobile?960:465} raise={()=>++z.current}><video controls playsInline preload="metadata" loop poster="/artwork.png" aria-label="示例动态影像"><source src="/motion.mp4" type="video/mp4"/></video><div className="image-caption">MOTION STUDY / 示例影像</div></Paper>
 </div></section><aside className="research-sidebar"><div className="vertical-year">{p.year}</div><div className="project-data"><p>*NAME: {p.name}</p><p>*YEAR: {p.year}</p><p>*TYPE: {p.type}</p><p>*INFO: {p.desc}</p><p className="muted">当前展示为示例项目</p></div><div className="thumb-index">{works.map((w,i)=><button key={w.fileNumber} title={w.name} aria-label={`打开 ${w.name}`} className={i===selected?'chosen':''} onClick={()=>open(i)}><img src={w.cover} loading="lazy" decoding="async" alt="" style={{objectPosition:`${i%3*50}% 50%`}}/><small>{w.fileNumber}</small></button>)}</div><div className="side-controls"><span>拖动顶部移动物料<br/>方向键微调 / ESC 返回</span><button onClick={()=>open((selected!+1)%works.length)}>next →</button></div></aside></div></>}</main></>
}


function Booklet({pages=bookPages,pdf="/tao/booklet.pdf",title="一方洮砚，一方山水",aspect=1.03,singleCover=false,openFromStack=false}:{openFromStack?:boolean,pages?:{src:string;half?:string}[],pdf?:string,title?:string,aspect?:number,singleCover?:boolean}){
 const pageCount=pages.length;const lastSpread=singleCover?Math.ceil((pageCount-1)/2):Math.ceil(pageCount/2)-1;
 const left=(s:number)=>singleCover?s*2:s*2+1;const right=(s:number)=>singleCover?s*2+1:s*2+2;
 const [spread,setSpread]=useState(0);const [turn,setTurn]=useState<1|-1|0>(openFromStack?1:0);const swipe=useRef<number|null>(null);
 useEffect(()=>{if(!turn)return;const t=setTimeout(()=>{setSpread(s=>s+turn);setTurn(0)},720);return()=>clearTimeout(t)},[turn]);
 function flip(d:1|-1){if(turn||spread+d<0||spread+d>lastSpread)return;if(singleCover&&(spread===0||spread+d===0)){setSpread(spread+d);return}setTurn(d)}
 const page=(n:number,side:string)=><div className={`book-page ${side}`}>{n>0&&n<=pageCount?<img src={pages[n-1].src} className={pages[n-1].half?`split-page split-${pages[n-1].half}`:undefined} alt={`小册子第 ${n} 页`} draggable={false}/>:<div className="book-endpaper">{title}</div>}</div>;
 const target=spread+turn;const coverOnly=singleCover&&spread===0&&!turn;
 return <div className="physical-book" style={{"--book-aspect":coverOnly?aspect/2:aspect} as React.CSSProperties}><div className={`book-spread${coverOnly?" book-cover-only":""}`} style={{aspectRatio:coverOnly?aspect/2:aspect}} role="group" aria-label="小册子，点击左右书页或左右滑动翻页" tabIndex={0} onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();flip(1)}if(e.key==='ArrowLeft'){e.preventDefault();flip(-1)}}} onPointerDown={e=>swipe.current=e.clientX} onPointerUp={e=>{if(swipe.current!==null){const dx=e.clientX-swipe.current;swipe.current=null;if(Math.abs(dx)>35){flip(dx<0?1:-1);return}const rect=e.currentTarget.getBoundingClientRect();flip(coverOnly?1:e.clientX<rect.left+rect.width/2?-1:1)}}} onPointerCancel={()=>swipe.current=null}>
 {coverOnly?page(1,'cover'):<>{spread===0&&singleCover?<div/>:page(turn===-1?left(target):left(spread),'left')}{page(turn===1?right(target):right(spread),'right')}</>}
 {turn!==0&&<div className={`turning-leaf ${turn===1?'forward':'backward'}`} key={`${spread}-${turn}`}><div className="leaf-front">{page(turn===1?right(spread):left(spread),'')}</div><div className="leaf-back">{page(turn===1?left(target):right(target),'')}</div></div>}{!coverOnly&&<div className="book-spine"/>}
 </div><div className="booklet-controls"><button disabled={spread===0||turn!==0} onClick={()=>flip(-1)} aria-label="上一跨页">←</button><span aria-live="polite">{coverOnly?'封面':`${left(spread)} — ${Math.min(right(spread),pageCount)}`} / {pageCount}</span><button disabled={spread===lastSpread||turn!==0} onClick={()=>flip(1)} aria-label="下一跨页">→</button><a href={pdf} target="_blank" rel="noreferrer">完整 PDF ↗</a></div><p className="book-instruction">点击左右书页 / 左右滑动翻页 / 方向键翻页 / 双击书页放大查看</p></div>
}
const folderCategories=[['intro','作品简介'],['exhibition','艺术展'],['photos','设计摄影'],['poster','主视觉'],['booklet','小册子']] as const;
function TaoProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);const mobile=width<760;
 const boardWidth=mobile?width-94:Math.min(1220,width-180)-115;
 const cols=mobile?1:boardWidth<850?2:3;const cardWidth=Math.max(180,Math.min(340,(boardWidth-40-(cols-1)*24)/cols));
 const place=(i:number)=>({x:18+(i%cols)*(cardWidth+24),y:24+Math.floor(i/cols)*475});
 const poster=taoAssets.find(a=>a.group==='主视觉')!;
 return <div className="dossier-page"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>TAO / BRAND ARCHIVE</span><button onClick={onReset}>恢复物料排列</button></header><div className="dossier-heading"><span>PROJECT 01 / 品牌设计 · 丝网印刷</span><h1>一方洮砚，一方山水</h1><p>ONE INKSTONE, ONE LANDSCAPE</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{folderCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {folderCategories.map(([key,label],i)=>{const photos=taoAssets.filter(a=>a.group===(key==='exhibition'?'展览现场':'作品摄影'));return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>TAO TAO</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><img src="/tao/exhibition-01.jpg" alt="洮砚品牌设计艺术展览现场"/><figcaption>展览现场 / 品牌物料陈列</figcaption></figure><div className="dossier-copy"><h2>石中有河，<br/>砚里有山。</h2><p>{works[0].desc}</p><p>以黑、白与银色的印刷语言，让洮砚文化落在可以触摸、使用与阅读的日常物件上。</p><dl><dt>设计类别</dt><dd>品牌设计 / 视觉识别</dd><dt>制作工艺</dt><dd>丝网印刷</dd><dt>作品内容</dt><dd>包装、杯套、手提袋、纸品、主视觉、小册子</dd></dl><button onClick={()=>setCategory('exhibition')}>翻到艺术展 →</button></div></div>:
 key==='booklet'?<Booklet singleCover/>:key==='poster'?<figure className="dossier-poster"><a href={poster.src} target="_blank" rel="noreferrer"><img src={poster.src} alt={poster.title}/></a><figcaption>一方洮砚，一方山水 / 主视觉海报 <a href={poster.src} target="_blank" rel="noreferrer">查看大图 ↗</a></figcaption></figure>:<><p className="sheet-hint">{photos.length} 张 / 拖动照片顶部自由摆放，点击照片查看大图</p><div className="desk dossier-photo-desk" style={{height:Math.ceil(photos.length/cols)*475+35,'--tao-card-width':`${cardWidth}px`} as React.CSSProperties}>{photos.map((a,j)=><Paper key={a.key} id={`tao-${a.key}`} title={a.title} className="tao-paper photo-print" reset={reset} {...place(j)} raise={()=>++z.current}><a className="tao-image-link" href={a.src} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" draggable={false}/></a><div className="image-caption">{String(j+1).padStart(2,'0')} / {a.group}</div></Paper>)}</div></>}
 <div className="sheet-footer"><span>一方洮砚，一方山水</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}
 </Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><a href="/tao/booklet.pdf" download="一方洮砚一方山水-小册子.pdf">下载小册子 ↓</a></footer></div>
}

const aquaCategories=[["intro","作品简介"],["exhibition","场景与装置"],["photos","设计物料"],["poster","主视觉"],["video","作品视频"],["booklet","小册子"]] as const;
function AquaProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);const mobile=width<760;
 const boardWidth=mobile?width-94:Math.min(1220,width-180)-115;
 const cols=mobile?1:boardWidth<850?2:3;const cardWidth=Math.max(180,Math.min(340,(boardWidth-40-(cols-1)*24)/cols));
 const place=(i:number)=>({x:18+(i%cols)*(cardWidth+24),y:24+Math.floor(i/cols)*475});
 const poster=aquaAssets.find(a=>a.group==='主视觉')!;
 return <div className="dossier-page aqua-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>AQUAMIRROR / INSTALLATION</span><button onClick={onReset}>恢复物料排列</button></header><div className="dossier-heading"><span>PROJECT 02 / 交互影像 · 装置设计</span><h1>境水 AquaMirror</h1><p>DUNHUANG / WATER / COLLECTIVE CONNECTION</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{aquaCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {aquaCategories.map(([key,label],i)=>{const photos=aquaAssets.filter(a=>a.group===(key==='exhibition'?'场景与装置':'设计物料'));return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>AQUAMIRROR</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><img src="/aqua/scene.jpg" alt="境水装置空间应用效果图"/><figcaption>空间应用 / 光影装置效果图</figcaption></figure><div className="dossier-copy"><h2>以水为镜，<br/>看见彼此。</h2><p>{works[1].desc}</p><p>从敦煌藻井的结构与文化隐喻出发，探索呼吸节律、水波与光影之间的关系，让抽象的数据成为空间中可以共同感知的形态。</p><dl><dt>设计类别</dt><dd>交互影像 / 装置设计</dd><dt>表现媒介</dt><dd>水波、投影、生成式光影</dd><dt>作品内容</dt><dd>装置、影像、数据可视化、主视觉、小册子</dd></dl><button onClick={()=>setCategory('exhibition')}>翻到场景与装置 →</button></div></div>:
 key==='booklet'?<Booklet pages={aquaBookPages} pdf="/aqua/booklet.pdf" title="境水 AquaMirror" aspect={510/567}/>:key==='video'?<figure className="dossier-film"><video controls playsInline preload="metadata" poster="/aqua/video-poster.jpg" aria-label="境水作品视频"><source src="/aqua/film.mp4" type="video/mp4"/></video><figcaption>境水 AquaMirror / 作品视频</figcaption></figure>:key==='poster'?<div>{aquaAssets.filter(a=>a.group==='主视觉').map(a=><figure className="dossier-poster" key={a.key}><a href={a.src} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title}/></a><figcaption>{a.title}<a href={a.src} target="_blank" rel="noreferrer">查看大图 ↗</a></figcaption></figure>)}</div>:<><p className="sheet-hint">{photos.length} 张 / 拖动照片顶部自由摆放，点击照片查看大图</p><div className="desk dossier-photo-desk" style={{height:Math.ceil(photos.length/cols)*475+35,'--tao-card-width':`${cardWidth}px`} as React.CSSProperties}>{photos.map((a,j)=><Paper key={a.key} id={`aqua-${a.key}`} title={a.title} className="tao-paper photo-print" reset={reset} {...place(j)} raise={()=>++z.current}><a className="tao-image-link" href={a.src} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" draggable={false}/></a><div className="image-caption">{String(j+1).padStart(2,'0')} / {a.group}</div></Paper>)}</div></>}
 <div className="sheet-footer"><span>境水 AquaMirror</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}
 </Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><a href="/aqua/booklet.pdf" download="境水-小册子.pdf">下载小册子 ↓</a></footer></div>
}

const castawayCategories=[['intro','作品简介'],['installation','装置与空间'],['research','研究与策划'],['materials','视觉物料'],['booklet','项目册'],['cv','创作者']] as const;
const castawaySections:Record<string,[number,string][]>= {
 installation:[[5,'装置概念与初步草图'],[7,'漂流仪式 · 效果图'],[8,'展馆建筑 · 效果图'],[9,'展览场地分析'],[10,'展馆平面与参观动线'],[11,'交互装置 · 效果图']],
 research:[[16,'背景与语境研究'],[17,'艺术家案例研究'],[18,'艺术家案例与项目关联'],[19,'研究与设计方法'],[20,'观众与传播策划'],[21,'项目时间安排'],[22,'项目时间表'],[23,'预算与资金规划']],
 materials:[[1,'项目封面'],[6,'展览视觉'],[24,'主视觉海报'],[25,'网站展示'],[26,'展览手册'],[27,'项目封底']]
};
function CastawayProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const boardWidth=width<760?width-94:width-295;
 const cols=width<760?1:boardWidth<850?2:3;
 const cardWidth=Math.max(180,Math.min(340,(boardWidth-40-(cols-1)*24)/cols));
 return <div className="dossier-page aqua-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>THE CASTAWAY / EXHIBITION</span><button onClick={onReset}>恢复物料排列</button></header><div className="dossier-heading"><span>PROJECT 03 / 展览策划 · 交互装置 / 2026</span><h1>漂流者 The Castaway</h1><p>YELLOW RIVER / ECOLOGICAL MEMORY</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{castawayCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {castawayCategories.map(([key,label],i)=>{const items=castawaySections[key]||[];return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>THE CASTAWAY</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><img src="/castaway/leaf-06.jpg" alt="漂流者展览视觉方案"/><figcaption>漂流者 / 展览视觉方案</figcaption></figure><div className="dossier-copy"><h2>沿着河流，<br/>收集记忆。</h2><p>{works[2].desc}</p><p>观众通过选择影像片段、聆听水下声音与记录个人片段参与展览，在逐渐模糊的影像中重新思考技术、自然与观看的关系。</p><dl><dt>设计类别</dt><dd>展览策划 / 交互装置</dd><dt>项目形式</dt><dd>概念方案与空间效果设计</dd><dt>作品内容</dt><dd>漂流容器、展馆空间、交互体验、视觉物料与项目册</dd><dt>创作年份</dt><dd>2026</dd></dl><button onClick={()=>setCategory('installation')}>翻到装置与空间 →</button></div></div>:
 key==='booklet'?<Booklet pages={castawayPages} pdf="/castaway/booklet.pdf" title="漂流者 The Castaway" aspect={1190.4/841.92}/>:
 key==='cv'?<figure className="castaway-cv"><a href="/castaway/cv.png" target="_blank" rel="noreferrer"><img src="/castaway/cv.png" alt="张雨琦 Yuqi · 创意简历"/></a><figcaption>张雨琦 Yuqi / 创意简历 <a href="/castaway/cv.png" target="_blank" rel="noreferrer">查看完整大图 ↗</a></figcaption></figure>:
 <><p className="sheet-hint">{items.length} 页 / 拖动顶部自由摆放，点击查看原页大图</p><div className="desk dossier-photo-desk" style={{height:Math.ceil(items.length/cols)*475+35,'--tao-card-width':`${cardWidth}px`} as React.CSSProperties}>{items.map(([n,title],j)=><Paper key={n} id={`castaway-${n}`} title={title} className="tao-paper photo-print" reset={reset} x={18+(j%cols)*(cardWidth+24)} y={24+Math.floor(j/cols)*475} raise={()=>++z.current}><a className="tao-image-link" href={castawayPages[n-1].src} target="_blank" rel="noreferrer"><img src={castawayPages[n-1].src} alt={title} loading="lazy" draggable={false}/></a><div className="image-caption">{label} / PDF 第 {n} 页</div></Paper>)}</div></>}
 <div className="sheet-footer"><span>漂流者 The Castaway</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><a href="/castaway/booklet.pdf" download="The-Castaway-项目册.pdf">下载项目册 ↓</a></footer></div>
}

const stitchingCategories=[["intro","作品简介"],["boards","研究展板"],["process","共创过程"],["artefact","设计与反思"],["research","研究与论文"],["booklet","项目册"]] as const;
const stitchingSections:Record<string,[number,string][]>= {process:[[3,"田野记录与反思日记"],[4,"隐喻与共同设计"],[9,"研究方法"],[10,"访谈记录"]],artefact:[[11,"交互叙事原型与反思"],[12,"设计反思与身体日记"],[13,"刺绣记录与展板"],[14,"编码语言与交互系统"]],research:[[5,"文献注释 01"],[6,"文献注释 02"],[7,"文献注释 03"],[8,"文献研读"],[15,"研究问题"],[16,"实践研究提案"],[17,"预期成果与研究规划"],[18,"论文 · 摘要与引言"],[19,"论文 · 理论与方法"],[20,"论文 · 隐喻协商"],[21,"论文 · 结论与参考文献"]]};
function StitchingProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const boardWidth=width<760?width-94:width-295;
 const cols=width<760?1:boardWidth<850?2:3;
 const cardWidth=Math.max(180,Math.min(340,(boardWidth-40-(cols-1)*24)/cols));
 return <div className="dossier-page aqua-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>STITCHING THE INVISIBLE</span><button onClick={onReset}>恢复物料排列</button></header><div className="dossier-heading"><span>PROJECT 04 / 参与式设计 · 数据刺绣 / 2026</span><h1>织隐 Stitching the Invisible</h1><p>BODY / EMBROIDERY / NARRATIVE</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{stitchingCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {stitchingCategories.map(([key,label],i)=>{const items=stitchingSections[key]||[];return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>STITCHING THE INVISIBLE</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><img src="/stitching/board-1.png" alt="织隐项目背景展板"/><figcaption>织隐 / 让身体经验被看见</figcaption></figure><div className="dossier-copy"><h2>以针线，<br/>记录身体。</h2><p>{works[3].desc}</p><p>项目关注刺绣者自身的表达与共同设计过程，探索传统手工艺如何成为身体叙事的载体，让数据重新回到具体的人与日常经验。</p><dl><dt>设计类别</dt><dd>参与式设计 / 数据实体化</dd><dt>项目形式</dt><dd>刺绣、计算机视觉与交互叙事</dd><dt>作品内容</dt><dd>共创研究、数据刺绣、绣迹交互系统、研究展板与项目册</dd><dt>创作年份</dt><dd>2026</dd></dl><button onClick={()=>setCategory('boards')}>翻到研究展板 →</button></div></div>:
 key==='booklet'?<Booklet pages={stitchingPages} pdf="/stitching/booklet.pdf" title="织隐 Stitching the Invisible" aspect={1207.56/858.898}/>:
 key==='boards'?<div>{['不可见的疼痛，可见的针脚','从身体日记到一针一线','绣迹 XiuTrace · 触摸一朵花，听见身体的故事'].map((title,j)=><figure className="dossier-poster" key={title}><a href={`/stitching/board-${j+1}.png`} target="_blank" rel="noreferrer"><img src={`/stitching/board-${j+1}.png`} alt={title} loading="lazy"/></a><figcaption>{title}<a href={`/stitching/board-${j+1}.png`} target="_blank" rel="noreferrer">查看完整展板 ↗</a></figcaption></figure>)}</div>:

 <><p className="sheet-hint">{items.length} 页 / 拖动顶部自由摆放，点击查看原页大图</p><div className="desk dossier-photo-desk" style={{height:Math.ceil(items.length/cols)*475+35,'--tao-card-width':`${cardWidth}px`} as React.CSSProperties}>{items.map(([n,title],j)=><Paper key={n} id={`stitching-${n}`} title={title} className="tao-paper photo-print" reset={reset} x={18+(j%cols)*(cardWidth+24)} y={24+Math.floor(j/cols)*475} raise={()=>++z.current}><a className="tao-image-link" href={`/stitching/leaf-${String(n).padStart(2,"0")}.jpg`} target="_blank" rel="noreferrer"><img src={`/stitching/leaf-${String(n).padStart(2,"0")}.jpg`} alt={title} loading="lazy" draggable={false}/></a><div className="image-caption">{label} / PDF 第 {n} 页</div></Paper>)}</div></>}
 <div className="sheet-footer"><span>织隐 Stitching the Invisible</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><a href="/stitching/booklet.pdf" download="织隐-项目册.pdf">下载项目册 ↓</a></footer></div>
}

const predictionCategories=[['intro','作品简介'],['live','在线体验'],['research','设计调研'],['flow','交互逻辑'],['making','装置制作'],['experience','体验展示']] as const;
const predictionGroups:Record<string,number[]>={research:[0],flow:[1],making:[2,3],experience:[4]};
function PredictionProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,width<760?width-140:width-380);
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>PREDICTION / INTERACTIVE INSTALLATION</span>{category==='live'?<a href="/prediction/Prediction-4x4.html" target="_blank" rel="noreferrer">独立窗口 ↗</a>:<button onClick={onReset}>恢复物料排列</button>}</header><div className="dossier-heading"><span>PROJECT 05 / 交互影像 · 装置艺术 / 2024</span><h1>预言 Prediction</h1><p>LANGUAGE / FERROFLUID / INTERACTION</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{predictionCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {predictionCategories.map(([key,label],i)=>{if(key==='live')return <TabsContent key={key} value={key} className="dossier-panel prediction-live">
 {category==='live'&&<iframe title="预言 · 4×4 磁流体点阵" src="/prediction/Prediction-4x4.html" allow="microphone 'self'; fullscreen 'self'" allowFullScreen/>}
 </TabsContent>;
 const items=(predictionGroups[key]||[]).map(n=>predictionAssets[n]);let offset=20;const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+105;return y});return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>PREDICTION</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><a href="/prediction/original-3.png" target="_blank" rel="noreferrer"><img src="/prediction/board-3.jpg" alt="预言装置实拍与制作过程"/></a><figcaption>预言 / 装置与制作记录</figcaption></figure><div className="dossier-copy"><h2>让语言，<br/>成为形态。</h2><button onClick={()=>setCategory('live')}>体验 4×4 磁流体点阵 →</button><p>{works[4].desc}</p><p>从不断变化的铁磁流体，到投影中的几何图像，再到热敏纸上的符号，作品将一次交互延展为可以观看与留存的多种痕迹。</p><dl><dt>设计类别</dt><dd>交互影像 / 装置艺术</dd><dt>表现媒介</dt><dd>铁磁流体、投影、屏幕、热敏打印</dd><dt>作品内容</dt><dd>设计调研、交互流程、硬件制作、装置实拍与体验展示</dd></dl><button onClick={()=>setCategory('research')}>翻到设计调研 →</button></div></div>:<><p className="sheet-hint">拖动图片自由摆放 / 拖动四角缩放 / 下方链接查看原图</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`prediction-${key}-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">查看高清原图 ↗</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>预言 Prediction</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>05 / PREDICTION</span></footer></div>
}

const duneCategories=[['intro','作品简介'],['research','设计调研'],['flow','装置逻辑'],['making','代码实验'],['experience','交互展示']] as const;
const duneGroups:Record<string,number[]>={research:[0],flow:[1],making:[2],experience:[3]};
function DuneProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,width<760?width-140:width-380);
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>DUNE / INTERACTIVE INSTALLATION</span><button onClick={onReset}>恢复物料排列</button></header><div className="dossier-heading"><span>PROJECT 06 / 交互装置 · 环境议题</span><h1>沙丘 Dune</h1><p>PEOPLE / CITY / ENVIRONMENT</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{duneCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {duneCategories.map(([key,label],i)=>{const items=(duneGroups[key]||[]).map(n=>duneAssets[n]);let offset=20;const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+105;return y});return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>DUNE</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><a href="/dune/original-4.png" target="_blank" rel="noreferrer"><img src="/dune/board-4.jpg" alt="沙丘装置实拍与交互过程"/></a><figcaption>沙丘 / 装置与交互记录</figcaption></figure><div className="dossier-copy"><h2>当城市，<br/>逐渐融化。</h2><p>{works[5].desc}</p><p>观众的靠近成为装置变化的一部分：人数增加，更多加热灯亮起，金属模型由城市形态逐步转为流动的物质。作品借此邀请观众思考自身与环境变化的关系。</p><dl><dt>设计类别</dt><dd>交互装置 / 环境议题</dd><dt>表现媒介</dt><dd>摄像头、Arduino、继电器、加热灯与金属模型</dd><dt>作品内容</dt><dd>环境调研、交互逻辑、代码实验与装置实拍</dd></dl><button onClick={()=>setCategory('research')}>翻到设计调研 →</button></div></div>:<><p className="sheet-hint">拖动图片自由摆放 / 拖动四角缩放 / 下方链接查看原图</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`dune-${key}-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">查看高清原图 ↗</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>沙丘 Dune</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>06 / DUNE</span></footer></div>
}

const intergrowthCategories=[['intro','作品简介'],['research','植物调研'],['flow','展馆循环'],['making','装置设计'],['experience','路线交互']] as const;
const intergrowthGroups:Record<string,number[]>={research:[0],flow:[1],making:[2,3],experience:[4]};
function IntergrowthProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,width<760?width-140:width-380);
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>INTERGROWTH / INTERACTIVE INSTALLATION</span><button onClick={onReset}>恢复物料排列</button></header><div className="dossier-heading"><span>PROJECT 07 / 展馆设计 · 交互装置</span><h1>共生 Intergrowth</h1><p>PLANTS / SPACE / ECOLOGICAL CYCLE</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{intergrowthCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {intergrowthCategories.map(([key,label],i)=>{const items=(intergrowthGroups[key]||[]).map(n=>intergrowthAssets[n]);let offset=20;const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+105;return y});return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>INTERGROWTH</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><a href="/intergrowth/original-2.png" target="_blank" rel="noreferrer"><img src="/intergrowth/board-2.jpg" alt="共生展馆内部循环方案"/></a><figcaption>共生 / 展馆内部循环方案</figcaption></figure><div className="dossier-copy"><h2>人与自然，<br/>共同生长。</h2><p>{works[6].desc}</p><p>三层展馆以“地、人、天”组织空间：植物与养分、餐饮与参与、阳光与雨水共同构成循环。参观路线结合种子纸叶片与生长影像，让观众在行走中体验植物的生命过程。</p><dl><dt>设计类别</dt><dd>展馆设计 / 交互装置</dd><dt>表现媒介</dt><dd>植物、传感器、影像、集雨与循环装置</dd><dt>作品内容</dt><dd>植物调研、空间剖面、装置设计、原型与参观路线</dd></dl><button onClick={()=>setCategory('research')}>翻到植物调研 →</button></div></div>:<><p className="sheet-hint">拖动图片自由摆放 / 拖动四角缩放 / 下方链接查看原图</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`intergrowth-${key}-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">查看高清原图 ↗</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>共生 Intergrowth</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>07 / INTERGROWTH</span></footer></div>
}

const spiralCategories=[['intro','作品简介'],['research','概念研究'],['flow','图像与交互'],['experience','空间展示']] as const;
const spiralGroups:Record<string,number[]>={research:[0],flow:[1],experience:[2]};
function SpiralProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,width<760?width-140:width-380);
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>螺旋 / 虚拟空间设计</span><button onClick={onReset}>恢复物料排列</button></header><div className="dossier-heading"><span>作品 08 / 虚拟空间 · 交互设计</span><h1>螺旋</h1><p>话语 · 群体 · 空间</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{spiralCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {spiralCategories.map(([key,label],i)=>{const items=(spiralGroups[key]||[]).map(n=>spiralAssets[n]);let offset=20;const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+105;return y});return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>螺旋</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><a href="/spiral/original-1.png" target="_blank" rel="noreferrer"><img src="/spiral/board-1.jpg" alt="螺旋概念与话语研究"/></a><figcaption>螺旋 / 概念与话语研究</figcaption></figure><div className="dossier-copy"><h2>当意见，<br/>聚成形态。</h2><p>{works[7].desc}</p><p>作品从符号与物体的关系出发，选取不同话语立场的图像元素，形成数字形态。用户地图呈现位置与群体关系，空间展示进一步表现图像在聚集中的变化。</p><dl><dt>设计类别</dt><dd>虚拟空间 / 交互设计</dd><dt>表现媒介</dt><dd>数字图像、用户地图与可穿戴交互概念</dd><dt>作品内容</dt><dd>概念研究、图像选择、用户地图与空间变化</dd></dl><button onClick={()=>setCategory('research')}>翻到概念研究 →</button></div></div>:<><p className="sheet-hint">拖动图片自由摆放 / 拖动四角缩放 / 下方链接查看原图</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`spiral-${key}-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">查看高清原图 ↗</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>螺旋</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>08 / 螺旋</span></footer></div>
}

const decodeCategories=[['intro','作品简介'],['research','概念研究'],['flow','装置交互'],['experience','数据可视化']] as const;
const decodeGroups:Record<string,number[]>={research:[0],flow:[1],experience:[2]};
function DecodeProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,width<760?width-140:width-380);
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>解码 / 艺术装置设计</span><button onClick={onReset}>恢复物料排列</button></header><div className="dossier-heading"><span>作品 09 / 交互装置 · 数据可视化</span><h1>解码</h1><p>身体节奏 · 图像 · 音乐</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{decodeCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {decodeCategories.map(([key,label],i)=>{const items=(decodeGroups[key]||[]).map(n=>decodeAssets[n]);let offset=20;const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+105;return y});return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>解码</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><a href="/decode/original-1.png" target="_blank" rel="noreferrer"><img src="/decode/board-1.jpg" alt="解码概念研究与曼陀罗图形"/></a><figcaption>解码 / 概念研究与曼陀罗图形</figcaption></figure><div className="dossier-copy"><h2>让身体节奏，<br/>成为图像与声音。</h2><p>{works[8].desc}</p><p>方案串联数据采集、图像生成、页面观看与音乐播放，将抽象的身体信息转化为可观看和聆听的作品。曼陀罗与音乐相关研究构成创作参考，页面呈现的是艺术探索与交互设计。</p><dl><dt>设计类别</dt><dd>交互装置 / 数据可视化</dd><dt>表现媒介</dt><dd>生理信号、生成图像、屏幕与纸带音乐装置</dd><dt>作品内容</dt><dd>概念研究、装置交互、图像生成与数据可视化</dd></dl><button onClick={()=>setCategory('research')}>翻到概念研究 →</button></div></div>:<><p className="sheet-hint">拖动图片自由摆放 / 拖动四角缩放 / 下方链接查看原图</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`decode-${key}-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">查看高清原图 ↗</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>解码</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>09 / 解码</span></footer></div>
}

const loneCategories=[['intro','作品简介'],['research','人群调研'],['concept','游戏概念'],['flow','穿戴与交互'],['experience','关卡展示']] as const;
const loneGroups:Record<string,number[]>={research:[0],concept:[1],flow:[2],experience:[3]};
function LoneProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,width<760?width-140:width-380);
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>独行 / 代际与游戏设计</span><button onClick={onReset}>恢复物料排列</button></header><div className="dossier-heading"><span>作品 10 / 代际设计 · 游戏设计</span><h1>独行</h1><p>独居 · 陪伴 · 代际沟通</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{loneCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {loneCategories.map(([key,label],i)=>{const items=(loneGroups[key]||[]).map(n=>loneAssets[n]);let offset=20;const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+105;return y});return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>独行</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><a href="/lone/original-1.png" target="_blank" rel="noreferrer"><img src="/lone/board-1.jpg" alt="独行独居与老龄化调研"/></a><figcaption>独行 / 独居与老龄化调研</figcaption></figure><div className="dossier-copy"><h2>在独行中，<br/>看见彼此。</h2><p>{works[9].desc}</p><p>十二个关卡以人生阶段为线索，用循环、阻隔与空间变化表达孤独感。方案结合可穿戴眼镜、电子纹身与游戏界面，探索跨年龄的共同体验；退出时响起的铃声成为玩家之间的情感联系。</p><dl><dt>设计类别</dt><dd>代际设计 / 游戏与可穿戴设计</dd><dt>表现媒介</dt><dd>游戏界面、虚拟空间与可穿戴设备概念</dd><dt>作品内容</dt><dd>人群调研、游戏概念、穿戴交互与关卡展示</dd></dl><button onClick={()=>setCategory('research')}>翻到人群调研 →</button></div></div>:<><p className="sheet-hint">拖动图片自由摆放 / 拖动四角缩放 / 下方链接查看原图</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`lone-${key}-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">查看高清原图 ↗</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>独行</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>10 / 独行</span></footer></div>
}

const signCategories=[['intro','作品简介'],['research','手势调研'],['flow','交互与装置']] as const;
const signGroups:Record<string,number[]>={research:[0],flow:[1]};
function SignProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,width<760?width-140:width-380);
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>手语 / 交互装置设计</span><button onClick={onReset}>恢复物料排列</button></header><div className="dossier-heading"><span>作品 11 / 手势交互 · 装置艺术</span><h1>手语</h1><p>手势 · 书写 · 表达</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{signCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {signCategories.map(([key,label],i)=>{const items=(signGroups[key]||[]).map(n=>signAssets[n]);let offset=20;const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+105;return y});return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>手语</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><a href="/sign/original-1.png" target="_blank" rel="noreferrer"><img src="/sign/board-1.jpg" alt="手语手势与非语言沟通调研"/></a><figcaption>手语 / 手势与非语言沟通调研</figcaption></figure><div className="dossier-copy"><h2>让手势，<br/>留下笔迹。</h2><p>{works[10].desc}</p><p>项目从手部动作的表达出发，展示可穿戴交互的设计思路、机械臂运动过程与装置实拍。毛笔作为动作的延伸，将手势、机械运动与纸面书写连接起来，形成一次关于理解与表达的艺术探索。</p><dl><dt>设计类别</dt><dd>交互装置 / 非语言沟通</dd><dt>表现媒介</dt><dd>机械臂、毛笔、控制电路与可穿戴交互设计</dd><dt>作品内容</dt><dd>手势调研、穿戴设计、交互过程与装置实拍</dd></dl><button onClick={()=>setCategory('research')}>翻到手势调研 →</button></div></div>:<><p className="sheet-hint">拖动图片自由摆放 / 拖动四角缩放 / 下方链接查看原图</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`sign-${key}-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">查看高清原图 ↗</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>手语</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>11 / 手语</span></footer></div>
}

const winterCategories=[['intro','项目简介'],['research','纹样与舞台']] as const;
const winterGroups:Record<string,number[]>={research:[0]};
function WinterProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,width<760?width-140:width-380);
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>冬奥会开幕式 / 美术设计</span><button onClick={onReset}>恢复物料排列</button></header><div className="dossier-heading"><span>作品 12 / 实践项目 · 美术设计</span><h1>冬奥会开幕式美术设计</h1><p>中国纹样 · 舞台影像 · 项目参与</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{winterCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {winterCategories.map(([key,label],i)=>{const items=(winterGroups[key]||[]).map(n=>winterAssets[n]);let offset=20;const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+105;return y});return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>冬奥会开幕式</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><a href="/winter/original-1.png" target="_blank" rel="noreferrer"><img src="/winter/board-1.jpg" alt="冬奥会开幕式纹样与舞台效果"/></a><figcaption>冬奥会开幕式 / 纹样与舞台效果</figcaption></figure><div className="dossier-copy"><h2>让传统纹样，<br/>走入舞台。</h2><p>{works[11].desc}</p><p>花卉与环形纹样以线描形式展开，与舞台中的光影、色彩及空间构图相呼应。展板并置纹样线稿和应用效果，呈现传统视觉元素进入大型演出场景的设计思路。</p><dl><dt>项目角色</dt><dd>项目参与者 / 中国纹样设计与视觉融合</dd><dt>设计类别</dt><dd>美术设计 / 舞台视觉</dd><dt>表现媒介</dt><dd>中国纹样线稿与舞台影像</dd><dt>作品内容</dt><dd>纹样设计、舞台全景与局部效果图</dd></dl><button onClick={()=>setCategory('research')}>查看纹样与舞台 →</button></div></div>:<><p className="sheet-hint">拖动图片自由摆放 / 拖动四角缩放 / 下方链接查看原图</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`winter-${key}-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">查看高清原图 ↗</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>冬奥会开幕式</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>12 / 冬奥会开幕式</span></footer></div>
}

const lastlineCategories=[['intro','作品简介'],['installation','装置现场'],['boards','主题展板'],['booklet','小册子'],['publication','书册展示'],['materials','作品物料']] as const;
function LastLineProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,Math.min(760,width<760?width-140:width-380));
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>最后一行 / THE LAST LINE</span><button onClick={onReset}>恢复物料排列</button></header><div className="dossier-heading"><span>作品 13 / Yuki · 2026</span><h1>最后一行</h1><p>死亡 · 档案 · 机械记忆</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="作品分类">{lastlineCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {lastlineCategories.map(([key,label],i)=>{const items=lastlineAssets.filter(a=>a.group===key);let offset=20;const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+120;return y});return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>最后一行 / 2026</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><a href="/lastline/photo-01.jpg" target="_blank" rel="noreferrer"><img src="/lastline/photo-01.jpg" alt="最后一行装置：白布桌椅、打字机与纸张档案"/></a><figcaption>最后一行 / THE LAST LINE</figcaption></figure><div className="dossier-copy"><h2>当一生，<br/>被归档为一张纸。</h2><p>{works[12].desc}</p><p>桌椅两侧堆叠并捆扎的纸张，以及八音盒、机械木马与手摇日历，共同呈现生命阶段与时间的流逝。当私人的离别进入公共系统，独一无二的一生被压缩为相同的格式。</p><dl><dt>艺术家 / 年份</dt><dd>Yuki / 2026</dd><dt>作品类型</dt><dd>互动机械装置、空间装置、参与式艺术</dd><dt>媒介 / 尺寸</dt><dd>机械打字机、桌椅、白布、连续纸张、打印文本、细线、纸堆、八音盒、机械木马、手摇日历 / 尺寸可变</dd><dt>参与路径</dt><dd>进入 → 坐下 → 阅读 → 书写 → 选择 → 离开</dd></dl><button onClick={()=>setCategory('installation')}>查看装置现场 →</button></div></div>:key==='booklet'?<Booklet pages={lastlinePages} pdf="https://github.com/1273225677-sys/profile/releases/download/last-line-2026/zine.pdf" title="最后一行 / THE LAST LINE" aspect={1320/1260}/>:<><p className="sheet-hint">拖动图片自由摆放 / 拖动四角缩放 / 下方链接打开原文件</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`lastline-${key}-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" decoding="async" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">{a.original.endsWith('.pdf')?'完整 PDF ↗':'查看大图 ↗'}</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>最后一行 / THE LAST LINE</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>13 / 最后一行</span></footer></div>
}

const experimentCategories=[['intro','实验概览'],['pneumatic','气动原型'],['embroidery','发光刺绣'],['video','实验视频']] as const;
function ExperimentProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,Math.min(850,width<760?width-140:width-380));
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>论文实验 / MATERIAL EXPERIMENTS</span><button onClick={onReset}>恢复物料排列</button></header>
 <div className="dossier-heading"><span>档案 14 / 研究实践 · 实验记录</span><h1>论文实验</h1><p>气动结构 · 控制搭建 · 发光刺绣</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="实验分类">{experimentCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {experimentCategories.map(([key,label],i)=>{const items=experimentAssets.filter(a=>a.group===key);let offset=20;const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+110;return y});return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>论文实验</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><a href="/experiments/study-2.jpg" target="_blank" rel="noreferrer"><img src="/experiments/study-2.jpg" alt="电脑、气泵、气囊和控制电路的实验搭建"/></a><figcaption>气动原型 / 实验搭建</figcaption></figure><div className="dossier-copy"><h2>从材料出发，<br/>记录实验过程。</h2><p>{works[13].desc}</p><p>气动实验展示平面与立体气囊，以及气管、气泵和控制板的连接。刺绣实验以鱼形纹样与曲线针脚为基础，并置局部亮起与多色发光的样本照片，观察纺织表面在不同光照状态下的视觉变化。</p><dl><dt>档案类型</dt><dd>论文研究 / 实验过程记录</dd><dt>气动原型</dt><dd>平面气囊、立体气囊、气泵与控制电路</dd><dt>纺织样本</dt><dd>鱼形刺绣、曲线针脚与发光效果</dd><dt>记录形式</dt><dd>6 张实验图片 / 1 段实验视频</dd></dl><button onClick={()=>setCategory('pneumatic')}>查看气动原型 →</button></div></div>:key==='video'?<div style={{padding:'30px 0'}}><video controls playsInline preload="metadata" style={{width:'100%',maxHeight:'70vh',background:'#111'}} aria-label="论文实验视频"><source src="/experiments/experiment.mp4" type="video/mp4"/>浏览器无法播放时，请打开下方视频链接。</video><p className="sheet-hint"><a href="/experiments/experiment.mp4" target="_blank" rel="noreferrer">打开完整实验视频 ↗</a></p></div>:<><p className="sheet-hint">{key==='pneumatic'?'气动结构与控制系统的原型记录':'同一刺绣样本的局部与多色发光状态'} / 点击图片查看大图</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`experiment-${key}-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" decoding="async" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">查看大图 ↗</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>MATERIAL EXPERIMENTS</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>14 / 论文实验</span></footer></div>
}

const rippleglowCategories=[['intro','作品简介'],['states','光色记录'],['research','研究方法']] as const;
function RippleGlowProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,Math.min(850,width<760?width-140:width-380));
 const items=[rippleglowAssets[9],...rippleglowAssets.slice(0,9)];let offset=20;
 const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+110;return y});
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>RippleGlow / ILLUMINATED EMBROIDERY</span><button onClick={onReset}>恢复物料排列</button></header>
 <div className="dossier-heading"><span>档案 15 / 材料研究 · 发光刺绣</span><h1>RippleGlow</h1><p>持续的绣迹 · 变化的光 · 个人的情感语言</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="RippleGlow 作品分类">{rippleglowCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {rippleglowCategories.map(([key,label],i)=><TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>RippleGlow</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><a href="/rippleglow/state-10.jpg" target="_blank" rel="noreferrer"><img src="/rippleglow/state-10.jpg" alt="黑色织物上，金鱼刺绣被多色发光曲线环绕"/></a><figcaption>RippleGlow / 多色光场与金鱼刺绣</figcaption></figure><div className="dossier-copy"><h2>让光成为<br/>可以自己定义的语言。</h2><p>{works[14].desc}</p><p>手动选择表达状态，经由映射表与 Arduino 控制发光线的颜色和时间行为。光的意义由表达者赋予，颜色与情绪之间可以保留模糊、混合和变化。</p><dl><dt>年份</dt><dd>2026</dd><dt>媒介</dt><dd>织物、刺绣、发光线、Arduino 控制</dd><dt>研究方向</dt><dd>电子纺织品 / 情感交互 / 共创方法</dd><dt>作品记录</dt><dd>10 张照片 / 17 页研究稿</dd></dl><button onClick={()=>setCategory('states')}>查看光色记录 →</button></div><ProjectStudy kind="light"/></div>:key==='research'?<div className="dossier-copy" style={{maxWidth:850,padding:'30px 0'}}><h2>Stitching Affective Light</h2><p>A Co-Design Method for Personalizable Illuminated Embroidery</p><p>研究提出从个人经验出发的六阶段共创方法。RippleGlow 是研究者制作的完整案例，用于探索持续的刺绣图形与变化的光场如何共同承载表达。</p><ol style={{paddingLeft:24,lineHeight:2.2}}><li>确定表达边界：什么可以被看见，何时保留沉默。</li><li>建立个人情感词汇：从情境、感受与隐喻出发。</li><li>构成刺绣图案：选择纹样、密度、线条与肌理。</li><li>考虑放置位置与观看者：将可见性放回具体场景。</li><li>编排光色与节奏：为个人感受赋予可变化的表达。</li><li>制作、体验与修订：在材料呈现中重新调整。</li></ol><h3>原型与研究进展</h3><p>当前原型可以选择预编程状态；重新定义颜色与节奏的对应关系仍需修改 Arduino 配置并获得技术支持。论文记录方法设计与研究者案例，尚未开展参与者工作坊验证。</p><p><a href="/rippleglow/stitching-affective-light.pdf" target="_blank" rel="noreferrer">阅读研究稿 PDF · 17 页 ↗</a></p></div>:<><p className="sheet-hint">完整构图与局部光色状态 / 拖动图片移动，拖动四角缩放 / 照片记录光色，节奏设计详见研究稿</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`rippleglow-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" decoding="async" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">查看大图 ↗</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>RIPPLEGLOW / 2026</span><span>{label} / 0{i+1}</span></div></div></TabsContent>)}
 </Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>15 / RippleGlow</span></footer></div>
}

const moonlinkCategories=[['intro','作品简介'],['board','项目展板'],['archive','设计档案'],['cards','卡片'],['book','小册子'],['photos','图片记录']] as const;
function MoonlinkProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,Math.min(850,width<760?width-140:width-380));
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>月链 / MOON-LINK</span><button onClick={onReset}>恢复物料排列</button></header>
 <div className="dossier-heading"><span>档案 16 / 机器人设计</span><h1>月链 MOON-LINK</h1><p>可变形链式结构 · 贴地感知 · 原位采样</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="实验分类">{moonlinkCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {moonlinkCategories.map(([key,label],i)=>{const items=moonlinkAssets.filter(a=>a.group===key);let offset=20;const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+110;return y});return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>月链</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><img src="/moonlink/cover.jpg" alt="月链机器人设计封面"/></figure><div className="dossier-copy"><h2>在不同地形之间，<br/>改变探索的形态。</h2><p>{works[15].desc}</p><p>团队：Trần Minh Anh、Trần Khánh Vy、Tran Song Ha Vy、庞仁浩、张雨琦。</p><p>报纸、任务档案与卡片作为概念叙事物料，构建月球探索的使用情境。小册子按原始页码排列。</p><button onClick={()=>setCategory('board')}>查看项目展板 →</button></div><ProjectStudy kind="moon"/></div>:<><p className="sheet-hint">{label} / 点击图片查看大图</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`moonlink-${key}-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" decoding="async" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">查看大图 ↗</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>MOON-LINK</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>16 / 月链</span></footer></div>
}

const solarCategories=[["intro","项目概览"],["boards","全览与版式"],["spring","春 · 立春至谷雨"],["summer","夏 · 立夏至大暑"],["autumn","秋 · 立秋至霜降"],["winter","冬 · 立冬至大寒"]];
function SolarProject({width,reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('intro');const z=useRef(5);
 const cardWidth=Math.max(180,Math.min(850,width<760?width-140:width-380));
 return <div className="dossier-page prediction-dossier"><header className="thin-nav"><button onClick={onBack}>← 文件柜</button><span>二十四节气 / TWENTY-FOUR SOLAR TERMS</span><button onClick={onReset}>恢复物料排列</button></header>
 <div className="dossier-heading"><span>档案 17 / 字体设计</span><h1>二十四节气 TWENTY-FOUR SOLAR TERMS</h1><p>四时流转 · 以字记岁 · 24 组字形</p></div>
 <Tabs orientation="vertical" value={category} onValueChange={v=>setCategory(String(v))} className="dossier-tabs"><TabsList className="dossier-tab-list" aria-label="实验分类">{solarCategories.map(([key,label],i)=><TabsTrigger key={key} value={key} className="dossier-tab"><small>0{i+1}</small>{label}</TabsTrigger>)}</TabsList>
 {solarCategories.map(([key,label],i)=>{const items=solarAssets.filter(a=>a.group===key);let offset=20;const positions=items.map(a=>{const y=offset;offset+=cardWidth*a.height/a.width+110;return y});return <TabsContent key={key} value={key} className="dossier-panel"><div className="binder-sheet"><div className="punch-holes" aria-hidden="true"><i/><i/><i/></div><div className="sheet-heading"><span>0{i+1} / {label}</span><span>二十四节气</span></div>
 {key==='intro'?<div className="dossier-intro"><figure className="clipped-photo"><img src="/solar-terms/26.png" alt="二十四节气四时字形全览"/></figure><div className="dossier-copy"><h2>四时流转，<br/>以字记岁。</h2><p>{works[16].desc}</p><dl><dt>设计类别</dt><dd>字体设计 / 视觉实验</dd><dt>作品内容</dt><dd>24 组节气字形 / 6 张展示版面</dd></dl><button onClick={()=>setCategory('boards')}>查看全览与版式 →</button></div></div>:<><p className="sheet-hint">{label} / 点击图片查看大图</p><div className="desk dossier-photo-desk prediction-desk" style={{height:offset+35,'--prediction-width':`${cardWidth}px`} as React.CSSProperties}>{items.map((a,j)=><Paper key={a.src} id={`solar-${key}-${j+1}`} title={a.title} className="photo-print prediction-print" reset={reset} x={10} y={positions[j]} raise={()=>++z.current}><a href={a.original} target="_blank" rel="noreferrer"><img src={a.src} alt={a.title} loading="lazy" decoding="async" draggable={false}/></a><div className="image-caption">{a.title} / <a href={a.original} target="_blank" rel="noreferrer">查看大图 ↗</a></div></Paper>)}</div></>}
 <div className="sheet-footer"><span>TWENTY-FOUR SOLAR TERMS</span><span>{label} / 0{i+1}</span></div></div></TabsContent>})}</Tabs><footer className="dossier-footer"><button onClick={onBack}>← 返回首页文件柜</button><span>17 / 二十四节气</span></footer></div>
}

function CatStack({open}:{open:(key:string)=>void}){
 const start=useRef<number|null>(null);
 return <div className="cat-stack-stage">
  <div className="cat-stack">
   {['main','grey','square'].map(key=>{
    const cover=catAssets.find(a=>a.group===key)!;
    return <button key={key} className={'cat-layer cat-layer-'+key} aria-label={'翻开'+cover.title.split(' /')[0]}
     onPointerDown={e=>{start.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}
     onPointerUp={e=>{if(start.current!==null&&Math.abs(e.clientX-start.current)>24)open(key);start.current=null}}
     onPointerCancel={()=>start.current=null} onClick={()=>open(key)}>
     <img src={cover.src} alt={cover.title} draggable={false}/>
    </button>
   })}
  </div>
  <p>点击任一封面翻开书册</p>
 </div>
}
const catCategories=[["stack","套书封面"],["intro","项目概览"],["main","主书册"],["grey","灰色附册"],["square","方形册"],["display","书籍展示"]];
function CatProject({reset,onReset,onBack}:{width:number,reset:number,onReset:()=>void,onBack:()=>void}){
 const [category,setCategory]=useState('stack'),[page,setPage]=useState(0);
 const [fromStack,setFromStack]=useState(false);
 const stage=useRef<HTMLDivElement>(null),z=useRef(5);
 const [space,setSpace]=useState({width:600,height:400});
 useEffect(()=>{const el=stage.current;if(!el)return;const observer=new ResizeObserver(()=>setSpace({width:el.clientWidth,height:el.clientHeight}));observer.observe(el);return()=>observer.disconnect()},[]);
 const items=category==='intro'||category==='stack'?[catAssets[0]]:catAssets.filter(a=>a.group===category);
 const current=items[Math.min(page,items.length-1)];
 const cardWidth=Math.max(60,Math.min(space.width-32,(space.height-110)*current.width/current.height));
 const cardHeight=cardWidth*current.height/current.width+90;
 const isBook=['main','grey','square'].includes(category);
 const bookSheets=items.flatMap(a=>a.width/a.height>.95&&category!=='square'||category==='square'&&a.width/a.height>1.5?[{src:a.src,half:'left'},{src:a.src,half:'right'}]:[{src:a.src}]);
 const bookAspect=category==='square'?1.83:1.22;
 function choose(key:string,opened=false){setFromStack(opened);setCategory(key);setPage(0)}
 return <div className="cat-fit-reader"><header className="cat-reader-header"><button onClick={onBack}>← 文件柜</button><h1>猫的另一种形状 <small>CAT / ANOTHER FORM</small></h1><button onClick={onReset}>适应窗口 / 复位</button></header>
 <nav className="cat-reader-tabs" aria-label="书籍分类">{catCategories.map(([key,label])=><button key={key} aria-pressed={category===key} onClick={()=>choose(key)}>{label}</button>)}</nav>
 <div className="cat-reader-body"><div className="cat-reader-stage" ref={stage} style={{'--prediction-width':`${cardWidth}px`,'--cat-book-width':`${Math.max(80,Math.min(space.width-48,(space.height-110)*bookAspect))}px`} as React.CSSProperties}>
 {category==='stack'?<CatStack open={key=>choose(key,true)}/>:isBook?<Booklet openFromStack={fromStack} key={`${category}-${reset}`} pages={bookSheets} pdf={`/cat-book/${category}.pdf`} title="猫的另一种形状" aspect={bookAspect} singleCover/>:<Paper key={`${category}-${page}`} id={`cat-${category}-${page}`} title={current.title} className="photo-print prediction-print" reset={reset} x={Math.max(12,(space.width-cardWidth)/2)} y={Math.max(10,(space.height-cardHeight)/2)} raise={()=>++z.current}><img src={current.src} alt={current.title} draggable={false}/><div className="image-caption"><a href={current.original} target="_blank" rel="noreferrer">查看原文件 ↗</a></div></Paper>}
 </div>{category==='intro'&&<aside className="cat-reader-description"><h2>从一只猫开始，观察与转译。</h2><p>{works[17].desc}</p><button onClick={()=>choose('main')}>阅读主书册 →</button></aside>}</div>
 <footer className="cat-reader-footer">{isBook?<button onClick={()=>choose('stack')}>← 返回套书封面</button>:category==='stack'?<span/>:<div><button disabled={page===0} onClick={()=>setPage(n=>n-1)}>← 上一页</button><span aria-live="polite">{page+1} / {items.length}</span><button disabled={page===items.length-1} onClick={()=>setPage(n=>n+1)}>下一页 →</button></div>}<nav aria-label="完整 PDF"><a href="/cat-book/main.pdf" target="_blank" rel="noreferrer">主书册 ↗</a><a href="/cat-book/grey.pdf" target="_blank" rel="noreferrer">灰色附册 ↗</a><a href="/cat-book/square.pdf" target="_blank" rel="noreferrer">方形册 ↗</a></nav></footer></div>
}
const riverBoards = [
 ['黄河渡口与白塔山','从浮桥、铁桥到山门，老照片与剖面记录了两岸往来的路径。'],
 ['古今空间对照','对照桥头、河岸、山脚与眺望点的变化，寻找步行路线中断的位置。'],
 ['南京牛首山文化旅游区','沿着挡墙、林间平台和水面行走，观察场地怎样把一段历史带入游览过程。'],
 ['奥克兰 Maungawhau Tihi','沿火山口边缘展开的步道，如何让人靠近遗址，同时保护敏感地表？'],
 ['福州森林步道','坡道、折返与观景平台交替出现，行进的节奏也随视野开合而改变。'],
 ['从黄河到白塔','穿过中山桥，在北岸读一段桥史，沿水边停留，再循着有遮蔽的山廊登高。抵达白塔下，回望来时的桥。'],
 ['河岸、山坡与山顶','河岸平台、带顶步廊和山顶眺台，分别回应亲水、登高与回望三种体验。'],
 ['北岸空间节点','将桥头展亭、滨水平台、山门与庭院落到同一张图上，梳理它们与现有道路的关系。'],
 ['游线与景观剖面','沿剖面追踪步行者从河边到山上的视线，比较主路、滨水支路和庭院环线。'],
 ['路径推演','把直达轴线、分散展亭与连续台地并置比较，选择沿坡串联、途中可以停留的路径。'],
 ['总体平面','从黄河岸边到白塔，十八处节点串联滨水空间、历史入口、文化场地、山间庭院与山顶眺台。'],
] as const;
const riverSections = [['历史沿革',10],['案例研究',12],['设计愿景',15],['空间策略',16],['总体平面',20]] as const;

function LanzhouProject({onBack}:{onBack:()=>void}){
 const [page,setPage]=useState(15);
 const [reset,setReset]=useState(0);
 const stage=useRef<HTMLDivElement>(null);
 const [space,measure]=useState({width:0,height:0});
 const z=useRef(5);
 const [title,caption]=riverBoards[page-10];
 const src='/lanzhou/p'+page+'.png';
 const change=(n:number)=>setPage(Math.max(10,Math.min(20,n)));
 useEffect(()=>{
  const element=stage.current!;
  const fit=()=>measure({width:element.clientWidth,height:element.clientHeight});
  fit();
  const observer=new ResizeObserver(fit);
  observer.observe(element);
  function keys(e:KeyboardEvent){
   if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('.image-inspector'))return;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    setPage(p=>Math.max(10,Math.min(20,p+(e.key==='ArrowLeft'?-1:1))));
   }
  }
  window.addEventListener('keydown',keys);
  return()=>{observer.disconnect();window.removeEventListener('keydown',keys)};
 },[]);
 useEffect(()=>{stage.current?.scrollTo(0,0)},[page,reset]);
 const cardWidth=Math.max(100,Math.min(space.width-24,(space.height-80)*1191/842));
 const cardHeight=cardWidth*842/1191+56;
 return <div className="cat-fit-reader river-reader">
  <header className="cat-reader-header"><button onClick={onBack}>← 文件柜</button>
   <h1>从黄河到白塔 <small>LANZHOU / FROM THE YELLOW RIVER TO THE WHITE PAGODA</small></h1>
   <button onClick={()=>setReset(n=>n+1)}>适应窗口 / 复位</button>
  </header>
  <nav className="cat-reader-tabs" aria-label="景观设计章节">
   {riverSections.map(([name,start],i)=><button key={start} aria-pressed={page>=start&&page<(riverSections[i+1]?.[1]??21)} onClick={()=>change(start)}>{name}</button>)}
  </nav>
  <div className="river-body">
   <div ref={stage} className="cat-reader-stage" style={{'--prediction-width':cardWidth+'px'} as React.CSSProperties}>
    {space.width>0&&<Paper id={'P'+page} key={page} title={title} reset={reset} raise={()=>++z.current} className="prediction-print river-board" x={Math.max(8,(space.width-cardWidth)/2)} y={Math.max(8,(space.height-cardHeight)/2)}>
     <img src={'/lanzhou/p'+page+'.jpg'} data-full={src} alt={'P'+page+' · '+title} width={1191} height={842} draggable={false}/>
    </Paper>}
   </div>
   <aside className="river-info">
    <div className="river-kicker">兰州 · 中山桥—白塔山<span>GIS 综合分析 / 景观设计</span></div>
    <div aria-live="polite"><h2>{title}</h2><p>{caption}</p></div>
    <nav aria-label="按展板页码跳转">{riverBoards.map(([name],i)=>
     <button key={i} aria-label={'P'+(i+10)+' '+name} title={name} onClick={()=>change(i+10)} aria-current={page===i+10?'page':undefined}>{i+10}</button>)}
    </nav>
   </aside>
  </div>
  <footer className="cat-reader-footer">
   <div><button disabled={page===10} onClick={()=>change(page-1)}>← 上一页</button><span>P{page} · {page-9}/11</span><button disabled={page===20} onClick={()=>change(page+1)}>下一页 →</button></div>
   <small>拖动展板移动 · 拖动四角缩放 · 双击看大图</small>
   <a href={src} target="_blank" rel="noreferrer">查看原图 ↗</a>
  </footer>
 </div>
}
