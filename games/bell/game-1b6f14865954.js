/*! The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
const ASSETS={"web":true,"faces":["./art/general-10-6c0526e0332d.webp","./art/general-11-6724a26ca9ee.webp","./art/general-12-1942a2c5dbb2.webp","./art/general-13-88baa849cfc4.webp","./art/general-14-3211bb74676f.webp","./art/general-15-bc326b545463.webp","./art/general-16-873a552cac80.webp","./art/general-17-f670e25a51e0.webp","./art/general-18-f0e587118f62.webp","./art/general-19-a1a22749ca59.webp","./art/general-20-7de96ed4db54.webp","./art/general-21-df17584c277d.webp","./art/general-22-4b9bd334ee78.webp","./art/general-23-141b270069cd.webp","./art/general-24-5ffd04c709a0.webp","./art/general-25-37e796ef0efd.webp","./art/general-26-d0e02d58551e.webp","./art/general-27-fc3a7f19e373.webp","./art/general-28-29a8e11d97a5.webp","./art/general-29-e7dfe8491d54.webp"],"stats":[{"name":"城钟","file":"Bastion.glb","tris":46112,"size":[1.802,2.363,1.125],"portrait":{"name":"城钟","file":"殿堂/Bastion.glb","tris":114350,"size":[1.802,2.338,1.126]}},{"name":"赤隼","file":"Kestrel.glb","tris":43328,"size":[1.306,2.451,1.063],"portrait":{"name":"赤隼","file":"殿堂/Kestrel.glb","tris":103474,"size":[1.306,2.451,1.063]}},{"name":"白烛","file":"Votive.glb","tris":50756,"size":[1.073,2.294,0.985],"portrait":{"name":"白烛","file":"殿堂/Votive.glb","tris":115130,"size":[1.087,2.294,0.911]}},{"name":"夜枭","file":"Owl.glb","tris":41060,"size":[1.856,2.265,0.993],"portrait":{"name":"夜枭","file":"殿堂/Owl.glb","tris":104272,"size":[1.887,2.265,1.092]}},{"name":"铸母","file":"Foundress.glb","tris":55764,"size":[1.882,2.279,0.869],"portrait":{"name":"铸母","file":"殿堂/Foundress.glb","tris":118948,"size":[1.882,2.279,0.862]}},{"name":"棘后","file":"Thorn.glb","tris":45052,"size":[1.872,2.44,0.937],"portrait":{"name":"棘后","file":"殿堂/Thorn.glb","tris":100974,"size":[1.879,2.455,0.951]}},{"name":"锈牙","file":"Tusk.glb","tris":40184,"size":[1.577,2.367,1.04],"portrait":{"name":"锈牙","file":"殿堂/Tusk.glb","tris":85922,"size":[1.577,2.367,1.04]}},{"name":"弦月","file":"Lune.glb","tris":47852,"size":[1.167,2.442,0.905],"portrait":{"name":"弦月","file":"殿堂/Lune.glb","tris":111620,"size":[1.737,2.442,0.982]}},{"name":"冥曜","file":"Obelisk.glb","tris":43348,"size":[1.766,2.457,1.027],"portrait":{"name":"冥曜","file":"殿堂/Obelisk.glb","tris":105786,"size":[1.766,2.457,0.952]}},{"name":"霜角","file":"Rime.glb","tris":78708,"size":[1.651,2.503,1.02],"portrait":{"name":"霜角","file":"殿堂/Rime.glb","tris":139678,"size":[1.761,2.503,1.02]}}],"data":["./models/field-bastion-4614302805a7.bin","./models/field-kestrel-1a64b7c778d2.bin","./models/field-votive-75cbf96674f5.bin","./models/field-owl-e07338b3705f.bin","./models/field-foundress-6520a06bedf2.bin","./models/field-thorn-ce137e7dfd59.bin","./models/field-tusk-33c7b7af78d3.bin","./models/field-lune-fa79dcec760f.bin","./models/field-obelisk-a6a60145e21e.bin","./models/field-rime-a3a91d124324.bin","./models/hall-bastion-c14f95a09cf9.bin","./models/hall-kestrel-f57df365649b.bin","./models/hall-votive-fb73ef6936e6.bin","./models/hall-owl-bd49ba7b3013.bin","./models/hall-foundress-b6655ef52fbc.bin","./models/hall-thorn-ffa0a615f0a4.bin","./models/hall-tusk-48f6516322af.bin","./models/hall-lune-84f0b96ff9c2.bin","./models/hall-obelisk-bb03fca38999.bin","./models/hall-rime-1523da20a7dc.bin","./models/site-keep-3288d58e5ec6.bin","./models/site-greatbell-e9e06689bbd0.bin","./models/site-citadel-e99a433b2c5f.bin","./models/site-windmill-4e795a05ff29.bin","./models/site-sawmill-57172b9d78f7.bin","./models/site-ironmine-9a088ee4a832.bin","./models/site-watch-5865cdd44e37.bin","./models/site-camp-e909c814cbb2.bin","./models/site-shrine-1ff0dc27f5b9.bin","./models/site-outpost-0f5610a89221.bin"],"pic":["./art/heroes-0-43af73c9f5b5.webp","./art/heroes-1-3e50c74e271b.webp","./art/heroes-2-48d24d1efb1e.webp","./art/valley-9e97cfb3109e.webp","./art/terrain-3328be32ba8a.webp","./art/units-6cc99b4c3f6b.webp","./art/citadels-637ed78ce341.webp","./art/army1-56b849c91342.webp","./art/army2-aa5d2654cd3d.webp","./art/hall-2489021fc117.webp"],"audio":[["./voice/0-0-d0e731195b42.mp3","./voice/0-1-21a27e975733.mp3","./voice/0-2-e48d24f8243e.mp3","./voice/0-3-7d098e7efe91.mp3"],["./voice/1-0-0f3ce57680a7.mp3","./voice/1-1-75d664b59da6.mp3","./voice/1-2-6ac44215e3c9.mp3","./voice/1-3-5bcf92514aff.mp3"],["./voice/2-0-9c30eb2df2eb.mp3","./voice/2-1-b9be89ef9c65.mp3","./voice/2-2-eedbc3ee2dc8.mp3","./voice/2-3-4897f6b6ba4a.mp3"],["./voice/3-0-861864f87193.mp3","./voice/3-1-2c1d9fd7dc0c.mp3","./voice/3-2-ae9dcb46c2a8.mp3","./voice/3-3-9c9091bd0fe2.mp3"],["./voice/4-0-adea7ffa54ae.mp3","./voice/4-1-3827fa283e80.mp3","./voice/4-2-9cae12a0b6dc.mp3","./voice/4-3-a7311563aff4.mp3"],["./voice/5-0-8f48dd86a712.mp3","./voice/5-1-51fdaeded25a.mp3","./voice/5-2-45219e947535.mp3","./voice/5-3-7abfa46bd49d.mp3"],["./voice/6-0-c3bdb36f7d1e.mp3","./voice/6-1-1132a4bedf1a.mp3","./voice/6-2-67bc90dd7c65.mp3","./voice/6-3-c7d0d20e96be.mp3"],["./voice/7-0-9a9183dd44ae.mp3","./voice/7-1-3e152ffdb720.mp3","./voice/7-2-8c0317adf877.mp3","./voice/7-3-097ea10024ac.mp3"],["./voice/8-0-2f7da5c527fb.mp3","./voice/8-1-2b8ad58b113f.mp3","./voice/8-2-83d2834dfcbb.mp3","./voice/8-3-5ef2f22bbed2.mp3"],["./voice/9-0-25f653c7d0a1.mp3","./voice/9-1-587d36f151b3.mp3","./voice/9-2-7d4fd917910c.mp3","./voice/9-3-cb8b2ad6426f.mp3"],["./voice/10-0-c0b14b29a282.mp3","./voice/10-1-df22cfa76207.mp3","./voice/10-2-4c9ec1690c53.mp3","./voice/10-3-41bcb22fe016.mp3"],["./voice/11-0-6c91f19382a8.mp3","./voice/11-1-30a0fbbb7bac.mp3","./voice/11-2-f08581a0ce82.mp3","./voice/11-3-ca23ae6d1908.mp3"],["./voice/12-0-88afc287953d.mp3","./voice/12-1-1ba26fbf4949.mp3","./voice/12-2-372135c20962.mp3","./voice/12-3-7708b1987229.mp3"],["./voice/13-0-05be819d24ea.mp3","./voice/13-1-bdab810a5a8a.mp3","./voice/13-2-53c532ee4502.mp3","./voice/13-3-a279ef9fa8d0.mp3"],["./voice/14-0-93e02be5f84b.mp3","./voice/14-1-f15414fbeb5a.mp3","./voice/14-2-039643bace57.mp3","./voice/14-3-ce30e8322866.mp3"],["./voice/15-0-e9c55f1f6328.mp3","./voice/15-1-3e0d93217c02.mp3","./voice/15-2-94a0ea9dd3c6.mp3","./voice/15-3-32f684c6442a.mp3"],["./voice/16-0-7f5ae3e580df.mp3","./voice/16-1-1a2981ddbe09.mp3","./voice/16-2-165a890aa18a.mp3","./voice/16-3-0479c31c890b.mp3"],["./voice/17-0-c37afe3c4f31.mp3","./voice/17-1-22bafbf36498.mp3","./voice/17-2-6384fbf58358.mp3","./voice/17-3-80835212b373.mp3"],["./voice/18-0-dbd221c15571.mp3","./voice/18-1-46e50967561c.mp3","./voice/18-2-44f58330d26a.mp3","./voice/18-3-6e0b9ebb84b0.mp3"],["./voice/19-0-b31b0731f073.mp3","./voice/19-1-f063d9acaa61.mp3","./voice/19-2-75de576c7346.mp3","./voice/19-3-5688922de119.mp3"],["./voice/20-0-d05e30b995bb.mp3","./voice/20-1-368ba8e4ae15.mp3","./voice/20-2-f25a19f78e25.mp3","./voice/20-3-447c5fe0b449.mp3"],["./voice/21-0-d4c9616ca86d.mp3","./voice/21-1-e888e08faec9.mp3","./voice/21-2-ae87e102d9a5.mp3","./voice/21-3-32d6a2a87a37.mp3"],["./voice/22-0-309111b6d7e8.mp3","./voice/22-1-8fcbccaf4920.mp3","./voice/22-2-b6d67fd1a949.mp3","./voice/22-3-ae74d86d47d7.mp3"],["./voice/23-0-170c746af5a5.mp3","./voice/23-1-c40890951d2b.mp3","./voice/23-2-cb50fe97a09f.mp3","./voice/23-3-83e2f2239081.mp3"],["./voice/24-0-71c38c9c09fe.mp3","./voice/24-1-5262cf76d5d2.mp3","./voice/24-2-fe4b212e2fd9.mp3","./voice/24-3-aae0f3c1035c.mp3"],["./voice/25-0-6c561fdef2b0.mp3","./voice/25-1-46689994b8cc.mp3","./voice/25-2-50896d56f188.mp3","./voice/25-3-b54ed63001a6.mp3"],["./voice/26-0-476d593cc91a.mp3","./voice/26-1-fbfffa111eac.mp3","./voice/26-2-524fbf4691f7.mp3","./voice/26-3-8b0454e304d2.mp3"],["./voice/27-0-4315625bfde8.mp3","./voice/27-1-7f57b5767485.mp3","./voice/27-2-d6848ae02d16.mp3","./voice/27-3-81cbed7996d2.mp3"],["./voice/28-0-ef1616c32233.mp3","./voice/28-1-ec297b46114d.mp3","./voice/28-2-295a5b898151.mp3","./voice/28-3-59f43a908f44.mp3"],["./voice/29-0-dedf96e224a7.mp3","./voice/29-1-e053ed4da298.mp3","./voice/29-2-1d91628c262a.mp3","./voice/29-3-384705368005.mp3"]],"lines":[{"name":"城钟","voice":"Eddy","lines":["钟声落下时，站到我身后。","盾墙向前，跟紧我。","钟门，合拢！","我能多守住一些人了。"]},{"name":"赤隼","voice":"Reed","lines":["我只需要一道缝隙。","展开双翼，抢下先机！","赤焰，俯冲！","再快一点，风就追不上我了。"]},{"name":"白烛","voice":"Tingting","lines":["天亮之前，我会数清每一个人。","灯在这里，别掉队。","光，照亮归途。","我记住了他们的名字。"]},{"name":"夜枭","voice":"Shelley","lines":["黑夜也有它的回声。","沿着阴影，悄悄走。","我看到你了。","更远的地方，也看得清了。"]},{"name":"铸母","voice":"Grandma","lines":["你听，连城墙都有心跳。","传动正常，开始推进。","全机组，过载！","校准完成，效率提升。"]},{"name":"棘后","voice":"Flo","lines":["我的孩子在每一寸泥土里醒来。","孩子们，去寻找新的巢穴。","破茧吧！","我听见新的心跳。"]},{"name":"锈牙","voice":"Rocko","lines":["把他们的城门搬回去当桌子！","出发！好东西都归咱！","让炉子烧起来！","哈！这才够劲儿！"]},{"name":"弦月","voice":"Meijia","lines":["我见过海天相接时的另一条路。","顺着星光前行。","月影，藏起我们。","又一颗星，亮了。"]},{"name":"冥曜","voice":"Grandpa","lines":["古老的誓约依然有效。","古老的军团，醒来。","日蚀降临。","时间，依然听我号令。"]},{"name":"霜角","voice":"Reed","lines":["能翻过这座山的，都是我的兄弟。","跟着狼群，踏过雪线。","寒冬，听我号令！","白岭的风，吹得更烈了。"]},{"name":"潮锚","voice":"Eddy","lines":["船可以沉，堤坝不能倒。","向潮头进军。","带兵 +25！","下一道浪，我来挡。"]},{"name":"朱鹭","voice":"Reed","lines":["白羽落下之前，战斗就会结束。","迎风列队。","率突骑伤害 +25%！","我的翼尖更快了。"]},{"name":"青灯","voice":"Tingting","lines":["一盏灯，能引一百人回家。","药箱跟紧。","战斗每秒恢复 1.4 人！","再远也能救回来。"]},{"name":"幽镜","voice":"Shelley","lines":["镜背还有一只眼。","不要留下脚印。","率射手伤害 +22%！","镜面没有裂痕。"]},{"name":"钨心","voice":"Grandma","lines":["我的心脏每分钟敲击七百次。","打开阀门。","采集速度 +45%！","压力正常。"]},{"name":"荆铃","voice":"Flo","lines":["别吓醒花苞里的小家伙。","随花粉前行。","战利品 +18%！","一座新的蜂房。"]},{"name":"赤砧","voice":"Rocko","lines":["我认得每一道焊缝。","把铁砧带上。","攻城增伤 28%！","旧铁也能锻成王冠。"]},{"name":"流萤","voice":"Meijia","lines":["星光从不走直线。","跟上光点。","行军速度 +32%！","又有一颗星亮了。"]},{"name":"玄沙","voice":"Grandpa","lines":["沙漏会记下每一场胜利。","沙暴正在靠近。","野战伤害 +25%！","新的时刻，新的誓言。"]},{"name":"雪鸦","voice":"Reed","lines":["雪会替我藏好脚印。","沿山脊走。","雪原行军加速 80%！","雪线在我脚下。"]},{"name":"铁幕","voice":"Eddy","lines":["我身后还有一整座城。","收拢盾阵。","率重卫减伤 22%！","城门多了一道锁。"]},{"name":"焚羽","voice":"Reed","lines":["向太阳借一把火。","掠过山巅。","首 5 秒普攻 +40%！","这双翼不怕火。"]},{"name":"晨祷","voice":"Tingting","lines":["晨钟是旅人的第一声问候。","向黎明走。","带兵 +15！","愿你的征途平安。"]},{"name":"雨隼","voice":"Shelley","lines":["叶尖在告诉我方向。","避开枯枝。","在密林减伤 30%！","我能听见更远的雨。"]},{"name":"岚机","voice":"Grandma","lines":["雷电正沿着导线攀升。","校正航向。","铁矿采集加速 90%！","风暴已在掌握。"]},{"name":"毒绡","voice":"Flo","lines":["最安静的菌丝生长得最快。","孢子已经散开。","敌军半血以下增伤 35%！","绿潮越过城墙。"]},{"name":"铜喉","voice":"Rocko","lines":["鼓点就是我们的脚步。","一二，前进！","集结作战伤害 +25%！","让山谷也跟着唱。"]},{"name":"海澜","voice":"Meijia","lines":["每一片海都有两次黎明。","趁着涨潮。","浅水行军加速 120%！","风向转了。"]},{"name":"蚀星","voice":"Grandpa","lines":["星辰沉入我的杯中。","循着暗影。","胜利额外获得 9 辉晶！","长夜还未过去。"]},{"name":"苍狼","voice":"Reed","lines":["狼群不抛下同伴。","把猎物围起来。","兵力过半时减伤 18%！","今天由我带路。"]}]};
(()=>{var n0=Object.defineProperty;var i0=(n,e)=>{for(var t in e)n0(n,t,{get:e[t],enumerable:!0})};var Ri=["#74e6ff","#ff9171"],Ya=["\u84DD\u6E7E\u76DF","\u8D64\u5CAD\u76DF"],Ls=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),Ds=n=>({x:n?90:10,y:30});function Oh(n=1){return{round:n,tick:0,scores:[0,0],army:[],posts:[{x:30,y:16},{x:50,y:30},{x:70,y:44}].map(e=>({...e,progress:0,owner:-1})),flags:[],messages:[],next:1}}function Za(n,e,t=!1){let i=n.next++,s={id:i,team:e,bot:t,...Ds(e),hp:100,energy:0,flags:2,seen:n.tick};return n.army.push(s),s}function kf(n,e,t){if(!(!e||n.end||!t)){if(t.chat&&typeof t.chat=="string"){let i=t.chat.trim().slice(0,60);i&&!(e.mute>n.tick)&&(n.messages.push({team:e.team,id:e.id,text:i}),e.mute=n.tick+4,n.messages.length>64&&n.messages.shift());return}if(!e.down){if(t.flag){if(!e.flags||n.flags.some(i=>Ls(e,i)<9)||Ls(e,Ds(1-e.team))<14)return;n.flags.push({x:e.x,y:e.y,team:e.team,hp:65}),e.flags--;return}Number.isFinite(t.x)&&Number.isFinite(t.y)&&(e.goal={x:Math.max(1,Math.min(99,t.x)),y:Math.max(1,Math.min(59,t.y))})}}}function zf(n){if(n.tick++,n.end){if(n.tick>=n.end+50){let i=n.army.filter(s=>s.bot||s.seen>n.tick-75);Object.assign(n,Oh(n.round+1),{end:0});for(let s of i){let r=Za(n,s.team,s.bot);n.army.pop();for(let o of Object.keys(s))delete s[o];Object.assign(s,r),n.army.push(s)}}return}n.army=n.army.filter(i=>i.bot||i.seen>=n.tick-75);let e=new Map,t=n.posts.map(()=>[0,0]);for(let i of n.army){if(i.down){if(n.tick<i.down)continue;Object.assign(i,{...Ds(i.team),down:0,hp:100,energy:0})}if(i.bot&&!i.goal&&n.tick%32===1&&(i.goal={...n.posts[(i.id+Math.floor(n.tick/210))%3]}),i.goal){let r=Math.min(1,1.42/Math.max(Ls(i,i.goal),.01));i.x+=(i.goal.x-i.x)*r,i.y+=(i.goal.y-i.y)*r,r===1&&(i.goal=null)}let s=64*(i.y>>3)+(i.x>>3)+1024*i.team;e.has(s)||e.set(s,[]),e.get(s).push(i),n.posts.forEach((r,o)=>{Ls(i,r)<8&&t[o][i.team]++}),i.target=null,i.damage=0}for(let i of n.army){if(i.down)continue;let s=7;for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){let a=e.get(64*((i.y>>3)+r)+(i.x>>3)+o+1024*(1-i.team));if(a)for(let c=0;c<Math.min(a.length,12);c++){let l=a[(i.id+n.tick+c)%a.length],h=Ls(i,l);h<s&&(i.target=l.id,s=h,i.victim=l)}}i.target&&(i.energy+=10,i.victim.damage+=i.energy>=100?18:3,i.energy>=100&&(i.energy=0),delete i.victim),Ls(i,Ds(i.team))<8&&(i.hp=Math.min(100,i.hp+5));for(let r of n.flags)Ls(i,r)<9&&(r.team===i.team?i.hp=Math.min(100,i.hp+1):r.hp-=3)}n.flags=n.flags.filter(i=>i.hp>0);for(let i of n.army)!i.down&&(i.hp-=i.damage)<=0&&(i.hp=0,i.down=n.tick+30,i.goal=null);n.posts.forEach((i,s)=>{let[r,o]=t[s];i.progress=Math.min(15,Math.max(-15,i.progress+Math.sign(r-o))),i.progress||(i.owner=-1),Math.abs(i.progress)===15&&(i.owner=i.progress>0?0:1),i.owner>=0&&n.tick%5===0&&n.scores[i.owner]++}),(Math.max(...n.scores)>=120||n.tick>=1500)&&(n.end=n.tick)}function Hf(n,e,t){let i=n.army.filter(s=>!t||Math.abs(s.x-e.x)<=32&&Math.abs(s.y-e.y)<=20);return{id:e.id,team:e.team,round:n.round,tick:n.tick,end:n.end,scores:n.scores,posts:n.posts,flags:n.flags,messages:n.messages.filter(s=>s.team===e.team).slice(-4),army:i,total:n.army.length}}var ds={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wp=0,yu=1,Tp=2;var vu=1,Zr=2,gi=3,Zn=0,Jt=1,_n=2,Vi=0,Hs=1,Mu=2,bu=3,Su=4,Ep=5,ls=100,Ap=101,Rp=102,Cp=103,Ip=104,Pp=200,Lp=201,Dp=202,Np=203,vl=204,Ml=205,Up=206,Fp=207,Op=208,Bp=209,kp=210,zp=211,Hp=212,Vp=213,Gp=214,Hl=0,Vl=1,Gl=2,Vs=3,Wl=4,Xl=5,ql=6,Yl=7,Zl=0,Wp=1,Xp=2,Gi=0,qp=1,Yp=2,Zp=3,Kl=4,Kp=5,jp=6,Jp=7,uu="attached",$p="detached",wu=300,Qs=301,er=302,jl=303,Jl=304,aa=306,cs=1e3,ri=1001,Nr=1002,Kt=1003,$l=1004;var tr=1005;var cn=1006,Kr=1007;var Qn=1008;var ei=1009,Tu=1010,Eu=1011,jr=1012,Ql=1013,ps=1014,Bn=1015,Jr=1016,ec=1017,tc=1018,$r=1020,Au=35902,Ru=35899,Cu=1021,Iu=1022,En=1023,Ur=1026,Qr=1027,nc=1028,ic=1029,Pu=1030,sc=1031;var rc=1033,la=33776,ca=33777,ha=33778,ua=33779,oc=35840,ac=35841,lc=35842,cc=35843,hc=36196,uc=37492,dc=37496,fc=37808,pc=37809,mc=37810,gc=37811,_c=37812,xc=37813,yc=37814,vc=37815,Mc=37816,bc=37817,Sc=37818,wc=37819,Tc=37820,Ec=37821,Ac=36492,Rc=36494,Cc=36495,Ic=36283,Pc=36284,Lc=36285,Dc=36286,Qp=2200,em=2201,tm=2202,Gs=2300,Ws=2301,yl=2302,ks=2400,zs=2401,Uo=2402,Nc=2500,nm=2501,Lu=0,da=1,eo=2,im=3200,sm=3201;var Uc=0,rm=1,Wi="",Ft="srgb",jt="srgb-linear",Fo="linear",at="srgb";var Bs=7680;var du=519,om=512,am=513,lm=514,Du=515,cm=516,hm=517,um=518,dm=519,bl=35044;var Nu="300 es",qn=2e3,Oo=2001;var Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vf=1234567,Do=Math.PI/180,Xs=180/Math.PI;function Yn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function Uu(n,e){return(n%e+e)%e}function s0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function r0(n,e,t){return n!==e?(t-n)/(e-n):0}function No(n,e,t){return(1-t)*n+t*e}function o0(n,e,t,i){return No(n,e,1-Math.exp(-t*i))}function a0(n,e=1){return e-Math.abs(Uu(n,e*2)-e)}function l0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function c0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function h0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function u0(n,e){return n+Math.random()*(e-n)}function d0(n){return n*(.5-Math.random())}function f0(n){n!==void 0&&(Vf=n);let e=Vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function p0(n){return n*Do}function m0(n){return n*Xs}function g0(n){return(n&n-1)===0&&n!==0}function _0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function x0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function y0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fa={DEG2RAD:Do,RAD2DEG:Xs,generateUUID:Yn,clamp:We,euclideanModulo:Uu,mapLinear:s0,inverseLerp:r0,lerp:No,damp:o0,pingpong:a0,smoothstep:l0,smootherstep:c0,randInt:h0,randFloat:u0,randFloatSpread:d0,seededRandom:f0,degToRad:p0,radToDeg:m0,isPowerOfTwo:g0,ceilPowerOfTwo:_0,floorPowerOfTwo:x0,setQuaternionFromProperEuler:y0,normalize:ot,denormalize:Xn},Te=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let E=Math.sqrt(S),T=Math.atan2(E,p*y);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}let M=a*y;if(c=c*m+d*M,l=l*m+f*M,h=h*m+g*M,u=u*m+_*M,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bh.copy(this).projectOnVector(e),this.sub(Bh)}reflect(e){return this.sub(Bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bh=new L,Gf=new Xt,Be=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],y=s[1],S=s[4],M=s[7],E=s[2],T=s[5],I=s[8];return r[0]=o*_+a*y+c*E,r[3]=o*m+a*S+c*T,r[6]=o*p+a*M+c*I,r[1]=l*_+h*y+u*E,r[4]=l*m+h*S+u*T,r[7]=l*p+h*M+u*I,r[2]=d*_+f*y+g*E,r[5]=d*m+f*S+g*T,r[8]=d*p+f*M+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(kh.makeScale(e,t)),this}rotate(e){return this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kh=new Be;function Fu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fm(){let n=Fr("canvas");return n.style.display="block",n}var Wf={};function Or(n){n in Wf||(Wf[n]=!0,console.warn(n))}function pm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Xf=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v0(){let n={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jt]:{primaries:e,whitePoint:i,transfer:Fo,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var je=v0();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var yr,Sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{yr===void 0&&(yr=Fr("canvas")),yr.width=e.width,yr.height=e.height;let s=yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=yr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ui(t[i]/255)*255):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},M0=0,Br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zh(s[o].image)):r.push(zh(s[o]))}else r=zh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var b0=0,Hh=new L,qt=class n extends Kn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ri,s=ri,r=cn,o=Qn,a=En,c=ei,l=n.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Yn(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cs:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cs:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=wu;qt.DEFAULT_ANISOTROPY=1;var it=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(f+1)/2,E=(p+1)/2,T=(h+d)/4,I=(u+_)/4,D=(g+m)/4;return S>M&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=I/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=D/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=I/r,s=D/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends Kn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new qt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Bo=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ka.copy(i.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),ja.subVectors(this.max,To),vr.subVectors(e.a,To),Mr.subVectors(e.b,To),br.subVectors(e.c,To),ts.subVectors(Mr,vr),ns.subVectors(br,Mr),Ns.subVectors(vr,br);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Ns.z,Ns.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Ns.z,0,-Ns.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Ns.y,Ns.x,0];return!Vh(t,vr,Mr,br,ja)||(t=[1,0,0,0,1,0,0,0,1],!Vh(t,vr,Mr,br,ja))?!1:(Ja.crossVectors(ts,ns),t=[Ja.x,Ja.y,Ja.z],Vh(t,vr,Mr,br,ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new L,new L,new L,new L,new L,new L,new L,new L],Vn=new L,Ka=new Tn,vr=new L,Mr=new L,br=new L,ts=new L,ns=new L,Ns=new L,To=new L,ja=new L,Ja=new L,Us=new L;function Vh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Us.fromArray(n,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),c=e.dot(Us),l=t.dot(Us),h=i.dot(Us);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var S0=new Tn,Eo=new L,Gh=new L,pn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):S0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let t=Eo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Eo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(Gh)),this.expandByPoint(Eo.copy(e.center).sub(Gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new L,Wh=new L,$a=new L,is=new L,Xh=new L,Qa=new L,qh=new L,Fi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Wh.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),is.copy(this.origin).sub(Wh);let r=e.distanceTo(t)*.5,o=-this.direction.dot($a),a=is.dot(this.direction),c=-is.dot($a),l=is.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wh).addScaledVector($a,d),f}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,s,r){Xh.subVectors(t,e),Qa.subVectors(i,e),qh.crossVectors(Xh,Qa);let o=this.direction.dot(qh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,e);let c=a*this.direction.dot(Qa.crossVectors(is,Qa));if(c<0)return null;let l=a*this.direction.dot(Xh.cross(is));if(l<0||c+l>o)return null;let h=-a*is.dot(qh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,d,f,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(e,t,i,s,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),o=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(w0,e,T0)}lookAt(e,t,i){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ss.crossVectors(i,Sn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ss.crossVectors(i,Sn)),ss.normalize(),el.crossVectors(Sn,ss),s[0]=ss.x,s[4]=el.x,s[8]=Sn.x,s[1]=ss.y,s[5]=el.y,s[9]=Sn.y,s[2]=ss.z,s[6]=el.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],y=i[3],S=i[7],M=i[11],E=i[15],T=s[0],I=s[4],D=s[8],x=s[12],v=s[1],R=s[5],C=s[9],U=s[13],F=s[2],z=s[6],V=s[10],J=s[14],H=s[3],K=s[7],se=s[11],de=s[15];return r[0]=o*T+a*v+c*F+l*H,r[4]=o*I+a*R+c*z+l*K,r[8]=o*D+a*C+c*V+l*se,r[12]=o*x+a*U+c*J+l*de,r[1]=h*T+u*v+d*F+f*H,r[5]=h*I+u*R+d*z+f*K,r[9]=h*D+u*C+d*V+f*se,r[13]=h*x+u*U+d*J+f*de,r[2]=g*T+_*v+m*F+p*H,r[6]=g*I+_*R+m*z+p*K,r[10]=g*D+_*C+m*V+p*se,r[14]=g*x+_*U+m*J+p*de,r[3]=y*T+S*v+M*F+E*H,r[7]=y*I+S*R+M*z+E*K,r[11]=y*D+S*C+M*V+E*se,r[15]=y*x+S*U+M*J+E*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,S=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,M=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,E=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,T=t*y+i*S+s*M+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return e[0]=y*I,e[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*I,e[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*p+i*c*p)*I,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*I,e[4]=S*I,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*I,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*I,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*I,e[8]=M*I,e[9]=(g*u*r-h*_*r-g*i*f+t*_*f+h*i*p-t*u*p)*I,e[10]=(o*_*r-g*a*r+g*i*l-t*_*l-o*i*p+t*a*p)*I,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*f-t*a*f)*I,e[12]=E*I,e[13]=(h*_*s-g*u*s+g*i*d-t*_*d-h*i*m+t*u*m)*I,e[14]=(g*a*s-o*_*s-g*i*c+t*_*c+o*i*m-t*a*m)*I,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*d+t*a*d)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,y=c*l,S=c*h,M=c*u,E=i.x,T=i.y,I=i.z;return s[0]=(1-(_+p))*E,s[1]=(f+M)*E,s[2]=(g-S)*E,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+S)*I,s[9]=(m-y)*I,s[10]=(1-(d+_))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),a=Sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let l=1/r,h=1/o,u=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=qn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===qn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Oo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=qn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===qn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Oo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Sr=new L,Gn=new ze,w0=new L(0,0,0),T0=new L(1,1,1),ss=new L,el=new L,Sn=new L,Yf=new ze,Zf=new Xt,Fn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},E0=0,Kf=new L,wr=new Xt,Pi=new ze,tl=new L,Ao=new L,A0=new L,R0=new Xt,jf=new L(1,0,0),Jf=new L(0,1,0),$f=new L(0,0,1),Qf={type:"added"},C0={type:"removed"},Tr={type:"childadded",child:null},Yh={type:"childremoved",child:null},gt=class n extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Fn,i=new Xt,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new Be}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(jf,e)}rotateY(e){return this.rotateOnAxis(Jf,e)}rotateZ(e){return this.rotateOnAxis($f,e)}translateOnAxis(e,t){return Kf.copy(e).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jf,e)}translateY(e){return this.translateOnAxis(Jf,e)}translateZ(e){return this.translateOnAxis($f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?tl.copy(e):tl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Ao,tl,this.up):Pi.lookAt(tl,Ao,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Pi),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C0),Yh.child=e,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,A0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,R0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};gt.DEFAULT_UP=new L(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new L,Li=new L,Zh=new L,Di=new L,Er=new L,Ar=new L,ep=new L,Kh=new L,jh=new L,Jh=new L,$h=new it,Qh=new it,eu=new it,as=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wn.subVectors(s,t),Li.subVectors(i,t),Zh.subVectors(e,t);let o=Wn.dot(Wn),a=Wn.dot(Li),c=Wn.dot(Zh),l=Li.dot(Li),h=Li.dot(Zh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return $h.setScalar(0),Qh.setScalar(0),eu.setScalar(0),$h.fromBufferAttribute(e,t),Qh.fromBufferAttribute(e,i),eu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($h,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(eu,r.z),o}static isFrontFacing(e,t,i,s){return Wn.subVectors(i,t),Li.subVectors(e,t),Wn.cross(Li).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),Wn.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,i),Ar.subVectors(r,i),Kh.subVectors(e,i);let c=Er.dot(Kh),l=Ar.dot(Kh);if(c<=0&&l<=0)return t.copy(i);jh.subVectors(e,s);let h=Er.dot(jh),u=Ar.dot(jh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Er,o);Jh.subVectors(e,r);let f=Er.dot(Jh),g=Ar.dot(Jh);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Ar,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return ep.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(ep,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(Er,o).addScaledVector(Ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},nl={h:0,s:0,l:0};function tu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=je.workingColorSpace){if(e=Uu(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=tu(o,r,e+1/3),this.g=tu(o,r,e),this.b=tu(o,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=mm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return je.workingToColorSpace(tn.copy(this),e),Math.round(We(tn.r*255,0,255))*65536+Math.round(We(tn.g*255,0,255))*256+Math.round(We(tn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(tn.copy(this),t);let i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Ft){je.workingToColorSpace(tn.copy(this),e);let t=tn.r,i=tn.g,s=tn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(nl);let i=No(rs.h,nl.h,t),s=No(rs.s,nl.s,t),r=No(rs.l,nl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ie;Ie.NAMES=mm;var I0=0,hn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=Hs,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=Ml,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ml&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==du&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jn=class extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new L,il=new Te,P0=0,Nt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bl,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)il.fromBufferAttribute(this,t),il.applyMatrix3(e),this.setXY(t,il.x,il.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bl&&(e.usage=this.usage),e}};var zo=class extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ho=class extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ft=class extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},L0=0,Nn=new ze,nu=new gt,Rr=new L,wn=new Tn,Ro=new Tn,Wt=new L,Ot=class n extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fu(e)?Ho:zo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Be().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,i){return Nn.makeTranslation(e,t,i),this.applyMatrix4(Nn),this}scale(e,t,i){return Nn.makeScale(e,t,i),this.applyMatrix4(Nn),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(wn.min,Ro.min),wn.expandByPoint(Wt),Wt.addVectors(wn.max,Ro.max),wn.expandByPoint(Wt)):(wn.expandByPoint(Ro.min),wn.expandByPoint(Ro.max))}wn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wt.fromBufferAttribute(a,l),c&&(Rr.fromBufferAttribute(e,l),Wt.add(Rr)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new L,c[D]=new L;let l=new L,h=new L,u=new L,d=new Te,f=new Te,g=new Te,_=new L,m=new L;function p(D,x,v){l.fromBufferAttribute(i,D),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[D].add(_),a[x].add(_),a[v].add(_),c[D].add(m),c[x].add(m),c[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,x=y.length;D<x;++D){let v=y[D],R=v.start,C=v.count;for(let U=R,F=R+C;U<F;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new L,M=new L,E=new L,T=new L;function I(D){E.fromBufferAttribute(s,D),T.copy(E);let x=a[D];S.copy(x),S.sub(E.multiplyScalar(E.dot(x))).normalize(),M.crossVectors(T,x);let R=M.dot(c[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,R)}for(let D=0,x=y.length;D<x;++D){let v=y[D],R=v.start,C=v.count;for(let U=R,F=R+C;U<F;U+=3)I(e.getX(U+0)),I(e.getX(U+1)),I(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Nt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tp=new ze,Fs=new Fi,sl=new pn,np=new L,rl=new L,ol=new L,al=new L,iu=new L,ll=new L,ip=new L,cl=new L,$e=class extends gt{constructor(e=new Ot,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ll.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(iu.fromBufferAttribute(u,e),o?ll.addScaledVector(iu,h):ll.addScaledVector(iu.sub(t),h))}t.add(ll)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!(sl.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(sl,np)===null||Fs.origin.distanceToSquared(np)>(e.far-e.near)**2))&&(tp.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(tp),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,E=S;M<E;M+=3){let T=a.getX(M),I=a.getX(M+1),D=a.getX(M+2);s=hl(this,p,e,i,l,h,u,T,I,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=hl(this,o,e,i,l,h,u,y,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,E=S;M<E;M+=3){let T=M,I=M+1,D=M+2;s=hl(this,p,e,i,l,h,u,T,I,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=m,S=m+1,M=m+2;s=hl(this,o,e,i,l,h,u,y,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function D0(n,e,t,i,s,r,o,a){let c;if(e.side===Jt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Zn,a),c===null)return null;cl.copy(a),cl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(cl);return l<t.near||l>t.far?null:{distance:l,point:cl.clone(),object:n}}function hl(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,rl),n.getVertexPosition(c,ol),n.getVertexPosition(l,al);let h=D0(n,e,t,i,rl,ol,al,ip);if(h){let u=new L;as.getBarycoord(ip,rl,ol,al,u),s&&(h.uv=as.getInterpolatedAttribute(s,a,c,l,u,new Te)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,c,l,u,new Te)),o&&(h.normal=as.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};as.getNormal(rl,ol,al,d.normal),h.face=d,h.barycoord=u}return h}var On=class n extends Ot{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function g(_,m,p,y,S,M,E,T,I,D,x){let v=M/I,R=E/D,C=M/2,U=E/2,F=T/2,z=I+1,V=D+1,J=0,H=0,K=new L;for(let se=0;se<V;se++){let de=se*R-U;for(let Ue=0;Ue<z;Ue++){let Xe=Ue*v-C;K[_]=Xe*y,K[m]=de*S,K[p]=F,l.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=T>0?1:-1,h.push(K.x,K.y,K.z),u.push(Ue/I),u.push(1-se/D),J+=1}}for(let se=0;se<D;se++)for(let de=0;de<I;de++){let Ue=d+de+z*se,Xe=d+de+z*(se+1),Je=d+(de+1)+z*(se+1),Ze=d+(de+1)+z*se;c.push(Ue,Xe,Ze),c.push(Xe,Je,Ze),H+=6}a.addGroup(f,H,x),f+=H,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function nr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=nr(n[t]);for(let s in i)e[s]=i[s]}return e}function N0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ou(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var gm={clone:nr,merge:nn},U0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U0,this.fragmentShader=F0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=N0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Vo=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new L,sp=new Te,rp=new Te,Dt=class extends Vo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,sp,rp),t.subVectors(rp,sp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Do*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cr=-90,Ir=1,El=class extends gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(Cr,Ir,e,t);s.layers=this.layers,this.add(s);let r=new Dt(Cr,Ir,e,t);r.layers=this.layers,this.add(r);let o=new Dt(Cr,Ir,e,t);o.layers=this.layers,this.add(o);let a=new Dt(Cr,Ir,e,t);a.layers=this.layers,this.add(a);let c=new Dt(Cr,Ir,e,t);c.layers=this.layers,this.add(c);let l=new Dt(Cr,Ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Go=class extends qt{constructor(e=[],t=Qs,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Al=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Go(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new On(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:Vi});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===Qn&&(t.minFilter=cn),new El(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},St=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},O0={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new St;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var qs=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bl,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new L,Hr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var op=new L,ap=new it,lp=new it,B0=new L,cp=new ze,ul=new L,su=new pn,hp=new ze,ru=new Fi,Wo=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uu,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ul),this.boundingBox.expandByPoint(ul)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ul),this.boundingSphere.expandByPoint(ul)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),su.copy(this.boundingSphere),su.applyMatrix4(s),e.ray.intersectsSphere(su)!==!1&&(hp.copy(s).invert(),ru.copy(e.ray).applyMatrix4(hp),!(this.boundingBox!==null&&ru.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ru)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$p?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;ap.fromBufferAttribute(s.attributes.skinIndex,e),lp.fromBufferAttribute(s.attributes.skinWeight,e),op.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=lp.getComponent(r);if(o!==0){let a=ap.getComponent(r);cp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(B0.copy(op).applyMatrix4(cp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Vr=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xo=class extends qt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Kt,h=Kt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},up=new ze,k0=new ze,qo=class n{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:k0;up.multiplyMatrices(a,t[r]),up.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Xo(t,e,e,En,Bn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vr),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},hs=class extends Nt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new ze,dp=new ze,dl=[],fp=new Tn,z0=new ze,Co=new $e,Io=new pn,Ys=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,z0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pr),fp.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(fp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pr),Io.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(i),e.ray.intersectsSphere(Io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),dp.multiplyMatrices(i,Pr),Co.matrixWorld=dp,Co.raycast(e,dl);for(let o=0,a=dl.length;o<a;o++){let c=dl[o];c.instanceId=r,c.object=this,t.push(c)}dl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xo(new Float32Array(s*this.count),s,this.count,nc,Bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ou=new L,H0=new L,V0=new Be,Un=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ou.subVectors(i,t).cross(H0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ou),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||V0.getNormalMatrix(e),s=this.coplanarPoint(ou).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new pn,G0=new Te(.5,.5),fl=new L,Gr=class{constructor(e=new Un,t=new Un,i=new Un,s=new Un,r=new Un,o=new Un){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],S=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-o,f-h,p-g,E-y).normalize(),s[1].setComponents(l+o,f+h,p+g,E+y).normalize(),s[2].setComponents(l+a,f+u,p+_,E+S).normalize(),s[3].setComponents(l-a,f-u,p-_,E-S).normalize(),i)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,f-d,p-m,E-M).normalize();else if(s[4].setComponents(l-c,f-d,p-m,E-M).normalize(),t===qn)s[5].setComponents(l+c,f+d,p+m,E+M).normalize();else if(t===Oo)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=G0.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(fl.x=s.normal.x>0?e.max.x:e.min.x,fl.y=s.normal.y>0?e.max.y:e.min.y,fl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wr=class extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rl=new L,Cl=new L,pp=new ze,Po=new Fi,pl=new pn,au=new L,mp=new L,Zs=class extends gt{constructor(e=new Ot,t=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Rl.fromBufferAttribute(t,s-1),Cl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Rl.distanceTo(Cl);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,e.ray.intersectsSphere(pl)===!1)return;pp.copy(s).invert(),Po.copy(e.ray).applyMatrix4(pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),y=h.getX(_+1),S=ml(this,e,Po,c,p,y,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=ml(this,e,Po,c,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=ml(this,e,Po,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=ml(this,e,Po,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ml(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Rl.fromBufferAttribute(a,s),Cl.fromBufferAttribute(a,r),t.distanceSqToSegment(Rl,Cl,au,mp)>i)return;au.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(au);if(!(l<e.near||l>e.far))return{distance:l,point:mp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var gp=new L,_p=new L,Yo=class extends Zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)gp.fromBufferAttribute(t,s),_p.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gp.distanceTo(_p);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zo=class extends Zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},us=class extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xp=new ze,fu=new Fi,gl=new pn,_l=new L,Ks=class extends gt{constructor(e=new Ot,t=new us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,e.ray.intersectsSphere(gl)===!1)return;xp.copy(s).invert(),fu.copy(e.ray).applyMatrix4(xp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);_l.fromBufferAttribute(u,m),yp(_l,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)_l.fromBufferAttribute(u,g),yp(_l,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yp(n,e,t,i,s,r,o){let a=fu.distanceSqToPoint(n);if(a<t){let c=new L;fu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ko=class extends qt{constructor(e,t,i=ps,s,r,o,a=Kt,c=Kt,l,h=Ur,u=1){if(h!==Ur&&h!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jo=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var li=class n extends Ot{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=i/2,p=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function y(){let M=new L,E=new L,T=0,I=(t-e)/i;for(let D=0;D<=r;D++){let x=[],v=D/r,R=v*(t-e)+e;for(let C=0;C<=s;C++){let U=C/s,F=U*c+a,z=Math.sin(F),V=Math.cos(F);E.x=R*z,E.y=-v*i+m,E.z=R*V,u.push(E.x,E.y,E.z),M.set(z,I,V).normalize(),d.push(M.x,M.y,M.z),f.push(U,1-v),x.push(g++)}_.push(x)}for(let D=0;D<s;D++)for(let x=0;x<r;x++){let v=_[x][D],R=_[x+1][D],C=_[x+1][D+1],U=_[x][D+1];(e>0||x!==0)&&(h.push(v,R,U),T+=3),(t>0||x!==r-1)&&(h.push(R,C,U),T+=3)}l.addGroup(p,T,0),p+=T}function S(M){let E=g,T=new Te,I=new L,D=0,x=M===!0?e:t,v=M===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let R=g;for(let C=0;C<=s;C++){let F=C/s*c+a,z=Math.cos(F),V=Math.sin(F);I.x=x*V,I.y=m*v,I.z=x*z,u.push(I.x,I.y,I.z),d.push(0,v,0),T.x=z*.5+.5,T.y=V*.5*v+.5,f.push(T.x,T.y),g++}for(let C=0;C<s;C++){let U=E+C,F=R+C;M===!0?h.push(F,F+1,U):h.push(F+1,F,U),D+=3}l.addGroup(p,D,M===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jo=class n extends li{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Il=class n extends Ot{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new L,M=new L,E=new L;for(let T=0;T<t.length;T+=3)f(t[T+0],S),f(t[T+1],M),f(t[T+2],E),c(S,M,E,y)}function c(y,S,M,E){let T=E+1,I=[];for(let D=0;D<=T;D++){I[D]=[];let x=y.clone().lerp(M,D/T),v=S.clone().lerp(M,D/T),R=T-D;for(let C=0;C<=R;C++)C===0&&D===T?I[D][C]=x:I[D][C]=x.clone().lerp(v,C/R)}for(let D=0;D<T;D++)for(let x=0;x<2*(T-D)-1;x++){let v=Math.floor(x/2);x%2===0?(d(I[D][v+1]),d(I[D+1][v]),d(I[D][v])):(d(I[D][v+1]),d(I[D+1][v+1]),d(I[D+1][v]))}}function l(y){let S=new L;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let y=new L;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(M,1-E)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let S=o[y+0],M=o[y+2],E=o[y+4],T=Math.max(S,M,E),I=Math.min(S,M,E);T>.9&&I<.1&&(S<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,S){let M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){let y=new L,S=new L,M=new L,E=new L,T=new Te,I=new Te,D=new Te;for(let x=0,v=0;x<r.length;x+=9,v+=6){y.set(r[x+0],r[x+1],r[x+2]),S.set(r[x+3],r[x+4],r[x+5]),M.set(r[x+6],r[x+7],r[x+8]),T.set(o[v+0],o[v+1]),I.set(o[v+2],o[v+3]),D.set(o[v+4],o[v+5]),E.copy(y).add(S).add(M).divideScalar(3);let R=m(E);_(T,v+0,y,R),_(I,v+2,S,R),_(D,v+4,M,R)}}function _(y,S,M,E){E<0&&y.x===1&&(o[S]=y.x-1),M.x===0&&M.z===0&&(o[S]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ci=class n extends Il{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},js=class n extends Ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let S=0;S<l;S++){let M=S*u-r;g.push(M,-y,0),_.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let S=y+l*p,M=y+l*(p+1),E=y+1+l*(p+1),T=y+1+l*p;f.push(S,M,T),f.push(M,E,T)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var $o=class n extends Ot{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let y=[],S=p/i,M=0;p===0&&o===0?M=.5/t:p===i&&c===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let T=E/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+M,1-S),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let S=h[p][y+1],M=h[p][y],E=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&f.push(S,M,T),(p!==i-1||c<Math.PI)&&f.push(M,E,T)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Oi=class n extends Ot{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,u=new L,d=new L;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Et=class extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qo=class extends hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pl=class extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ll=class extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function W0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function X0(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function vp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function _m(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Bi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dl=class extends Bi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ks,endingEnd:ks}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zs:r=e,a=2*t-i;break;case Uo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case zs:o=e,c=2*i-t;break;case Uo:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+y*o[l+E]+S*o[c+E]+M*o[u+E];return r}},ea=class extends Bi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Nl=class extends Bi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xl(t,this.TimeBufferType),this.values=xl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xl(e.times,Array),values:xl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Ws:t=this.InterpolantFactoryMethodLinear;break;case yl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&W0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Ws;var ki=class extends gn{constructor(e,t,i){super(e,t,i)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Gs;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};ta.prototype.ValueTypeName="color";var hi=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};hi.prototype.ValueTypeName="number";var Ul=class extends Bi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Xt.slerpFlat(r,0,o,l-a,o,l,c);return r}},ui=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}};ui.prototype.ValueTypeName="quaternion";ui.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends gn{constructor(e,t,i){super(e,t,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Gs;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};di.prototype.ValueTypeName="vector";var Js=class{constructor(e="",t=-1,i=[],s=Nc){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Y0(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(gn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=X0(c);c=vp(c,1,h),l=vp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new hi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];_m(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let S=d[g];m.push(S.time),p.push(S.morphTarget===_?1:0)}s.push(new hi(".morphTargetInfluence["+_+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";i(di,f+".position",d,"pos",s),i(ui,f+".quaternion",d,"rot",s),i(di,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function q0(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hi;case"vector":case"vector2":case"vector3":case"vector4":return di;case"color":return ta;case"quaternion":return ui;case"bool":case"boolean":return ki;case"string":return zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Y0(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=q0(n.type);if(n.times===void 0){let t=[],i=[];_m(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var oi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Fl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xm=new Fl,fi=class{constructor(e){this.manager=e!==void 0?e:xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},pu=class extends Error{constructor(e,t){super(e),this.response=t}},Xr=class extends fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=oi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:i,onError:s});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ni[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:S,value:M})=>{if(S)p.close();else{_+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let T=0,I=h.length;T<I;T++){let D=h[T];D.onProgress&&D.onProgress(E)}p.enqueue(M),y()}},S=>{p.error(S)})}}});return new Response(m)}else throw new pu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{oi.add(`file:${e}`,l);let h=Ni[e];delete Ni[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ni[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ni[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=new WeakMap,Ol=class extends fi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Lr.get(o);u===void 0&&(u=[],Lr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Fr("img");function c(){h(),t&&t(this);let u=Lr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Lr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),oi.remove(`image:${e}`);let d=Lr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var na=class extends fi{constructor(e){super(e)}load(e,t,i,s){let r=new qt,o=new Ol(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},qr=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var lu=new ze,Mp=new L,bp=new L,ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Mp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mp),bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bp),t.updateMatrixWorld(),lu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(lu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mu=class extends ia{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Xs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},sa=class extends qr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sp=new ze,Lo=new L,cu=new L,gu=class extends ia{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Lo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Lo),cu.copy(i.position),cu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(cu),i.updateMatrixWorld(),s.makeTranslation(-Lo.x,-Lo.y,-Lo.z),Sp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sp,i.coordinateSystem,i.reversedDepth)}},pi=class extends qr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$n=class extends Vo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_u=class extends ia{constructor(){super(new $n(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mi=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var hu=new WeakMap,ra=class extends fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(hu.has(o)===!0)s&&s(hu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),hu.set(c,l),oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Bl=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var kl=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Xt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Xt.multiplyQuaternionsFlat(e,o,e,t,e,i),Xt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},Bu="\\[\\]\\.:\\/",Z0=new RegExp("["+Bu+"]","g"),ku="[^"+Bu+"]",K0="[^"+Bu.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",ku),J0=/(WCOD+)?/.source.replace("WCOD",K0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),e_=new RegExp("^"+j0+J0+$0+Q0+"$"),t_=["material","materials","bones","map"],xu=class{constructor(e,t,i){let s=i||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(e){let t=e_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);t_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=xu;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zl=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:ks,endingEnd:ks};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=em,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case nm:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Nc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===tm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===Qp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=zs,s.endingEnd=zs):(e?s.endingStart=this.zeroSlopeAtStart?zs:ks:s.endingStart=Uo,t?s.endingEnd=this.zeroSlopeAtEnd?zs:ks:s.endingEnd=Uo)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=i,this}},n_=new Float32Array(1),$s=class extends Kn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;g=new kl(ct.create(i,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new ea(new Float32Array(2),new Float32Array(2),1,n_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Js.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(i===void 0&&(o!==null?i=o.blendMode:i=Nc),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new zl(this,o,t,i);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Js.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var Yr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=We(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(We(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var oa=class extends Kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function zu(n,e,t,i){let s=i_(i);switch(t){case Cu:return n*e;case nc:return n*e/s.components*s.byteLength;case ic:return n*e/s.components*s.byteLength;case Pu:return n*e*2/s.components*s.byteLength;case sc:return n*e*2/s.components*s.byteLength;case Iu:return n*e*3/s.components*s.byteLength;case En:return n*e*4/s.components*s.byteLength;case rc:return n*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:case cc:return Math.max(n,16)*Math.max(e,8)/4;case oc:case lc:return Math.max(n,8)*Math.max(e,8)/2;case hc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ic:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i_(n){switch(n){case ei:case Tu:return{byteLength:1,components:1};case jr:case Eu:case Jr:return{byteLength:2,components:1};case ec:case tc:return{byteLength:2,components:4};case ps:case Ql:case Bn:return{byteLength:4,components:1};case Au:case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Vm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function r_(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var o_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,l_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,f_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,m_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,__=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,y_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,v_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,C_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,I_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,P_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,L_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F_="gl_FragColor = linearToOutputTexel( gl_FragColor );",O_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,k_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,z_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,G_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Z_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,$_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Q_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ex=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,mx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ey=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ry=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,dy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,py=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,My=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,by=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ty=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ey=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ay=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Iy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Py=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ly=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ny=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Uy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Oy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,By=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:o_,alphahash_pars_fragment:a_,alphamap_fragment:l_,alphamap_pars_fragment:c_,alphatest_fragment:h_,alphatest_pars_fragment:u_,aomap_fragment:d_,aomap_pars_fragment:f_,batching_pars_vertex:p_,batching_vertex:m_,begin_vertex:g_,beginnormal_vertex:__,bsdfs:x_,iridescence_fragment:y_,bumpmap_pars_fragment:v_,clipping_planes_fragment:M_,clipping_planes_pars_fragment:b_,clipping_planes_pars_vertex:S_,clipping_planes_vertex:w_,color_fragment:T_,color_pars_fragment:E_,color_pars_vertex:A_,color_vertex:R_,common:C_,cube_uv_reflection_fragment:I_,defaultnormal_vertex:P_,displacementmap_pars_vertex:L_,displacementmap_vertex:D_,emissivemap_fragment:N_,emissivemap_pars_fragment:U_,colorspace_fragment:F_,colorspace_pars_fragment:O_,envmap_fragment:B_,envmap_common_pars_fragment:k_,envmap_pars_fragment:z_,envmap_pars_vertex:H_,envmap_physical_pars_fragment:$_,envmap_vertex:V_,fog_vertex:G_,fog_pars_vertex:W_,fog_fragment:X_,fog_pars_fragment:q_,gradientmap_pars_fragment:Y_,lightmap_pars_fragment:Z_,lights_lambert_fragment:K_,lights_lambert_pars_fragment:j_,lights_pars_begin:J_,lights_toon_fragment:Q_,lights_toon_pars_fragment:ex,lights_phong_fragment:tx,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ox,lights_fragment_end:ax,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:ux,map_fragment:dx,map_pars_fragment:fx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:gx,metalnessmap_pars_fragment:_x,morphinstance_vertex:xx,morphcolor_vertex:yx,morphnormal_vertex:vx,morphtarget_pars_vertex:Mx,morphtarget_vertex:bx,normal_fragment_begin:Sx,normal_fragment_maps:wx,normal_pars_fragment:Tx,normal_pars_vertex:Ex,normal_vertex:Ax,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Cx,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Px,iridescence_pars_fragment:Lx,opaque_fragment:Dx,packing:Nx,premultiplied_alpha_fragment:Ux,project_vertex:Fx,dithering_fragment:Ox,dithering_pars_fragment:Bx,roughnessmap_fragment:kx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Gx,shadowmask_pars_fragment:Wx,skinbase_vertex:Xx,skinning_pars_vertex:qx,skinning_vertex:Yx,skinnormal_vertex:Zx,specularmap_fragment:Kx,specularmap_pars_fragment:jx,tonemapping_fragment:Jx,tonemapping_pars_fragment:$x,transmission_fragment:Qx,transmission_pars_fragment:ey,uv_pars_fragment:ty,uv_pars_vertex:ny,uv_vertex:iy,worldpos_vertex:sy,background_vert:ry,background_frag:oy,backgroundCube_vert:ay,backgroundCube_frag:ly,cube_vert:cy,cube_frag:hy,depth_vert:uy,depth_frag:dy,distanceRGBA_vert:fy,distanceRGBA_frag:py,equirect_vert:my,equirect_frag:gy,linedashed_vert:_y,linedashed_frag:xy,meshbasic_vert:yy,meshbasic_frag:vy,meshlambert_vert:My,meshlambert_frag:by,meshmatcap_vert:Sy,meshmatcap_frag:wy,meshnormal_vert:Ty,meshnormal_frag:Ey,meshphong_vert:Ay,meshphong_frag:Ry,meshphysical_vert:Cy,meshphysical_frag:Iy,meshtoon_vert:Py,meshtoon_frag:Ly,points_vert:Dy,points_frag:Ny,shadow_vert:Uy,shadow_frag:Fy,sprite_vert:Oy,sprite_frag:By},ae={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},_i={basic:{uniforms:nn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:nn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:nn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:nn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:nn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:nn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:nn([ae.points,ae.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:nn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:nn([ae.common,ae.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:nn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:nn([ae.sprite,ae.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:nn([ae.common,ae.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:nn([ae.lights,ae.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};_i.physical={uniforms:nn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Fc={r:0,b:0,g:0},ir=new Fn,ky=new ze;function zy(n,e,t,i,s,r,o){let a=new Ie(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function _(S){let M=!1,E=g(S);E===null?p(a,c):E&&E.isColor&&(p(E,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,M){let E=g(M);E&&(E.isCubeTexture||E.mapping===aa)?(h===void 0&&(h=new $e(new On(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:nr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ir.copy(M.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ky.makeRotationFromEuler(ir)),h.material.toneMapped=je.getTransfer(E.colorSpace)!==at,(u!==E||d!==E.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new $e(new js(2,2),new Jn({name:"BackgroundMaterial",uniforms:nr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=je.getTransfer(E.colorSpace)!==at,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,M){S.getRGB(Fc,Ou(n)),i.buffers.color.setClear(Fc.r,Fc.g,Fc.b,M,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:_,addToRenderList:m,dispose:y}}function Hy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(v,R,C,U,F){let z=!1,V=u(U,C,R);r!==V&&(r=V,l(r.object)),z=f(v,U,C,F),z&&g(v,U,C,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(v,R,C,U),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,R,C){let U=C.wireframe===!0,F=i[v.id];F===void 0&&(F={},i[v.id]=F);let z=F[R.id];z===void 0&&(z={},F[R.id]=z);let V=z[U];return V===void 0&&(V=d(c()),z[U]=V),V}function d(v){let R=[],C=[],U=[];for(let F=0;F<t;F++)R[F]=0,C[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:U,object:v,attributes:{},index:null}}function f(v,R,C,U){let F=r.attributes,z=R.attributes,V=0,J=C.getAttributes();for(let H in J)if(J[H].location>=0){let se=F[H],de=z[H];if(de===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(de=v.instanceColor)),se===void 0||se.attribute!==de||de&&se.data!==de.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function g(v,R,C,U){let F={},z=R.attributes,V=0,J=C.getAttributes();for(let H in J)if(J[H].location>=0){let se=z[H];se===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(se=v.instanceColor));let de={};de.attribute=se,se&&se.data&&(de.data=se.data),F[H]=de,V++}r.attributes=F,r.attributesNum=V,r.index=U}function _(){let v=r.newAttributes;for(let R=0,C=v.length;R<C;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){let C=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;C[v]=1,U[v]===0&&(n.enableVertexAttribArray(v),U[v]=1),F[v]!==R&&(n.vertexAttribDivisor(v,R),F[v]=R)}function y(){let v=r.newAttributes,R=r.enabledAttributes;for(let C=0,U=R.length;C<U;C++)R[C]!==v[C]&&(n.disableVertexAttribArray(C),R[C]=0)}function S(v,R,C,U,F,z,V){V===!0?n.vertexAttribIPointer(v,R,C,F,z):n.vertexAttribPointer(v,R,C,U,F,z)}function M(v,R,C,U){_();let F=U.attributes,z=C.getAttributes(),V=R.defaultAttributeValues;for(let J in z){let H=z[J];if(H.location>=0){let K=F[J];if(K===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){let se=K.normalized,de=K.itemSize,Ue=e.get(K);if(Ue===void 0)continue;let Xe=Ue.buffer,Je=Ue.type,Ze=Ue.bytesPerElement,Z=Je===n.INT||Je===n.UNSIGNED_INT||K.gpuType===Ql;if(K.isInterleavedBufferAttribute){let Q=K.data,me=Q.stride,Ne=K.offset;if(Q.isInstancedInterleavedBuffer){for(let we=0;we<H.locationSize;we++)p(H.location+we,Q.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let we=0;we<H.locationSize;we++)m(H.location+we);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let we=0;we<H.locationSize;we++)S(H.location+we,de/H.locationSize,Je,se,me*Ze,(Ne+de/H.locationSize*we)*Ze,Z)}else{if(K.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)p(H.location+Q,K.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Q=0;Q<H.locationSize;Q++)m(H.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let Q=0;Q<H.locationSize;Q++)S(H.location+Q,de/H.locationSize,Je,se,de*Ze,de/H.locationSize*Q*Ze,Z)}}else if(V!==void 0){let se=V[J];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(H.location,se);break;case 3:n.vertexAttrib3fv(H.location,se);break;case 4:n.vertexAttrib4fv(H.location,se);break;default:n.vertexAttrib1fv(H.location,se)}}}}y()}function E(){D();for(let v in i){let R=i[v];for(let C in R){let U=R[C];for(let F in U)h(U[F].object),delete U[F];delete R[C]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;let R=i[v.id];for(let C in R){let U=R[C];for(let F in U)h(U[F].object),delete U[F];delete R[C]}delete i[v.id]}function I(v){for(let R in i){let C=i[R];if(C[v.id]===void 0)continue;let U=C[v.id];for(let F in U)h(U[F].object),delete U[F];delete C[v.id]}}function D(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:x,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Vy(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==En&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let D=I===Jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ei&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Bn&&!D)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:E,maxSamples:T}}function Wy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Un,a=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:i,S=y*4,M=p.clippingState||null;c.value=M,M=h(g,d,S,f);for(let E=0;E!==S;++E)M[E]=t[E];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==_;++S,M+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Xy(n){let e=new WeakMap;function t(o,a){return a===jl?o.mapping=Qs:a===Jl&&(o.mapping=er),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===jl||a===Jl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Al(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var no=4,ym=[.125,.215,.35,.446,.526,.582],or=20,Hu=new $n,vm=new Ie,Vu=null,Gu=0,Wu=0,Xu=!1,rr=(1+Math.sqrt(5))/2,to=1/rr,Mm=[new L(-rr,to,0),new L(rr,to,0),new L(-to,0,rr),new L(to,0,rr),new L(0,rr,-to),new L(0,rr,to),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],qy=new L,so=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=qy}=r;Vu=this._renderer.getRenderTarget(),Gu=this._renderer.getActiveCubeFace(),Wu=this._renderer.getActiveMipmapLevel(),Xu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vu,Gu,Wu),this._renderer.xr.enabled=Xu,e.scissorTest=!1,Oc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vu=this._renderer.getRenderTarget(),Gu=this._renderer.getActiveCubeFace(),Wu=this._renderer.getActiveMipmapLevel(),Xu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Jr,format:En,colorSpace:jt,depthBuffer:!1},s=bm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bm(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yy(r)),this._blurMaterial=Zy(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Hu)}_sceneToCubeUV(e,t,i,s,r){let c=new Dt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(vm),u.toneMapping=Gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new jn({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),m=new $e(new On,_),p=!1,y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,p=!0):(_.color.copy(vm),p=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):M===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let E=this._cubeSize;Oc(s,M*E,S>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Qs||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Oc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Hu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mm[(s-r-1)%Mm.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*or-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):or;m>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${or}`);let p=[],y=0;for(let I=0;I<or;++I){let D=I/_,x=Math.exp(-D*D/2);p.push(x),I===0?y+=x:I<m&&(y+=2*x)}for(let I=0;I<p.length;I++)p[I]=p[I]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let M=this._sizeLods[s],E=3*M*(s>S-no?s-S+no:0),T=4*(this._cubeSize-M);Oc(t,E,T,3*M,2*M),c.setRenderTarget(t),c.render(u,Hu)}};function Yy(n){let e=[],t=[],i=[],s=n,r=n-no+1+ym.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-no?c=ym[o-n+no-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),S=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let T=0;T<f;T++){let I=T%3*2/3-1,D=T>2?0:-1,x=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];y.set(x,_*g*T),S.set(d,m*g*T);let v=[T,T,T,T,T,T];M.set(v,p*g*T)}let E=new Ot;E.setAttribute("position",new Nt(y,_)),E.setAttribute("uv",new Nt(S,m)),E.setAttribute("faceIndex",new Nt(M,p)),e.push(E),s>no&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function bm(n,e,t){let i=new ai(n,e,t);return i.texture.mapping=aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Zy(n,e,t){let i=new Float32Array(or),s=new L(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Sm(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function wm(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function td(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ky(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===jl||c===Jl,h=c===Qs||c===er;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new so(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new so(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function jy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Or("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jy(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let S=0,M=y.length;S<M;S+=3){let E=y[S+0],T=y[S+1],I=y[S+2];d.push(E,T,T,I,I,E)}}else if(g!==void 0){let y=g.array;_=g.version;for(let S=0,M=y.length/3-1;S<M;S+=3){let E=S+0,T=S+1,I=S+2;d.push(E,T,T,I,I,E)}}else return;let m=new(Fu(d)?Ho:zo)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function $y(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ev(n,e,t){let i=new WeakMap,s=new it;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let x=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*E*4*u),I=new Bo(T,M,E,u);I.type=Bn,I.needsUpdate=!0;let D=S*4;for(let v=0;v<u;v++){let R=m[v],C=p[v],U=y[v],F=M*E*4*v;for(let z=0;z<R.count;z++){let V=z*D;f===!0&&(s.fromBufferAttribute(R,z),T[F+V+0]=s.x,T[F+V+1]=s.y,T[F+V+2]=s.z,T[F+V+3]=0),g===!0&&(s.fromBufferAttribute(C,z),T[F+V+4]=s.x,T[F+V+5]=s.y,T[F+V+6]=s.z,T[F+V+7]=0),_===!0&&(s.fromBufferAttribute(U,z),T[F+V+8]=s.x,T[F+V+9]=s.y,T[F+V+10]=s.z,T[F+V+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new Te(M,E)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function tv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Gm=new qt,Tm=new Ko(1,1),Wm=new Bo,Xm=new Tl,qm=new Go,Em=[],Am=[],Rm=new Float32Array(16),Cm=new Float32Array(9),Im=new Float32Array(4);function ro(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Em[s];if(r===void 0&&(r=new Float32Array(s),Em[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zc(n,e){let t=Am[e];t===void 0&&(t=new Int32Array(e),Am[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function ov(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Im.set(i),n.uniformMatrix2fv(this.addr,!1,Im),kt(t,i)}}function av(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Cm.set(i),n.uniformMatrix3fv(this.addr,!1,Cm),kt(t,i)}}function lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Rm.set(i),n.uniformMatrix4fv(this.addr,!1,Rm),kt(t,i)}}function cv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function _v(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Tm.compareFunction=Du,r=Tm):r=Gm,t.setTexture2D(e||r,s)}function xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Xm,s)}function yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||qm,s)}function vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wm,s)}function Mv(n){switch(n){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return ov;case 35675:return av;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return vv}}function bv(n,e){n.uniform1fv(this.addr,e)}function Sv(n,e){let t=ro(e,this.size,2);n.uniform2fv(this.addr,t)}function wv(n,e){let t=ro(e,this.size,3);n.uniform3fv(this.addr,t)}function Tv(n,e){let t=ro(e,this.size,4);n.uniform4fv(this.addr,t)}function Ev(n,e){let t=ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Av(n,e){let t=ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rv(n,e){let t=ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cv(n,e){n.uniform1iv(this.addr,e)}function Iv(n,e){n.uniform2iv(this.addr,e)}function Pv(n,e){n.uniform3iv(this.addr,e)}function Lv(n,e){n.uniform4iv(this.addr,e)}function Dv(n,e){n.uniform1uiv(this.addr,e)}function Nv(n,e){n.uniform2uiv(this.addr,e)}function Uv(n,e){n.uniform3uiv(this.addr,e)}function Fv(n,e){n.uniform4uiv(this.addr,e)}function Ov(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Gm,r[o])}function Bv(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xm,r[o])}function kv(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qm,r[o])}function zv(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wm,r[o])}function Hv(n){switch(n){case 5126:return bv;case 35664:return Sv;case 35665:return wv;case 35666:return Tv;case 35674:return Ev;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Iv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return zv}}var Yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mv(t.type)}},Zu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hv(t.type)}},Ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},qu=/(\w+)(\])?(\[|\.)?/g;function Pm(n,e){n.seq.push(e),n.map[e.id]=e}function Vv(n,e,t){let i=n.name,s=i.length;for(qu.lastIndex=0;;){let r=qu.exec(i),o=qu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Pm(t,l===void 0?new Yu(a,n,e):new Zu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Ku(a),Pm(t,u)),t=u}}}var io=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Vv(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Lm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Gv=37297,Wv=0;function Xv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Dm=new Be;function qv(n){je._getMatrix(Dm,je.workingColorSpace,n);let e=`mat3( ${Dm.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(n)){case Fo:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Xv(n.getShaderSource(e),a)}else return r}function Yv(n,e){let t=qv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zv(n,e){let t;switch(e){case qp:t="Linear";break;case Yp:t="Reinhard";break;case Zp:t="Cineon";break;case Kl:t="ACESFilmic";break;case jp:t="AgX";break;case Jp:t="Neutral";break;case Kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bc=new L;function Kv(){je.getLuminanceCoefficients(Bc);let n=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function Jv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $v(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function pa(n){return n!==""}function Um(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(n){return n.replace(Qv,tM)}var eM=new Map;function tM(n,e){let t=Ve[e];if(t===void 0){let i=eM.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ju(t)}var nM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Om(n){return n.replace(nM,iM)}function iM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zr?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function rM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qs:case er:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case er:e="ENVMAP_MODE_REFRACTION";break}return e}function aM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zl:e="ENVMAP_BLENDING_MULTIPLY";break;case Wp:e="ENVMAP_BLENDING_MIX";break;case Xp:e="ENVMAP_BLENDING_ADD";break}return e}function lM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function cM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=sM(t),l=rM(t),h=oM(t),u=aM(t),d=lM(t),f=jv(t),g=Jv(r),_=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pa).join(`
`),p.length>0&&(p+=`
`)):(m=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),p=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Zv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Yv("linearToOutputTexel",t.outputColorSpace),Kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),o=ju(o),o=Um(o,t),o=Fm(o,t),a=ju(a),a=Um(a,t),a=Fm(a,t),o=Om(o),a=Om(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=y+m+o,M=y+p+a,E=Lm(s,s.VERTEX_SHADER,S),T=Lm(s,s.FRAGMENT_SHADER,M);s.attachShader(_,E),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(R){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(T)||"",z=C.trim(),V=U.trim(),J=F.trim(),H=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,T);else{let se=Nm(s,E,"vertex"),de=Nm(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+se+`
`+de)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(V===""||J==="")&&(K=!1);K&&(R.diagnostics={runnable:H,programLog:z,vertexShader:{log:V,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(E),s.deleteShader(T),D=new io(s,_),x=$v(s,_)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let x;this.getAttributes=function(){return x===void 0&&I(this),x};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Gv)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=T,this}var hM=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $u(e),t.set(e,i)),i}},$u=class{constructor(e){this.id=hM++,this.code=e,this.usedTimes=0}};function uM(n,e,t,i,s,r,o){let a=new ko,c=new Ju,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,v,R,C,U){let F=C.fog,z=U.geometry,V=x.isMeshStandardMaterial?C.environment:null,J=(x.isMeshStandardMaterial?t:e).get(x.envMap||V),H=J&&J.mapping===aa?J.image.height:null,K=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let se=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,de=se!==void 0?se.length:0,Ue=0;z.morphAttributes.position!==void 0&&(Ue=1),z.morphAttributes.normal!==void 0&&(Ue=2),z.morphAttributes.color!==void 0&&(Ue=3);let Xe,Je,Ze,Z;if(K){let st=_i[K];Xe=st.vertexShader,Je=st.fragmentShader}else Xe=x.vertexShader,Je=x.fragmentShader,c.update(x),Ze=c.getVertexShaderID(x),Z=c.getFragmentShaderID(x);let Q=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ne=U.isInstancedMesh===!0,we=U.isBatchedMesh===!0,et=!!x.map,Qt=!!x.matcap,P=!!J,yt=!!x.aoMap,Oe=!!x.lightMap,Le=!!x.bumpMap,xe=!!x.normalMap,vt=!!x.displacementMap,ye=!!x.emissiveMap,He=!!x.metalnessMap,Gt=!!x.roughnessMap,Ct=x.anisotropy>0,A=x.clearcoat>0,b=x.dispersion>0,k=x.iridescence>0,Y=x.sheen>0,$=x.transmission>0,X=Ct&&!!x.anisotropyMap,Se=A&&!!x.clearcoatMap,re=A&&!!x.clearcoatNormalMap,ve=A&&!!x.clearcoatRoughnessMap,Me=k&&!!x.iridescenceMap,ne=k&&!!x.iridescenceThicknessMap,he=Y&&!!x.sheenColorMap,Pe=Y&&!!x.sheenRoughnessMap,be=!!x.specularMap,le=!!x.specularColorMap,ke=!!x.specularIntensityMap,N=$&&!!x.transmissionMap,ie=$&&!!x.thicknessMap,oe=!!x.gradientMap,pe=!!x.alphaMap,ee=x.alphaTest>0,j=!!x.alphaHash,_e=!!x.extensions,Fe=Gi;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let pt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Xe,fragmentShader:Je,defines:x.defines,customVertexShaderID:Ze,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:we,batchingColor:we&&U._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&U.instanceColor!==null,instancingMorph:Ne&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:jt,alphaToCoverage:!!x.alphaToCoverage,map:et,matcap:Qt,envMap:P,envMapMode:P&&J.mapping,envMapCubeUVHeight:H,aoMap:yt,lightMap:Oe,bumpMap:Le,normalMap:xe,displacementMap:d&&vt,emissiveMap:ye,normalMapObjectSpace:xe&&x.normalMapType===rm,normalMapTangentSpace:xe&&x.normalMapType===Uc,metalnessMap:He,roughnessMap:Gt,anisotropy:Ct,anisotropyMap:X,clearcoat:A,clearcoatMap:Se,clearcoatNormalMap:re,clearcoatRoughnessMap:ve,dispersion:b,iridescence:k,iridescenceMap:Me,iridescenceThicknessMap:ne,sheen:Y,sheenColorMap:he,sheenRoughnessMap:Pe,specularMap:be,specularColorMap:le,specularIntensityMap:ke,transmission:$,transmissionMap:N,thicknessMap:ie,gradientMap:oe,opaque:x.transparent===!1&&x.blending===Hs&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:ee,alphaHash:j,combine:x.combine,mapUv:et&&_(x.map.channel),aoMapUv:yt&&_(x.aoMap.channel),lightMapUv:Oe&&_(x.lightMap.channel),bumpMapUv:Le&&_(x.bumpMap.channel),normalMapUv:xe&&_(x.normalMap.channel),displacementMapUv:vt&&_(x.displacementMap.channel),emissiveMapUv:ye&&_(x.emissiveMap.channel),metalnessMapUv:He&&_(x.metalnessMap.channel),roughnessMapUv:Gt&&_(x.roughnessMap.channel),anisotropyMapUv:X&&_(x.anisotropyMap.channel),clearcoatMapUv:Se&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:re&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:he&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(x.sheenRoughnessMap.channel),specularMapUv:be&&_(x.specularMap.channel),specularColorMapUv:le&&_(x.specularColorMap.channel),specularIntensityMapUv:ke&&_(x.specularIntensityMap.channel),transmissionMapUv:N&&_(x.transmissionMap.channel),thicknessMapUv:ie&&_(x.thicknessMap.channel),alphaMapUv:pe&&_(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xe||Ct),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(et||pe),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ue,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:et&&x.map.isVideoTexture===!0&&je.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:ye&&x.emissiveMap.isVideoTexture===!0&&je.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===Jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:_e&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&x.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function p(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)v.push(R),v.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(y(v,x),S(v,x),v.push(n.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function y(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function S(x,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),x.push(a.mask)}function M(x){let v=g[x.type],R;if(v){let C=_i[v];R=gm.clone(C.uniforms)}else R=x.uniforms;return R}function E(x,v){let R;for(let C=0,U=h.length;C<U;C++){let F=h[C];if(F.cacheKey===v){R=F,++R.usedTimes;break}}return R===void 0&&(R=new cM(n,v,x,r),h.push(R)),R}function T(x){if(--x.usedTimes===0){let v=h.indexOf(x);h[v]=h[h.length-1],h.pop(),x.destroy()}}function I(x){c.remove(x)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:I,programs:h,dispose:D}}function dM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function km(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||fM),i.length>1&&i.sort(d||km),s.length>1&&s.sort(d||km)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function pM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new zm,n.set(i,[o])):s>=r.length?(o=new zm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function mM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ie};break;case"SpotLight":t={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function gM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _M=0;function xM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yM(n){let e=new mM,t=gM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new ze,o=new ze;function a(l){let h=0,u=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,S=0,M=0,E=0,T=0,I=0;l.sort(xM);for(let x=0,v=l.length;x<v;x++){let R=l[x],C=R.color,U=R.intensity,F=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=C.r*U,u+=C.g*U,d+=C.b*U;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],U);I++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,H=t.get(R);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=R.shadow.matrix,y++}i.directional[f]=V,f++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(C).multiplyScalar(U),V.distance=F,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[_]=V;let J=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,J.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[_]=J.matrix,R.castShadow){let H=t.get(R);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=z,M++}_++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(C).multiplyScalar(U),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=V,m++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let J=R.shadow,H=t.get(R);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=R.shadow.matrix,S++}i.point[g]=V,g++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(U),V.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==S||D.numSpotShadows!==M||D.numSpotMaps!==E||D.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,D.directionalLength=f,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=S,D.numSpotShadows=M,D.numSpotMaps=E,D.numLightProbes=I,i.version=_M++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let S=l[p];if(S.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(S.isSpotLight){let M=i.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let M=i.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function Hm(n){let e=new yM(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function vM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Hm(n),e.set(s,[a])):r>=o.length?(a=new Hm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var MM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function SM(n,e,t){let i=new Gr,s=new Te,r=new Te,o=new it,a=new Pl({depthPacking:sm}),c=new Ll,l={},h=t.maxTextureSize,u={[Zn]:Jt,[Jt]:Zn,[_n]:_n},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:MM,fragmentShader:bM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $e(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vu;let p=this.type;this.render=function(T,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let x=n.getRenderTarget(),v=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Vi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let U=p!==gi&&this.type===gi,F=p===gi&&this.type!==gi;for(let z=0,V=T.length;z<V;z++){let J=T[z],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();if(s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y)),H.map===null||U===!0||F===!0){let de=this.type!==gi?{minFilter:Kt,magFilter:Kt}:{};H.map!==null&&H.map.dispose(),H.map=new ai(s.x,s.y,de),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let se=H.getViewportCount();for(let de=0;de<se;de++){let Ue=H.getViewport(de);o.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),C.viewport(o),H.updateMatrices(J,de),i=H.getFrustum(),M(I,D,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===gi&&y(H,D),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,v,R)};function y(T,I){let D=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ai(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(I,null,D,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(I,null,D,f,_,null)}function S(T,I,D,x){let v=null,R=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)v=R;else if(v=D.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let C=v.uuid,U=I.uuid,F=l[C];F===void 0&&(F={},l[C]=F);let z=F[U];z===void 0&&(z=v.clone(),F[U]=z,I.addEventListener("dispose",E)),v=z}if(v.visible=I.visible,v.wireframe=I.wireframe,x===gi?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:u[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let C=n.properties.get(v);C.light=D}return v}function M(T,I,D,x,v){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===gi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let U=e.update(T),F=T.material;if(Array.isArray(F)){let z=U.groups;for(let V=0,J=z.length;V<J;V++){let H=z[V],K=F[H.materialIndex];if(K&&K.visible){let se=S(T,K,x,v);T.onBeforeShadow(n,T,I,D,U,se,H),n.renderBufferDirect(D,null,U,se,T,H),T.onAfterShadow(n,T,I,D,U,se,H)}}}else if(F.visible){let z=S(T,F,x,v);T.onBeforeShadow(n,T,I,D,U,z,null),n.renderBufferDirect(D,null,U,z,T,null),T.onAfterShadow(n,T,I,D,U,z,null)}}let C=T.children;for(let U=0,F=C.length;U<F;U++)M(C[U],I,D,x,v)}function E(T){T.target.removeEventListener("dispose",E);for(let D in l){let x=l[D],v=T.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}var wM={[Hl]:Vl,[Gl]:ql,[Wl]:Yl,[Vs]:Xl,[Vl]:Hl,[ql]:Gl,[Yl]:Wl,[Xl]:Vs};function TM(n,e){function t(){let N=!1,ie=new it,oe=null,pe=new it(0,0,0,0);return{setMask:function(ee){oe!==ee&&!N&&(n.colorMask(ee,ee,ee,ee),oe=ee)},setLocked:function(ee){N=ee},setClear:function(ee,j,_e,Fe,pt){pt===!0&&(ee*=Fe,j*=Fe,_e*=Fe),ie.set(ee,j,_e,Fe),pe.equals(ie)===!1&&(n.clearColor(ee,j,_e,Fe),pe.copy(ie))},reset:function(){N=!1,oe=null,pe.set(-1,0,0,0)}}}function i(){let N=!1,ie=!1,oe=null,pe=null,ee=null;return{setReversed:function(j){if(ie!==j){let _e=e.get("EXT_clip_control");j?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),ie=j;let Fe=ee;ee=null,this.setClear(Fe)}},getReversed:function(){return ie},setTest:function(j){j?Q(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(j){oe!==j&&!N&&(n.depthMask(j),oe=j)},setFunc:function(j){if(ie&&(j=wM[j]),pe!==j){switch(j){case Hl:n.depthFunc(n.NEVER);break;case Vl:n.depthFunc(n.ALWAYS);break;case Gl:n.depthFunc(n.LESS);break;case Vs:n.depthFunc(n.LEQUAL);break;case Wl:n.depthFunc(n.EQUAL);break;case Xl:n.depthFunc(n.GEQUAL);break;case ql:n.depthFunc(n.GREATER);break;case Yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=j}},setLocked:function(j){N=j},setClear:function(j){ee!==j&&(ie&&(j=1-j),n.clearDepth(j),ee=j)},reset:function(){N=!1,oe=null,pe=null,ee=null,ie=!1}}}function s(){let N=!1,ie=null,oe=null,pe=null,ee=null,j=null,_e=null,Fe=null,pt=null;return{setTest:function(st){N||(st?Q(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(st){ie!==st&&!N&&(n.stencilMask(st),ie=st)},setFunc:function(st,Ai,si){(oe!==st||pe!==Ai||ee!==si)&&(n.stencilFunc(st,Ai,si),oe=st,pe=Ai,ee=si)},setOp:function(st,Ai,si){(j!==st||_e!==Ai||Fe!==si)&&(n.stencilOp(st,Ai,si),j=st,_e=Ai,Fe=si)},setLocked:function(st){N=st},setClear:function(st){pt!==st&&(n.clearStencil(st),pt=st)},reset:function(){N=!1,ie=null,oe=null,pe=null,ee=null,j=null,_e=null,Fe=null,pt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,S=null,M=null,E=null,T=null,I=new Ie(0,0,0),D=0,x=!1,v=null,R=null,C=null,U=null,F=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=J>=2);let K=null,se={},de=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),Xe=new it().fromArray(de),Je=new it().fromArray(Ue);function Ze(N,ie,oe,pe){let ee=new Uint8Array(4),j=n.createTexture();n.bindTexture(N,j),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _e=0;_e<oe;_e++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(ie+_e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return j}let Z={};Z[n.TEXTURE_2D]=Ze(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Ze(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Ze(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Ze(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Vs),Le(!1),xe(yu),Q(n.CULL_FACE),yt(Vi);function Q(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function me(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ne(N,ie){return u[N]!==ie?(n.bindFramebuffer(N,ie),u[N]=ie,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ie),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function we(N,ie){let oe=f,pe=!1;if(N){oe=d.get(ie),oe===void 0&&(oe=[],d.set(ie,oe));let ee=N.textures;if(oe.length!==ee.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let j=0,_e=ee.length;j<_e;j++)oe[j]=n.COLOR_ATTACHMENT0+j;oe.length=ee.length,pe=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,pe=!0);pe&&n.drawBuffers(oe)}function et(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let Qt={[ls]:n.FUNC_ADD,[Ap]:n.FUNC_SUBTRACT,[Rp]:n.FUNC_REVERSE_SUBTRACT};Qt[Cp]=n.MIN,Qt[Ip]=n.MAX;let P={[Pp]:n.ZERO,[Lp]:n.ONE,[Dp]:n.SRC_COLOR,[vl]:n.SRC_ALPHA,[kp]:n.SRC_ALPHA_SATURATE,[Op]:n.DST_COLOR,[Up]:n.DST_ALPHA,[Np]:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,[Bp]:n.ONE_MINUS_DST_COLOR,[Fp]:n.ONE_MINUS_DST_ALPHA,[zp]:n.CONSTANT_COLOR,[Hp]:n.ONE_MINUS_CONSTANT_COLOR,[Vp]:n.CONSTANT_ALPHA,[Gp]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(N,ie,oe,pe,ee,j,_e,Fe,pt,st){if(N===Vi){_===!0&&(me(n.BLEND),_=!1);return}if(_===!1&&(Q(n.BLEND),_=!0),N!==Ep){if(N!==m||st!==x){if((p!==ls||M!==ls)&&(n.blendEquation(n.FUNC_ADD),p=ls,M=ls),st)switch(N){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mu:n.blendFunc(n.ONE,n.ONE);break;case bu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,S=null,E=null,T=null,I.set(0,0,0),D=0,m=N,x=st}return}ee=ee||ie,j=j||oe,_e=_e||pe,(ie!==p||ee!==M)&&(n.blendEquationSeparate(Qt[ie],Qt[ee]),p=ie,M=ee),(oe!==y||pe!==S||j!==E||_e!==T)&&(n.blendFuncSeparate(P[oe],P[pe],P[j],P[_e]),y=oe,S=pe,E=j,T=_e),(Fe.equals(I)===!1||pt!==D)&&(n.blendColor(Fe.r,Fe.g,Fe.b,pt),I.copy(Fe),D=pt),m=N,x=!1}function Oe(N,ie){N.side===_n?me(n.CULL_FACE):Q(n.CULL_FACE);let oe=N.side===Jt;ie&&(oe=!oe),Le(oe),N.blending===Hs&&N.transparent===!1?yt(Vi):yt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let pe=N.stencilWrite;a.setTest(pe),pe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ye(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(N){v!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),v=N)}function xe(N){N!==wp?(Q(n.CULL_FACE),N!==R&&(N===yu?n.cullFace(n.BACK):N===Tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),R=N}function vt(N){N!==C&&(V&&n.lineWidth(N),C=N)}function ye(N,ie,oe){N?(Q(n.POLYGON_OFFSET_FILL),(U!==ie||F!==oe)&&(n.polygonOffset(ie,oe),U=ie,F=oe)):me(n.POLYGON_OFFSET_FILL)}function He(N){N?Q(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function Gt(N){N===void 0&&(N=n.TEXTURE0+z-1),K!==N&&(n.activeTexture(N),K=N)}function Ct(N,ie,oe){oe===void 0&&(K===null?oe=n.TEXTURE0+z-1:oe=K);let pe=se[oe];pe===void 0&&(pe={type:void 0,texture:void 0},se[oe]=pe),(pe.type!==N||pe.texture!==ie)&&(K!==oe&&(n.activeTexture(oe),K=oe),n.bindTexture(N,ie||Z[N]),pe.type=N,pe.texture=ie)}function A(){let N=se[K];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(N){Xe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Xe.copy(N))}function Pe(N){Je.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Je.copy(N))}function be(N,ie){let oe=l.get(ie);oe===void 0&&(oe=new WeakMap,l.set(ie,oe));let pe=oe.get(N);pe===void 0&&(pe=n.getUniformBlockIndex(ie,N.name),oe.set(N,pe))}function le(N,ie){let pe=l.get(ie).get(N);c.get(ie)!==pe&&(n.uniformBlockBinding(ie,pe,N.__bindingPointIndex),c.set(ie,pe))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,se={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,S=null,M=null,E=null,T=null,I=new Ie(0,0,0),D=0,x=!1,v=null,R=null,C=null,U=null,F=null,Xe.set(0,0,n.canvas.width,n.canvas.height),Je.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:me,bindFramebuffer:Ne,drawBuffers:we,useProgram:et,setBlending:yt,setMaterial:Oe,setFlipSided:Le,setCullFace:xe,setLineWidth:vt,setPolygonOffset:ye,setScissorTest:He,activeTexture:Gt,bindTexture:Ct,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:k,texImage2D:Me,texImage3D:ne,updateUBOMapping:be,uniformBlockBinding:le,texStorage2D:re,texStorage3D:ve,texSubImage2D:Y,texSubImage3D:$,compressedTexSubImage2D:X,compressedTexSubImage3D:Se,scissor:he,viewport:Pe,reset:ke}}function EM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):Fr("canvas")}function _(A,b,k){let Y=1,$=Ct(A);if(($.width>k||$.height>k)&&(Y=k/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let X=Math.floor(Y*$.width),Se=Math.floor(Y*$.height);u===void 0&&(u=g(X,Se));let re=b?g(X,Se):u;return re.width=X,re.height=Se,re.getContext("2d").drawImage(A,0,0,X,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+Se+")."),re}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,b,k,Y,$=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=b;if(b===n.RED&&(k===n.FLOAT&&(X=n.R32F),k===n.HALF_FLOAT&&(X=n.R16F),k===n.UNSIGNED_BYTE&&(X=n.R8)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(X=n.R8UI),k===n.UNSIGNED_SHORT&&(X=n.R16UI),k===n.UNSIGNED_INT&&(X=n.R32UI),k===n.BYTE&&(X=n.R8I),k===n.SHORT&&(X=n.R16I),k===n.INT&&(X=n.R32I)),b===n.RG&&(k===n.FLOAT&&(X=n.RG32F),k===n.HALF_FLOAT&&(X=n.RG16F),k===n.UNSIGNED_BYTE&&(X=n.RG8)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(X=n.RG8UI),k===n.UNSIGNED_SHORT&&(X=n.RG16UI),k===n.UNSIGNED_INT&&(X=n.RG32UI),k===n.BYTE&&(X=n.RG8I),k===n.SHORT&&(X=n.RG16I),k===n.INT&&(X=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(X=n.RGB8UI),k===n.UNSIGNED_SHORT&&(X=n.RGB16UI),k===n.UNSIGNED_INT&&(X=n.RGB32UI),k===n.BYTE&&(X=n.RGB8I),k===n.SHORT&&(X=n.RGB16I),k===n.INT&&(X=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),k===n.UNSIGNED_INT&&(X=n.RGBA32UI),k===n.BYTE&&(X=n.RGBA8I),k===n.SHORT&&(X=n.RGBA16I),k===n.INT&&(X=n.RGBA32I)),b===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),b===n.RGBA){let Se=$?Fo:je.getTransfer(Y);k===n.FLOAT&&(X=n.RGBA32F),k===n.HALF_FLOAT&&(X=n.RGBA16F),k===n.UNSIGNED_BYTE&&(X=Se===at?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function M(A,b){let k;return A?b===null||b===ps||b===$r?k=n.DEPTH24_STENCIL8:b===Bn?k=n.DEPTH32F_STENCIL8:b===jr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ps||b===$r?k=n.DEPTH_COMPONENT24:b===Bn?k=n.DEPTH_COMPONENT32F:b===jr&&(k=n.DEPTH_COMPONENT16),k}function E(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Kt&&A.minFilter!==cn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){let b=A.target;b.removeEventListener("dispose",T),D(b),b.isVideoTexture&&h.delete(b)}function I(A){let b=A.target;b.removeEventListener("dispose",I),v(b)}function D(A){let b=i.get(A);if(b.__webglInit===void 0)return;let k=A.source,Y=d.get(k);if(Y){let $=Y[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&x(A),Object.keys(Y).length===0&&d.delete(k)}i.remove(A)}function x(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let k=A.source,Y=d.get(k);delete Y[b.__cacheKey],o.memory.textures--}function v(A){let b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let $=0;$<b.__webglFramebuffer[Y].length;$++)n.deleteFramebuffer(b.__webglFramebuffer[Y][$]);else n.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)n.deleteFramebuffer(b.__webglFramebuffer[Y]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=A.textures;for(let Y=0,$=k.length;Y<$;Y++){let X=i.get(k[Y]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(A)}let R=0;function C(){R=0}function U(){let A=R;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function F(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function z(A,b){let k=i.get(A);if(A.isVideoTexture&&He(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,A,b);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function V(A,b){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Z(k,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function J(A,b){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Z(k,A,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function H(A,b){let k=i.get(A);if(A.version>0&&k.__version!==A.version){Q(k,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}let K={[cs]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[Nr]:n.MIRRORED_REPEAT},se={[Kt]:n.NEAREST,[$l]:n.NEAREST_MIPMAP_NEAREST,[tr]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Kr]:n.LINEAR_MIPMAP_NEAREST,[Qn]:n.LINEAR_MIPMAP_LINEAR},de={[om]:n.NEVER,[dm]:n.ALWAYS,[am]:n.LESS,[Du]:n.LEQUAL,[lm]:n.EQUAL,[um]:n.GEQUAL,[cm]:n.GREATER,[hm]:n.NOTEQUAL};function Ue(A,b){if(b.type===Bn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===cn||b.magFilter===Kr||b.magFilter===tr||b.magFilter===Qn||b.minFilter===cn||b.minFilter===Kr||b.minFilter===tr||b.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,K[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,K[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,K[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,se[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,se[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,de[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Kt||b.minFilter!==tr&&b.minFilter!==Qn||b.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Xe(A,b){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",T));let Y=b.source,$=d.get(Y);$===void 0&&($={},d.set(Y,$));let X=F(b);if(X!==A.__cacheKey){$[X]===void 0&&($[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),$[X].usedTimes++;let Se=$[A.__cacheKey];Se!==void 0&&($[A.__cacheKey].usedTimes--,Se.usedTimes===0&&x(b)),A.__cacheKey=X,A.__webglTexture=$[X].texture}return k}function Je(A,b,k){return Math.floor(Math.floor(A/k)/b)}function Ze(A,b,k,Y){let X=A.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,k,Y,b.data);else{X.sort((ne,he)=>ne.start-he.start);let Se=0;for(let ne=1;ne<X.length;ne++){let he=X[Se],Pe=X[ne],be=he.start+he.count,le=Je(Pe.start,b.width,4),ke=Je(he.start,b.width,4);Pe.start<=be+1&&le===ke&&Je(Pe.start+Pe.count-1,b.width,4)===le?he.count=Math.max(he.count,Pe.start+Pe.count-he.start):(++Se,X[Se]=Pe)}X.length=Se+1;let re=n.getParameter(n.UNPACK_ROW_LENGTH),ve=n.getParameter(n.UNPACK_SKIP_PIXELS),Me=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ne=0,he=X.length;ne<he;ne++){let Pe=X[ne],be=Math.floor(Pe.start/4),le=Math.ceil(Pe.count/4),ke=be%b.width,N=Math.floor(be/b.width),ie=le,oe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,ke,N,ie,oe,k,Y,b.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,re),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function Z(A,b,k){let Y=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=n.TEXTURE_3D);let $=Xe(A,b),X=b.source;t.bindTexture(Y,A.__webglTexture,n.TEXTURE0+k);let Se=i.get(X);if(X.version!==Se.__version||$===!0){t.activeTexture(n.TEXTURE0+k);let re=je.getPrimaries(je.workingColorSpace),ve=b.colorSpace===Wi?null:je.getPrimaries(b.colorSpace),Me=b.colorSpace===Wi||re===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ne=_(b.image,!1,s.maxTextureSize);ne=Gt(b,ne);let he=r.convert(b.format,b.colorSpace),Pe=r.convert(b.type),be=S(b.internalFormat,he,Pe,b.colorSpace,b.isVideoTexture);Ue(Y,b);let le,ke=b.mipmaps,N=b.isVideoTexture!==!0,ie=Se.__version===void 0||$===!0,oe=X.dataReady,pe=E(b,ne);if(b.isDepthTexture)be=M(b.format===Qr,b.type),ie&&(N?t.texStorage2D(n.TEXTURE_2D,1,be,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,be,ne.width,ne.height,0,he,Pe,null));else if(b.isDataTexture)if(ke.length>0){N&&ie&&t.texStorage2D(n.TEXTURE_2D,pe,be,ke[0].width,ke[0].height);for(let ee=0,j=ke.length;ee<j;ee++)le=ke[ee],N?oe&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,le.width,le.height,he,Pe,le.data):t.texImage2D(n.TEXTURE_2D,ee,be,le.width,le.height,0,he,Pe,le.data);b.generateMipmaps=!1}else N?(ie&&t.texStorage2D(n.TEXTURE_2D,pe,be,ne.width,ne.height),oe&&Ze(b,ne,he,Pe)):t.texImage2D(n.TEXTURE_2D,0,be,ne.width,ne.height,0,he,Pe,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,be,ke[0].width,ke[0].height,ne.depth);for(let ee=0,j=ke.length;ee<j;ee++)if(le=ke[ee],b.format!==En)if(he!==null)if(N){if(oe)if(b.layerUpdates.size>0){let _e=zu(le.width,le.height,b.format,b.type);for(let Fe of b.layerUpdates){let pt=le.data.subarray(Fe*_e/le.data.BYTES_PER_ELEMENT,(Fe+1)*_e/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Fe,le.width,le.height,1,he,pt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,le.width,le.height,ne.depth,he,le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,be,le.width,le.height,ne.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,le.width,le.height,ne.depth,he,Pe,le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,be,le.width,le.height,ne.depth,0,he,Pe,le.data)}else{N&&ie&&t.texStorage2D(n.TEXTURE_2D,pe,be,ke[0].width,ke[0].height);for(let ee=0,j=ke.length;ee<j;ee++)le=ke[ee],b.format!==En?he!==null?N?oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,le.width,le.height,he,le.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,be,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?oe&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,le.width,le.height,he,Pe,le.data):t.texImage2D(n.TEXTURE_2D,ee,be,le.width,le.height,0,he,Pe,le.data)}else if(b.isDataArrayTexture)if(N){if(ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,be,ne.width,ne.height,ne.depth),oe)if(b.layerUpdates.size>0){let ee=zu(ne.width,ne.height,b.format,b.type);for(let j of b.layerUpdates){let _e=ne.data.subarray(j*ee/ne.data.BYTES_PER_ELEMENT,(j+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ne.width,ne.height,1,he,Pe,_e)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,he,Pe,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,be,ne.width,ne.height,ne.depth,0,he,Pe,ne.data);else if(b.isData3DTexture)N?(ie&&t.texStorage3D(n.TEXTURE_3D,pe,be,ne.width,ne.height,ne.depth),oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,he,Pe,ne.data)):t.texImage3D(n.TEXTURE_3D,0,be,ne.width,ne.height,ne.depth,0,he,Pe,ne.data);else if(b.isFramebufferTexture){if(ie)if(N)t.texStorage2D(n.TEXTURE_2D,pe,be,ne.width,ne.height);else{let ee=ne.width,j=ne.height;for(let _e=0;_e<pe;_e++)t.texImage2D(n.TEXTURE_2D,_e,be,ee,j,0,he,Pe,null),ee>>=1,j>>=1}}else if(ke.length>0){if(N&&ie){let ee=Ct(ke[0]);t.texStorage2D(n.TEXTURE_2D,pe,be,ee.width,ee.height)}for(let ee=0,j=ke.length;ee<j;ee++)le=ke[ee],N?oe&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,he,Pe,le):t.texImage2D(n.TEXTURE_2D,ee,be,he,Pe,le);b.generateMipmaps=!1}else if(N){if(ie){let ee=Ct(ne);t.texStorage2D(n.TEXTURE_2D,pe,be,ee.width,ee.height)}oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,Pe,ne)}else t.texImage2D(n.TEXTURE_2D,0,be,he,Pe,ne);m(b)&&p(Y),Se.__version=X.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Q(A,b,k){if(b.image.length!==6)return;let Y=Xe(A,b),$=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let X=i.get($);if($.version!==X.__version||Y===!0){t.activeTexture(n.TEXTURE0+k);let Se=je.getPrimaries(je.workingColorSpace),re=b.colorSpace===Wi?null:je.getPrimaries(b.colorSpace),ve=b.colorSpace===Wi||Se===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Me=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,he=[];for(let j=0;j<6;j++)!Me&&!ne?he[j]=_(b.image[j],!0,s.maxCubemapSize):he[j]=ne?b.image[j].image:b.image[j],he[j]=Gt(b,he[j]);let Pe=he[0],be=r.convert(b.format,b.colorSpace),le=r.convert(b.type),ke=S(b.internalFormat,be,le,b.colorSpace),N=b.isVideoTexture!==!0,ie=X.__version===void 0||Y===!0,oe=$.dataReady,pe=E(b,Pe);Ue(n.TEXTURE_CUBE_MAP,b);let ee;if(Me){N&&ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,ke,Pe.width,Pe.height);for(let j=0;j<6;j++){ee=he[j].mipmaps;for(let _e=0;_e<ee.length;_e++){let Fe=ee[_e];b.format!==En?be!==null?N?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e,0,0,Fe.width,Fe.height,be,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e,ke,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e,0,0,Fe.width,Fe.height,be,le,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e,ke,Fe.width,Fe.height,0,be,le,Fe.data)}}}else{if(ee=b.mipmaps,N&&ie){ee.length>0&&pe++;let j=Ct(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,ke,j.width,j.height)}for(let j=0;j<6;j++)if(ne){N?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,he[j].width,he[j].height,be,le,he[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ke,he[j].width,he[j].height,0,be,le,he[j].data);for(let _e=0;_e<ee.length;_e++){let pt=ee[_e].image[j].image;N?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e+1,0,0,pt.width,pt.height,be,le,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e+1,ke,pt.width,pt.height,0,be,le,pt.data)}}else{N?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,be,le,he[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ke,be,le,he[j]);for(let _e=0;_e<ee.length;_e++){let Fe=ee[_e];N?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e+1,0,0,be,le,Fe.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e+1,ke,be,le,Fe.image[j])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),X.__version=$.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function me(A,b,k,Y,$,X){let Se=r.convert(k.format,k.colorSpace),re=r.convert(k.type),ve=S(k.internalFormat,Se,re,k.colorSpace),Me=i.get(b),ne=i.get(k);if(ne.__renderTarget=b,!Me.__hasExternalTextures){let he=Math.max(1,b.width>>X),Pe=Math.max(1,b.height>>X);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,X,ve,he,Pe,b.depth,0,Se,re,null):t.texImage2D($,X,ve,he,Pe,0,Se,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ye(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,ne.__webglTexture,0,vt(b)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,ne.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(A,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let Y=b.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,X=M(b.stencilBuffer,$),Se=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=vt(b);ye(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,X,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,X,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,X,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,A)}else{let Y=b.textures;for(let $=0;$<Y.length;$++){let X=Y[$],Se=r.convert(X.format,X.colorSpace),re=r.convert(X.type),ve=S(X.internalFormat,Se,re,X.colorSpace),Me=vt(b);k&&ye(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ve,b.width,b.height):ye(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,ve,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ve,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);let $=Y.__webglTexture,X=vt(b);if(b.depthTexture.format===Ur)ye(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(b.depthTexture.format===Qr)ye(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function et(A){let b=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let Y=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){let $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=Y}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Y=A.texture.mipmaps;Y&&Y.length>0?we(b.__webglFramebuffer[0],A):we(b.__webglFramebuffer,A)}else if(k){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=n.createRenderbuffer(),Ne(b.__webglDepthbuffer[Y],A,!1);else{let $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,X)}}else{let Y=A.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ne(b.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(A,b,k){let Y=i.get(A);b!==void 0&&me(Y.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&et(A)}function P(A){let b=A.texture,k=i.get(A),Y=i.get(b);A.addEventListener("dispose",I);let $=A.textures,X=A.isWebGLCubeRenderTarget===!0,Se=$.length>1;if(Se||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=b.version,o.memory.textures++),X){k.__webglFramebuffer=[];for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[re]=[];for(let ve=0;ve<b.mipmaps.length;ve++)k.__webglFramebuffer[re][ve]=n.createFramebuffer()}else k.__webglFramebuffer[re]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let re=0;re<b.mipmaps.length;re++)k.__webglFramebuffer[re]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Se)for(let re=0,ve=$.length;re<ve;re++){let Me=i.get($[re]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&ye(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let re=0;re<$.length;re++){let ve=$[re];k.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[re]);let Me=r.convert(ve.format,ve.colorSpace),ne=r.convert(ve.type),he=S(ve.internalFormat,Me,ne,ve.colorSpace,A.isXRRenderTarget===!0),Pe=vt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,he,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,k.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ne(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,b);for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)me(k.__webglFramebuffer[re][ve],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve);else me(k.__webglFramebuffer[re],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let re=0,ve=$.length;re<ve;re++){let Me=$[re],ne=i.get(Me),he=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(he=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,ne.__webglTexture),Ue(he,Me),me(k.__webglFramebuffer,A,Me,n.COLOR_ATTACHMENT0+re,he,0),m(Me)&&p(he)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,Y.__webglTexture),Ue(re,b),b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)me(k.__webglFramebuffer[ve],A,b,n.COLOR_ATTACHMENT0,re,ve);else me(k.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,re,0);m(b)&&p(re),t.unbindTexture()}A.depthBuffer&&et(A)}function yt(A){let b=A.textures;for(let k=0,Y=b.length;k<Y;k++){let $=b[k];if(m($)){let X=y(A),Se=i.get($).__webglTexture;t.bindTexture(X,Se),p(X),t.unbindTexture()}}}let Oe=[],Le=[];function xe(A){if(A.samples>0){if(ye(A)===!1){let b=A.textures,k=A.width,Y=A.height,$=n.COLOR_BUFFER_BIT,X=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(A),re=b.length>1;if(re)for(let Me=0;Me<b.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let ve=A.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Me=0;Me<b.length;Me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let ne=i.get(b[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,k,Y,0,0,k,Y,$,n.NEAREST),c===!0&&(Oe.length=0,Le.length=0,Oe.push(n.COLOR_ATTACHMENT0+Me),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Oe.push(X),Le.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Me=0;Me<b.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let ne=i.get(b[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function vt(A){return Math.min(s.maxSamples,A.samples)}function ye(A){let b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function He(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Gt(A,b){let k=A.colorSpace,Y=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==jt&&k!==Wi&&(je.getTransfer(k)===at?(Y!==En||$!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=C,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=Qt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ye}function AM(n,e){function t(i,s=Wi){let r,o=je.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Au)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tu)return n.BYTE;if(i===Eu)return n.SHORT;if(i===jr)return n.UNSIGNED_SHORT;if(i===Ql)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===Jr)return n.HALF_FLOAT;if(i===Cu)return n.ALPHA;if(i===Iu)return n.RGB;if(i===En)return n.RGBA;if(i===Ur)return n.DEPTH_COMPONENT;if(i===Qr)return n.DEPTH_STENCIL;if(i===nc)return n.RED;if(i===ic)return n.RED_INTEGER;if(i===Pu)return n.RG;if(i===sc)return n.RG_INTEGER;if(i===rc)return n.RGBA_INTEGER;if(i===la||i===ca||i===ha||i===ua)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oc||i===ac||i===lc||i===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hc||i===uc||i===dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hc||i===uc)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fc||i===pc||i===mc||i===gc||i===_c||i===xc||i===yc||i===vc||i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ec)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===Rc||i===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ic||i===Pc||i===Lc||i===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var RM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jn({vertexShader:RM,fragmentShader:CM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Kn{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Qu,p={},y=t.getContextAttributes(),S=null,M=null,E=[],T=[],I=new Te,D=null,x=new Dt;x.viewport=new it;let v=new Dt;v.viewport=new it;let R=[x,v],C=new Bl,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=E[Z];return Q===void 0&&(Q=new kr,E[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=E[Z];return Q===void 0&&(Q=new kr,E[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=E[Z];return Q===void 0&&(Q=new kr,E[Z]=Q),Q.getHandSpace()};function z(Z){let Q=T.indexOf(Z.inputSource);if(Q===-1)return;let me=E[Q];me!==void 0&&(me.update(Z.inputSource,Z.frame,l||o),me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let Z=0;Z<E.length;Z++){let Q=T[Z];Q!==null&&(T[Z]=null,E[Z].disconnect(Q))}U=null,F=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ne=null,we=null;y.depth&&(we=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?Qr:Ur,Ne=y.stencil?$r:ps);let et={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new ai(d.textureWidth,d.textureHeight,{format:En,type:ei,depthTexture:new Ko(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ai(f.framebufferWidth,f.framebufferHeight,{format:En,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ze.setContext(s),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Z){for(let Q=0;Q<Z.removed.length;Q++){let me=Z.removed[Q],Ne=T.indexOf(me);Ne>=0&&(T[Ne]=null,E[Ne].disconnect(me))}for(let Q=0;Q<Z.added.length;Q++){let me=Z.added[Q],Ne=T.indexOf(me);if(Ne===-1){for(let et=0;et<E.length;et++)if(et>=T.length){T.push(me),Ne=et;break}else if(T[et]===null){T[et]=me,Ne=et;break}if(Ne===-1)break}let we=E[Ne];we&&we.connect(me)}}let H=new L,K=new L;function se(Z,Q,me){H.setFromMatrixPosition(Q.matrixWorld),K.setFromMatrixPosition(me.matrixWorld);let Ne=H.distanceTo(K),we=Q.projectionMatrix.elements,et=me.projectionMatrix.elements,Qt=we[14]/(we[10]-1),P=we[14]/(we[10]+1),yt=(we[9]+1)/we[5],Oe=(we[9]-1)/we[5],Le=(we[8]-1)/we[0],xe=(et[8]+1)/et[0],vt=Qt*Le,ye=Qt*xe,He=Ne/(-Le+xe),Gt=He*-Le;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Gt),Z.translateZ(He),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),we[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ct=Qt+He,A=P+He,b=vt-Gt,k=ye+(Ne-Gt),Y=yt*P/A*Ct,$=Oe*P/A*Ct;Z.projectionMatrix.makePerspective(b,k,Y,$,Ct,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function de(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,me=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(me=m.depthFar)),C.near=v.near=x.near=Q,C.far=v.far=x.far=me,(U!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),U=C.near,F=C.far),C.layers.mask=Z.layers.mask|6,x.layers.mask=C.layers.mask&3,v.layers.mask=C.layers.mask&5;let Ne=Z.parent,we=C.cameras;de(C,Ne);for(let et=0;et<we.length;et++)de(we[et],Ne);we.length===2?se(C,x,v):C.projectionMatrix.copy(x.projectionMatrix),Ue(Z,C,Ne)};function Ue(Z,Q,me){me===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Xs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Z){return p[Z]};let Xe=null;function Je(Z,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ne=!1;me.length!==C.cameras.length&&(C.cameras.length=0,Ne=!0);for(let P=0;P<me.length;P++){let yt=me[P],Oe=null;if(f!==null)Oe=f.getViewport(yt);else{let xe=u.getViewSubImage(d,yt);Oe=xe.viewport,P===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let Le=R[P];Le===void 0&&(Le=new Dt,Le.layers.enable(P),Le.viewport=new it,R[P]=Le),Le.matrix.fromArray(yt.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(yt.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),P===0&&(C.matrix.copy(Le.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ne===!0&&C.cameras.push(Le)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let P=u.getDepthInformation(me[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(we&&we.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<me.length;P++){let yt=me[P].camera;if(yt){let Oe=p[yt];Oe||(Oe=new jo,p[yt]=Oe);let Le=u.getCameraImage(yt);Oe.sourceTexture=Le}}}}for(let me=0;me<E.length;me++){let Ne=T[me],we=E[me];Ne!==null&&we!==void 0&&we.update(Ne,Q,l||o)}Xe&&Xe(Z,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Ze=new Vm;Ze.setAnimationLoop(Je),this.setAnimationLoop=function(Z){Xe=Z},this.dispose=function(){}}},sr=new Fn,IM=new ze;function PM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ou(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,sr.copy(M),sr.x*=-1,sr.y*=-1,sr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),m.envMapRotation.value.setFromMatrix4(IM.makeRotationFromEuler(sr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function LM(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){let M=S.program;i.uniformBlockBinding(y,M)}function l(y,S){let M=s[y.id];M===void 0&&(g(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",m));let E=S.program;i.updateUBOMapping(y,E);let T=e.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function h(y){let S=u();y.__bindingPointIndex=S;let M=n.createBuffer(),E=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let S=s[y.id],M=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,I=M.length;T<I;T++){let D=Array.isArray(M[T])?M[T]:[M[T]];for(let x=0,v=D.length;x<v;x++){let R=D[x];if(f(R,T,x,E)===!0){let C=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],F=0;for(let z=0;z<U.length;z++){let V=U[z],J=_(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,C+F,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,F),F+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,S,M,E){let T=y.value,I=S+"_"+M;if(E[I]===void 0)return typeof T=="number"||typeof T=="boolean"?E[I]=T:E[I]=T.clone(),!0;{let D=E[I];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return E[I]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(y){let S=y.uniforms,M=0,E=16;for(let I=0,D=S.length;I<D;I++){let x=Array.isArray(S[I])?S[I]:[S[I]];for(let v=0,R=x.length;v<R;v++){let C=x[v],U=Array.isArray(C.value)?C.value:[C.value];for(let F=0,z=U.length;F<z;F++){let V=U[F],J=_(V),H=M%E,K=H%J.boundary,se=H+K;M+=K,se!==0&&E-se<J.storage&&(M+=E-se),C.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=J.storage}}}let T=M%E;return T>0&&(M+=E-T),y.__size=M,y.__cache={},this}function _(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){let S=y.target;S.removeEventListener("dispose",m);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var kc=class{constructor(e={}){let{canvas:t=fm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1;this._outputColorSpace=Ft;let T=0,I=0,D=null,x=-1,v=null,R=new it,C=new it,U=null,F=new Ie(0),z=0,V=t.width,J=t.height,H=1,K=null,se=null,de=new it(0,0,V,J),Ue=new it(0,0,V,J),Xe=!1,Je=new Gr,Ze=!1,Z=!1,Q=new ze,me=new L,Ne=new it,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function Qt(){return D===null?H:1}let P=i;function yt(w,O){return t.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ee,!1),P===null){let O="webgl2";if(P=yt(O,w),P===null)throw yt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Oe,Le,xe,vt,ye,He,Gt,Ct,A,b,k,Y,$,X,Se,re,ve,Me,ne,he,Pe,be,le,ke;function N(){Oe=new jy(P),Oe.init(),be=new AM(P,Oe),Le=new Gy(P,Oe,e,be),xe=new TM(P,Oe),Le.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),vt=new Qy(P),ye=new dM,He=new EM(P,Oe,xe,ye,Le,be,vt),Gt=new Xy(M),Ct=new Ky(M),A=new r_(P),le=new Hy(P,A),b=new Jy(P,A,vt,le),k=new tv(P,b,A,vt),ne=new ev(P,Le,He),re=new Wy(ye),Y=new uM(M,Gt,Ct,Oe,Le,le,re),$=new PM(M,ye),X=new pM,Se=new vM(Oe),Me=new zy(M,Gt,Ct,xe,k,f,c),ve=new SM(M,k,Le),ke=new LM(P,vt,Le,xe),he=new Vy(P,Oe,vt),Pe=new $y(P,Oe,vt),vt.programs=Y.programs,M.capabilities=Le,M.extensions=Oe,M.properties=ye,M.renderLists=X,M.shadowMap=ve,M.state=xe,M.info=vt}N();let ie=new ed(M,P);this.xr=ie,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=Oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(V,J,!1))},this.getSize=function(w){return w.set(V,J)},this.setSize=function(w,O,G=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,J=O,t.width=Math.floor(w*H),t.height=Math.floor(O*H),G===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(V*H,J*H).floor()},this.setDrawingBufferSize=function(w,O,G){V=w,J=O,H=G,t.width=Math.floor(w*G),t.height=Math.floor(O*G),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(de)},this.setViewport=function(w,O,G,W){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,O,G,W),xe.viewport(R.copy(de).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Ue)},this.setScissor=function(w,O,G,W){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,O,G,W),xe.scissor(C.copy(Ue).multiplyScalar(H).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(w){xe.setScissorTest(Xe=w)},this.setOpaqueSort=function(w){K=w},this.setTransparentSort=function(w){se=w},this.getClearColor=function(w){return w.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,G=!0){let W=0;if(w){let B=!1;if(D!==null){let te=D.texture.format;B=te===rc||te===sc||te===ic}if(B){let te=D.texture.type,ce=te===ei||te===ps||te===jr||te===$r||te===ec||te===tc,ge=Me.getClearColor(),fe=Me.getClearAlpha(),Ce=ge.r,De=ge.g,Ee=ge.b;ce?(g[0]=Ce,g[1]=De,g[2]=Ee,g[3]=fe,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Ce,_[1]=De,_[2]=Ee,_[3]=fe,P.clearBufferiv(P.COLOR,0,_))}else W|=P.COLOR_BUFFER_BIT}O&&(W|=P.DEPTH_BUFFER_BIT),G&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Me.dispose(),X.dispose(),Se.dispose(),ye.dispose(),Gt.dispose(),Ct.dispose(),k.dispose(),le.dispose(),ke.dispose(),Y.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",si),ie.removeEventListener("sessionend",Df),Is.stop()};function oe(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=vt.autoReset,O=ve.enabled,G=ve.autoUpdate,W=ve.needsUpdate,B=ve.type;N(),vt.autoReset=w,ve.enabled=O,ve.autoUpdate=G,ve.needsUpdate=W,ve.type=B}function ee(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j(w){let O=w.target;O.removeEventListener("dispose",j),_e(O)}function _e(w){Fe(w),ye.remove(w)}function Fe(w){let O=ye.get(w).programs;O!==void 0&&(O.forEach(function(G){Y.releaseProgram(G)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,G,W,B,te){O===null&&(O=we);let ce=B.isMesh&&B.matrixWorld.determinant()<0,ge=jg(w,O,G,W,B);xe.setMaterial(W,ce);let fe=G.index,Ce=1;if(W.wireframe===!0){if(fe=b.getWireframeAttribute(G),fe===void 0)return;Ce=2}let De=G.drawRange,Ee=G.attributes.position,Ke=De.start*Ce,lt=(De.start+De.count)*Ce;te!==null&&(Ke=Math.max(Ke,te.start*Ce),lt=Math.min(lt,(te.start+te.count)*Ce)),fe!==null?(Ke=Math.max(Ke,0),lt=Math.min(lt,fe.count)):Ee!=null&&(Ke=Math.max(Ke,0),lt=Math.min(lt,Ee.count));let Tt=lt-Ke;if(Tt<0||Tt===1/0)return;le.setup(B,W,ge,G,fe);let mt,dt=he;if(fe!==null&&(mt=A.get(fe),dt=Pe,dt.setIndex(mt)),B.isMesh)W.wireframe===!0?(xe.setLineWidth(W.wireframeLinewidth*Qt()),dt.setMode(P.LINES)):dt.setMode(P.TRIANGLES);else if(B.isLine){let Re=W.linewidth;Re===void 0&&(Re=1),xe.setLineWidth(Re*Qt()),B.isLineSegments?dt.setMode(P.LINES):B.isLineLoop?dt.setMode(P.LINE_LOOP):dt.setMode(P.LINE_STRIP)}else B.isPoints?dt.setMode(P.POINTS):B.isSprite&&dt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))dt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Re=B._multiDrawStarts,Mt=B._multiDrawCounts,nt=B._multiDrawCount,Mn=fe?A.get(fe).bytesPerElement:1,xr=ye.get(W).currentProgram.getUniforms();for(let bn=0;bn<nt;bn++)xr.setValue(P,"_gl_DrawID",bn),dt.render(Re[bn]/Mn,Mt[bn])}else if(B.isInstancedMesh)dt.renderInstances(Ke,Tt,B.count);else if(G.isInstancedBufferGeometry){let Re=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mt=Math.min(G.instanceCount,Re);dt.renderInstances(Ke,Tt,Mt)}else dt.render(Ke,Tt)};function pt(w,O,G){w.transparent===!0&&w.side===_n&&w.forceSinglePass===!1?(w.side=Jt,w.needsUpdate=!0,qa(w,O,G),w.side=Zn,w.needsUpdate=!0,qa(w,O,G),w.side=_n):qa(w,O,G)}this.compile=function(w,O,G=null){G===null&&(G=w),p=Se.get(G),p.init(O),S.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==G&&w.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let te=B.material;if(te)if(Array.isArray(te))for(let ce=0;ce<te.length;ce++){let ge=te[ce];pt(ge,G,B),W.add(ge)}else pt(te,G,B),W.add(te)}),p=S.pop(),W},this.compileAsync=function(w,O,G=null){let W=this.compile(w,O,G);return new Promise(B=>{function te(){if(W.forEach(function(ce){ye.get(ce).currentProgram.isReady()&&W.delete(ce)}),W.size===0){B(w);return}setTimeout(te,10)}Oe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let st=null;function Ai(w){st&&st(w)}function si(){Is.stop()}function Df(){Is.start()}let Is=new Vm;Is.setAnimationLoop(Ai),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(w){st=w,ie.setAnimationLoop(w),w===null?Is.stop():Is.start()},ie.addEventListener("sessionstart",si),ie.addEventListener("sessionend",Df),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(O),O=ie.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,O,D),p=Se.get(w,S.length),p.init(O),S.push(p),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Je.setFromProjectionMatrix(Q,qn,O.reversedDepth),Z=this.localClippingEnabled,Ze=re.init(this.clippingPlanes,Z),m=X.get(w,y.length),m.init(),y.push(m),ie.enabled===!0&&ie.isPresenting===!0){let te=M.xr.getDepthSensingMesh();te!==null&&Uh(te,O,-1/0,M.sortObjects)}Uh(w,O,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(K,se),et=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,et&&Me.addToRenderList(m,w),this.info.render.frame++,Ze===!0&&re.beginShadows();let G=p.state.shadowsArray;ve.render(G,w,O),Ze===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let te=O.cameras;if(B.length>0)for(let ce=0,ge=te.length;ce<ge;ce++){let fe=te[ce];Uf(W,B,w,fe)}et&&Me.render(w);for(let ce=0,ge=te.length;ce<ge;ce++){let fe=te[ce];Nf(m,w,fe,fe.viewport)}}else B.length>0&&Uf(W,B,w,O),et&&Me.render(w),Nf(m,w,O);D!==null&&I===0&&(He.updateMultisampleRenderTarget(D),He.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(M,w,O),le.resetDefaultState(),x=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],Ze===!0&&re.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Uh(w,O,G,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Je.intersectsSprite(w)){W&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Q);let ce=k.update(w),ge=w.material;ge.visible&&m.push(w,ce,ge,G,Ne.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Je.intersectsObject(w))){let ce=k.update(w),ge=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ne.copy(ce.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(Q)),Array.isArray(ge)){let fe=ce.groups;for(let Ce=0,De=fe.length;Ce<De;Ce++){let Ee=fe[Ce],Ke=ge[Ee.materialIndex];Ke&&Ke.visible&&m.push(w,ce,Ke,G,Ne.z,Ee)}}else ge.visible&&m.push(w,ce,ge,G,Ne.z,null)}}let te=w.children;for(let ce=0,ge=te.length;ce<ge;ce++)Uh(te[ce],O,G,W)}function Nf(w,O,G,W){let B=w.opaque,te=w.transmissive,ce=w.transparent;p.setupLightsView(G),Ze===!0&&re.setGlobalState(M.clippingPlanes,G),W&&xe.viewport(R.copy(W)),B.length>0&&Xa(B,O,G),te.length>0&&Xa(te,O,G),ce.length>0&&Xa(ce,O,G),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Uf(w,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ai(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Jr:ei,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let te=p.state.transmissionRenderTarget[W.id],ce=W.viewport||R;te.setSize(ce.z*M.transmissionResolutionScale,ce.w*M.transmissionResolutionScale);let ge=M.getRenderTarget(),fe=M.getActiveCubeFace(),Ce=M.getActiveMipmapLevel();M.setRenderTarget(te),M.getClearColor(F),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),et&&Me.render(G);let De=M.toneMapping;M.toneMapping=Gi;let Ee=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Ze===!0&&re.setGlobalState(M.clippingPlanes,W),Xa(w,G,W),He.updateMultisampleRenderTarget(te),He.updateRenderTargetMipmap(te),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let lt=0,Tt=O.length;lt<Tt;lt++){let mt=O[lt],dt=mt.object,Re=mt.geometry,Mt=mt.material,nt=mt.group;if(Mt.side===_n&&dt.layers.test(W.layers)){let Mn=Mt.side;Mt.side=Jt,Mt.needsUpdate=!0,Ff(dt,G,W,Re,Mt,nt),Mt.side=Mn,Mt.needsUpdate=!0,Ke=!0}}Ke===!0&&(He.updateMultisampleRenderTarget(te),He.updateRenderTargetMipmap(te))}M.setRenderTarget(ge,fe,Ce),M.setClearColor(F,z),Ee!==void 0&&(W.viewport=Ee),M.toneMapping=De}function Xa(w,O,G){let W=O.isScene===!0?O.overrideMaterial:null;for(let B=0,te=w.length;B<te;B++){let ce=w[B],ge=ce.object,fe=ce.geometry,Ce=ce.group,De=ce.material;De.allowOverride===!0&&W!==null&&(De=W),ge.layers.test(G.layers)&&Ff(ge,O,G,fe,De,Ce)}}function Ff(w,O,G,W,B,te){w.onBeforeRender(M,O,G,W,B,te),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(M,O,G,W,w,te),B.transparent===!0&&B.side===_n&&B.forceSinglePass===!1?(B.side=Jt,B.needsUpdate=!0,M.renderBufferDirect(G,O,W,B,w,te),B.side=Zn,B.needsUpdate=!0,M.renderBufferDirect(G,O,W,B,w,te),B.side=_n):M.renderBufferDirect(G,O,W,B,w,te),w.onAfterRender(M,O,G,W,B,te)}function qa(w,O,G){O.isScene!==!0&&(O=we);let W=ye.get(w),B=p.state.lights,te=p.state.shadowsArray,ce=B.state.version,ge=Y.getParameters(w,B.state,te,O,G),fe=Y.getProgramCacheKey(ge),Ce=W.programs;W.environment=w.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(w.isMeshStandardMaterial?Ct:Gt).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ce===void 0&&(w.addEventListener("dispose",j),Ce=new Map,W.programs=Ce);let De=Ce.get(fe);if(De!==void 0){if(W.currentProgram===De&&W.lightsStateVersion===ce)return Bf(w,ge),De}else ge.uniforms=Y.getUniforms(w),w.onBeforeCompile(ge,M),De=Y.acquireProgram(ge,fe),Ce.set(fe,De),W.uniforms=ge.uniforms;let Ee=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ee.clippingPlanes=re.uniform),Bf(w,ge),W.needsLights=$g(w),W.lightsStateVersion=ce,W.needsLights&&(Ee.ambientLightColor.value=B.state.ambient,Ee.lightProbe.value=B.state.probe,Ee.directionalLights.value=B.state.directional,Ee.directionalLightShadows.value=B.state.directionalShadow,Ee.spotLights.value=B.state.spot,Ee.spotLightShadows.value=B.state.spotShadow,Ee.rectAreaLights.value=B.state.rectArea,Ee.ltc_1.value=B.state.rectAreaLTC1,Ee.ltc_2.value=B.state.rectAreaLTC2,Ee.pointLights.value=B.state.point,Ee.pointLightShadows.value=B.state.pointShadow,Ee.hemisphereLights.value=B.state.hemi,Ee.directionalShadowMap.value=B.state.directionalShadowMap,Ee.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ee.spotShadowMap.value=B.state.spotShadowMap,Ee.spotLightMatrix.value=B.state.spotLightMatrix,Ee.spotLightMap.value=B.state.spotLightMap,Ee.pointShadowMap.value=B.state.pointShadowMap,Ee.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=De,W.uniformsList=null,De}function Of(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=io.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Bf(w,O){let G=ye.get(w);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function jg(w,O,G,W,B){O.isScene!==!0&&(O=we),He.resetTextureUnits();let te=O.fog,ce=W.isMeshStandardMaterial?O.environment:null,ge=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:jt,fe=(W.isMeshStandardMaterial?Ct:Gt).get(W.envMap||ce),Ce=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,De=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!G.morphAttributes.position,Ke=!!G.morphAttributes.normal,lt=!!G.morphAttributes.color,Tt=Gi;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Tt=M.toneMapping);let mt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,dt=mt!==void 0?mt.length:0,Re=ye.get(W),Mt=p.state.lights;if(Ze===!0&&(Z===!0||w!==v)){let an=w===v&&W.id===x;re.setState(W,w,an)}let nt=!1;W.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Mt.state.version||Re.outputColorSpace!==ge||B.isBatchedMesh&&Re.batching===!1||!B.isBatchedMesh&&Re.batching===!0||B.isBatchedMesh&&Re.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Re.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Re.instancing===!1||!B.isInstancedMesh&&Re.instancing===!0||B.isSkinnedMesh&&Re.skinning===!1||!B.isSkinnedMesh&&Re.skinning===!0||B.isInstancedMesh&&Re.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Re.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Re.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Re.instancingMorph===!1&&B.morphTexture!==null||Re.envMap!==fe||W.fog===!0&&Re.fog!==te||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==re.numPlanes||Re.numIntersection!==re.numIntersection)||Re.vertexAlphas!==Ce||Re.vertexTangents!==De||Re.morphTargets!==Ee||Re.morphNormals!==Ke||Re.morphColors!==lt||Re.toneMapping!==Tt||Re.morphTargetsCount!==dt)&&(nt=!0):(nt=!0,Re.__version=W.version);let Mn=Re.currentProgram;nt===!0&&(Mn=qa(W,O,B));let xr=!1,bn=!1,wo=!1,bt=Mn.getUniforms(),Ln=Re.uniforms;if(xe.useProgram(Mn.program)&&(xr=!0,bn=!0,wo=!0),W.id!==x&&(x=W.id,bn=!0),xr||v!==w){xe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),bt.setValue(P,"projectionMatrix",w.projectionMatrix),bt.setValue(P,"viewMatrix",w.matrixWorldInverse);let fn=bt.map.cameraPosition;fn!==void 0&&fn.setValue(P,me.setFromMatrixPosition(w.matrixWorld)),Le.logarithmicDepthBuffer&&bt.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&bt.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,bn=!0,wo=!0)}if(B.isSkinnedMesh){bt.setOptional(P,B,"bindMatrix"),bt.setOptional(P,B,"bindMatrixInverse");let an=B.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),bt.setValue(P,"boneTexture",an.boneTexture,He))}B.isBatchedMesh&&(bt.setOptional(P,B,"batchingTexture"),bt.setValue(P,"batchingTexture",B._matricesTexture,He),bt.setOptional(P,B,"batchingIdTexture"),bt.setValue(P,"batchingIdTexture",B._indirectTexture,He),bt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&bt.setValue(P,"batchingColorTexture",B._colorsTexture,He));let Dn=G.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&ne.update(B,G,Mn),(bn||Re.receiveShadow!==B.receiveShadow)&&(Re.receiveShadow=B.receiveShadow,bt.setValue(P,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ln.envMap.value=fe,Ln.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(Ln.envMapIntensity.value=O.environmentIntensity),bn&&(bt.setValue(P,"toneMappingExposure",M.toneMappingExposure),Re.needsLights&&Jg(Ln,wo),te&&W.fog===!0&&$.refreshFogUniforms(Ln,te),$.refreshMaterialUniforms(Ln,W,H,J,p.state.transmissionRenderTarget[w.id]),io.upload(P,Of(Re),Ln,He)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(io.upload(P,Of(Re),Ln,He),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&bt.setValue(P,"center",B.center),bt.setValue(P,"modelViewMatrix",B.modelViewMatrix),bt.setValue(P,"normalMatrix",B.normalMatrix),bt.setValue(P,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let an=W.uniformsGroups;for(let fn=0,Fh=an.length;fn<Fh;fn++){let Ps=an[fn];ke.update(Ps,Mn),ke.bind(Ps,Mn)}}return Mn}function Jg(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function $g(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,O,G){let W=ye.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ye.get(w.texture).__webglTexture=O,ye.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let G=ye.get(w);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};let Qg=P.createFramebuffer();this.setRenderTarget=function(w,O=0,G=0){D=w,T=O,I=G;let W=!0,B=null,te=!1,ce=!1;if(w){let fe=ye.get(w);if(fe.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(fe.__webglFramebuffer===void 0)He.setupRenderTarget(w);else if(fe.__hasExternalTextures)He.rebindTextures(w,ye.get(w.texture).__webglTexture,ye.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ee=w.depthTexture;if(fe.__boundDepthTexture!==Ee){if(Ee!==null&&ye.has(Ee)&&(w.width!==Ee.image.width||w.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(w)}}let Ce=w.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ce=!0);let De=ye.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(De[O])?B=De[O][G]:B=De[O],te=!0):w.samples>0&&He.useMultisampledRTT(w)===!1?B=ye.get(w).__webglMultisampledFramebuffer:Array.isArray(De)?B=De[G]:B=De,R.copy(w.viewport),C.copy(w.scissor),U=w.scissorTest}else R.copy(de).multiplyScalar(H).floor(),C.copy(Ue).multiplyScalar(H).floor(),U=Xe;if(G!==0&&(B=Qg),xe.bindFramebuffer(P.FRAMEBUFFER,B)&&W&&xe.drawBuffers(w,B),xe.viewport(R),xe.scissor(C),xe.setScissorTest(U),te){let fe=ye.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,fe.__webglTexture,G)}else if(ce){let fe=O;for(let Ce=0;Ce<w.textures.length;Ce++){let De=ye.get(w.textures[Ce]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ce,De.__webglTexture,G,fe)}}else if(w!==null&&G!==0){let fe=ye.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fe.__webglTexture,G)}x=-1},this.readRenderTargetPixels=function(w,O,G,W,B,te,ce,ge=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ce!==void 0&&(fe=fe[ce]),fe){xe.bindFramebuffer(P.FRAMEBUFFER,fe);try{let Ce=w.textures[ge],De=Ce.format,Ee=Ce.type;if(!Le.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-W&&G>=0&&G<=w.height-B&&(w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ge),P.readPixels(O,G,W,B,be.convert(De),be.convert(Ee),te))}finally{let Ce=D!==null?ye.get(D).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(w,O,G,W,B,te,ce,ge=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ce!==void 0&&(fe=fe[ce]),fe)if(O>=0&&O<=w.width-W&&G>=0&&G<=w.height-B){xe.bindFramebuffer(P.FRAMEBUFFER,fe);let Ce=w.textures[ge],De=Ce.format,Ee=Ce.type;if(!Le.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.bufferData(P.PIXEL_PACK_BUFFER,te.byteLength,P.STREAM_READ),w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ge),P.readPixels(O,G,W,B,be.convert(De),be.convert(Ee),0);let lt=D!==null?ye.get(D).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,lt);let Tt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await pm(P,Tt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,te),P.deleteBuffer(Ke),P.deleteSync(Tt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,G=0){let W=Math.pow(2,-G),B=Math.floor(w.image.width*W),te=Math.floor(w.image.height*W),ce=O!==null?O.x:0,ge=O!==null?O.y:0;He.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,ce,ge,B,te),xe.unbindTexture()};let e0=P.createFramebuffer(),t0=P.createFramebuffer();this.copyTextureToTexture=function(w,O,G=null,W=null,B=0,te=null){te===null&&(B!==0?(Or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=B,B=0):te=0);let ce,ge,fe,Ce,De,Ee,Ke,lt,Tt,mt=w.isCompressedTexture?w.mipmaps[te]:w.image;if(G!==null)ce=G.max.x-G.min.x,ge=G.max.y-G.min.y,fe=G.isBox3?G.max.z-G.min.z:1,Ce=G.min.x,De=G.min.y,Ee=G.isBox3?G.min.z:0;else{let Dn=Math.pow(2,-B);ce=Math.floor(mt.width*Dn),ge=Math.floor(mt.height*Dn),w.isDataArrayTexture?fe=mt.depth:w.isData3DTexture?fe=Math.floor(mt.depth*Dn):fe=1,Ce=0,De=0,Ee=0}W!==null?(Ke=W.x,lt=W.y,Tt=W.z):(Ke=0,lt=0,Tt=0);let dt=be.convert(O.format),Re=be.convert(O.type),Mt;O.isData3DTexture?(He.setTexture3D(O,0),Mt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(He.setTexture2DArray(O,0),Mt=P.TEXTURE_2D_ARRAY):(He.setTexture2D(O,0),Mt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let nt=P.getParameter(P.UNPACK_ROW_LENGTH),Mn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),xr=P.getParameter(P.UNPACK_SKIP_PIXELS),bn=P.getParameter(P.UNPACK_SKIP_ROWS),wo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ce),P.pixelStorei(P.UNPACK_SKIP_ROWS,De),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ee);let bt=w.isDataArrayTexture||w.isData3DTexture,Ln=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let Dn=ye.get(w),an=ye.get(O),fn=ye.get(Dn.__renderTarget),Fh=ye.get(an.__renderTarget);xe.bindFramebuffer(P.READ_FRAMEBUFFER,fn.__webglFramebuffer),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Fh.__webglFramebuffer);for(let Ps=0;Ps<fe;Ps++)bt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(w).__webglTexture,B,Ee+Ps),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(O).__webglTexture,te,Tt+Ps)),P.blitFramebuffer(Ce,De,ce,ge,Ke,lt,ce,ge,P.DEPTH_BUFFER_BIT,P.NEAREST);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||ye.has(w)){let Dn=ye.get(w),an=ye.get(O);xe.bindFramebuffer(P.READ_FRAMEBUFFER,e0),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,t0);for(let fn=0;fn<fe;fn++)bt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dn.__webglTexture,B,Ee+fn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Dn.__webglTexture,B),Ln?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,an.__webglTexture,te,Tt+fn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,an.__webglTexture,te),B!==0?P.blitFramebuffer(Ce,De,ce,ge,Ke,lt,ce,ge,P.COLOR_BUFFER_BIT,P.NEAREST):Ln?P.copyTexSubImage3D(Mt,te,Ke,lt,Tt+fn,Ce,De,ce,ge):P.copyTexSubImage2D(Mt,te,Ke,lt,Ce,De,ce,ge);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ln?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(Mt,te,Ke,lt,Tt,ce,ge,fe,dt,Re,mt.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Mt,te,Ke,lt,Tt,ce,ge,fe,dt,mt.data):P.texSubImage3D(Mt,te,Ke,lt,Tt,ce,ge,fe,dt,Re,mt):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,te,Ke,lt,ce,ge,dt,Re,mt.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,te,Ke,lt,mt.width,mt.height,dt,mt.data):P.texSubImage2D(P.TEXTURE_2D,te,Ke,lt,ce,ge,dt,Re,mt);P.pixelStorei(P.UNPACK_ROW_LENGTH,nt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,xr),P.pixelStorei(P.UNPACK_SKIP_ROWS,bn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,wo),te===0&&O.generateMipmaps&&P.generateMipmap(Mt),xe.unbindTexture()},this.initRenderTarget=function(w){ye.get(w).__webglFramebuffer===void 0&&He.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?He.setTextureCube(w,0):w.isData3DTexture?He.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?He.setTexture2DArray(w,0):He.setTexture2D(w,0),xe.unbindTexture()},this.resetState=function(){T=0,I=0,D=null,xe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Vc=[["\u6F6E\u951A","\u6D77\u5824\u536B\u957F","\u6C89\u951A\u65AD\u6D6A","\u5E26\u5175 +25","\u9020\u6210 125 \u4F24\u5BB3\uFF0C\u654C\u519B\u505C\u706B 3 \u79D2\u3002","#05636e","#68ffe3","\u8239\u53EF\u4EE5\u6C89\uFF0C\u5824\u575D\u4E0D\u80FD\u5012\u3002","\u5411\u6F6E\u5934\u8FDB\u519B\u3002","\u4E0B\u4E00\u9053\u6D6A\uFF0C\u6211\u6765\u6321\u3002"],["\u6731\u9E6D","\u98CE\u77DB\u9A91\u58EB","\u5343\u7FBD\u8D2F\u7A7A","\u7387\u7A81\u9A91\u4F24\u5BB3 +25%","\u9020\u6210 160 \u4F24\u5BB3\uFF0C\u6BCF\u540D\u5728\u573A\u53CB\u519B\u518D\u52A0 40\u3002","#ede3c1","#ffa795","\u767D\u7FBD\u843D\u4E0B\u4E4B\u524D\uFF0C\u6218\u6597\u5C31\u4F1A\u7ED3\u675F\u3002","\u8FCE\u98CE\u5217\u961F\u3002","\u6211\u7684\u7FFC\u5C16\u66F4\u5FEB\u4E86\u3002"],["\u9752\u706F","\u5DE1\u56DE\u836F\u5E08","\u6E21\u9B42\u706F","\u6218\u6597\u6BCF\u79D2\u6062\u590D 1.4 \u4EBA","\u5468\u56F4 6 \u683C\u53CB\u519B\u5404\u6062\u590D 18 \u4EBA\uFF0C\u514D\u4F24 2 \u79D2\u3002","#0b6757","#afff80","\u4E00\u76CF\u706F\uFF0C\u80FD\u5F15\u4E00\u767E\u4EBA\u56DE\u5BB6\u3002","\u836F\u7BB1\u8DDF\u7D27\u3002","\u518D\u8FDC\u4E5F\u80FD\u6551\u56DE\u6765\u3002"],["\u5E7D\u955C","\u9ED1\u955C\u730E\u624B","\u6298\u8FD4\u7BAD","\u7387\u5C04\u624B\u4F24\u5BB3 +22%","\u9020\u6210 120 \u4F24\u5BB3\uFF0C\u82E5\u81EA\u8EAB\u5175\u529B\u4F4E\u4E8E\u4E00\u534A\u5219\u9020\u6210 360\u3002","#442031","#ff91d4","\u955C\u80CC\u8FD8\u6709\u4E00\u53EA\u773C\u3002","\u4E0D\u8981\u7559\u4E0B\u811A\u5370\u3002","\u955C\u9762\u6CA1\u6709\u88C2\u75D5\u3002"],["\u94A8\u5FC3","\u84B8\u6C7D\u6280\u5E08","\u7194\u82AF\u8FF8\u53D1","\u91C7\u96C6\u901F\u5EA6 +45%","\u9020\u6210 185 \u4F24\u5BB3\uFF0C\u53E6\u6062\u590D\u4E3B\u57CE 120 \u5B88\u519B\u3002","#383f4a","#ff8540","\u6211\u7684\u5FC3\u810F\u6BCF\u5206\u949F\u6572\u51FB\u4E03\u767E\u6B21\u3002","\u6253\u5F00\u9600\u95E8\u3002","\u538B\u529B\u6B63\u5E38\u3002"],["\u8346\u94C3","\u82B1\u51A0\u80B2\u5E08","\u7FA4\u8702\u8D50\u798F","\u6218\u5229\u54C1 +18%","\u5438\u53D6 90 \u751F\u547D\uFF0C\u5468\u56F4\u53CB\u519B\u5404\u8865\u5145 15 \u4EBA\u3002","#502673","#f296ff","\u522B\u5413\u9192\u82B1\u82DE\u91CC\u7684\u5C0F\u5BB6\u4F19\u3002","\u968F\u82B1\u7C89\u524D\u884C\u3002","\u4E00\u5EA7\u65B0\u7684\u8702\u623F\u3002"],["\u8D64\u7827","\u94C1\u7089\u5148\u950B","\u788E\u95E8\u69CC","\u653B\u57CE\u589E\u4F24 28%","\u9020\u6210 110 \u4F24\u5BB3\uFF0C\u82E5\u4E3A\u5EFA\u7B51\u5219\u8FFD\u52A0\u5176\u4E0A\u9650 5%\uFF0C\u6700\u591A\u8FFD\u52A0 330\u3002","#642024","#ffdb71","\u6211\u8BA4\u5F97\u6BCF\u4E00\u9053\u710A\u7F1D\u3002","\u628A\u94C1\u7827\u5E26\u4E0A\u3002","\u65E7\u94C1\u4E5F\u80FD\u953B\u6210\u738B\u51A0\u3002"],["\u6D41\u8424","\u6E21\u661F\u4F7F\u8005","\u56DE\u5149\u661F\u96E8","\u884C\u519B\u901F\u5EA6 +32%","\u9020\u6210 135 \u4F24\u5BB3\uFF0C\u5468\u56F4\u5176\u4ED6\u53CB\u519B\u6280\u80FD\u51B7\u5374\u7F29\u77ED 6 \u79D2\u3002","#3e3369","#84baff","\u661F\u5149\u4ECE\u4E0D\u8D70\u76F4\u7EBF\u3002","\u8DDF\u4E0A\u5149\u70B9\u3002","\u53C8\u6709\u4E00\u9897\u661F\u4EAE\u4E86\u3002"],["\u7384\u6C99","\u6C99\u6D77\u6267\u4EE4\u5B98","\u91D1\u6C99\u5C01\u5370","\u91CE\u6218\u4F24\u5BB3 +25%","\u9020\u6210 100 \u4F24\u5BB3\uFF0C8 \u79D2\u5185\u76EE\u6807\u53D7\u5230\u7684\u666E\u653B\u4F24\u5BB3\u589E\u52A0 45%\u3002","#994c19","#ffe367","\u6C99\u6F0F\u4F1A\u8BB0\u4E0B\u6BCF\u4E00\u573A\u80DC\u5229\u3002","\u6C99\u66B4\u6B63\u5728\u9760\u8FD1\u3002","\u65B0\u7684\u65F6\u523B\uFF0C\u65B0\u7684\u8A93\u8A00\u3002"],["\u96EA\u9E26","\u51BB\u539F\u8FFD\u730E\u8005","\u5BD2\u9E26\u7A81\u88AD","\u96EA\u539F\u884C\u519B\u52A0\u901F 80%","\u9020\u6210 165 \u4F24\u5BB3\uFF0C\u96EA\u539F\u6216\u5BC6\u6797\u8FFD\u52A0 155\u3002","#323245","#e7e4ff","\u96EA\u4F1A\u66FF\u6211\u85CF\u597D\u811A\u5370\u3002","\u6CBF\u5C71\u810A\u8D70\u3002","\u96EA\u7EBF\u5728\u6211\u811A\u4E0B\u3002"],["\u94C1\u5E55","\u5173\u9698\u7EDF\u9886","\u5343\u9501\u9547\u5173","\u7387\u91CD\u536B\u51CF\u4F24 22%","\u81EA\u8EAB\u514D\u4F24 6 \u79D2\uFF0C\u5E76\u6062\u590D 12 \u4EBA\u3002","#632343","#ffc3d5","\u6211\u8EAB\u540E\u8FD8\u6709\u4E00\u6574\u5EA7\u57CE\u3002","\u6536\u62E2\u76FE\u9635\u3002","\u57CE\u95E8\u591A\u4E86\u4E00\u9053\u9501\u3002"],["\u711A\u7FBD","\u71C3\u7FFC\u65A5\u5019","\u9006\u7130\u5F3A\u88AD","\u9996 5 \u79D2\u666E\u653B +40%","\u9020\u6210 235 \u4F24\u5BB3\uFF0C\u81EA\u8EAB 5 \u79D2\u5185\u666E\u653B\u63D0\u5347 35%\u3002","#25273e","#ffa948","\u5411\u592A\u9633\u501F\u4E00\u628A\u706B\u3002","\u63A0\u8FC7\u5C71\u5DC5\u3002","\u8FD9\u53CC\u7FFC\u4E0D\u6015\u706B\u3002"],["\u6668\u7977","\u5723\u575B\u53F8\u793C","\u66D9\u5149\u8D5E\u6B4C","\u5E26\u5175 +15","\u5468\u56F4\u53CB\u519B\u6062\u590D\u5404\u81EA\u5E26\u5175\u4E0A\u9650\u7684 20%\uFF0C\u53E6\u9020\u6210 65 \u4F24\u5BB3\u3002","#714323","#ffedac","\u6668\u949F\u662F\u65C5\u4EBA\u7684\u7B2C\u4E00\u58F0\u95EE\u5019\u3002","\u5411\u9ECE\u660E\u8D70\u3002","\u613F\u4F60\u7684\u5F81\u9014\u5E73\u5B89\u3002"],["\u96E8\u96BC","\u96FE\u6797\u730E\u5B98","\u9759\u96E8\u7A7F\u6797","\u5728\u5BC6\u6797\u51CF\u4F24 30%","\u9020\u6210 145 \u4F24\u5BB3\uFF0C\u654C\u519B\u505C\u706B 2 \u79D2\uFF0C\u81EA\u8EAB\u6062\u590D 8 \u4EBA\u3002","#145742","#6de2ba","\u53F6\u5C16\u5728\u544A\u8BC9\u6211\u65B9\u5411\u3002","\u907F\u5F00\u67AF\u679D\u3002","\u6211\u80FD\u542C\u89C1\u66F4\u8FDC\u7684\u96E8\u3002"],["\u5C9A\u673A","\u98CE\u66B4\u9886\u822A\u5458","\u96F7\u7F51","\u77F3\u6599\u91C7\u96C6\u52A0\u901F 90%","\u9020\u6210 200 \u4F24\u5BB3\uFF0C\u76EE\u6807 5 \u79D2\u5185\u53CD\u51FB\u51CF\u534A\u3002","#235299","#84fcff","\u96F7\u7535\u6B63\u6CBF\u7740\u5BFC\u7EBF\u6500\u5347\u3002","\u6821\u6B63\u822A\u5411\u3002","\u98CE\u66B4\u5DF2\u5728\u638C\u63E1\u3002"],["\u6BD2\u7EE1","\u8680\u6708\u5DE2\u536B","\u8150\u8680\u5B62\u5B50","\u654C\u519B\u534A\u8840\u4EE5\u4E0B\u589E\u4F24 35%","\u65BD\u52A0 8 \u79D2\u8150\u8680\uFF0C\u6BCF\u79D2\u9020\u6210 38 \u4F24\u5BB3\uFF0C\u540C\u7C7B\u6548\u679C\u5237\u65B0\u3002","#2c522d","#bdff61","\u6700\u5B89\u9759\u7684\u83CC\u4E1D\u751F\u957F\u5F97\u6700\u5FEB\u3002","\u5B62\u5B50\u5DF2\u7ECF\u6563\u5F00\u3002","\u7EFF\u6F6E\u8D8A\u8FC7\u57CE\u5899\u3002"],["\u94DC\u5589","\u88C2\u8C37\u9F13\u624B","\u6218\u9F13\u9F50\u9E23","\u96C6\u7ED3\u4F5C\u6218\u4F24\u5BB3 +25%","\u5468\u56F4\u53CB\u519B 8 \u79D2\u5185\u666E\u653B\u63D0\u5347 45%\u3002","#19475b","#ffd186","\u9F13\u70B9\u5C31\u662F\u6211\u4EEC\u7684\u811A\u6B65\u3002","\u4E00\u4E8C\uFF0C\u524D\u8FDB\uFF01","\u8BA9\u5C71\u8C37\u4E5F\u8DDF\u7740\u5531\u3002"],["\u6D77\u6F9C","\u955C\u6F6E\u9886\u4E3B","\u6F6E\u6C50\u56DE\u65CB","\u6D45\u6C34\u884C\u519B\u52A0\u901F 120%","\u9020\u6210 180 \u4F24\u5BB3\uFF0C\u5468\u56F4\u53CB\u519B 4 \u79D2\u5185\u51CF\u4F24 65%\u3002","#19438b","#b5ebff","\u6BCF\u4E00\u7247\u6D77\u90FD\u6709\u4E24\u6B21\u9ECE\u660E\u3002","\u8D81\u7740\u6DA8\u6F6E\u3002","\u98CE\u5411\u8F6C\u4E86\u3002"],["\u8680\u661F","\u66AE\u65E5\u796D\u738B","\u541E\u661F","\u80DC\u5229\u989D\u5916\u83B7\u5F97 9 \u8F89\u6676","\u9020\u6210\u654C\u519B\u5F53\u524D\u5175\u529B 12% \u52A0 120 \u7684\u4F24\u5BB3\uFF0C\u6700\u9AD8 425\u3002","#442663","#ddacff","\u661F\u8FB0\u6C89\u5165\u6211\u7684\u676F\u4E2D\u3002","\u5FAA\u7740\u6697\u5F71\u3002","\u957F\u591C\u8FD8\u672A\u8FC7\u53BB\u3002"],["\u82CD\u72FC","\u8352\u539F\u6218\u9996","\u5B64\u72FC\u8FD4\u730E","\u5175\u529B\u8FC7\u534A\u65F6\u51CF\u4F24 18%","\u9020\u6210 145 \u4F24\u5BB3\uFF0C\u6062\u590D\u5DF2\u635F\u5931\u5175\u529B\u7684 40%\u3002","#744023","#ffc795","\u72FC\u7FA4\u4E0D\u629B\u4E0B\u540C\u4F34\u3002","\u628A\u730E\u7269\u56F4\u8D77\u6765\u3002","\u4ECA\u5929\u7531\u6211\u5E26\u8DEF\u3002"]];function Ym(n,e,t,i,s,r,o,a,c){let l=d=>i.forEach(d),h=d=>t.hp-=d,u=d=>n.time+d;switch(c){case 10:h(125),t.ice=Math.max(t.ice||0,u(3));break;case 11:h(160+40*(i.length-1));break;case 12:l(d=>{s(d,18),d.veil=Math.max(d.veil||0,u(2))});break;case 13:h(e.n<r(e)/2?360:120);break;case 14:h(185),n.wall=Math.min(a,n.wall+120);break;case 15:h(90),l(d=>s(d,15));break;case 16:h(110+(t.kind==="site"?Math.min(330,t.max*.05):0));break;case 17:h(135),l(d=>{d!==e&&(d.cd=Math.max(0,d.cd-6))});break;case 18:h(100),t.fracture=u(8);break;case 19:h([1,2].includes(o)?320:165);break;case 20:e.veil=u(6),s(e,12);break;case 21:h(235),e.flame=u(5);break;case 22:l(d=>s(d,r(d)*.2)),h(65);break;case 23:h(145),t.ice=Math.max(t.ice||0,u(2)),s(e,8);break;case 24:h(200),t.weaken=u(5);break;case 25:t.poison=u(8);break;case 26:l(d=>d.drum=u(8));break;case 27:h(180),l(d=>d.ward=Math.max(d.ward||0,u(4)));break;case 28:h(Math.min(425,t.hp*.12+120));break;case 29:h(145),s(e,(r(e)-e.n)*.4)}}var Zm=Math.PI,ms=(n,e=.42,t=!1)=>new Et({color:n,roughness:.38,metalness:e,emissive:t?n:0,emissiveIntensity:t?1.5:0}),DM=new $o(1,16,12),xi=new ci(1),NM=new Jo(1,1,10),nd=new Oi(1,.066,6,36);function sn(n,e,t,i,s,r,o,a=o,c=o){let l=new $e(e,t);return l.position.set(i,s,r),l.scale.set(o,a,c),n.add(l),l}var It=(n,...e)=>sn(n,DM,...e),oo=(n,...e)=>sn(n,NM,...e);function gs(n,e,t,i){let s=new St;return n.add(s),s.position.set(e,t,i),s}var id=new Map;function sd(n,e,t){if(e<10)return n.scene.clone();let i=e+(t?100:0);if(id.has(i))return id.get(i).clone();let s=n.scene.clone(),r=Vc[e-10],o=e>=20,a=s.getObjectByName("Head"),c=ms(o?15578721:11917293,.75),l=ms(r[6],.23,!0),h=ms(r[5]),u=new Map;s.traverse(g=>{if(!g.isMesh)return;let _=g.material;if(!u.has(_)){let m=_.clone();["Lacquer","Panels","Snow","Wool","Carmine","Carapace","Bone"].includes(m.name)&&m.color.copy(h.color),["Oxide","Silk","Hide"].includes(m.name)&&m.color.copy(h.color).multiplyScalar(.35),["Gilt","Edge","Silver"].includes(m.name)&&m.color.copy(c.color),m.emissive.getHex()&&(m.color.copy(l.color),m.emissive.copy(l.color)),u.set(_,m)}g.material=u.get(_)});let d=3+e%5*2,f=gs(a,0,.078,-.089);if(o)for(let g=0;g<d;g++){let _=(g/(d-1)-.5)*2,m=gs(f,.218*Math.sin(_),.115*Math.cos(_),.07);m.rotation.z=-_,sn(m,xi,c,0,.08,0,.056,.17+.044*(g%2),.029),sn(m,xi,l,0,.096,.023,.018,.071,.013)}else{let g=.327+.018*(e%4);sn(f,nd,c,0,0,-.12,g);for(let _=0;_<d;_++){let m=(_/(d-1)-.5)*3.4,p=g*Math.sin(m),y=g*Math.cos(m);sn(f,xi,l,p,y,-.12,.03,.055,.03).rotation.z=-m}}for(let g of[-1,1]){let _=s.getObjectByName("Mantle_"+(g===1?"L":"R")),m=gs(_,.13*g,.156,-.104),p=e%5;if(p===0)for(let y=0;y<3;y++)oo(m,y%2?c:h,g*y*.09,.089,-.04,.067,.32-y*.04,.079).rotation.z=-g*(.23+y*.27);else if(p===1)for(let y=0;y<4;y++)sn(m,xi,y%2?c:h,g*.14,.21-y*.08,-.12,.069,.38-y*.033,.04).rotation.z=-g*(.41+.16*y);else if(p===2){let y=sn(m,nd,c,.11*g,.166,.05,.154);y.rotation.y=.45*g,sn(m,xi,l,.11*g,.166,.05,.047,.12,.05)}else if(p===3)for(let y=0;y<3;y++)sn(m,xi,y===1?l:c,g*(.05+.09*y),.135,.04,.04,.205,.04).rotation.z=-g*.47;else It(m,h,.053*g,.103,0,.133),sn(m,nd,c,.053*g,.103,.082,.105),It(m,l,.053*g,.103,.124,.054)}return s.name=r[0],id.set(i,s),s.clone()}var UM=[[9910294,16759855],[9835820,16745843],[5797019,9371647],[7676283,16734190],[11359255,16763465],[4265254,16726295],[293243,5109722],[3416388,13200639],[6754338,16729641]];function Km(n){let[e,t]=UM[n],i=ms(e),s=ms(2367020),r=ms(14389318),o=ms(16768683),a=ms(t,.1,!0),c=new St,l=n===3||n===4,h=n===2,u=[],d=[],f=gs(c,0,l?.68:h?.95:1.2,0),g=gs(f,0,l?.1:h?.26:.57,l||h?.58:.16);if(It(f,s,0,0,0,.55,.57,.47),It(f,i,0,.11,-.076,.58,.53,l||h?.79:.45),It(g,i,0,0,0,.35,.36,.33),It(g,s,0,-.055,.164,.313,.21,.24),It(g,r,0,.116,.144,.36,.07,.247),[1,6,8].includes(n))for(let _=0;_<5;_++)It(g,n===6?a:i,0,.326,-_*.084,.08,.16-_*.013,.128);else l||sn(f,xi,a,0,.1,.461,.105,.21,.075);for(let _ of[-1,1]){It(g,a,_*.135,-.006,.384,.085,.039,.032).rotation.z=_*.29,oo(g,o,_*.295,.26,0,.096,n===2?.7:.349,.092).rotation.z=-_*(n===2?.91:.57),oo(g,o,_*.175,-.168,.376,.05,l?.35:.15,.053).rotation.z=-_*.22;let m=l?4:h?2:1;for(let y=0;y<m;y++){let S=gs(f,_*(m===1?.232:.39),-.159,(y-(m-1)*.5)*(l?.29:.68));u.push([S,_*(y%2?1:-1)]),l?(It(S,s,.22*_,0,0,.34,.082,.1).rotation.z=.4*_,oo(S,r,.49*_,-.193,0,.076,.683,.077).rotation.z=_*.35+Zm,It(S,i,.448*_,.1,0,.132)):(It(S,s,0,-.38,0,.165,.483,.166),It(S,i,0,-.55,.025,.198,.302,.203),It(S,r,0,-.445,.146,.15,.13,.126),It(S,s,0,h?-.67:-.87,.068,.211,.144,.267))}let p=gs(f,_*.567,.242,l?.33:0);if(d.push([p,_]),l){It(p,i,_*.141,.019,.311,.217,.166,.377);for(let y of[-1,1])oo(p,r,_*.155+y*.098,.034,.646,.098,.44,.076).rotation.x=Zm/2}else if(!h){It(p,s,_*.11,-.31,0,.156,.46,.17),It(p,i,0,.075,0,.325,.304,.422),It(p,r,0,-.038,0,.34,.087,.436),It(p,s,_*.139,-.65,.18,.216,.228,.236);for(let y=0;y<3;y++)oo(p,n===5?a:o,_*.13,.334,.22-y*.213,.079,.336,.086).rotation.z=-_*.36;if(_===-1&&n!==5){let y=gs(p,-.114,-.636,.33);y.rotation.z=.22,sn(y,new li(.032,.04,1.83,8),r,0,.248,0,1),sn(y,xi,a,0,1.25,0,.116,.312,.062)}}}if(l||h||n===5)for(let _=-2;_<=2;_++)sn(f,xi,n===2?o:a,0,.58,-.199*_,.124,.387-.055*Math.abs(_),.119);if(n===4)for(let _=0;_<=8;_++)It(f,_===8?a:i,0,.62-.66*Math.cos(_*.39),-.56-.578*Math.sin(_*.39),.145);if(n===8)for(let _ of[-1,1])for(let m=0;m<4;m++)sn(f,xi,i,.684*_,.56-.145*m,-.46,.13,.76,.065).rotation.z=-_*.58;return{root:c,animate(_,m,p){c.rotation.y=.7*m+.18;let y=Math.sin(_*6);f.rotation.y=y*.095,f.rotation.z=.049*y,f.position.y=(l?.68:h?.95:1.2)+.035*Math.cos(_*12);for(let[S,M]of u)S.rotation.x=M*y*(p?.08:.37);for(let[S,M]of d)S.rotation.x=p?-.62+.67*y:M*y*.37}}}function jm(n,e){let t=new St,i=new St,s=new St;n.add(t,i,s);let r=new Et({color:16758073,metalness:.59,roughness:.36}),o=new Et({color:3159107,metalness:.3}),a=new Et({color:4483772,side:_n}),c=new Et({color:16777195,emissive:16764268,emissiveIntensity:1.9});function l(_,m,p,y,S,M){let E=new $e(m,p);return _.add(E),E.position.set(y,S,M),E.castShadow=E.receiveShadow=!0,E}let h=(_,m,p=_)=>new li(p,_,m,12),u=[],d=new js(.325,.52,8,7),f=d.attributes.position.array.slice(),g=e===0;for(let _ of g?[-1,1]:[-1]){let m=new St;t.add(m),m.position.set(_*(g?.832:1.109),.11,g?.957:.56),m.rotation.y=g?.26*_:-.15,l(m,h(.047,1.08,.026),r,0,.54,0),l(m,h(.074,.21,.012),o,0,1.151,0),l(m,h(.02,.412),r,0,1.016,0).rotation.z=Math.PI/2,l(m,d,a,0,.752,.027),l(m,new ci(.075),r,0,.829,.063).scale.set(.8,1.7,.34),g&&(l(i,h(.166,.464,.122),o,_*.377,.368,1.18),l(i,h(.164,.073),r,_*.377,.585,1.18),l(i,h(.125,.515,.085),o,_*.377,.878,1.18),l(i,h(.125,.073),r,_*.377,1.117,1.18),l(i,h(.126,.284,.008),r,_*.377,1.277,1.18),l(i,new On(.781,.123,.14),r,0,.946,1.133).rotation.z=.12*_)}if(g){let _=l(s,new Oi(.798,.032,5,50),r,0,1.924,-.148);_.rotation.x=Math.PI*.5;for(let m=0;m<8;m++){let p=m*Math.PI/4,y=l(s,new ci(.091),c,.81*Math.sin(p),1.924,.81*Math.cos(p)-.148);y.scale.y=1.96,u.push(y)}}return(_,m,p)=>{if(t.visible=!!m,i.visible=g&&p>0,s.visible=g&&p>1,!m)return;a.color.set(m).multiplyScalar(.46);let y=d.attributes.position;for(let S=0;S<y.count;S++){let M=f[3*S],E=f[3*S+1],T=.26-E,I=Math.sin(_*3.4+M*12+T*8);y.setXYZ(S,M+T*T*.13,E-(E<-.24?.077*(1-Math.abs(M/.17)):0),T*T*(.19+.23*I))}y.needsUpdate=!0,d.computeVertexNormals();for(let[S,M]of u.entries())M.position.y=1.924+.063*Math.sin(_*2.6+S),M.rotation.y=_*2.3}}function FM(n){n.vertexShader=`varying vec3 localPos;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;`),n.fragmentShader=`varying vec3 localPos;

  float hash313(vec3 p){
    p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
  }
  float patina(vec3 p){
    vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(mix(hash313(i),hash313(i+vec3(1,0,0)),f.x),
        mix(hash313(i+vec3(0,1,0)),hash313(i+vec3(1,1,0)),f.x),f.y),
        mix(mix(hash313(i+vec3(0,0,1)),hash313(i+vec3(1,0,1)),f.x),
        mix(hash313(i+vec3(0,1,1)),hash313(i+vec3(1,1,1)),f.x),f.y),f.z);
  }
  `+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  vec3 p=localPos;
  float grain=patina(p*193.);
  float oxide=.45*patina(p*18.)+.31*patina(p*48.)+.24*grain;
  vec3 q=vec3(p.x*.868+p.y*.497,p.y*.868-p.x*.497,p.z);
  float etch=smoothstep(.76,.93,patina(q*vec3(41.,608.,174.)))*smoothstep(.42,.68,oxide);
  float chips=smoothstep(.71,.85,oxide*.58+grain*.42);
  if(metalness>.24){
    diffuseColor.rgb*=.69+.66*oxide+.19*(grain-.5);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.46,.24),.38*chips+.16*etch);
  }else if(roughness>.54){
    float twill=sin(1040.*(p.x+p.z))*sin(p.y*960.);
    diffuseColor.rgb*=.72+.54*oxide+.09*twill;
  }
  `).replace("#include <roughnessmap_fragment>",`
  #include <roughnessmap_fragment>
  roughnessFactor=clamp(roughnessFactor+.23*(oxide-.38)+.11*(grain-.42)-.1*chips,.16,.96);
  `)}function Jm(n){n.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0,e.material.emissive.getHex()?e.material.emissiveIntensity=2.2:e.material.onBeforeCompile=FM)})}function $m(n){let{scene:e,renderer:t,key:i,rim:s}=n;t.shadowMap.enabled=!0,t.shadowMap.type=Zr,e.environmentIntensity=.53,t.toneMappingExposure=1.1,i.position.set(-2.2,4.4,3),i.intensity=3.35,i.castShadow=!0,i.shadow.mapSize.set(1536,1536),i.shadow.normalBias=.003,i.shadow.bias=-2e-4,i.target.position.set(0,1.22,0),e.add(i.target),Object.assign(i.shadow.camera,{left:-1.64,right:1.64,top:1.64,bottom:-1.64,far:10,near:.1}),i.shadow.camera.updateProjectionMatrix(),s.position.set(1.7,2.4,-2),s.intensity=5.1;let r=new mi(16763795,1.02);r.position.set(4,1,1),e.add(r);let o=new St;e.add(o);let a=new Et({color:1910324,roughness:.5,metalness:.6}),c=new Et({color:11306566,roughness:.33,metalness:.8});for(let[f,g,_,m]of[[-.049,1.04,.082,a],[-.089,1.06,.018,c],[-.129,1.1,.07,a]]){let p=new $e(new li(g,g+.02,_,88),m);p.position.y=f,p.receiveShadow=!0,o.add(p)}for(let f of[.69,.734,.972,1.032]){let g=new $e(new Oi(f,.006,6,96),c);g.rotation.x=-Math.PI/2,g.position.y=-.006,o.add(g)}let l=new On(.012,.008,.09);for(let f=0;f<60;f++){let g=f/30*Math.PI,_=.861,m=new $e(l,c);m.position.set(_*Math.sin(g),-.005,_*Math.cos(g)),m.rotation.y=g,m.scale.z=f%5===0?2.45:.61,o.add(m)}let h=new Ot,u=[];for(let f=0;f<135;f++)u.push(Math.sin(f*28)*1.83,f*.18683%3.1,Math.cos(f*13.4)*1.1);h.setAttribute("position",new ft(u,3));let d=new Ks(h,new us({color:16770723,size:.009,transparent:!0,opacity:.55}));return e.add(d),n.motes=d,n}function rd(n,e){if(e===Lu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===eo||e===da){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===eo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Gc=class extends fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ed(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Hi.extractUrlBase(e);o=Hi.resolveURL(l,this.path)}else o=Hi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Xr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ig){try{o[Ye.KHR_BINARY_GLTF]=new Ad(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Nd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:o[u]=new hd;break;case Ye.KHR_DRACO_MESH_COMPRESSION:o[u]=new Rd(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:o[u]=new Cd;break;case Ye.KHR_MESH_QUANTIZATION:o[u]=new Id;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function OM(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},cd=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ie(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],jt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new mi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new pi(h),l.distance=u;break;case"spot":l=new sa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),yi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},hd=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return jn}extendParams(e,t,i){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},ud=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},dd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(a,a)}return Promise.all(r)}},fd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:mn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},md=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ft)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},gd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},_d=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(a[0],a[1],a[2],jt),Promise.all(r)}},xd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:mn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},yd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(a[0],a[1],a[2],jt),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Ft)),Promise.all(r)}},vd=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Md=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},bd=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Sd=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},wd=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Td=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Ed=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==kn.TRIANGLES&&l.mode!==kn.TRIANGLE_STRIP&&l.mode!==kn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new ze,m=new L,p=new Xt,y=new L(1,1,1),S=new Ys(g.geometry,g.material,d);for(let M=0;M<d;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&y.fromBufferAttribute(c.SCALE,M),S.setMatrixAt(M,_.compose(m,p,y));for(let M in c)if(M==="_COLOR_0"){let E=c[M];S.instanceColor=new hs(E.array,E.itemSize,E.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);gt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},ig="glTF",ma=12,Qm={JSON:1313821514,BIN:5130562},Ad=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ma),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ig)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ma,r=new DataView(e,ma),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Qm.JSON){let l=new Uint8Array(e,ma+o,a);this.content=i.decode(l)}else if(c===Qm.BIN){let l=ma+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Ld[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Ld[h]||h.toLowerCase();if(o[h]!==void 0){let d=i.accessors[e.attributes[h]],f=ao[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},a,l,jt,d)})})}},Cd=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Id=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},Wc=class extends Bi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,y=1-m,S=p-d+u;for(let M=0;M!==a;M++){let E=o[_+M+a],T=o[_+M+c]*h,I=o[g+M+a],D=o[g+M]*h;r[M]=y*E+S*T+m*I+p*D}return r}},BM=new Xt,Pd=class extends Wc{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return BM.fromArray(r).normalize().toArray(r),r}},kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ao={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},eg={9728:Kt,9729:cn,9984:$l,9985:Kr,9986:tr,9987:Qn},tg={33071:ri,33648:Nr,10497:cs},od={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},kM={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Gs},ad={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zM(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),n.DefaultMaterial}function ar(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function yi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function HM(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function VM(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function GM(n){let e,t=n.extensions&&n.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ld(t.attributes):e=n.indices+":"+ld(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+ld(n.targets[i]);return e}function ld(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Dd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function WM(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var XM=new ze,Nd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new OM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new na(this.options.manager):this.textureLoader=new ra(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return ar(r,a,s),yi(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Hi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=od[s.type],a=ao[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Nt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=od[s.type],l=ao[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(y);S||(_=new l(a,p*f,s.count*f/h),S=new zr(_,f/h),t.cache.add(y,S)),m=new Hr(S,c,d%f/h,g)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),m=new Nt(_,c,g);if(s.sparse!==void 0){let p=od.SCALAR,y=ao[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,E=new y(o[1],S,s.sparse.count*p),T=new l(o[2],M,s.sparse.count*c);a!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,D=E.length;I<D;I++){let x=E[I];if(m.setX(x,T[I*c]),c>=2&&m.setY(x,T[I*c+1]),c>=3&&m.setZ(x,T[I*c+2]),c>=4&&m.setW(x,T[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=eg[d.magFilter]||cn,h.minFilter=eg[d.minFilter]||Qn,h.wrapS=tg[d.wrapS]||cs,h.wrapT=tg[d.wrapT]||cs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Kt&&h.minFilter!==cn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new qt(_);m.needsUpdate=!0,d(m)}),t.load(Hi.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),yi(u,o),u.userData.mimeType=o.mimeType||WM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new us,hn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Wr,hn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Et}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Ye.KHR_MATERIALS_UNLIT]){let u=s[Ye.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],jt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=_n);let h=r.alphaMode||ad.OPAQUE;if(h===ad.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ad.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==jn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==jn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==jn){let u=r.emissiveFactor;a.emissive=new Ie().setRGB(u[0],u[1],u[2],jt)}return r.emissiveTexture!==void 0&&o!==jn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),yi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ar(s,u,r),u})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ng(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=GM(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=ng(new Ot,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?zM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=o[f],p,y=l[f];if(m.mode===kn.TRIANGLES||m.mode===kn.TRIANGLE_STRIP||m.mode===kn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Wo(_,y):new $e(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===kn.TRIANGLE_STRIP?p.geometry=rd(p.geometry,da):m.mode===kn.TRIANGLE_FAN&&(p.geometry=rd(p.geometry,eo));else if(m.mode===kn.LINES)p=new Yo(_,y);else if(m.mode===kn.LINE_STRIP)p=new Zs(_,y);else if(m.mode===kn.LINE_LOOP)p=new Zo(_,y);else if(m.mode===kn.POINTS)p=new Ks(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&VM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),yi(p,r),m.extensions&&ar(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ar(s,u[0],r),u[0];let d=new St;r.extensions&&ar(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Dt(fa.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new $n(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),yi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new qo(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let S=0,M=d.length;S<M;S++){let E=d[S],T=f[S],I=g[S],D=_[S],x=m[S];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let v=i._createAnimationTracks(E,T,I,D,x);if(v)for(let R=0;R<v.length;R++)p.push(v[R])}let y=new Js(r,void 0,p);return yi(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,XM)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Vr:l.length>1?h=new St:l.length===1?h=l[0]:h=new gt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),yi(h,r),r.extensions&&ar(i,h,r),r.matrix!==void 0){let u=new ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new St;i.name&&(r.name=s.createUniqueName(i.name)),yi(r,i),i.extensions&&ar(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof hn||d instanceof qt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];_s[r.path]===_s.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(_s[r.path]){case _s.weights:l=hi;break;case _s.rotation:l=ui;break;case _s.translation:case _s.scale:l=di;break;default:switch(i.itemSize){case 1:l=hi;break;case 2:case 3:default:l=di;break}break}let h=s.interpolation!==void 0?kM[s.interpolation]:Ws,u=this._getArrayFromAccessor(i);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+_s[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Dd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof ui?Pd:Wc;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qM(n,e,t){let i=e.attributes,s=new Tn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let h=Dd(ao[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=Dd(ao[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new pn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function ng(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=Ld[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return je.workingColorSpace!==jt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),yi(n,e),qM(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?HM(n,e.targets,t):n})}var Xc=class extends qs{constructor(){super();let e=new On;e.deleteAttribute("uv");let t=new Et({side:Jt}),i=new Et,s=new pi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ys(e,i,6),a=new gt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new $e(e,lo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new $e(e,lo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new $e(e,lo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new $e(e,lo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new $e(e,lo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new $e(e,lo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function lo(n){return new Qo({color:0,emissive:16777215,emissiveIntensity:n})}var sg={type:"change"},Fd={type:"start"},og={type:"end"},qc=new Fi,rg=new Un,YM=Math.cos(70*fa.DEG2RAD),zt=new L,xn=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ud=1e-6,Yc=class extends oa{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ds.ROTATE,MIDDLE:ds.DOLLY,RIGHT:ds.PAN},this.touches={ONE:fs.ROTATE,TWO:fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Xt,this._lastTargetPosition=new L,this._quat=new Xt().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yr,this._sphericalDelta=new Yr,this._scale=1,this._panOffset=new L,this._rotateStart=new Te,this._rotateEnd=new Te,this._rotateDelta=new Te,this._panStart=new Te,this._panEnd=new Te,this._panDelta=new Te,this._dollyStart=new Te,this._dollyEnd=new Te,this._dollyDelta=new Te,this._dollyDirection=new L,this._mouse=new Te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=KM.bind(this),this._onPointerDown=ZM.bind(this),this._onPointerUp=jM.bind(this),this._onContextMenu=i1.bind(this),this._onMouseWheel=QM.bind(this),this._onKeyDown=e1.bind(this),this._onTouchStart=t1.bind(this),this._onTouchMove=n1.bind(this),this._onMouseDown=JM.bind(this),this._onMouseMove=$M.bind(this),this._interceptControlDown=s1.bind(this),this._interceptControlUp=r1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(sg),this.update(),this.state=ht.NONE}update(e=null){let t=this.object.position;zt.copy(t).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=xn:i>Math.PI&&(i-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=zt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(qc.origin.copy(this.object.position),qc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qc.direction))<YM?this.object.lookAt(this.target):(rg.setFromNormalAndCoplanarPoint(this.object.up,this.target),qc.intersectPlane(rg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ud||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ud||this._lastTargetPosition.distanceToSquared(this.target)>Ud?(this.dispatchEvent(sg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?xn/60*this.autoRotateSpeed*e:xn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zt.setFromMatrixColumn(t,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,t){this.screenSpacePanning===!0?zt.setFromMatrixColumn(t,1):(zt.setFromMatrixColumn(t,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;zt.copy(s).sub(this.target);let r=zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function ZM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function KM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function jM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(og),this.state=ht.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function JM(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ds.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ht.DOLLY;break;case ds.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ht.ROTATE}break;case ds.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Fd)}function $M(n){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function QM(n){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(n.preventDefault(),this.dispatchEvent(Fd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(og))}function e1(n){this.enabled!==!1&&this._handleKeyDown(n)}function t1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case fs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ht.TOUCH_ROTATE;break;case fs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ht.TOUCH_DOLLY_PAN;break;case fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Fd)}function n1(n){switch(this._trackPointer(n),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ht.NONE}}function i1(n){this.enabled!==!1&&n.preventDefault()}function s1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function r1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zc=[],Kc=[],Od,ag,ga=0,co,ti,cr=!1;function Jc(){let n=new kc({antialias:!0,alpha:!0});n.toneMapping=Kl,n.toneMappingExposure=.98;let e=new so(n),t=new Xc,i=new qs;i.environment=e.fromScene(t,.023).texture,t.dispose(),e.dispose(),i.environmentIntensity=.81;let s=new mi(16772557,2.4);s.position.set(3,5,4),i.add(s);let r=new mi(11324927,3.8);r.position.set(-2,3,-4),i.add(r);let o=new St;return i.add(o),{renderer:n,scene:i,cast:o,key:s,rim:r}}async function Bd(n,e){return Zc[n]||(Zc[n]=(async()=>{let t;if(e.web){let s=await fetch(e.data[n],{credentials:"omit"});if(!s.ok)throw new Error("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25 "+s.status);t=s.body}else t=new Blob([Uint8Array.from(atob(e.data[n]),s=>s.charCodeAt(0))]).stream();let i=await new Response(t.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return new Gc().parseAsync(i,"")})().catch(t=>{throw Zc[n]=null,t})),Zc[n]}function kd(){ga++,cancelAnimationFrame(ag),Od?.dispose(),Od=null}async function lg(n,e,t,i=0,s=!1){kd();let r=ga;try{co||(co=$m(Jc()));let{renderer:o,scene:a,cast:c}=co,l=new Dt(32,1,.03,40);o.setPixelRatio(Math.min(2,window.devicePixelRatio)),n.innerHTML='<small style="color:#ffebc1">\u6B63\u5728\u88C5\u914D\u62A4\u7532\u2026</small>';let h=await Bd(e%10+10,t);if(r!==ga)return;let u=sd(h,e,!0);Jm(u),c.clear(),c.add(u);let d=new $s(u);d.clipAction(h.animations[i]).play();let f=o.domElement;f.dataset.model=e<10?t.stats[e].portrait.file:u.name,n.replaceChildren(f);let g=Od=new Yc(l,f);g.target.set(0,i===3?1.32:1.22,0),g.enablePan=!0,g.panSpeed=.47,g.minDistance=1.08,g.maxDistance=11,g.minPolarAngle=.65,g.maxPolarAngle=1.72,g.enableDamping=!0,g.autoRotate=i===0,g.autoRotateSpeed=.34,g.addEventListener("start",()=>g.autoRotate=!1);let _=new pi(t.colors[e],0,4);_.position.set(0,1.5,1.15),c.add(_);let m,p,y=performance.now(),S=s,M=()=>{let T=[...t.stats[e%10].portrait.size];e>=10&&(T[0]=Math.max(2.12,T[0]),T[1]+=.27);let I=Math.max(i===3?5.74:T[1]*2.05,(T[0]+.16)*1.94/l.aspect);g.target.set(0,S?T[1]*.769:i===3?1.32:T[1]*.495,0),l.position.set(S?.36:.87,S?T[1]*.8:1.87,S?Math.max(1.97,1.58/l.aspect):I),g.update()};co.frame=T=>{g.autoRotate=!1,S=T,M()};let E=T=>{!n.isConnected||r!==ga||((m!==n.clientWidth||p!==n.clientHeight)&&(m=n.clientWidth,p=n.clientHeight,l.aspect=m/Math.max(1,p),l.updateProjectionMatrix(),o.setSize(m,p,!1),M()),d.update(Math.min((T-y)/1e3,.09)),y=T,co.motes.rotation.y=T*7e-5,i===3&&(_.intensity=2.4*Math.sin(d.time*Math.PI/2.24)**4),g.update(),o.render(a,l),ag=requestAnimationFrame(E))};E(y)}catch(o){r===ga&&(n.textContent=t.web?"\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u53CA WebGL \u652F\u6301\uFF0C\u6216\u5207\u6362\u81F3\u539F\u753B\u3002":"\u6B64\u6D4F\u89C8\u5668\u672A\u80FD\u663E\u793A 3D \u6A21\u578B\uFF0C\u53EF\u5728\u6A21\u578B\u76EE\u5F55\u6253\u5F00 "+t.stats[e%10].portrait.file),console.warn(o)}}function cg(n,e,t,i,s,r,o,a){if(cr)return!1;let c=t.i;Kc[c]||(Kc[c]={pending:!0},Bd(c%10,e).then(h=>{let u=sd(h,c,!1),d=new $s(u);Kc[c]={model:u,mix:d,actions:h.animations.map(f=>d.clipAction(f)),yaw:a,last:-10,clip:-1}}).catch(h=>{cr=!0,console.warn(h)}));let l=Kc[c];if(l.pending)return!1;try{ti||(ti=Jc(),ti.renderer.setSize(256,280,!1),ti.camera=new $n(-1.38,1.38,1.51,-1.51,.1,24),ti.camera.position.set(0,3.62,7.36),ti.camera.lookAt(0,1.28,0),ti.glow=new pi(15583876,0,4),ti.glow.position.set(0,1.5,1.27),ti.scene.add(ti.glow));let{renderer:h,cast:u,scene:d,camera:f,glow:g}=ti,_=t.spellAt!==void 0&&i-t.spellAt<2.24?3:t.mode==="move"?1:t.mode==="fight"?2:0;_!==l.clip&&(l.mix.stopAllAction(),l.actions[_].reset().play(),l.clip=_);let m=o1(i-l.last);return l.last=i,l.yaw+=(a-l.yaw)*Math.min(1,m*11),l.mix.update(m),u.clear(),u.add(l.model),u.rotation.y=l.yaw,g.color.set(e.colors[c]),g.intensity=_===3?4*Math.sin((i-t.spellAt)*Math.PI/2.24)**4:0,h.render(d,f),n.drawImage(h.domElement,s-o*.457,r-o*.936,o*.914,o),!0}catch(h){return cr=!0,console.warn(h),!1}}var o1=n=>n<0||n>.3?.025:n;function hg(n){co?.frame?.(n)}var Pt,jc=[];function $c(n,e,t,i,s,r,o,a,c,l,h,u){if(cr||!l)return!1;let d=t.type;jc[d]||(jc[d]={},Bd((d>=10?[5,3,5,8][d-10]:d)+20,e).then(g=>{let _=g.scene.clone(),m=new $s(_),p=document.createElement("canvas");if(_.traverse(y=>{y.isMesh&&(y.castShadow=y.receiveShadow=!0,d>=10&&(y.material=y.material.clone(),y.material.color.set([16756517,12189684,6903942,16750674][d-10]),d===13&&y.material.name==="Amethyst"&&y.material.emissive.set(16758311)))}),d===12&&(_.getObjectByName("OreCart").visible=!1,_.scale.y=.69),d===11&&(_.getObjectByName("Sails").visible=!1),d===10||d===13){let y=new Et({color:16760356,emissive:9912841,metalness:.35});for(let S=0;S<5;S++){let M=new $e(new ci(.16),y);M.scale.y=2,M.position.set(-.9+.13*S,.72+.088*Math.sin(S),.63),_.add(M)}}g.animations.length&&m.clipAction(g.animations[0]).play(),jc[d]={model:_,mix:m,cache:p,regalia:jm(_,d),active:!!g.animations.length}}).catch(g=>console.warn(g)));let f=jc[d];if(!f.model)return!1;try{Pt||(Pt=Jc(),Pt.renderer.toneMappingExposure=.98,Pt.renderer.shadowMap.enabled=!0,Pt.renderer.shadowMap.type=Zr,Pt.key.castShadow=!0,Pt.key.intensity=3.25,Pt.key.position.set(-3.2,5,2),Pt.key.target.position.set(0,.94,0),Pt.scene.add(Pt.key.target),Pt.key.shadow.mapSize.set(768,768),Object.assign(Pt.key.shadow.camera,{left:-1.84,right:1.84,top:1.79,bottom:-1.84,near:1,far:10}),Pt.key.shadow.camera.updateProjectionMatrix(),Pt.key.shadow.normalBias=.007,Pt.key.shadow.bias=-15e-5,Pt.rim.intensity=2.1,Pt.rim.position.set(3,3,-4),Pt.camera=new $n(-1.65,1.65,1.65,-1.65,.05,30),Pt.scene.environmentIntensity=.65);let{cast:g,scene:_,camera:m,renderer:p}=Pt,y=o>162?420:190,S=Math.round(Math.min(1,a/98)*32)/32,M=(f.active||h)&&!t.refill?Math.floor(i*(y===420?24:12))/(y===420?24:12):0,E=Math.round(c*60)/60;if(f.crest!==h||f.age!==u||f.phase!==M||f.pitch!==S||f.turn!==E||f.cache.width!==y){f.regalia(M,h,u),f.crest=h,f.age=u,f.phase=M,f.pitch=S,f.turn=E,p.domElement.width!==y&&p.setSize(y,y,!1),f.cache.width!==y&&(f.cache.height=f.cache.width=y),g.clear(),g.add(f.model),g.rotation.y=E,m.position.set(3.2,7.95-2.85*S,8),m.lookAt(0,1.035,0),m.zoom=[0,1,2,6,9].includes(d)?.918:1,m.updateProjectionMatrix(),f.mix.setTime(M),p.render(_,m);let T=f.cache.getContext("2d");T.clearRect(0,0,y,y),T.drawImage(p.domElement,0,0)}return n.save(),n.globalAlpha*=l,n.drawImage(f.cache,s-o*.567,r-o*1.058,o*1.134,o*1.134),n.restore(),!0}catch(g){return cr=!0,console.warn(g),!1}}var a1=[],lr;function ug(n,e,t,i,s,r,o){if(cr)return!1;try{lr||(lr=Jc(),lr.renderer.setSize(256,256,!1),lr.camera=new $n(-1.58,1.58,1.58,-1.58,.1,25),lr.camera.position.set(0,3.8,7),lr.camera.lookAt(0,1.21,0));let{renderer:a,camera:c,cast:l,scene:h}=lr,u=e.type+(o?10:0),d=Math.floor(t*18),f=a1[u]??=Km(e.type);if(f.canvas||(f.canvas=document.createElement("canvas"),f.canvas.width=f.canvas.height=256),f.tick!==d){f.tick=d,f.animate(t+e.type,.79,o),l.clear(),l.add(f.root),a.render(h,c);let g=f.canvas.getContext("2d");g.clearRect(0,0,256,256),g.drawImage(a.domElement,0,0)}return n.save(),n.translate(i,s),e.dir<0&&n.scale(-1,1),n.drawImage(f.canvas,-r*.56,-r*1.058,r*1.12,r*1.12),n.restore(),!0}catch(a){return cr=!0,console.warn(a),!1}}var Ba={};i0(Ba,{N:()=>c1,actionNames:()=>ph,add:()=>mf,admit:()=>$d,advanceFog:()=>Vd,aid:()=>jd,aidTime:()=>nh,assemble:()=>Mh,available:()=>ba,beds:()=>ih,bonus:()=>bg,buildLock:()=>Na,builds:()=>Si,canJoin:()=>va,canPay:()=>vg,capacity:()=>Mi,cast:()=>Ra,center:()=>cf,charter:()=>of,charters:()=>pg,claim:()=>af,condition:()=>rh,construct:()=>ff,cost:()=>xh,deedCost:()=>hh,desc:()=>df,discover:()=>rf,discoverLandmarks:()=>fg,dispatch:()=>Hd,dist:()=>vi,dps:()=>bh,drillCost:()=>yh,econ:()=>Ia,eras:()=>qi,evolve:()=>nf,evolveCost:()=>oh,explore:()=>sf,explorerPrice:()=>ya,flank:()=>Oa,fmt:()=>d1,friendly:()=>yg,go:()=>bi,goods:()=>uo,hash:()=>Ea,healPrice:()=>sh,hireCost:()=>Fa,home:()=>Vt,income:()=>Pa,incoming:()=>Sh,injured:()=>xs,isDeputy:()=>ni,item:()=>Zd,known:()=>Ht,land:()=>Yi,learn:()=>Jd,limit:()=>h1,loadLimit:()=>Ma,log:()=>yn,maxWall:()=>Da,migrate:()=>zd,missions:()=>mo,mob:()=>gg,moveRate:()=>Aa,newGame:()=>gf,noise:()=>uh,objName:()=>Ca,patrol:()=>Gd,price:()=>Sa,promote:()=>qd,quality:()=>ur,queues:()=>La,quota:()=>ch,rarity:()=>Qc,refresh:()=>Mg,requirements:()=>ah,resNames:()=>uf,resource:()=>fr,reveal:()=>Xi,reward:()=>Sg,river:()=>xg,rng:()=>_g,roles:()=>u1,ruins:()=>rn,scoutCap:()=>hr,scoutPosition:()=>go,scoutTime:()=>lh,sight:()=>xa,sites:()=>gh,skills:()=>$t,specialty:()=>ys,spend:()=>An,step:()=>_f,study:()=>tf,summon:()=>Wd,summonCost:()=>ho,support:()=>pf,talents:()=>th,target:()=>pr,tech:()=>dr,terr:()=>mh,trainCost:()=>vh,traits:()=>_h,travel:()=>fh,treat:()=>Qd,tree:()=>Yd,tuition:()=>po,units:()=>ii,upgrade:()=>wa,upgradePrice:()=>eh,validFrontier:()=>Xd,validRealm:()=>ef,visible:()=>Ut,visit:()=>Kd,work:()=>Ua,yieldRate:()=>Ta});function dg(n,e,t){let i=Math.hypot(n.x-e.x,n.y-e.y);if(i<12)return[];let s=Math.max(2,Math.ceil(i/60)),r=6,o=Math.round((e.x-n.x)/s),a=Math.round((e.y-n.y)/s),c=(u,d)=>({x:n.x+u*s,y:n.y+d*s}),l=[{i:0,j:0,g:0,f:0}],h=new Map([[0,0]]);for(;l.length;){let u=0;for(let f=1;f<l.length;f++)l[f].f<l[u].f&&(u=f);let d=l[u];if(l[u]=l.at(-1),l.pop(),d.g===h.get(256*d.i+d.j)){if(d.i===o&&d.j===a){let f=[];for(let g=d,_=d.prev;_.prev;g=_,_=_.prev)(2*_.i!==_.prev.i+g.i||2*_.j!==_.prev.j+g.j)&&f.push(c(_.i,_.j));return f.reverse()}for(let f=-1;f<=1;f++)for(let g=-1;g<=1;g++){let _=d.i+f,m=d.j+g,p=256*_+m;if(_<Math.min(0,o)-r||_>Math.max(0,o)+r||m<Math.min(0,a)-r||m>Math.max(0,a)+r)continue;let{x:y,y:S}=c(_,m);if(y<0||y>=1024||S<0||S>=1024)continue;let M=d.g+Math.hypot(f,g)/t(y,S);M>=(h.get(p)??1/0)||(h.set(p,M),l.push({i:_,j:m,g:M,f:M+Math.hypot(_-o,m-a)/1.15,prev:d}))}}}return[]}var _a={x:480,y:561};function zd(n){for(fg(n),n.res.length===4&&n.res.push(175),n.troops.length===3&&n.troops.push(100),n.seals??=6,n.keys??=2,n.shrines??=0,n.villages??=0,n.aidAt??=0,n.bag??=[1,1,1,1,1],n.buffs??=[0,0,0,0,0],n.plan??=[0,1,2,3,4,5,6];n.lv.length<10;)n.lv.push(1);for(;n.plan.length<10;)n.plan.push(n.plan.length);for(n.wounded??=[0,0,0,0];n.heroes.length<30;){let e=n.heroes.length;n.heroes.push({i:e,open:!1,rank:0,..._a,mode:"home",n:0,cd:0,kind:"hero",type:e,job:0,kills:0})}for(let e of n.heroes)e.star??=e.open?2:1,e.tokens??=0,e.points??=[0,0,0],e.low??=Math.ceil(e.n);if(!n.fog){n.fog=Array(8192).fill(0),n.seen=0,n.expeditions=[],n.scouts=1,Xi(n,_a,8);for(let e of n.nodes)(e.own||e.worked||n.realm.convoys.includes(e.id))&&Xi(n,e,6);for(let e of n.heroes)if(e.mode!=="home"){Xi(n,e,6);let t=e.idTo===-1?e.ground:n.nodes.find(i=>i.id===e.idTo);t&&Xi(n,t,6)}}return n}function Ut(n,e){if(e.kind==="raid")return!0;if(e.x<0||e.y<0||e.x>=1024||e.y>=1024)return!1;let t=(e.y>>1)*512+(e.x>>1);return!!(n.fog[t>>>5]&1<<(t&31))}function Xi(n,e,t){let i=Math.max(0,Math.floor((e.x-t)/2)),s=Math.min(511,e.x+t>>1);for(let r=Math.max(0,Math.floor((e.y-t)/2));r<=Math.min(511,e.y+t>>1);r++)for(let o=i;o<=s;o++){if((o*2+1-e.x)**2+(r*2+1-e.y)**2>t*t)continue;let a=r*512+o,c=a>>>5,l=1<<(a&31);n.fog[c]&l||(n.fog[c]|=l,n.seen++)}}var hr=n=>Math.min(5,n.lv[1]+1),ya=[95,45,20,0],xa=n=>7+n.lv[0]*2;function Hd(n,e){if(n.expeditions.length>=n.scouts)return"\u63A2\u7D22\u5175\u6B63\u5728\u5916\u51FA\uFF0C\u53EF\u5728\u5175\u8425\u589E\u52DF";if(!e||![e.x,e.y].every(s=>Number.isFinite(s)&&s>=0&&s<1024))return"\u8BF7\u5728\u5927\u9646\u8303\u56F4\u5185\u9009\u70B9";let i=2+Math.hypot(e.x-_a.x,e.y-_a.y)/((8+2*n.lv[0])*(n.realm.learned.includes(4)?2:1));n.expeditions.push({..._a,tx:e.x,ty:e.y,start:n.time,end:n.time+i})}function Vd(n,e){if(n.expeditions.length){for(let t of n.expeditions){let i=Math.min(1,(n.time-t.start)/(t.end-t.start));t.x=480+i*(t.tx-480),t.y=561+i*(t.ty-561),Xi(n,t,xa(n)),i===1&&(Xi(n,t,xa(n)+5),e(t,"\u63A2\u7D22\u5B8C\u6BD5","#b3ffff","\u63A2\u7D22\u5175\u5DF2\u62B5\u8FBE "+Math.round(t.x)+", "+Math.round(t.y)+"\uFF0C\u6CBF\u9014\u89C6\u91CE\u6C38\u4E45\u4FDD\u7559"))}n.expeditions=n.expeditions.filter(t=>t.end>n.time)}}function Gd(n){let e=new Set(n.heroes.filter(t=>t.mode!=="home"&&t.idTo).map(t=>t.idTo));for(let t of n.nodes)if(t.kind==="mob"){if(t.baseX??=t.x,t.baseY??=t.y,t.engaged=e.has(t.id),t.engaged&&n.heroes.some(c=>c.idTo===t.id&&["fight","rally"].includes(c.mode)))continue;let i=.36*n.time+t.id*2.399,s=1.74*Math.sin(i),r=1.22*Math.cos(i),o=t.baseX+s,a=t.baseY+r;if(t.engaged&&!Ut(n,{x:o,y:a}))continue;t.x+=Math.max(-.09,Math.min(.09,o-t.x)),t.y+=Math.max(-.09,Math.min(.09,a-t.y)),t.dir=Math.cos(i)}}var ho=(n,e)=>e?[110,60,35,21-2*n.lv[5]]:[180,95,60,42-4*n.lv[5]];function Wd(n,e,t,i=Math.random){let s=n.heroes.filter(a=>a.i>=10&&!a.open),r=e===-1,o=r?s[Math.floor(i()*s.length)]:s.find(a=>a.i===e);return o?t(n,ho(n,r))?(o.open=!0,o):"\u53EC\u5524\u8D44\u6E90\u4E0D\u8DB3\uFF0C\u8BA8\u4F10\u91CE\u654C\u6216\u9886\u53D6\u738B\u56FD\u4EFB\u52A1\u5956\u52B1\u53EF\u83B7\u5F97\u8F89\u6676":"\u6CA1\u6709\u53EF\u53EC\u5524\u7684\u4E3B\u5C06"}function Xd(n){let e=(t,i,s)=>Array.isArray(t)&&t.length===i&&t.every(r=>Number.isInteger(r)&&r>=0&&r<=s);return n.wounded&&!e(n.wounded,4,300)||n.work&&(!Number.isInteger(n.work.j)||n.work.j<0||n.work.j>=10||!Number.isFinite(n.work.left)||n.work.left<0||n.work.left>22)||n.heroes?.some(t=>t.points&&!e(t.points,3,5)||t.path&&(!Array.isArray(t.path)||t.path.some(i=>!Number.isFinite(i.x)||!Number.isFinite(i.y))))||n.plan&&(!Array.isArray(n.plan)||![7,10].includes(n.plan.length)||new Set(n.plan).size!==n.plan.length||!n.plan.every(t=>Number.isInteger(t)&&t>=0&&t<n.plan.length))||n.heroes?.some(t=>t.deputy!=null&&(!Number.isInteger(t.deputy)||!n.heroes[t.deputy]?.open||n.heroes[t.deputy].mode!=="home"||t.mode==="home"))?!1:n.fog?n.heroes.length===30&&[7,10].includes(n.lv.length)&&Array.isArray(n.fog)&&n.fog.length===8192&&n.fog.every(t=>Number.isInteger(t)&&t===(t|0))&&Number.isSafeInteger(n.seen)&&n.seen>=0&&n.seen<=262144&&Number.isInteger(n.scouts)&&n.scouts>=1&&n.scouts<=5&&Array.isArray(n.expeditions)&&n.expeditions.length<=n.scouts&&n.expeditions.every(t=>[t.x,t.y,t.tx,t.ty,t.start,t.end].every(Number.isFinite)&&t.start<t.end&&[t.x,t.y,t.tx,t.ty].every(i=>i>=0&&i<1024)):n.heroes.length===10&&n.lv.length===5}var Qc=["\u4F18\u79C0","\u7CBE\u82F1","\u53F2\u8BD7","\u4F20\u8BF4"],ur=n=>(n*7+3)%4,eh=n=>[0,3,5,8,12][n.star];function qd(n,e){if(!e.open||e.star>=5)return"\u65E0\u6CD5\u5347\u661F";let t=eh(e),i=Math.max(0,t-e.tokens);if(i>n.seals)return"\u5934\u50CF\u4E0D\u8DB3\uFF0C\u53EF\u5728\u796D\u575B\u5F00\u7BB1\u6216\u8BA8\u4F10\u654C\u519B";e.tokens=Math.max(0,e.tokens-t),n.seals-=i,e.star++}var ni=(n,e)=>n.heroes.some(t=>t.deputy===e.i),va=(n,e)=>e.open&&e.mode==="home"&&!e.rest&&!ni(n,e),ys=n=>n.i%4;function Yd(n,e){let t=ys(n);return[[e[3],e[5]],["\u672C\u9886",e[4]],["\u519B\u7565",["\u4F24\u5BB3 +18%","\u51CF\u4F24 14%","\u884C\u519B +26%","\u91C7\u96C6 +45%"][t]],["\u519B\u65D7","\u5E26\u5175\u4E0A\u9650 +"+(18+ur(n.i)*4)],["\u89C9\u9192 \xB7 "+e[3],["\u65BD\u6CD5\u8FFD\u51FB 160 \u4F24\u5BB3","\u65BD\u6CD5\u540E\u514D\u4F24 4 \u79D2","\u65BD\u6CD5\u65F6\u53CB\u519B\u5404\u6062\u590D 20 \u4EBA","\u65BD\u6CD5\u540E\u76EE\u6807\u505C\u706B 4 \u79D2"][t]]]}var uo=[["\u8FC1\u5F99\u7CAE\u8F66","\u7ACB\u5373\u8865\u7ED9 400 \u7CAE\u98DF\u3001250 \u6728\u6750",6],["\u75BE\u884C\u53F7\u89D2","\u5168\u519B\u884C\u519B\u52A0\u5FEB 60%\uFF0C\u6301\u7EED 90 \u79D2",8],["\u5148\u950B\u6218\u65D7","\u5168\u519B\u666E\u653B\u63D0\u5347 30%\uFF0C\u6301\u7EED 90 \u79D2",10],["\u94DC\u95E8\u62A4\u7B26","\u4E3B\u57CE\u514D\u53D7\u6765\u88AD\u4F24\u5BB3 120 \u79D2",12],["\u4E30\u6536\u5951","\u91CE\u5916\u91C7\u96C6\u901F\u5EA6\u63D0\u5347 60%\uFF0C\u6301\u7EED 120 \u79D2",8]];function Zd(n,e){if(!(n.bag[e]>0))return"\u5E93\u5B58\u4E0D\u8DB3";n.bag[e]--,e===0?(n.res[0]+=400,n.res[1]+=250):n.buffs[e]=Math.max(n.time,n.buffs[e])+(e>=3?120:90)}var Ma=n=>Math.max(1,Math.ceil(n.n))*[4,3,3.5,9][n.job];function Kd(n,e){return!e||!Ut(n,e)||e.visited||![11,12].includes(e.type)||e.kind!=="site"?"\u65E0\u6CD5\u62DC\u8BBF":(e.visited=!0,e.type===11?(n.villages++,n.bag[0]++,n.seals+=3,"\u6751\u6C11\u8D60\u9001\u4E86\u8FC1\u5F99\u7CAE\u8F66\u548C 3 \u679A\u901A\u7528\u5934\u50CF\uFF0C\u5DF2\u5F00\u653E\u76DF\u7EA6"):(n.keys+=2,n.realm.lore+=4,n.bag[2]++,"\u53D1\u73B0\u53E4\u4EE3\u5B9D\u5E93\uFF0C\u83B7\u5F97 2 \u628A\u94DC\u94A5\u5319\u30014 \u70B9\u5B66\u8BC6\u548C\u5148\u950B\u6218\u65D7"))}function jd(n,e){if(!n.villages)return"\u9700\u5148\u62DC\u8BBF\u6751\u5E84";if(n.aidAt>n.time)return"\u76DF\u53CB\u6B63\u5728\u51C6\u5907\u4E0B\u4E00\u6279\u7269\u8D44";e===0?n.troops=n.troops.map(t=>t+30):e===1?(n.wall+=500,n.bag[3]++):(n.res[4]+=200,n.bag[4]++),n.aidAt=n.time+nh(n)}function fg(n){if(n.landmarks)return;let e=(t,i,s,r)=>{let o=(c,l)=>!n.nodes.some(h=>(h.x-c)**2+(h.y-l)**2<11.56);if(!o(t,i)){if(Math.hypot(t-480,i-561)>28)return;let c=!1;for(let l=1;l<=6&&!c;l++)for(let h=0;h<12;h++){let u=t+Math.round(l*Math.cos(h*Math.PI/6)),d=i+Math.round(l*Math.sin(h*Math.PI/6));if(o(u,d)){t=u,i=d,c=!0;break}}if(!c)return}let a=s===13?980+r*270:520;n.nodes.push({x:t,y:i,id:++n.uid,type:s,kind:"site",lv:r,hp:a,max:a,role:s%3,...s===10?{stock:210+r*90}:{}})};for(let[t,i,s]of[[492,558,11],[473,551,12],[485,572,10],[504,564,13]])e(t,i,s,1);for(let t=0;t<16;t++)for(let i=0;i<16;i++)for(let s=0;s<4;s++)e(i*64+9+(t*13+s*21)%48,t*64+7+(i*17+s*11)%49,10+s,1+(t+i+s)%5);n.landmarks=!0}var th=["\u9A91\u5175 \xB7 \u9A91\u5175\u4F24\u5BB3 +9%","\u653B\u57CE \xB7 \u5BF9\u5EFA\u7B51\u4F24\u5BB3 +10%","\u673A\u52A8 \xB7 \u5168\u5730\u5F62\u901F\u5EA6 +8%"],ba=n=>Math.min(15,1+n.star+n.rank)-n.points.reduce((e,t)=>e+t,0);function Jd(n,e){return!n.open||!th[e]||n.points[e]>=5||ba(n)<1?!1:(n.points[e]++,!0)}var nh=n=>100-10*n.lv[9],ih=n=>60*n.lv[8],xs=n=>n.wounded.reduce((e,t)=>e+t,0);function $d(n,e){let t=Math.max(0,e.low-Math.max(0,Math.ceil(e.n)));t&&(e.low-=t,n.wounded[e.job]+=Math.min(t,ih(n)-xs(n)))}var sh=n=>[xs(n)*2,0,0,0,Math.ceil(xs(n)/5)];function Qd(n,e){return!xs(n)||!e(n,sh(n))?!1:(n.wounded.forEach((t,i)=>n.troops[i]+=t),n.wounded.fill(0),!0)}var qi=["\u62D3\u8352\u7EAA","\u94F8\u57CE\u7EAA","\u9E23\u949F\u7EAA"],dr=[["\u57A6\u7530\u4EE4","\u4E3B\u57CE\u7CAE\u6728\u4EA7\u91CF +30%"],["\u9A7F\u7AD9","\u884C\u519B\u901F\u5EA6 +18%"],["\u7F16\u6237","\u6BCF\u961F\u5E26\u5175 +20"],["\u6C34\u529B\u5DE5\u574A","\u77F3\u6599\u4EA7\u91CF +50% \xB7 \u91C7\u96C6\u52A0\u901F 35%"],["\u6D4B\u7ED8\u9662","\u65A5\u5019\u8017\u65F6\u51CF\u534A \xB7 \u6BCF\u6B21\u8C03\u67E5\u591A\u5F97 2 \u5B66\u8BC6"],["\u6218\u5730\u6551\u62A4","\u6218\u6597\u635F\u5175 \u221215%"],["\u8F89\u6676\u7CBE\u70BC","\u8F89\u6676\u4EA7\u91CF +0.65/\u79D2"],["\u8FD0\u6CB3\u5546\u8DEF","\u6240\u6709\u91C7\u9091\u4EA7\u91CF\u7FFB\u500D"],["\u7834\u57CE\u6218\u9635","\u653B\u51FB\u5EFA\u7B51\u4F24\u5BB3 +30%"]],pg=[2.5,1.8,1,.21,.85],rn=[["\u82D4\u6865\u6E21\u53E3","\u4E00\u961F\u6446\u6E21\u4EBA\u8BA4\u51FA\u4F60\u8EAB\u4E0A\u7684\u949F\u7EB9\u3002\u4ED6\u4EEC\u613F\u610F\u4EA4\u51FA\u65E7\u6CB3\u9053\u56FE\uFF0C\u4E5F\u613F\u610F\u66FF\u4F60\u6446\u6E21\u65B0\u5175\u3002",471,553,"\u6CB3\u9053\u56FE","\u6E21\u6CB3\u65B0\u5175"],["\u65AD\u949F\u6797","\u91C7\u8102\u4EBA\u5728\u53E4\u6811\u91CC\u6316\u51FA\u5E26\u523B\u5370\u7684\u9EC4\u94DC\u9F7F\u8F6E\u3002\u8425\u5730\u91CC\u7684\u5DE5\u5320\u6B63\u5728\u7B49\u4F60\u7B54\u590D\u3002",392,416,"\u590D\u539F\u9F7F\u8F6E","\u5F81\u52DF\u5DE5\u5320"],["\u76D0\u706F\u9A7F\u7AD9","\u76D0\u5546\u63A8\u5F00\u5730\u7A96\u6697\u95E8\uFF0C\u91CC\u9762\u662F\u5931\u4F20\u7684\u661F\u8868\uFF0C\u8FD8\u6709\u4E00\u961F\u7B49\u5F85\u96C7\u4E3B\u7684\u62A4\u536B\u3002",146,643,"\u6284\u5F55\u661F\u8868","\u96C7\u7528\u62A4\u536B"],["\u8D64\u7802\u7089","\u706B\u5C71\u7070\u4E0B\u57CB\u7740\u4E00\u53F0\u4ECD\u5728\u8FD0\u8F6C\u7684\u65E7\u98CE\u7BB1\u3002\u9ED1\u7089\u5B88\u536B\u60F3\u8DDF\u968F\u4F60\u91CD\u5EFA\u5BB6\u56ED\u3002",914,654,"\u62D3\u4E0B\u7089\u7EB9","\u6536\u7559\u5B88\u536B"],["\u767D\u9E7F\u77F3\u9635","\u767D\u9E7F\u8E0F\u8FC7\u94ED\u6587\uFF0C\u51B0\u5C42\u4ECE\u4E2D\u592E\u5411\u5916\u88C2\u5F00\u3002\u77F3\u9635\u6DF1\u5904\u4F20\u6765\u4E00\u9635\u8E44\u58F0\u3002",447,108,"\u89E3\u8BFB\u94ED\u6587","\u53EC\u96C6\u96EA\u9A91"],["\u9AD8\u5730\u4F1A\u76DF\u53F0","\u76DF\u8A93\u77F3\u53F0\u4E0A\u7559\u4E0B\u4E86\u5341\u65CF\u9886\u8896\u7684\u624B\u5370\uFF0C\u5C71\u9053\u4E0A\u6709\u4FE1\u4F7F\u7EB5\u9A6C\u8D76\u6765\u3002",652,522,"\u6479\u5199\u76DF\u7EA6","\u8FCE\u63A5\u63F4\u519B"],["\u6C89\u6C99\u4E66\u5E93","\u4E66\u67B6\u5316\u4E3A\u76D0\u67F1\uFF0C\u552F\u72EC\u6700\u6DF1\u5904\u7684\u94DC\u5377\u4F9D\u7136\u5B8C\u6574\u3002\u5B88\u4E66\u4EBA\u5DF2\u7ECF\u7B49\u4E86\u51E0\u4E2A\u4E16\u4EE3\u3002",626,924,"\u89E3\u5F00\u94DC\u5377","\u63A5\u7EB3\u5B88\u4E66\u4EBA"]];function wa(n){return n.realm||(n.realm={age:0,lore:4,learned:[],claimed:[],surveyed:[],scout:null,convoys:[],rallies:0,order:0}),zd(n)}var fo=(n,e)=>Array.isArray(n)&&n.every(t=>Number.isInteger(t)&&t>=0&&t<e)&&new Set(n).size===n.length;function ef(n){if(n.realm===void 0)return!0;let e=n.realm;return!!e&&fo([e.age],3)&&fo(e.learned,9)&&fo(e.claimed,8)&&fo(e.surveyed,rn.length)&&[e.lore,e.order,e.rallies].every(t=>Number.isSafeInteger(t)&&t>=0)&&fo(e.convoys,n.uid+1)&&e.convoys.length<=6&&e.convoys.every(t=>n.nodes.some(i=>i.id===t&&i.kind==="site"&&[3,4,5,8,10].includes(i.type)))&&(!e.scout||fo([e.scout.i],rn.length)&&Number.isFinite(e.scout.start)&&Number.isFinite(e.scout.end)&&e.scout.start<e.scout.end&&!e.surveyed.includes(e.scout.i))}var Ht=(n,e)=>n.realm.learned.includes(e),Sa=n=>[3,5,8][Math.floor(n/3)];function rh(n,e){return!dr[e]||Ht(n,e)?"\u5DF2\u638C\u63E1":e>=3*(n.realm.age+1)?qi[Math.floor(e/3)]+"\u89E3\u9501":e>=3&&!Ht(n,e-3)?"\u5148\u7814\u4E60"+dr[e-3][0]:""}var po=n=>13-n.lv[7];function tf(n,e){let t=rh(n,e);if(t)return t;if(n.realm.lore<Sa(e))return"\u5B66\u8BC6\u4E0D\u8DB3\uFF0C\u6D3E\u65A5\u5019\u6216\u5B8C\u6210\u8FDC\u5F81\u4EFB\u52A1";if(n.res[4]<po(n))return"\u91D1\u5E01\u4E0D\u8DB3";n.res[4]-=po(n),n.realm.lore-=Sa(e),n.realm.learned.push(e)}var oh=n=>n.realm.age===0?[300,270,120,5]:[700,490,325,15],ah=n=>n.realm.age===0?"\u8BAE\u4E8B\u5385 2 \u7EA7 \xB7 \u638C\u63E1 2 \u9879\u79D1\u6280":"\u8BAE\u4E8B\u5385 3 \u7EA7 \xB7 \u638C\u63E1 5 \u9879\u79D1\u6280 \xB7 \u5360\u9886 1 \u5EA7\u70FD\u706B\u5854";function nf(n,e){let t=n.realm;if(t.age>=2)return"\u5DF2\u8FBE\u6700\u9AD8\u65F6\u4EE3";if(n.lv[0]<2+t.age||t.learned.length<2+3*t.age||n.towers<t.age)return ah(n);if(!e(n,oh(n)))return"\u65F6\u4EE3\u63A8\u8FDB\u6240\u9700\u8D44\u6E90\u4E0D\u8DB3";t.age++}var lh=(n,e)=>Math.ceil((10+Math.hypot(rn[e][2]-480,rn[e][3]-561)/14)*(Ht(n,4)?.5:1));function sf(n,e){if(!rn[e]||n.realm.surveyed.includes(e))return"\u8FD9\u91CC\u5DF2\u7ECF\u63A2\u7D22\u8FC7\u4E86";if(n.realm.scout)return"\u5DF2\u6709\u65A5\u5019\u5728\u5916\uFF0C\u8BF7\u5148\u5904\u7406\u8C03\u67E5\u62A5\u544A";n.realm.scout={i:e,start:n.time,end:n.time+lh(n,e)}}function rf(n,e){let t=n.realm,i=t.scout;if(!i||n.time<i.end)return"\u5C1A\u672A\u62B5\u8FBE";t.surveyed.push(i.i),t.scout=null,t.lore+=(e?3:6)+(Ht(n,4)?2:0),e&&(n.troops=n.troops.map(s=>s+35),n.res[3]+=15)}var ch=n=>2*(1+n.realm.age),Ta=(n,e)=>pg[e]*(Ht(n,7)?2:1),hh=[100,160,50,0];function of(n,e,t){if(!e?.worked||e.kind!=="site"||![3,4,5,8,10].includes(e.type))return"\u5148\u91C7\u7A7A\u4E00\u6B21\u8BE5\u8D44\u6E90\u70B9";if(n.realm.convoys.includes(e.id))return"\u91C7\u9091\u5DF2\u5EFA\u7ACB";if(n.realm.convoys.length>=ch(n))return"\u91C7\u9091\u5DF2\u6EE1\uFF0C\u63A8\u8FDB\u65F6\u4EE3\u6216\u64A4\u9500\u4E00\u5904\u91C7\u9091";if(!t(n,hh))return"\u8D44\u6E90\u4E0D\u8DB3";n.realm.convoys.push(e.id)}function mo(n){return[["\u8FDC\u884C\u8005","\u5B8C\u6210\u4E00\u6B21\u65A5\u5019\u8C03\u67E5",n.realm.surveyed.length,1,2,8],["\u521D\u9635","\u8D62\u5F97\u4E00\u573A\u6218\u6597",n.kills,1,2,10],["\u8C37\u4ED3\u4E30\u76C8","\u7D2F\u8BA1\u91C7\u96C6 200 \u4EFD\u8D44\u6E90",Math.floor(n.harvest),200,3,12],["\u4E24\u9762\u6218\u65D7","\u62DB\u52DF\u7B2C\u4E8C\u4F4D\u7EDF\u5E05",n.heroes.filter(e=>e.open).length,2,2,10],["\u77F3\u780C\u57CE\u57A3","\u8BAE\u4E8B\u5385\u5347\u5230 2 \u7EA7",n.lv[0],2,2,15],["\u9F50\u58F0\u8FDB\u519B","\u96C6\u7ED3\u81F3\u5C11\u4E24\u961F\u540C\u65F6\u4F5C\u6218\u5E76\u53D6\u80DC",n.realm.rallies,1,4,15],["\u5C71\u53E3\u4E4B\u4E3B","\u5360\u9886\u4E24\u5EA7\u70FD\u706B\u5854",n.towers,2,5,25],["\u4E07\u5883\u540C\u9E23","\u5360\u9886\u5929\u7A79\u5DE8\u949F",Number(n.won),1,8,50]]}function af(n,e){let t=mo(n)[e];if(!t||t[2]<t[3]||n.realm.claimed.includes(e))return"\u6CA1\u6709\u53EF\u9886\u53D6\u7684\u5956\u8D4F";n.realm.claimed.push(e),n.realm.lore+=t[4],n.res[3]+=t[5]}function go(n){let e=n.realm.scout,[,,t,i]=rn[e.i],s=Math.min(1,Math.max(0,(n.time-e.start)/(e.end-e.start)));return{x:480+s*(t-480),y:561+s*(i-561)}}var ph=["\u4E3E\u76FE\u7ACB\u8A93","\u8D64\u7FFC\u7A81\u964D","\u63D0\u706F\u7948\u798F","\u661F\u773C\u9501\u5B9A","\u5524\u9192\u673A\u7FA4","\u7FA4\u5DE2\u5C55\u7FC5","\u94C1\u62F3\u64C2\u80F8","\u5F26\u6708\u4E4B\u821E","\u6258\u8D77\u5E7D\u65E5","\u971C\u89D2\u5486\u54EE"],c1=1024,Vt={x:480,y:561},cf={x:512,y:512},vi=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),h1=(n,e,t)=>Math.max(e,Math.min(n,t)),uf=["\u7CAE\u98DF","\u6728\u6750","\u77F3\u6599","\u8F89\u6676","\u91D1\u5E01"],mh=["\u4E30\u8349\u5E73\u539F","\u82CD\u677E\u5BC6\u6797","\u5BD2\u971C\u96EA\u539F","\u788E\u77F3\u9AD8\u5730","\u91D1\u7802\u8352\u6F20","\u7194\u706B\u7126\u571F","\u6D45\u6C34\u6CB3\u8C37"],fh=[1.15,.84,.72,.68,1,.76,.53],gg=["\u9508\u76AE\u63A0\u593A\u8005","\u8840\u65D7\u9A91\u58EB","\u51B0\u89D2\u5DE8\u517D","\u6676\u68D8\u7532\u866B","\u91D1\u6C99\u5DE8\u874E","\u7194\u5CA9\u5DE8\u50CF","\u6F6E\u5CB8\u532A\u5E2E"],gh=["\u82CD\u7A79\u4E3B\u57CE","\u5929\u7A79\u5DE8\u949F","\u8D64\u6F6E\u8981\u585E","\u98CE\u8F66\u519C\u5E84","\u6797\u573A","\u91C7\u77F3\u573A","\u70FD\u706B\u5854","\u8D64\u6F6E\u8425\u5730","\u8F89\u6676\u796D\u575B","\u8FB9\u5883\u54E8\u6240","\u91D1\u77FF\u5E8A","\u6E21\u9E26\u6751\u5E84","\u8FF7\u9014\u6D1E\u7A9F","\u5148\u7956\u5723\u575B"],u1=["\u91CD\u536B","\u7A81\u9A91","\u5C04\u624B","\u653B\u57CE\u8F66"],$t=[["\u57CE\u949F","\u6DF1\u84DD\u949F\u8A93\u56E2","\u91CD\u76FE\u5B88\u5C06","\u949F\u95E8\u58C1\u5792","\u5168\u519B\u5E38\u9A7B\u51CF\u4F24 15%","\u5E87\u62A4\u5468\u56F4 6 \u683C\u5185\u7684\u53CB\u519B\uFF0C8 \u79D2\u5185\u51CF\u4F24 65%\u3002","\u94F8\u95E8\u536B \u6D77\u5824\u91CD\u9A91 \u94DC\u97F3\u5C04\u624B","\u5B88\u519B\u751F\u547D +25%","#7fb7ff","\u949F\u58F0\u843D\u4E0B\u65F6\uFF0C\u7AD9\u5230\u6211\u8EAB\u540E\u3002"],["\u8D64\u96BC","\u8D64\u7FFC\u516C\u56FD","\u7A81\u88AD\u5148\u950B","\u7130\u7FFC\u4FEF\u51B2","\u884C\u519B\u901F\u5EA6\u63D0\u9AD8 25%","\u9020\u6210 125 \u70B9\u51B2\u51FB\u4F24\u5BB3\uFF0C\u968F\u540E 6 \u79D2\u4F24\u5BB3\u63D0\u9AD8 40%\u3002","\u8D64\u7FBD\u6248\u4ECE \u70C8\u98CE\u7FFC\u9A91 \u7130\u77E2\u6E38\u4FA0","\u884C\u519B\u901F\u5EA6 +15%","#fc8363","\u6211\u53EA\u9700\u8981\u4E00\u9053\u7F1D\u9699\u3002"],["\u767D\u70DB","\u957F\u660E\u4FEE\u4F1A","\u968F\u519B\u533B\u5E08","\u4E0D\u706D\u660E\u706F","\u6BCF\u573A\u80DC\u4ED7\u6062\u590D 10% \u5E26\u5175\u4E0A\u9650","\u4E3A\u5468\u56F4 8 \u683C\u5185\u7684\u53CB\u519B\u6062\u590D\u5404\u81EA\u5E26\u5175\u4E0A\u9650\u7684 28%\u3002","\u5B88\u706F\u4EBA \u94F6\u76CF\u9A91\u58EB \u5149\u68F1\u4F8D\u4ECE","\u5F81\u5175\u7CAE\u8017 \u221225%","#66f7de","\u5929\u4EAE\u4E4B\u524D\uFF0C\u6211\u4F1A\u6570\u6E05\u6BCF\u4E00\u4E2A\u4EBA\u3002"],["\u591C\u67AD","\u66AE\u773C\u8BAE\u5EAD","\u7CBE\u51C6\u730E\u624B","\u66AE\u8272\u7D22\u654C","\u8BA8\u4F10\u91CE\u602A\u65F6\u4F24\u5BB3\u63D0\u9AD8 30%","\u9020\u6210 180 \u70B9\u4F24\u5BB3\u3002\u654C\u519B\u4F59\u529B\u4E0D\u8DB3\u4E00\u534A\u65F6\u63D0\u9AD8\u81F3 330 \u70B9\u3002","\u66AE\u5F71\u76FE\u58EB \u5F71\u8C79\u9A91\u58EB \u68F1\u955C\u730E\u624B","\u8BA8\u4F10\u6218\u5229\u54C1 +25%","#c58bff","\u9ED1\u591C\u4E5F\u6709\u5B83\u7684\u56DE\u58F0\u3002"],["\u94F8\u6BCD","\u4E07\u673A\u5DE5\u574A","\u8981\u585E\u5DE5\u7A0B\u5E08","\u8FC7\u8F7D\u6307\u4EE4","\u91C7\u96C6\u901F\u5EA6\u63D0\u9AD8 60%","\u53EC\u6765\u673A\u68B0\u7FA4\uFF0C\u9020\u6210 140 \u70B9\u4F24\u5BB3\u3002\u5BF9\u5EFA\u7B51\u9020\u6210 390 \u70B9\u3002","\u9F7F\u8F6E\u94C1\u536B \u673A\u68B0\u86DB\u9A91 \u7535\u5F27\u5C04\u624B","\u5EFA\u7B51\u6728\u8017 \u221230%","#f4be5c","\u4F60\u542C\uFF0C\u8FDE\u57CE\u5899\u90FD\u6709\u5FC3\u8DF3\u3002"],["\u68D8\u540E","\u7EEF\u68D8\u6BCD\u5DE2","\u866B\u6F6E\u9886\u8896","\u7834\u8327","\u6218\u6597\u4E2D\u6BCF\u79D2\u6062\u590D 1 \u540D\u58EB\u5175","\u7ACB\u5373\u8865\u5145 22 \u540D\u58EB\u5175\uFF0C\u5E76\u5BF9\u76EE\u6807\u9020\u6210 105 \u70B9\u4F24\u5BB3\u3002","\u7532\u58F3\u7981\u536B \u6676\u7532\u866B\u9A91 \u68D8\u523A\u5C04\u624B","\u6BCF\u961F\u5E26\u5175 +20","#fc82bb","\u6211\u7684\u5B69\u5B50\u5728\u6BCF\u4E00\u5BF8\u6CE5\u571F\u91CC\u9192\u6765\u3002"],["\u9508\u7259","\u9ED1\u7089\u6218\u5E2E","\u653B\u57CE\u86EE\u5C06","\u7194\u7089\u6012\u543C","\u653B\u51FB\u636E\u70B9\u65F6\u4F24\u5BB3\u63D0\u9AD8 35%","8 \u79D2\u5185\u81EA\u8EAB\u4F24\u5BB3\u63D0\u9AD8 95%\uFF0C\u627F\u53D7\u7684\u4F24\u5BB3\u4E5F\u63D0\u9AD8 20%\u3002","\u94C1\u989A\u58EE\u58EB \u94C1\u7259\u8C5A\u9A91 \u8352\u5F13\u730E\u624B","\u653B\u51FB\u636E\u70B9\u4F24\u5BB3 +20%","#ef9151","\u628A\u4ED6\u4EEC\u7684\u57CE\u95E8\u642C\u56DE\u53BB\u5F53\u684C\u5B50\uFF01"],["\u5F26\u6708","\u955C\u6D77\u661F\u88D4","\u661F\u9014\u5148\u77E5","\u6298\u5149\u5E37\u5E55","\u65E0\u89C6\u6076\u52A3\u5730\u5F62\u7684\u51CF\u901F","4 \u79D2\u5185\u5168\u961F\u514D\u75AB\u4F24\u5BB3\uFF0C\u5E76\u5BF9\u654C\u4EBA\u9020\u6210 100 \u70B9\u4F24\u5BB3\u3002","\u661F\u73C0\u8FD1\u536B \u767D\u9E7F\u9A91\u624B \u6708\u5F26\u5C04\u624B","\u8F89\u6676\u91C7\u96C6 +60%","#5fe3ff","\u6211\u89C1\u8FC7\u6D77\u5929\u76F8\u63A5\u65F6\u7684\u53E6\u4E00\u6761\u8DEF\u3002"],["\u51A5\u66DC","\u65E5\u8680\u738B\u5EAD","\u7075\u80FD\u541B\u738B","\u5E7D\u65E5\u6C72\u53D6","\u6218\u5229\u54C1\u989D\u5916\u83B7\u5F97 6 \u8F89\u6676","\u5BF9\u654C\u65B9\u9020\u6210 145 \u70B9\u4F24\u5BB3\uFF0C\u5E76\u6062\u590D 18 \u540D\u58EB\u5175\u3002","\u7384\u91D1\u5B88\u9675\u4EBA \u51A5\u9AA8\u6218\u9A91 \u5E7D\u8292\u4F7F\u8005","\u6BCF\u79D2\u989D\u5916\u83B7\u5F97 0.3 \u8F89\u6676","#b1ee75","\u53E4\u8001\u7684\u8A93\u7EA6\u4F9D\u7136\u6709\u6548\u3002"],["\u971C\u89D2","\u767D\u5CAD\u6C0F\u65CF","\u51B0\u539F\u9886\u4E3B","\u51DB\u51AC\u53F7\u4EE4","\u5175\u529B\u4F4E\u4E8E\u4E00\u534A\u65F6\u51CF\u4F24 35%","\u76EE\u6807 6 \u79D2\u5185\u65E0\u6CD5\u53CD\u51FB\uFF0C\u6240\u6709\u653B\u6253\u5B83\u7684\u961F\u4F0D\u5747\u53D7\u76CA\u3002","\u51B0\u5DDD\u76FE\u536B \u971C\u72FC\u9A91\u5175 \u5BD2\u9E26\u5F13\u624B","\u5168\u519B\u5E38\u9A7B\u51CF\u4F24 8%","#a1d9ff","\u80FD\u7FFB\u8FC7\u8FD9\u5EA7\u5C71\u7684\uFF0C\u90FD\u662F\u6211\u7684\u5144\u5F1F\u3002"]];for(let[n,e]of Vc.entries()){let t=$t[n%10];$t.push([e[0],t[1],e[1],e[2],e[3],e[4],t[6],t[7],e[6],e[7]]),ph.push(e[2])}var ii=$t.slice(0,10).map((n,e)=>n[6].split(" ").map((t,i)=>{let s=[9,13,16][i]+[0,2,1,-1,1,2,-1,0,1,2][(e+i*3)%10],r=[16,10,7][i]+[3,-1,2,0,1,-1,2,0,1,3][(e+2*i)%10],o=[8,14,10][i]+[0,2,0,2,-1,1,0,3,-1,0][(e+i)%10];return{name:t,a:s,d:r,v:o,trait:(e*3+i)%7}}));for(let[n,e]of ii.entries())e.push({name:["\u949F\u69CC\u8F66","\u7130\u7FFC\u5F29\u8F66","\u70DB\u706B\u6295\u8F66","\u66AE\u5F71\u7832\u8F66","\u9F7F\u8F6E\u7834\u95E8\u8F66","\u68D8\u7532\u51B2\u8F66","\u7194\u6E23\u91CD\u8F66","\u661F\u5F26\u5F29\u8F66","\u9ED1\u66DC\u65B9\u821F","\u96EA\u539F\u649E\u8F66"][n],a:14+n%3,d:8+n%2,v:6,trait:0});var _h=["\u653B\u57CE\u4F24\u5BB3 +18%","\u6797\u5730\u4E0E\u96EA\u539F\u884C\u519B\u52A0\u901F 35%","\u91C7\u96C6\u901F\u5EA6 +30%","\u5BF9\u91CE\u654C\u4F24\u5BB3 +18%","\u51CF\u4F24 8%","\u6218\u5229\u54C1 +15%","\u83B7\u80DC\u6062\u590D 8 \u4EBA"],Si=["\u8BAE\u4E8B\u5385","\u5175\u8425","\u519C\u5E84","\u5DE5\u574A","\u57CE\u9632","\u53EC\u5524\u796D\u575B","\u6267\u653F\u4E2D\u5FC3","\u5B66\u9662","\u533B\u9662","\u8054\u76DF\u4E2D\u5FC3"],df=["\u5E26\u5175\u4E0A\u9650 +25\uFF0C\u589E\u52A0\u51FA\u5F81\u961F\u5217\u548C\u63A2\u7D22\u534A\u5F84","\u5168\u519B\u4F24\u5BB3 +12%\uFF0C\u51CF\u4F24 4%","\u6BCF\u79D2\u591A\u4EA7 3 \u7CAE\u98DF","\u6BCF\u79D2\u591A\u4EA7 2 \u6728\u6750\u30011 \u77F3\u6599","\u63D0\u9AD8\u5B88\u519B\u5175\u529B\u4E0E\u53CD\u51FB\u4F24\u5BB3","\u6BCF\u7EA7\u964D\u4F4E\u968F\u673A\u53EC\u5524 2 \u8F89\u6676\u3001\u6307\u5B9A\u53EC\u5524 4 \u8F89\u6676","\u5168\u57CE\u57FA\u7840\u7CAE\u6728\u77F3\u4EA7\u91CF\u6BCF\u7EA7 +15%\uFF0C\u63D0\u9AD8\u8BAE\u4E8B\u5385\u7B49\u7EA7\u4E0A\u9650","\u7814\u4E60\u7ECF\u6D4E\u4E0E\u519B\u4E8B\u79D1\u6280\uFF0C\u6BCF\u7EA7\u964D\u4F4E 1 \u91D1\u5E01\u5B66\u8D39","\u6BCF\u7EA7\u589E\u52A0 60 \u4E2A\u5E8A\u4F4D\u3002\u6CBB\u7597\u540E\u4F24\u5175\u5F52\u5165\u539F\u5175\u79CD\uFF0C\u8D85\u51FA\u5BB9\u91CF\u7684\u4F24\u5175\u4F1A\u9635\u4EA1","\u6751\u5E84\u76DF\u53CB\u534F\u52A9\u65BD\u5DE5\uFF0C\u6BCF\u7EA7\u7F29\u77ED 10 \u79D2\u7269\u8D44\u63F4\u52A9\u95F4\u9694"];function _g(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ea(n,e){let t=Math.imul(n,1597334677)^Math.imul(e,3812015801);return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}function uh(n,e){let t=Math.floor(n),i=Math.floor(e);return n-=t,e-=i,n=n*n*(3-2*n),e=e*e*(3-2*e),(Ea(t,i)*(1-n)+Ea(t+1,i)*n)*(1-e)+(Ea(t,i+1)*(1-n)+Ea(t+1,i+1)*n)*e}function xg(n,e){return Math.min(Math.abs(n-456-36*Math.sin(e*.025)-9*Math.sin(e*.067)),Math.abs(e-310-21*Math.sin(n*.04)-46*Math.sin(n*.016)),Math.abs(n-763-42*Math.sin(e*.019)-9*Math.cos(e*.076)))}function Yi(n,e){if(xg(n,e)<2.1)return 6;let i=uh(n/66,e/66),s=uh(n/14,e/14),r=i*80+s*18-49;return e<218+r*1.9?2:n>798+r*2&&e>430+r||n<158+r&&e<474-r?5:n<245+r*2||e>805+r*2?4:i+.29*s>.93||n>609+r&&n<685+r?3:uh(n/32+4,e/33)*.68+s*.32>.57?1:0}var Ca=n=>n.kind==="mob"?gg[n.type]:n.kind==="raid"?"\u8D64\u6F6E\u8FDC\u5F81\u519B":n.kind==="ground"?mh[Yi(n.x,n.y)]:gh[n.type],Ia=n=>n.kind==="site"&&[3,4,5,8,10].includes(n.type),yg=n=>n.own||Ia(n),fr=n=>n===10?4:n===8?3:n-3;function d1(n){return Math.floor(n).toLocaleString("en-US")}function Pa(n){let e=Ht(n,0)?1.3:1,t=[(2+3*n.lv[2])*e,(1+2*n.lv[3])*e,(.5+n.lv[3])*(Ht(n,3)?1.5:1),.1+.3*(n.f===8)+.22*n.towers+(Ht(n,6)?.65:0)+.25*Math.min(1,n.shrines),.35*n.lv[6]];for(let i of n.realm.convoys){let s=n.nodes.find(r=>r.id===i);if(s&&Ia(s)){let r=fr(s.type);t[r]+=Ta(n,r)}}for(let i=0;i<3;i++)t[i]*=1+.15*(n.lv[6]-1);return t}var Mi=(n,e)=>100+25*(n.lv[0]-1)+5*n.heroes[e].rank+20*(n.f===5)+20*Ht(n,2)+(n.heroes[e].star>=2?e===10?25:e===22?15:0:0)+(n.heroes[e].star>=4?18+4*ur(e):0),La=n=>Math.min(5,2+n.lv[0]),Da=n=>(1e3+500*(n.lv[4]-1))*(n.f===0?1.25:1);function xh(n,e){let t=[1,1.9,3.8,6][n.lv[e]-1]||9;return[Math.ceil([360,260,150,180,180,220,295,210,170,250][e]*t),Math.ceil([400,200,175,195,220,180,320,160,145,210][e]*t*(n.f===4?.7:1)),Math.ceil([160,135,50,80,120,100,130,115,85,120][e]*t),0]}function Na(n,e){return n.work?Si[n.work.j]+"\u65BD\u5DE5\u4E2D":n.lv[e]>=5?"\u5DF2\u6EE1\u7EA7":e===0?n.lv[0]>n.lv[6]?"\u5148\u5347\u6267\u653F\u4E2D\u5FC3":"":n.lv[e]>n.lv[0]?"\u5148\u5347\u8BAE\u4E8B\u5385":""}function ff(n,e){return!Si[e]||Na(n,e)||!An(n,xh(n,e))?!1:(n.work={j:e,left:4*n.lv[e]+2},!0)}function Ua(n,e){if(!n.work)return;let t=n.work;if(t.left-=e,t.left>0)return;n.lv[t.j]++,t.j===4&&(n.wall=Da(n)),n.work=null;let i=Si[t.j]+" \u5DF2\u5347\u81F3 "+n.lv[t.j]+" \u7EA7";return yn(n,i),i}function pf(n){if(!(!n.work||n.work.help||!n.villages))return n.work.help=!0,Ua(n,2+n.lv[9]*2)}function yh(n){let e=n.drill||0;return[90+75*e,0,35+25*e,8+5*e]}var vh=(n,e)=>[Math.ceil([130,165,155,125][e]*(n.f===2?.75:1)),[45,60,75,110][e],[55,55,45,85][e],0,e===3?25:0],Fa=n=>[240,120,90,Math.min(95,25+10*(n.heroes.filter(e=>e.open).length-1))],vg=(n,e)=>e.every((t,i)=>n.res[i]>=t),An=(n,e)=>vg(n,e)&&(e.forEach((t,i)=>n.res[i]-=t),!0);function mf(n,e){e.forEach((t,i)=>n.res[i]+=t)}function yn(n,e){n.logs.unshift([Math.floor(n.time),e]),n.logs.length=Math.min(36,n.logs.length)}function vs(n,e,t,i,s,r=1){let o={id:++n.uid,kind:e,type:t,x:i,y:s,lv:r,role:e==="mob"?(t+r)%3:t%3},a=e==="mob"?[0,210,355,560,780,1050,1430,2e3,2700][r]:t===1?8500:t===2?1400+600*r:t===6?520+160*r:440+120*r;return o.hp=o.max=a,Ia(o)&&(o.stock=(210+r*90)*(t===8?.21:1)),n.nodes.push(o),o}var f1=(n,e)=>(e>>6)*16+(n>>6);function p1(n,e,t){return Math.min(8,1+Math.floor(vi({x:n,y:e},Vt)/94+t()*1.7))}function dh(n,e,t,i=!1){for(let s=0;s<15;s++){let r=e%16*64+3+Math.floor(t()*58),o=(e>>4)*64+3+Math.floor(t()*58);if(Yi(r,o)===6||n.nodes.some(l=>Math.abs(l.x-r)<7&&Math.abs(l.y-o)<7)||n.heroes.some(l=>l.mode!=="home"&&vi(l,{x:r,y:o})<4))continue;let a=p1(r,o,t),c=Yi(r,o);if(i){let l=[[3,3,4,5,8],[4,4,3,5,8],[5,4,8,3],[5,5,8,4,3],[3,5,8,8,4],[5,8,8,4,3]][c];return vs(n,"site",l[Math.floor(t()*l.length)],r,o,a)}return vs(n,"mob",t()<.19?Math.floor(t()*6):c,r,o,a)}}function gf(n,e=Math.floor(Math.random()*1e8)){let t=_g(e),i={seed:e,f:n,time:0,uid:0,next:0,lv:[1,1,1,1,1],res:[1150,940,530,48],troops:[130,130,130],wall:0,raidAt:165,started:!1,raid:0,towers:0,kills:0,harvest:0,won:!1,lost:!1,logs:[],nodes:[],heroes:$t.map((r,o)=>({i:o,open:o===n,rank:0,x:Vt.x,y:Vt.y,mode:"home",n:0,cd:0,kind:"hero",type:o,job:0,kills:0}))};i.wall=Da(i);let s=vs(i,"site",0,Vt.x,Vt.y);s.own=!0,vs(i,"site",1,cf.x,cf.y,8);for(let[r,o,a]of[[-10,-3,3],[9,4,4],[-3,8,5],[14,-7,8],[-15,10,6],[24,-18,6],[-20,-13,7],[37,-11,2],[-39,18,2],[9,-27,6]])vs(i,"site",a,Vt.x+r,Vt.y+o,a===2?2:1);for(let[r,o,a]of[[5,-5,0],[-8,4,1],[-3,-9,3],[18,6,0],[-17,2,1]])vs(i,"mob",a,Vt.x+r,Vt.y+o,1);for(let r=0;r<256;r++){for(let o=0;o<8;o++)dh(i,r,t,!0);for(let o=0;o<6;o++)dh(i,r,t);for(let o=0;o<2;o++){let a=dh(i,r,t);a&&(i.nodes.pop(),vs(i,"site",o===0?6:t()<.34?2:7,a.x,a.y,a.lv))}}return yn(i,$t[n][1]+" \u5728\u4E30\u9976\u8C37\u5EFA\u7ACB\u4E86\u4E3B\u57CE\u3002"),wa(i)}function Mg(n,e=Math.random){let t=new Uint8Array(256);for(let i of n.nodes)i.kind==="mob"&&t[f1(i.x,i.y)]++;for(let i=0;i<256;i++)t[i]<7&&dh(n,i,e)}function pr(n,e){return e.idTo===-1?e.ground:n.nodes.find(t=>t.id===e.idTo)}function bi(n,e,t,i=e.job,s=null){if(ni(n,e))return"\u8FD9\u4F4D\u7EDF\u5E05\u6B63\u5728\u62C5\u4EFB\u526F\u5C06";if(s!=null&&(e.mode!=="home"||s===e.i||!n.heroes[s]||!va(n,n.heroes[s])))return"\u526F\u5C06\u6682\u65F6\u65E0\u6CD5\u968F\u884C";if(t?.kind==="site"&&[11,12].includes(t.type))return"\u8BF7\u9009\u62E9\u62DC\u8BBF\u6216\u641C\u67E5";if(e.cargo&&t?.id!==1)return"\u8BF7\u5148\u56DE\u57CE\u4EA4\u4ED8\u7269\u8D44";if(!t||e.rest>0||!e.open||n.lost)return"\u7EDF\u5E05\u6682\u65F6\u65E0\u6CD5\u51FA\u5F81";if(!Ut(n,t)&&!t.own)return"\u6B64\u5904\u4ECD\u6709\u8FF7\u96FE\uFF0C\u8BF7\u5148\u6D3E\u63A2\u7D22\u5175";if(t.refill)return"\u8BE5\u8D44\u6E90\u70B9\u5C1A\u672A\u6062\u590D";if(t.type===1&&t.kind==="site"&&!t.own&&n.towers<2)return"\u5148\u5360\u9886\u4E24\u5EA7\u70FD\u706B\u5854\uFF0C\u624D\u80FD\u89E3\u9664\u949F\u5854\u5C01\u5370";if(e.mode==="home"){if(n.heroes.filter(r=>r.mode!=="home").length>=La(n))return"\u51FA\u5F81\u961F\u5217\u5DF2\u6EE1\uFF0C\u5347\u7EA7\u8BAE\u4E8B\u5385\u6216\u53EC\u56DE\u961F\u4F0D";if(!n.troops[i])return"\u8BE5\u5175\u79CD\u6CA1\u6709\u9884\u5907\u5175\uFF0C\u8BF7\u5148\u5F81\u5175";if(t.id===1)return"\u90E8\u961F\u5DF2\u5728\u57CE\u5185";e.deputy=s,e.n=Math.min(Mi(n,e.i),n.troops[i]),n.troops[i]-=e.n,e.job=i,e.low=e.n}return e.path=dg(e,t,(r,o)=>fh[Yi(r,o)]),e.band=0,e.mode="move",e.idTo=t.id??-1,e.ground=t.id?null:t,e.atk=0,n.started=!0,""}function Mh(n,e,t,i=!1){if(!e?.id||yg(e))return"\u8BF7\u9009\u62E9\u654C\u5BF9\u76EE\u6807";if(t.length<2)return"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E24\u652F\u961F\u4F0D";let s={...n,heroes:n.heroes.map(o=>({...o})),troops:[...n.troops]},r=n.realm.order+1;for(let[o,a]of t){let c=s.heroes[o];if(!c||!ii[n.f][a]||c.band===r||!["home","idle"].includes(c.mode))return"\u4EC5\u53EF\u9009\u62E9\u5F85\u547D\u6216\u9A7B\u624E\u7684\u7EDF\u5E05";let l=bi(s,c,e,a);if(l)return l;c.band=r}if(i)return s.heroes.filter(o=>o.band===r);for(let[o]of t)Object.assign(n.heroes[o],s.heroes[o]);return n.troops=s.troops,n.started=!0,n.realm.order=r,""}var ut=n=>n.star>=2?n.i:-1;function Aa(n,e){let t=Yi(e.x,e.y),i=ii[n.f][e.job];return(1+.08*e.points[2])*(n.buffs[1]>n.time?1.6:1)*(e.star>=3&&ys(e)===2?1.26:1)*(ut(e)===17?1.32:ut(e)===19&&t===2?1.8:ut(e)===27&&t===6?2.2:1)*(Ht(n,1)?1.18:1)*(1+.045*(e.drill||0))*i.v*.275*(ut(e)===7?Math.max(1,fh[t]):fh[t])*(ut(e)===1?1.25:1)*(n.f===1?1.15:1)*(i.trait===1&&[1,2].includes(t)?1.35:1)*(n.nodes.some(s=>s.own&&s.type===9&&vi(e,s)<42)?1.42:1)}function bg(n,e,t){let i=ii[n.f][e.job],s=(e.job-t.role+3)%3,r=t.kind==="site";return(r&&Ht(n,8)?1.3:1)*(e.job===3?r?2.25:.54:s===0?1:s===2?1.35:.82)*(1+.12*(n.lv[1]-1))*(ut(e)===3&&!r?1.3:1)*(ut(e)===6&&r?1.35:1)*(n.f===6&&r?1.2:1)*(i.trait===(r?0:3)?1.18:1)}function Oa(n,e){return e.mode==="fight"&&n.heroes.some(t=>t!==e&&t.mode==="fight"&&t.idTo===e.idTo&&Math.cos(e.bearing-t.bearing)<-.25)}function bh(n,e,t){let i=e.band&&e.mode==="fight"?n.heroes.filter(r=>r.mode==="fight"&&r.band===e.band&&r!==e).length:0,s=ut(e)===11&&e.job===1?1.25:ut(e)===13&&e.job===2?1.22:ut(e)===16&&t.kind==="site"?1.28:ut(e)===18&&t.kind!=="site"?1.25:ut(e)===21&&e.atk<5?1.4:ut(e)===25&&t.hp<t.max*.5?1.35:ut(e)===26&&i?1.25:1;return(Oa(n,e)?1.25:1)*(1+(e.job===1?.09*e.points[0]:0)+(t.kind==="site"?.1*e.points[1]:0))*(n.buffs[2]>n.time?1.3:1)*(e.star>=3&&ys(e)===0?1.18:1)*s*(t.fracture>n.time?1.45:1)*(e.flame>n.time?1.35:1)*(e.drum>n.time?1.45:1)*(1+.1*i)*(1+.06*(e.drill||0))*(.16*Math.max(e.n,1)+13)*ii[n.f][e.job].a/12*bg(n,e,t)*(e.fury>n.time?1.95:e.flare>n.time?1.4:1)}function Sh(n,e,t){let i=ii[n.f][e.job],s=t.kind==="site";return(e.job===3&&!s?1.42:1)*(e.star>=3&&ys(e)===1?.86:1)*(t.weaken>n.time?.5:1)*(ut(e)===20&&e.job===0?.78:ut(e)===23&&Yi(e.x,e.y)===1?.7:ut(e)===29&&e.n>Mi(n,e.i)/2?.82:1)*(Ht(n,5)?.85:1)*(1-.025*(e.drill||0))*(s?(t.type===1?24:t.type===2?15:7)+t.lv*1.2:3+t.lv*1.8)*11/i.d*(1-.04*(n.lv[1]-1))*(ut(e)===0?.85:1)*(n.f===9?.92:1)*(i.trait===4?.92:1)*(ut(e)===9&&e.n<Mi(n,e.i)/2?.65:1)*(e.ward>n.time?.35:1)*(e.fury>n.time?1.2:1)*(e.veil>n.time||t.ice>n.time?0:1)}var Sg=(n,e,t)=>{let i=(ut(t)===15?1.18:1)*(n.f===3?1.25:1)*(ii[n.f][t.job].trait===5?1.15:1)*(e.kind==="site"?2:1)*(.68+.32*e.lv);return[130,90,60,14,22].map((s,r)=>Math.floor(s*i*(r===e.type%3?1.5:1))+(ut(t)===8&&r===3?6:ut(t)===28&&r===3?9:0))};function Ra(n,e,t=()=>{},i=!1){let s=i?n.heroes[e.deputy]:e;if(!s||s.cd>0||e.mode!=="fight"||n.lost)return!1;let r=pr(n,e);if(!r||r.hp<=0)return!1;let o=n.heroes.filter(c=>c.mode!=="home"&&vi(c,e)<=(s.i===2?8:6)),a=(c,l)=>c.n=Math.min(Mi(n,c.i),c.n+l);switch(s.i){case 0:o.forEach(c=>c.ward=n.time+8);break;case 1:r.hp-=125,e.flare=n.time+6;break;case 2:o.forEach(c=>a(c,.28*Mi(n,c.i)));break;case 3:r.hp-=r.hp<r.max*.5?330:180;break;case 4:r.hp-=r.kind==="site"?390:140;break;case 5:a(e,22),r.hp-=105;break;case 6:e.fury=n.time+8;break;case 7:e.veil=n.time+4,r.hp-=100;break;case 8:r.hp-=145,a(e,18);break;case 9:r.ice=n.time+6;break;default:Ym(n,e,r,o,a,c=>Mi(n,c.i),Yi(r.x,r.y),Da(n),s.i)}if(s.star===5){let c=ys(s);c===0&&(r.hp-=160),c===1&&(e.veil=Math.max(e.veil||0,n.time+4)),c===2&&o.forEach(l=>a(l,20)),c===3&&(r.ice=Math.max(r.ice||0,n.time+4))}return i||(e.spellAt=n.time),s.cd=18,t(e,(i?"\u526F\u5C06 \xB7 ":"")+$t[s.i][3],$t[s.i][8]),!0}function lf(n,e,t){let i=Math.min(1,t/Math.max(1e-5,vi(n,e)));n.x+=(e.x-n.x)*i,n.y+=(e.y-n.y)*i}function hf(n,e){n.nodes=n.nodes.filter(t=>t!==e)}function mg(n,e,t,i){let s=Sg(n,e,t);mf(n,s),n.kills++,n.keys++,n.seals++;let r=n.heroes.filter(c=>c.mode==="fight"&&c.idTo===e.id);r.some(c=>c.band&&r.some(l=>l!==c&&l.band===c.band))&&n.realm.rallies++,n.realm.lore+=e.kind==="site"?2:1;let o=r.map(c=>$t[c.i][0]+" "+ii[n.f][c.job].name+" "+(c.startN||Math.ceil(c.n))+"\u2192"+Math.ceil(c.n)).join("\uFF0C"),a=(Oa(n,t)?"\u5939\u51FB \xB7 ":"")+"\u51FB\u7834"+Ca(e)+"\uFF0C\u83B7\u5F97 "+(e.kind==="site"?2:1)+" \u5B66\u8BC6 \xB7 "+s.map((c,l)=>c+uf[l]).join(" \xB7 ");yn(n,a+"\u3000\xB7\u3000"+o),i(t,"+"+s[0]+" \u7CAE  +"+s[1]+" \u6728  +"+s[2]+" \u77F3  +"+s[3]+" \u6676","#ffe18e",a),e.kind==="site"&&[1,2,6,13].includes(e.type)?(e.own=!0,e.hp=e.max,e.type===6&&n.towers++,e.type===13&&n.shrines++,e.type===1&&(n.won=!0,n.nodes=n.nodes.filter(c=>c.kind!=="raid"))):hf(n,e);for(let c of n.heroes)c.idTo===e.id&&c.mode!=="home"&&(c.mode==="fight"&&(c.tokens++,c.deputy!=null&&n.heroes[c.deputy].tokens++,c.kills++,c.kills%3===0&&c.rank<10&&c.rank++,c.n=Math.min(Mi(n,c.i),c.n+(ut(c)===2?.1*Mi(n,c.i):0)+(ii[n.f][c.job].trait===6?8:0))),c.mode="idle",c.idTo=0,c.band=0)}function _f(n,e,t=()=>{}){if(n.lost)return;let i=n.time;n.time+=e;let s=Ua(n,e);s&&t(Vt,s,"#ffe698",s),Vd(n,t),Math.floor(n.time*10)!==Math.floor(i*10)&&Gd(n);let r=n.realm.scout;if(r&&i<r.end){let[,,a,c]=rn[r.i],l=Math.min(1,(n.time-r.start)/(r.end-r.start));Xi(n,{x:480+(a-480)*l,y:561+(c-561)*l},8)}if(r&&i<r.end&&n.time>=r.end){let[a,,c,l]=rn[r.i];yn(n,"\u65A5\u5019\u5DF2\u62B5\u8FBE"+a),t({x:c,y:l},"\u8C03\u67E5\u5B8C\u6210","#aaffe9","\u65A5\u5019\u5DF2\u62B5\u8FBE"+a+"\uFF0C\u70B9\u5DE6\u4E0A\u89D2\u300C\u8C03\u67E5\u62A5\u544A\u300D\u51B3\u5B9A\u6536\u83B7")}if(mf(n,Pa(n).map(a=>a*e)),Math.floor(i/24)!==Math.floor(n.time/24)&&Mg(n),(!n.started||n.won)&&(n.raidAt+=e),!n.won&&n.time>=n.raidAt){let a=Math.random()*Math.PI*2,c=vs(n,"raid",8,Vt.x+36*Math.cos(a),Vt.y+36*Math.sin(a),Math.min(8,1+Math.floor(n.raid/2)));c.max=c.hp=Math.min(2800,470+n.raid*185),n.raid++,n.raidAt=n.time+155,yn(n,"\u8D64\u6F6E\u519B\u6765\u88AD\uFF01"),t(c,"\u8D64\u6F6E\u519B\u6765\u88AD","#ff956e","\u8D64\u6F6E\u519B\u6765\u88AD\uFF01\u6D3E\u5175\u622A\u51FB\u6216\u5347\u7EA7\u57CE\u9632\u3002")}let o=n.nodes.find(a=>a.kind==="raid");if(o){if(o.hp<=0){let a=n.heroes.find(c=>c.idTo===o.id&&c.mode==="fight");a?mg(n,o,a,t):hf(n,o)}else if(!n.heroes.some(a=>a.mode==="fight"&&a.idTo===o.id)&&(lf(o,Vt,e*.81),vi(o,Vt)<1)){if(n.buffs[3]<=n.time&&(n.wall-=e*(36+9*o.lv)),o.hp-=e*(14+12*n.lv[4]),n.wall<=0){n.wall=0,n.lost=!0;return}o.hp<=0&&(hf(n,o),yn(n,"\u5B88\u519B\u51FB\u9000\u8D64\u6F6E\u519B"))}}else n.wall=Math.min(Da(n),n.wall+e*1.8);for(let a of n.heroes){if(a.cd=Math.max(0,a.cd-e),a.rest=Math.max(0,(a.rest||0)-e),a.mode==="home"||a.mode==="idle")continue;let c=pr(n,a);if(!c){a.mode="idle",a.band=0,a.idTo=0;continue}if(c.refill){bi(n,a,n.nodes[0]);continue}if(a.mode==="move"||a.mode==="rally"){if(a.path?.length){let l=a.path[0];lf(a,l,Aa(n,a)*e),vi(a,l)<.01&&a.path.shift();continue}if(a.mode==="move"&&(a.bearing=Math.atan2(a.y-c.y,a.x-c.x)),lf(a,c,Aa(n,a)*e),vi(a,c)<(c.id===1?.4:1.25)){if(c.id===1){a.cargo&&(n.res[a.goods]+=a.cargo,n.harvest+=a.cargo,yn(n,$t[a.i][0]+" \u8FD0\u56DE "+Math.round(a.cargo)+" "+uf[a.goods]),a.cargo=0),a.deputy=null,n.troops[a.job]+=Math.ceil(a.n),a.mode="home",a.x=Vt.x,a.y=Vt.y,a.n=a.idTo=0;continue}if(a.mode=Ia(c)?"gather":c.own||!c.id?"idle":"fight",a.mode==="fight"&&a.band){a.mode="rally";let l=n.heroes.filter(h=>h.band===a.band);if(l.some(h=>h.mode==="move"))continue;for(let h of l)h.mode="fight",h.startN=Math.ceil(h.n);t(a,l.length>1?"\u96C6\u7ED3\u5B8C\u6210  +"+10*(l.length-1)+"%":"\u4EA4\u6218","#ffe28c");continue}a.mode==="fight"&&(a.startN=Math.ceil(a.n),t(a,"\u4EA4\u6218","#ffc076"))}}if(a.mode==="gather"){let l=fr(c.type),h=l===3?5:1,u=Ma(a)/h,d=Math.min(Math.max(0,u-(a.cargo||0)),c.stock,e*(n.nodes.some(f=>f.own&&[9,2,13].includes(f.type)&&vi(f,c)<18)?1.35:1)*(n.buffs[4]>n.time?1.6:1)*(a.star>=3&&ys(a)===3?1.45:1)*(Ht(n,3)?1.35:1)*(12+.09*a.n)*(ut(a)===4?1.6:ut(a)===14?1.45:ut(a)===24&&l===2?1.9:1)*(ii[n.f][a.job].trait===2?1.3:1)*(l===3?n.f===7?.336:.21:1)*(Yi(c.x,c.y)===[0,1,3,5][l]?1.3:1));if(a.cargo=(a.cargo||0)+d,a.goods=l,c.stock-=d,a.cargo>=u-1e-4&&c.stock>1e-4){bi(n,a,n.nodes[0]);continue}if(c.stock<1e-4){c.stock=0,c.worked=!0,n.realm.lore++,c.refill=n.time+105,yn(n,Ca(c)+" \u91C7\u96C6\u5B8C\u6BD5\uFF0C\u5B66\u8BC6 +1\uFF0C\u90E8\u961F\u56DE\u57CE"),t(c,"\u5B66\u8BC6 +1","#bff8ff","\u91C7\u96C6\u5B8C\u6BD5\uFF0C\u53EF\u5728\u300C\u738B\u56FD \u2192 \u91C7\u9091\u300D\u5EFA\u7ACB\u957F\u671F\u4EA7\u5730"),n.heroes.filter(f=>f.idTo===c.id).forEach(f=>bi(n,f,n.nodes[0]));continue}}if(a.mode==="fight"){if(a.deputy!=null&&a.atk>=1.6&&Ra(n,a,t,!0),n.auto&&a.cd===0&&a.atk>=1.2&&Ra(n,a,t),c.poison>=n.time&&c.poisonTick!==n.time&&(c.hp-=38*e,c.poisonTick=n.time),c.hp-=e*bh(n,a,c),a.atk+=e,c.hp<=0){mg(n,c,a,t);continue}a.n=Math.min(Mi(n,a.i),a.n+e*((ut(a)===5?1:ut(a)===12?1.4:0)-Sh(n,a,c))),$d(n,a),a.n<=0&&(a.mode="home",a.x=Vt.x,a.y=Vt.y,a.n=0,a.idTo=0,a.band=0,a.deputy=null,a.rest=12,yn(n,$t[a.i][0]+" \u6218\u8D25\uFF0C\u4F11\u6574 12 \u79D2"),t(c,"\u8D25\u9000","#ff926e",n.logs[0][1]))}}if(Math.floor(i)!==Math.floor(n.time))for(let a of n.nodes)a.refill&&n.time>=a.refill&&(a.refill=0,a.stock=(210+a.lv*90)*(a.type===8?.21:1))}var{sin:_o,floor:un,PI:m1}=Math,{land:wh,limit:Rn,rng:wg,hash:g1,noise:wi,river:_1,dist:Yw,N:Cn,home:xo,center:x1}=Ba,Tg=[[144,164,76],[67,114,65],[185,207,215],[140,133,98],[205,155,83],[105,76,73],[41,138,150]];function Th(n,e=n){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function _t(n,e,t,i,s,r,o=1){n.beginPath(),n.arc(e,t,Math.max(0,i),0,m1*2),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=o,n.strokeStyle=r,n.stroke())}function Zi(n,e,t,i,s=13,r="#fff6d2",o=3){n.textAlign="center",n.font="bold "+s+"px system-ui",n.fillStyle=r,n.lineJoin="round",o&&(n.lineWidth=o,n.strokeStyle="#11191de6",n.strokeText(e,t,i)),n.fillText(e,t,i)}function Eg(n,e,t,i,s,r,o=r,a=!1){let c=e.width/3;n.save(),n.translate(i,s),a&&n.scale(-1,1),n.drawImage(e,t%3*c+2,un(t/3)*c+2,c-4,c-4,-r/2,-o,r,o),n.restore()}function mr(n,e,t,i,s,r,o,a){if(i===3){n.save(),n.translate(s,r),n.scale((a?-1:1)*o/100,o/100),n.fillStyle="#582e18",n.fillRect(-39,-43,74,23),n.strokeStyle="#ecac54",n.lineWidth=4,n.strokeRect(-39,-43,74,23),n.beginPath(),n.moveTo(-27,-41),n.lineTo(0,-78),n.lineTo(25,-40),n.stroke(),n.lineWidth=11,n.strokeStyle="#432e24",n.beginPath(),n.moveTo(-40,-59),n.lineTo(39,-87),n.stroke();for(let h of[-25,22])_t(n,h,-17,14,"#44291d","#ce924e",4),_t(n,h,-17,5,"#f1c074");_t(n,39,-87,9,"#d88a44","#382623",3),n.restore();return}let c=e.width/3,l=e.height/5;n.save(),n.translate(s,r),a&&n.scale(-1,1),n.drawImage(e,i*c+3,t%5*l+3,c-6,l-6,-o/2,-o,o,o),n.restore()}var Ag=[["\u6C38 \u51BB \u767D \u5CAD",447,108],["\u711A \u98CE \u88C2 \u8C37",82,350],["\u7425 \u73C0 \u6C99 \u6D77",146,643],["\u82CD \u677E \u6797 \u6D77",392,416],["\u4E30 \u9976 \u8C37",466,599],["\u8BF8 \u738B \u9AD8 \u5730",652,522],["\u9ED1 \u7089 \u8352 \u5883",914,654],["\u65E5 \u843D \u6C99 \u4E18",626,924],["\u51B0 \u5CAC",861,157]],Eh=class{constructor(e,t,i,s){this.el=e,this.c=e.getContext("2d",{alpha:!1}),this.mini=t,this.m=t.getContext("2d"),this.p=i,this.cam={...xo,z:32},this.tiles=new Map,this.assets=s,this.angle=0,this.displayAngle=0,this.fx=[],this.icons=[],this.base=Th(512);let r=this.base.getContext("2d"),o=r.createImageData(512,512);for(let a=0;a<512*512;a++){let c=a%512*2,l=un(a/512)*2,h=Tg[wh(c,l)],u=.74+.25*wi(c/7,l/7);for(let d=0;d<3;d++)o.data[a*4+d]=h[d]*u;o.data[4*a+3]=255}r.putImageData(o,0,0),this.resize()}resize(){let e=this.el,t=Math.min(devicePixelRatio,1.7);this.w=e.clientWidth,this.h=e.clientHeight,e.width=Math.round(this.w*t),e.height=Math.round(this.h*t),this.c.setTransform(t,0,0,t,0,0),this.c.imageSmoothingQuality="medium",this.constrain()}constrain(){let e=this.cam,{w:t,h:i}=this;e.z=Rn(e.z,Math.min(t/Cn,i/Cn),108),e.x=t>=Cn*e.z?Cn/2:Rn(e.x,t/2/e.z,Cn-t/2/e.z),e.y=i>=Cn*e.z?Cn/2:Rn(e.y,i/2/e.z,Cn-i/2/e.z)}jump(e,t=this.cam.z){this.cam={x:e.x,y:e.y,z:t},this.constrain()}screen(e){return[(e.x-this.cam.x)*this.cam.z+this.w/2,(e.y-this.cam.y)*this.cam.z+this.h/2]}world(e,t){return{x:(e-this.w/2)/this.cam.z+this.cam.x,y:(t-this.h/2)/this.cam.z+this.cam.y}}zoom(e,t=this.w/2,i=this.h/2){let s=this.world(t,i);this.cam.z*=e,this.constrain();let r=this.world(t,i);this.cam.x+=s.x-r.x,this.cam.y+=s.y-r.y,this.constrain()}pick(e,t){for(let s of[...this.icons].reverse())if(Math.hypot((e-s.x)/s.w,(t-s.y)/s.h)<1)return s.o;let i=this.world(e,t);return{kind:"ground",x:Rn(Math.round(i.x),0,1023),y:Rn(Math.round(i.y),0,1023)}}effect(e,t,i){this.fx.push({x:e.x,y:e.y,hero:e.kind==="hero"?e.i:null,t:performance.now(),text:t,col:i})}tile(e,t){let i=this.cam.z>=60,s=e+64*t+(i?4096:0);if(this.tiles.has(s))return this.tiles.get(s);let r=i?512:256,o=Th(r),a=o.getContext("2d"),c=a.createImageData(r,r);for(let l=0;l<r*r;l++){let h=e*16+l%r*16/r,u=t*16+un(l/r)*16/r,d=wi(h*.81,u*.81),f=wi(h*3,u*3),g=g1(l,s),_=wh(h+.8*d-.4,u+.8*f-.4),m=_1(h,u)+.52*(d-.5)+.19*(f-.5),p=.74+.25*wi(h/5,u/5)+.22*d+.16*f+.12*g-.12;m<=1.92&&(p=.82+.2*wi(h*.65,u*4)+.11*g+.12*m);let y=Tg[_];if(m<=1.92)y=[41,138,150];else if(m<2.48+.38*d)y=m<2.04?[162,221,210]:[200,184,121];else if(_===0||_===1){let S=Rn((wi(h/32+4,u/33)*.68+wi(h/14,u/14)*.32-.46)*4.8+.28*(d-.5)+.19*(f-.5),0,1);y=[151-78*S+14*(d-.5),165-48*S,74-10*S]}else _===5&&f>.824&&(y=[230,98,35]);for(let S=0;S<3;S++)c.data[4*l+S]=p*y[S];c.data[l*4+3]=255}if(a.putImageData(c,0,0),i){let l=[...this.tiles.keys()].filter(h=>h>=4096);l.length>=12&&this.tiles.delete(l[0])}return this.tiles.size>125&&this.tiles.delete(this.tiles.keys().next().value),this.tiles.set(s,o),o}draw(e,t,i,s){let r=this.c,{w:o,h:a,cam:c}=this,l=c.z,{x:h,y:u}=this.world(0,0),d=h+o/l,f=u+a/l;if(this.icons=[],r.fillStyle="#0a1727",r.fillRect(0,0,o,a),r.drawImage(this.base,-h*l,-u*l,Cn*l,Cn*l),l>=11)for(let x=un(h/16);x<=un(d/16);x++)for(let v=un(u/16);v<=un(f/16);v++)x>=0&&x<64&&v>=0&&v<64&&r.drawImage(this.tile(x,v),un((x*16-h)*l),un((v*16-u)*l),Math.ceil(l*16)+1,Math.ceil(l*16)+1);let g=x=>x.x>=h-6&&x.x<=d+6&&x.y>=u-6&&x.y<=f+6;this.displayAngle+=(this.angle-this.displayAngle)*.36;let _=e.nodes.filter(x=>g(x)&&Ut(e,x)),m=Rn(l/32,.52,1.42);if(l>43&&this.groundCover(h,u,d,f,l,e.time),l>=9){r.save(),r.lineJoin="round";let x=[e.nodes[2],e.nodes[0],e.nodes[3],e.nodes.find(R=>R.id===10),e.nodes[7],e.nodes[1]];r.beginPath(),x.forEach((R,C)=>{let[U,F]=this.screen(R);if(C===0)r.moveTo(U,F);else{let[z,V]=this.screen(x[C-1]);r.bezierCurveTo(z+l*2,V+l*2,U-l*3,F-l*2,U,F)}});for(let[R,C]of[[.58,"#4430182e"],[.47,"#d7b57488"],[.33,"#f3d9a24a"]])r.strokeStyle=C,r.lineWidth=R*l,r.stroke();r.restore();let v=[];for(let R=un((u-1)/2);R<=(f+5)/2;R++)for(let C=un((h-3)/2);C<=(d+3)/2;C++){let U=wg(Math.imul(C,1231211)^Math.imul(R,2777371)),F=(C+U())*2,z=(R+U())*2,V=wh(F,z);if(U()>[.32,.93,.58,.67,.26,.56,0][V]||_.some(se=>(se.x-F)**2+(se.y-z)**2<(se.id===1?10:4.7)))continue;let H=[U()>.45?0:8,U()>.28?1:0,U()>.6?3:4,U()>.18?2:8,U()>.28?5:6,7,8][V],K=[2.5,2.9,3.4,4.1,2.9,3.4,2.3,3,1.7][H]*(.49+.71*U())*l;v.push([(F-h)*l,(z-u)*l,H,K,U()>.5])}v.sort((R,C)=>R[1]-C[1]);for(let[R,C,U,F,z]of v)Eg(r,this.p[4],U,R,C,F,F*.84,z)}else for(let[x,v,R]of Ag)Zi(r,x,...this.screen({x:v,y:R}),18,"#fff2cb",4);let p=this.mist(e);r.drawImage(p,-h*l,-u*l,Cn*l,Cn*l),this.el.dataset.discovered=e.seen;for(let x of e.nodes)if(x.own&&g(x)){let[v,R]=this.screen(x),C=l*([9,2,13].includes(x.type)?18:x.type===0?5.8:4);r.setLineDash([6,4]),_t(r,v,R,C,"#57d6ff17","#b4eff2a6",1.3),r.setLineDash([])}for(let x of e.heroes)if(x.mode==="move"){let v=pr(e,x);if(!v)continue;r.beginPath(),r.moveTo(...this.screen(x));for(let R of x.path||[])r.lineTo(...this.screen(R));r.lineTo(...this.screen(v)),r.setLineDash([10,7]),r.lineDashOffset=-s*.032,r.lineWidth=3,r.strokeStyle="#ffed9e",r.stroke(),r.setLineDash([])}for(let x of e.realm.convoys){let v=e.nodes.find(U=>U.id===x);if(!v)continue;let[R,C]=this.screen(v);r.save(),r.beginPath(),r.moveTo(...this.screen(xo)),r.lineTo(R,C),r.setLineDash([6,8]),r.lineDashOffset=-e.time*13,r.lineWidth=2,r.strokeStyle="#ffde89ba",r.stroke(),r.restore(),_t(r,R,C,l*2.35,"#ffd57b14","#f4e3a8",1.2)}for(let x of e.expeditions){let v=this.screen({x:x.tx,y:x.ty});r.save(),r.beginPath(),r.moveTo(...this.screen(xo)),r.lineTo(...v),r.setLineDash([6,5]),r.lineDashOffset=-e.time*16,r.lineWidth=2.2,r.strokeStyle="#8cf6ef",r.stroke(),r.restore(),_t(r,...v,14,null,"#8cf6ef",2)}let y=e.realm.scout;if(y){let[x,,v,R]=rn[y.i];r.save(),r.beginPath(),r.moveTo(...this.screen(xo)),r.lineTo(...this.screen({x:v,y:R})),r.setLineDash([5,6]),r.lineWidth=2.2,r.strokeStyle="#96fff6",r.stroke(),r.restore()}if(t){let[x,v]=this.screen(t);r.save(),r.translate(x,v),t.kind==="site"&&l>=23&&r.scale(1,.49),_t(r,0,0,Math.max(14,Math.min(o*.45,a*.25,l*(t.kind==="site"&&t.type<=2?2.45:1.65)))+_o(s*.005)*2,"#ffd06135","#ffe6a3",2.4),r.restore()}let S=Rn((l-22)/6,0,1),M=0,E=0,T=(x,v,R,C)=>{let U=x.kind!=="site",F=!U&&[0,1,2].includes(x.type),z=U||[2,7].includes(x.type),V=U?this.p[5]:this.p[6],J=x.own?"#75e0fd":z?"#ff9b83":"#ffeba0",H=t?.id===x.id;if(l<3||l<9&&!F&&x.kind!=="raid"){(x.own||F||x.kind==="raid"||x.type===6&&!U||U&&l>4||!U&&l>6)&&_t(r,v,R,x.own?5:3.2,J,"#111a22",1),this.icons.push({o:x,x:v,y:R,w:8,h:8});return}let K=C*(U?Rn(l/32,.53,2.65):Rn(l/32,.52,Math.min(F?2.36:3.38,o*.84/C,a*.44/C))),se=U?_o(s*.003+x.id)*2:0;if(v<-.6*K||v>o+.6*K||R<a*-.001-K*.2||R>a+K)return;R+=K*.17,r.save(),r.translate(v,R-K*.105),r.scale(1,.34);let de=r.createRadialGradient(0,0,0,0,0,K*.54);if(de.addColorStop(0,"#1c130ada"),de.addColorStop(1,"#15100600"),_t(r,0,0,K*.54,de),(z||x.own)&&_t(r,0,0,K*.38,null,J,2),r.restore(),x.refill&&(r.globalAlpha=.52),!U&&$c(r,this.assets,x,e.time,v,R,K,l,(H?this.displayAngle:0)+(l-28)*.003,S,x.own||e.realm.convoys.includes(x.id)?$t[e.f][8]:null,e.realm.age)&&(M++,r.globalAlpha*=1-S),U&&l>=9&&ug(r,x,e.time,v,R,K,e.heroes.some(Xe=>Xe.mode==="fight"&&Xe.idTo===x.id))?E++:r.globalAlpha>0&&Eg(r,V,x.type>=9?[6,5,3,5,8][x.type-9]:x.type,v,R+se,K,K),r.globalAlpha=1,F||l>15||H||x.own||x.kind==="raid"){let Xe=(e.realm.convoys.includes(x.id)?"\u91C7\u9091 \xB7 ":"")+(x.own?"\u25C6 ":"")+Ca(x)+(x.type===0&&!U?"  Lv."+e.lv[0]:x.kind==="site"&&x.type===1?"":"  "+x.lv);r.font="bold 12px system-ui";let Je=r.measureText(Xe).width+14;r.fillStyle=x.own?"#0c3455eb":z?"#451b1bea":"#222317d6",r.beginPath(),r.roundRect(v-Je/2,R-5,Je,20,5),r.fill(),Zi(r,Xe,v,R+9,12,x.own?"#adf0ff":z?"#ffd3b4":"#fff1c6",0)}this.icons.push({o:x,x:v,y:R-K*.42,w:K*.49,h:K*.63}),!x.own&&x.hp<x.max&&(r.fillStyle="#280c11",r.fillRect(v-28,R-K-4,56,6),r.fillStyle="#fa5644",r.fillRect(v-27,R-K-3,54*x.hp/x.max,4))};_.sort((x,v)=>x.y-v.y);for(let x of _){let[v,R]=this.screen(x);T(x,v,R,x.kind==="site"?[158,160,143,97,96,98,110,106,91,92,99,105,96,112][x.type]:x.kind==="raid"?112:80)}this.el.dataset.siteLod=M?S===1?"3D":"blend":"2D",this.el.dataset.models=M,this.el.dataset.enemies=E;let I={},D={};for(let x of e.heroes)if(x.mode!=="home"&&g(x)){let v=this.screen(x),R=x.idTo||x.i+1e5,C=I[R]??=0;I[R]++;let U=!1,F=x.mode==="fight",z=pr(e,x),V=z?this.screen(z):v,J=C%2===0?-1:1,H=F?V[0]+J*(87+Math.floor(C/2)*68)*m:v[0]+(U?Math.min(o*.38,79*m+Math.max(0,l-48)*1.12):0),K=F?V[1]+(44+Math.floor((C+1)/2)*25)*m:v[1]+(U?71*m+Math.max(0,l-48)*.7:0);D[x.i]=[H,K];let se=m*(x.i===i?.71:.65),de=x.mode==="move"?_o(e.time*15)*3:0;if(x.mode==="fight"){let Xe=pr(e,x);if(Xe){let[Je,Ze]=this.screen(Xe);r.beginPath(),r.moveTo(H,K-12),r.lineTo(Je,Ze-20),r.strokeStyle="#ffdd8a",r.lineWidth=1.1,r.stroke();let Z=(e.time*2+x.i*.47)%1;_t(r,H+(Je-H)*Z,K-17+(Ze-K)*Z,4,"#ffeaba"),_t(r,Je,Ze-19,16*Z,null,"#ffb74d",2)}}let Ue=(U?116:128)*se;if(r.save(),r.translate(H,K),r.scale(1,.34),_t(r,0,0,33*se,"#0c182b83",x.i===i?"#8ce9ff":"#76bfff",2.2),x.spellAt!==void 0&&e.time-x.spellAt<2.24&&_t(r,0,0,54*se,$t[x.i][8]+"66",$t[x.i][8],3),r.restore(),l>=10){let Xe=this.p[7+un(e.f/5)],Je=V[0]<H,Ze=U?-.38:x.mode==="move"||F?(Je?-1:1)*(.51+Math.min(.5,Math.abs((z?.x??x.x)-x.x)*.12)):.19;if(!U)for(let Z of[-1,1])mr(r,Xe,e.f,x.job,H+39*Z*se,K+de-5,36*se,Je);cg(r,this.assets,x,e.time,H,K,Ue,Ze)||mr(r,Xe,e.f,x.job,H,K-de,61*se,Je)}Zi(r,$t[x.i][0]+(x.deputy!=null?" \xB7 "+$t[x.deputy][0]:"")+(U?" \xB7 \u5F85\u547D":" "+Math.ceil(x.n)),H,K+20,12,"#dfffff"),this.icons.push({o:x,x:H,y:K-Ue*.35,w:Ue*.29,h:Ue*.51})}if(this.el.dataset.heroes=Object.keys(D).length,y){let[x,v]=this.screen(go(e));_t(r,x,v,10,"#0e454e","#aefff1",2),Zi(r,"\u2727",x,v+5,14,"#deffeb",0),Zi(r,y.end<=e.time?"\u8C03\u67E5\u5B8C\u6210":"\u65A5\u5019",x,v-14,12,"#dcfff8")}for(let x of e.expeditions){let[v,R]=this.screen(x);_t(r,v,R,17,"#0e3148","#98faff",2),mr(r,this.p[7+un(e.f/5)],e.f,1,v,R+9+2*_o(s*.011),49,x.tx<480),Zi(r,"\u63A2\u7D22\u5175",v,R+31,12,"#cbffff")}this.fx=this.fx.filter(x=>s-x.t<1950);for(let x of this.fx){let[v,R]=D[x.hero]??this.screen(x),C=Rn((s-x.t)/1950,0,1);r.globalAlpha=Rn((1-C)*3,0,1),_t(r,v,R,C*93,null,x.col,2*(1-C)),Zi(r,x.text,v,R-(x.hero===null?46:88*m)-36*C,15,x.col),r.globalAlpha=1}this.overview(this.m,e,260,!0)}groundCover(e,t,i,s,r,o){let a=this.c;a.save(),a.globalAlpha=.72*Rn((r-43)/40,0,1),a.lineCap="round";for(let c=un(e);c<i;c++)for(let l=un(t);l<s;l++){let h=wg(Math.imul(c,94135)^Math.imul(l,161729)),u=wh(c+.5,l+.5),d=(c+h()-e)*r,f=(l+h()-t)*r;if(u===6){a.beginPath(),a.strokeStyle="#c0fffb70",a.lineWidth=.014*r;let g=.048*r*_o(o*1.65+l*7+c);a.moveTo(d-.107*r+g,f),a.quadraticCurveTo(d,f-.026*r,d+.107*r+g,f),a.stroke()}else if(u<2&&h()>.42){a.strokeStyle=h()<.5?"#43572567":"#eaf79970",a.lineWidth=r*.013;let g=.015*r*_o(o*1.8+c*1.2);a.beginPath();for(let _=-1;_<=1;_++)a.moveTo(d,f),a.lineTo(d+r*.043*_+g,f-r*(.062-.021*Math.abs(_)));if(a.stroke(),h()<.22)for(let _=0;_<4;_++)_t(a,d+(h()-.5)*.216*r,f-h()*.13*r,r*.015,_%2?"#ffffc8":"#e7cb53")}}a.restore()}mist(e){if(this.oldFog===e.fog&&this.oldSeen===e.seen)return this.cloud;if(this.oldSeen=e.seen,this.oldFog=e.fog,!this.cloud){this.cloud=Th(512),this.cover=Th(512);let r=this.cover.getContext("2d"),o=r.createImageData(512,512);for(let a=0;a<512*512;a++){let c=a%512,l=a>>9,h=16+28*wi(c/15,l/15)+17*wi(c/3,l/3)+15*wi(c/55,l/55);o.data.set([h*.62,h*.91,h*1.17,255],4*a)}this.tex=o}let t=this.cloud.getContext("2d"),i=this.cover.getContext("2d"),s=this.tex;for(let r=0;r<262144;r++)s.data[r*4+3]=e.fog[r>>5]&1<<(r&31)?0:255;return i.putImageData(s,0,0),t.clearRect(0,0,512,512),t.drawImage(this.cover,0,0),t.save(),t.filter="blur(0.7px)",t.globalAlpha=.52,t.drawImage(this.cover,0,0),t.restore(),this.cloud}overview(e,t,i,s=!1){e.drawImage(this.base,0,0,i,i);let r=i/Cn;if(!s)for(let[a,c,l]of Ag)Zi(e,a,c*r,l*r,Math.max(10,i/43));e.drawImage(this.mist(t),0,0,i,i);for(let a of t.expeditions)_t(e,r*a.x,r*a.y,4,"#8efff6","#214868");for(let a of t.nodes)Ut(t,a)&&(a.kind==="site"&&a.type===2&&!s&&_t(e,r*a.x,r*a.y,2.5,"#ee7659","#512e20"),(a.own||a.kind==="raid")&&_t(e,r*a.x,r*a.y,4,a.own?"#5adfff":"#ff4a33","#102032"));for(let a of t.heroes)a.mode!=="home"&&_t(e,r*a.x,r*a.y,3,"#fff","#104077");if(t.realm.scout){let a=go(t);_t(e,r*a.x,r*a.y,4,"#80ffe1","#102032")}s||rn.forEach(([a,,c,l],h)=>{if(!Ut(t,{x:c,y:l}))return;let u=t.realm.surveyed.includes(h);_t(e,r*c,r*l,5,u?"#65cdb4":"#f1daab","#413212",2),Zi(e,a,r*c,r*l+19,13,u?"#c3fff4":"#fff3cf")});for(let a of[xo,x1])Ut(t,a)&&_t(e,r*a.x,r*a.y,s?4:6,a===xo?"#43cfff":"#ffd041","#181b20",2);let o=this.world(0,0);e.lineWidth=2,e.strokeStyle="#fffcde",e.strokeRect(o.x*r,o.y*r,this.w*r/this.cam.z,this.h*r/this.cam.z)}};function xf(n,e,t,i){let s=!!document.querySelector('meta[name="bell-arena"]'),r=(C,U)=>'<button id="'+C+'">'+U+"</button>";if(i==null){n("arena","\u53CC\u5CAD\u4F1A\u6218",'<div class="realmHead"><h3>'+(s?"\u5C40\u57DF\u7F51 \xB7 \u5171\u4EAB\u6218\u573A":"\u5355\u4EBA\u6F14\u7EC3 \xB7 \u7535\u8111\u76DF\u53CB")+'</h3><p>\u4E24\u76DF\u4E89\u593A\u4E09\u5EA7\u5723\u575B\u3002\u540C\u4E00\u5723\u575B\u5185\u4EBA\u6570\u5360\u4F18\u5373\u53EF\u5360\u9886\uFF0C\u6BCF\u5EA7\u6BCF\u79D2\u79EF 1 \u5206\u3002\u5148\u5F97 120 \u5206\u83B7\u80DC\uFF0C\u4E94\u5206\u949F\u540E\u6309\u79EF\u5206\u7ED3\u7B97\u3002</p><p>\u672C\u573A\u7EDF\u4E00\u5175\u529B\uFF0C\u72EC\u7ACB\u4E8E\u8FDC\u5F81\u5B58\u6863\u3002</p></div><div class="row spread">'+r("blueTeam","\u52A0\u5165\u84DD\u6E7E\u76DF")+r("redTeam","\u52A0\u5165\u8D64\u5CAD\u76DF")+"</div>","bag");for(let[C,U]of["blueTeam","redTeam"].entries())document.getElementById(U).onclick=()=>xf(n,e,t,C);return}let o=C=>document.getElementById(C);n("arena","\u53CC\u5CAD\u4F1A\u6218 \xB7 "+Ya[i],'<div class="spread"><b id="contest">\u6B63\u5728\u96C6\u7ED3\u2026</b><small id="remaining"></small></div><canvas width="1000" height="600" id="front"></canvas><div class="flex wrap">'+r("plant","\u7ACB\u65D7")+r("base","\u64A4\u56DE\u8981\u585E")+r("scale","\u8FD1\u770B")+'</div><p id="notice"></p><small>\u70B9\u5730\u56FE\u6539\u9053\uFF0C\u63A5\u654C\u81EA\u52A8\u6218\u6597\u3002\u519B\u65D7\u6BCF\u79D2\u56DE\u590D 5 \u5175\uFF0C\u654C\u519B\u9760\u8FD1\u53EF\u6467\u6BC1\u3002\u6012\u6C14\u6EE1\u65F6\u53D1\u52A8\u7A81\u51FB\u3002</small>'+(s?'<div id="talk"></div><div class="flex"><input id="phrase" maxlength="60" placeholder="\u76DF\u5185\u6D88\u606F">'+r("say","\u53D1\u9001")+"</div>":'<p class="gold">\u6F14\u7EC3 \xB7 \u53CC\u65B9\u7531\u7535\u8111\u8865\u5145\u5175\u529B</p>'),"bag");let a=o("front"),c=a.getContext("2d"),l=!1,h,u,d,f,g=[0,0],_=1,m=[],p=!1,y="",S=!1;if(!s){d=Oh(),f=Za(d,i);for(let C=0;C<6;C++)Za(d,C%2,!0)}let M=C=>{m.length<8&&m.push(C)};o("plant").onclick=()=>M({flag:!0}),o("base").onclick=()=>M(Ds(i)),o("scale").onclick=()=>{l=!l,o("scale").textContent=l?"\u5168\u5883":"\u8FD1\u770B"},s&&(o("say").onclick=()=>{M({chat:o("phrase").value}),o("phrase").value=""},o("phrase").onkeydown=C=>{C.stopPropagation(),C.key==="Enter"&&o("say").click()}),a.onclick=C=>{let U=a.getBoundingClientRect();M({x:g[0]+100*(C.clientX-U.left)/U.width/_,y:g[1]+60*(C.clientY-U.top)/U.height/_})};let E=C=>[(C.x-g[0])*_*10,(C.y-g[1])*_*10];function T(C,U,F){c.beginPath(),c.arc(...E(C),U*_*10,0,Math.PI*2),c.fillStyle=F+"45",c.fill(),c.strokeStyle=F,c.lineWidth=2,c.stroke()}function I(C,U,F,z=0,V=22){let[J,H]=E(C);c.font="bold "+V+"px sans-serif",c.textAlign="center",c.lineWidth=5,c.strokeStyle="#111d2d",c.strokeText(U,J,H+z),c.fillStyle=F,c.fillText(U,J,H+z)}function D(C,U,F){c.beginPath(),c.moveTo(...E(C)),c.lineTo(...E(U)),c.lineWidth=4,c.strokeStyle=F,c.stroke()}function x(){let C=h;u=C.army.find(F=>F.id===C.id),_=l?2:1,g=l?[u.x-25,u.y-15]:[0,0],c.fillStyle="#17293c",c.fillRect(0,0,1e3,600),c.drawImage(e.base,0,120,500,300,-g[0]*10*_,-g[1]*10*_,1e3*_,600*_),c.fillStyle="#0a1b3640",c.fillRect(0,0,1e3,600);for(let F=0;F<2;F++){let z=Ds(F);T(z,8,Ri[F]),I(z,"\u265C",Ri[F],10,58),I(z,Ya[F],Ri[F],-47)}for(let F of C.flags)T(F,9,Ri[F.team]),I(F,"\u2691",Ri[F.team],0,36);for(let[F,z]of C.posts.entries()){let V=Ri[z.owner]||"#ffebbc";T(z,8,V),I(z,["\u5317\u5883\u5723\u575B","\u5DE8\u949F\u5723\u575B","\u5357\u5883\u5723\u575B"][F],V,-84*_),I(z,"\u2726",V,10,48),I(z,Math.floor(Math.abs(z.progress)*100/15)+"%",z.progress===0?V:Ri[+(z.progress<0)],66*_)}for(let F of C.army){if(F.down)continue;let z=C.army.find(V=>V.id===F.target);z&&D(F,z,"#ffbc6b")}u.goal&&(c.setLineDash([12,6]),D(u,u.goal,"#fff0bb"),c.setLineDash([]),I(u.goal,"\u25CE","#fff0bb",10,36));let U=new Map;for(let F of[...C.army.filter(z=>z.id!==C.id),u]){if(F.down)continue;let z=Math.round(F.x/3)+","+Math.round(F.y/3),V=U.get(z)||0;U.set(z,V+1);let J=F.id===C.id,H=Ri[F.team],K=V?{x:F.x+Math.cos(V*2.4)*4,y:F.y+Math.sin(V*2.4)*4}:F,[se,de]=E(K);T(K,J?2.9:1.9,J?"#fff6bd":H),mr(c,t[7],F.team,1,se,de+18,J?72:54,F.team===1),c.fillStyle="#0a1424",c.fillRect(se-23,de+20,46,9),c.fillStyle=H,c.fillRect(se-22,de+21,44*F.hp/100,7),F.bot||I(K,J?"\u6211":"#"+F.id,J?"#fff6bd":H,-49)}o("contest").textContent="\u84DD\u6E7E "+C.scores[0]+"\u3000\u25C6\u3000\u8D64\u5CAD "+C.scores[1],o("remaining").textContent="\u7B2C "+C.round+" \u5C40 \xB7 "+Math.max(0,Math.ceil((1500-C.tick)/5))+" \u79D2",o("notice").textContent=C.end?(C.scores[0]===C.scores[1]?"\u5E73\u5C40":Ya[+(C.scores[0]<C.scores[1])]+"\u83B7\u80DC")+" \xB7 \u5373\u5C06\u91CD\u5F00":u.down?"\u6574\u7F16\u4E2D \xB7 "+Math.ceil((u.down-C.tick)/5)+" \u79D2":(s?"\u540C\u573A "+C.total+" \u4EBA\u3000":"")+"\u5175\u529B "+u.hp+"\u3000\u6012\u6C14 "+u.energy+"\u3000\u4F59\u65D7 "+u.flags,o("plant").disabled=!u.flags||!!u.down,s&&(o("talk").textContent=C.messages.map(F=>"#"+F.id+"\u3000"+F.text).join(`
`))}async function v(){if(!a.isConnected||S){clearInterval(R);return}if(!p){p=!0;try{if(s){let C=await fetch("./match",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({team:i,session:y,zoom:l,action:m.shift()}),signal:AbortSignal.timeout(4500)});if(!C.ok)throw Error();h=await C.json(),y=h.session}else f.seen=d.tick,kf(d,f,m.shift()),zf(d),h=Hf(d,f,l);a.isConnected&&x()}catch(C){S=!0,a.isConnected&&(o("notice").textContent="\u6218\u573A\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u9000\u51FA\u540E\u91CD\u65B0\u52A0\u5165"),console.error(C)}finally{p=!1}}}let R=setInterval(v,200);v()}var{home:ka,center:y1,skills:qe,roles:As,units:es,resNames:Cf,land:Va,terr:If,travel:v1,fmt:Mo,dist:Ti,limit:Ph,capacity:Ei,maxWall:wf,objName:bo,econ:Qi,reward:Fg,target:Og}=Ba,tt=n=>document.getElementById(n),Hn=tt("modal"),ji=tt("pin"),At=ASSETS;At.colors=qe.map(n=>n[8]);var ws=!1,Ha=0,Lh=0,Tf=!1,Ts=new Audio;Ts.id="voice";Ts.preload="auto";Ts.volume=.8;document.body.append(Ts);function zn(n,e,t=!1){ws&&!t||(t&&(ws=!1,ue&&(ue.muted=!1),Lh=e),Ts.pause(),Ts.src=At.web?At.audio[n][e]:"data:audio/mpeg;base64,"+At.audio[n][e],Ts.play().catch(i=>{i.name!=="AbortError"&&t&&Ae(At.lines[n].lines[e])}),tt("line")&&(tt("line").textContent="\u201C"+At.lines[n].lines[e]+"\u201D"))}var Bg="sunkenBell.realm.1",ue,Ge,Rs,Rt=0,Qe=null,rt=0,vn=0,on="welcome",Pn=!1,gr=1,Ji=!1,Rg,Ch=0,Cg=0,Ig=0,Pg=0,Es=null,Dh=!1,Ki=0,So={rally:"\u96C6\u7ED3",fight:"\u4EA4\u6218",idle:"\u9A7B\u624E",home:"\u5F85\u547D",move:"\u884C\u519B",gather:"\u91C7\u96C6"},Nh=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),kg=[[0,0,622,345,88,209],[0,622,1073,865,132,203],[0,1073,1502,1269,132,208],[0,1502,1942,1671,128,220],[1,0,675,380,143,225],[1,675,1285,966,128,229],[1,1285,1902,1549,130,220],[2,0,645,335,133,244],[2,645,1270,946,143,228],[2,1270,1902,1591,128,270]],M1=["M4 20h16M6 20V9l3 2 3-8 3 8 3-2v11M10 20v-5h4v5M3 9V5l3 2M21 9V5l-3 2","M12 2l8 5-2 12-6 3-6-3L4 7zM4 8l8 4 8-4M12 12v10M8 5l4 4 4-4","M4 19v-8l8-8 8 8v8zM9 19v-6h6v6M1 21h22M3 4l4 2M21 4l-4 2","M14 3a8 8 0 1 0 .1 0M16 17l5 5M8 11h7M11.5 7.5v7","M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16","M5 3h15v16H7a2 2 0 0 0-2 2V3m0 18h15M9 8h7m-7 4h7"],zg=['<path fill="#efb44d" d="M11 20L3 15v-4l8 4V20M13 18l7-5v-4l-7 4v5M11 13L4 8V4l7 4v5M13 11l6-5V2l-6 4v5"/><path d="M12 5V23" stroke="#ffe294" stroke-width="2"/>','<path fill="#8f5838" d="M2 14L13 3l8 5-11 13z"/><path d="M5 16L16 5M9 18L20 7" stroke="#ce8a4c" stroke-width="2"/><ellipse fill="#f3bf80" cx="7" cy="17" rx="5" ry="4"/>','<path fill="#92afc7" d="M2 17l3-9 10-5 7 11-6 6z"/><path fill="#d7e3ed" d="M5 8l10-5-3 11z"/><path fill="#60778c" d="M12 14l10 0-6 6z"/>','<path fill="#9d71e2" d="M12 1l8 8-3 10-6 4-7-10z"/><path fill="#dfbaff" d="M12 1l1 11-9 1z"/><path fill="#6a41c0" d="M13 12l7-3-9 14z"/>'];zg.push('<circle cx="12" cy="12" r="10" fill="#e7a838" stroke="#ffe598" stroke-width="2"/><path d="M12 5L17 12L12 19L7 12Z" fill="#966021"/>');var Cs=n=>'<svg class="resicon" viewBox="0 0 24 24">'+zg[n]+"</svg>",q=(n,e,t="",i=!1)=>'<button data-a="'+n+'" class="'+t+'" '+(i?"disabled":"")+">"+e+"</button>",Zt=n=>n.map((e,t)=>e?'<span class="'+(ue.res[t]<e?"danger":"")+'">'+Cs(t)+Mo(e)+"</span>":"").join(" "),Ga=(n,e=46)=>'<canvas width="144" height="144" data-head="'+n+'" style="--s:'+e+'px" class="portrait" ></canvas>',Pf=(n,e)=>'<canvas width="144" height="144" class="piece" data-unit="'+n+"-"+e+'"></canvas>';function Ef(n){for(let e of n.querySelectorAll("canvas[data-unit]")){let[t,i]=e.dataset.unit.split("-").map(Number);mr(e.getContext("2d"),Rs[7+Math.floor(t/5)],t,i,72,144,144,!1)}for(let e of n.querySelectorAll("canvas[data-head],canvas[data-full]")){let t=e.dataset.full!==void 0,i=+(t?e.dataset.full:e.dataset.head);if(i>=10){let u=e.getContext("2d"),d=qe[i][8];if(At.faces){let f=new Image;f.onload=()=>u.drawImage(f,0,0,144,144),f.src=At.web?At.faces[i-10]:"data:image/webp;base64,"+At.faces[i-10];continue}u.fillStyle="#172233",u.fillRect(0,0,144,144),u.fillStyle=d,u.font="bold 62px serif",u.textAlign="center",u.fillText(qe[i][0][0],72,96);continue}let[s,r,o,a,c,l]=kg[i],h=Rs[s];t?(e.width=o-r,e.height=h.height,e.getContext("2d").drawImage(h,r,0,o-r,h.height,0,0,e.width,e.height)):e.getContext("2d").drawImage(h,a-l/2,Math.max(0,c-l*.48),l,l,0,0,144,144)}}function Ae(n,e=3e3){clearTimeout(Rg),tt("tip").textContent=n,tt("tip").style.opacity=1,Rg=setTimeout(()=>tt("tip").style.opacity=0,e)}var Hg=(n,e,t,i)=>{Ge.effect(n,e,t),n.kind==="hero"&&qe[n.i][3]===e&&zn(n.i,2),i&&Ae(i,3800)},Wa=(n,e)=>'<div class="meter"><i style="width:'+Ph(n/e*100,0,100)+'%"></i></div>';function xt(){if(ue)try{return localStorage.setItem(Bg,JSON.stringify(ue)),Es=ue,!0}catch{return!1}}function Yt(n,e){n&&on!==n&&(tt("tip").style.opacity=0),kd(),on=n,Hn.hidden=!n,Hn.className=n==="welcome"?"welcome":"",Hn.innerHTML=e||"",Hn.scrollTop=0,Ef(Hn)}function dn(n,e,t,i="close"){Yt(n,'<section class="sheet"><header><h2>'+e+"</h2>"+q(i,"\xD7","close")+"</header>"+t+"</section>")}function Vg(n){return'<div class="art">'+(Pn?'<div id="stage"></div><div class="framing">'+q("head","\u8FD1\u770B")+q("whole","\u5168\u8EAB")+"</div>":'<canvas class="fullart" data-full="'+n+'"></canvas>')+(n<10?q("swap",Pn?"\u539F\u753B":"\u67E5\u770B 3D"):"")+"<label>"+qe[n][0]+" \xB7 "+qe[n][2]+"</label></div>"}function Gg(n){Pn&&lg(tt("stage"),n,At,on==="hero"?Ha:0,on==="hero"&&Tf)}function Wg(n){return'<div class="lineup">'+qe.slice(0,n?10:30).map((e,t)=>'<button data-a="'+(n?"select:":"hero:")+t+'" class="'+((n?Rt:rt)===t?"active":"")+'">'+Ga(t)+"<span><b>"+e[0]+(n?"":ue.heroes[t].open?" \u25C6":"")+"</b><small>"+e[1]+"</small></span></button>").join("")+"</div>"}function b1(n,e){let t=qe[n],i=ue?.heroes[n];return'<div class="profile" style="--tone:'+t[8]+'"><div><div class="sku">COMMANDER\u3000/\u3000'+String(n+1).padStart(2,"0")+"</div><h2>"+t[0]+'</h2><p class="quote">\u201C'+t[9]+"\u201D</p></div><div><h3>"+t[1]+"</h3><span>"+t[7]+'</span></div><div class="ability"><p><b class="gold">'+t[3]+"</b>\u3000"+t[4]+'</p><p><b class="ice">\u4E3B\u52A8 \xB7 18 \u79D2</b>\u3000'+t[5]+"</p></div>"+(e?"<div>"+es[n].map((s,r)=>'<div class="troop">'+Pf(n,r)+"<span>"+As[r]+'</span><b class="grow">'+s.name+"</b><small>\u653B "+s.a+"\u3000\u9632 "+s.d+"\u3000\u901F "+s.v+"</small></div>").join("")+"</div>"+q("start","\u4EE5\u6B64\u9635\u8425\u5F00\u5C40","primary"):"<div>"+(i.open?"<p>"+So[i.mode]+" \xB7 \u6218\u529F "+i.kills+" \xB7 \u5E26\u5175 "+Ei(ue,n)+"</p><small>\u6BCF\u80DC 3 \u573A\u5347\u4E00\u9636\uFF0C\u6700\u591A 10 \u9636</small>":"<p>\u62DB\u52DF\u6240\u9700</p>"+Zt(Fa(ue)))+"</div>"+q(i.open?"lead:"+n:"hire:"+n,i.open?"\u9009\u4E3A\u51FA\u5F81\u7EDF\u5E05":"\u62DB\u52DF\u7EDF\u5E05","primary")+"<small>\u9635\u8425\u52A0\u6210\u4E0E\u5175\u79CD\u7531\u5F00\u5C40\u9635\u8425\u51B3\u5B9A\u3002</small>")+"</div>"}function Ih(){tt("hud").hidden=!0,Yt("welcome",'<div class="start"><header><div><div class="sku">THE DROWNED BELL</div><h1>\u6C89\u949F\u7EAA\u5143</h1></div><p>\u8D8A\u8FC7\u957F\u5CAD\uFF0C\u91CD\u5EFA\u5BB6\u56ED\u3000\xB7\u3000\u8BA9\u5DE8\u949F\u518D\u5EA6\u9E23\u54CD</p>'+(Es?q("continue","\u7EE7\u7EED\u8FDC\u5F81","blue"):'<span class="chip">\u5355\u4EBA\u6C99\u76D8</span>')+'</header><div class="splash panel"><div class="choose"><h2>\u9009\u62E9\u9635\u8425</h2><p class="sub">\u9009\u62E9\u9996\u9886\uFF0C\u786E\u5B9A\u672C\u5C40\u7684\u5175\u79CD\u4E0E\u9635\u8425\u52A0\u6210\u3002</p>'+Wg(!0)+"</div>"+Vg(Rt)+b1(Rt,!0)+'</div><div class="foot">\u5341\u65B9\u52BF\u529B\u3000 /\u30001024 \xD7 1024 \u4E16\u754C\u3000 /\u3000\u672C\u673A\u81EA\u52A8\u5B58\u6863</div></div>'),Gg(Rt)}function yf(n){ue=wa(n),Rt=n.f,rt=ni(n,n.heroes[Rt])?n.heroes.find(e=>e.deputy===Rt).i:Rt,ws=!!n.muted,vn=0,Ji=!1,gr=1,Qe=null,Dh=n.won,Pn=!1,_r=null,on="",Yt(""),tt("hud").hidden=!1,Ge.resize(),Ge.jump(ka,window.innerWidth<650?21:32),vo(),wt(),xt()||setTimeout(()=>Ae("\u6D4F\u89C8\u5668\u9650\u5236\u4E86\u81EA\u52A8\u5B58\u6863\uFF0C\u53EF\u5728\u95EE\u53F7\u83DC\u5355\u5BFC\u51FA\u8FDB\u5EA6\u3002",5200),5800)}var za=null,Ms=null,_r=null;function Lg(){let n=ue,e='<div class="realmHead"><h3>\u8C37\u5730\u76DF\u7EA6\u3000\xB7\u3000'+(n.villages?"\u5DF2\u7ED3\u76DF "+n.villages+" \u5EA7\u6751\u5E84":"\u5C1A\u672A\u7ED3\u76DF")+"</h3><p>\u5927\u6F6E\u541E\u6CA1\u7956\u8F88\u7684\u6545\u4E61\uFF0C\u5341\u65CF\u5E26\u7740\u7184\u706D\u7684\u949F\u706B\u8D8A\u8FC7\u957F\u5CAD\u3002\u5982\u4ECA\uFF0C\u4E30\u9976\u8C37\u662F\u4F60\u4EEC\u6700\u540E\u7684\u5BB6\u56ED\u3002</p><p>\u5411\u4E1C\u6D3E\u63A2\u7D22\u5175\u62DC\u8BBF\u6E21\u9E26\u6751\u5E84\uFF0C\u5411\u897F\u5317\u5BFB\u8BBF\u6D1E\u7A9F\u3002\u593A\u4E0B\u4E24\u5EA7\u70FD\u706B\u5854\uFF0C\u91CD\u71C3\u5929\u7A79\u5DE8\u949F\u3002</p></div>";e+='<div class="spread row wrap">'+q("explore","\u6D3E\u63A2\u7D22\u5175")+q("scout","\u641C\u5BFB\u6751\u5E84")+q("altar","\u53EC\u5524\u796D\u575B")+"</div><p>\u6751\u5E84\u63F4\u52A9 \xB7 \u5355\u4EBA\u6218\u5F79\u76DF\u53CB\u3000"+(n.aidAt>n.time?Math.ceil(n.aidAt-n.time)+" \u79D2\u540E\u53EF\u7528":"\u6BCF "+nh(n)+" \u79D2\u53EF\u9009\u4E00\u6B21")+'</p><div class="minirow row">'+["\u56DB\u7C7B\u63F4\u519B\u5404 30 \u4EBA","\u4FEE\u590D 500 \u5B88\u519B\u4E0E\u62A4\u7B26","200 \u91D1\u5E01\u4E0E\u4E30\u6536\u5951"].map((t,i)=>q("aid:"+i,t,"blue",!n.villages||n.aidAt>n.time)).join("")+"</div><h3>\u884C\u56CA\u3000"+Cs(3)+Mo(n.res[3])+"</h3>",e+=uo.map(([t,i,s],r)=>'<div class="spread wrap row"><div><b>'+t+" \xD7 "+n.bag[r]+"</b><p>"+i+(n.buffs[r]>n.time?"\u3000\u5269\u4F59 "+Math.ceil(n.buffs[r]-n.time)+" \u79D2":"")+'</p></div><div class="flex">'+q("purchase:"+r,Cs(3)+s+" \u5151\u6362")+q("consume:"+r,"\u4F7F\u7528","blue",!n.bag[r])+"</div></div>").join(""),e=q("arena",document.querySelector('meta[name="bell-arena"]')?"\u8054\u673A\u6218\u573A \xB7 \u4E89\u593A\u5723\u575B":"\u53CC\u5CAD\u4F1A\u6218 \xB7 \u8054\u76DF\u6F14\u7EC3","primary")+e,dn("bag","\u5BB6\u56ED\u4E0E\u76DF\u7EA6",e)}function vf(n){let e=ue,t=e.heroes[n],i=qe[n],s=eh(t),r='<div class="realmHead"><h2>'+i[0]+"\u3000"+Qc[ur(n)]+"</h2><p>"+"\u2605".repeat(t.star)+"\u3000\u4E13\u5C5E\u5934\u50CF "+t.tokens+"\u3000\u901A\u7528\u5934\u50CF "+e.seals+"</p></div>";r+='<div class="row"><b>\u4E09\u7CFB\u5929\u8D4B\u3000\u53EF\u7528 '+ba(t)+' \u70B9</b><p>\u6BCF\u6B21\u5347\u661F\u6216\u664B\u9636\u83B7\u5F97 1 \u70B9\uFF0C\u6BCF\u7CFB\u4E0A\u9650 5 \u7EA7\u3002</p><div class="flex wrap">'+th.map((o,a)=>q("talent:"+n+"-"+a,o+"\u3000"+t.points[a]+"/5 \uFF0B","blue",!ba(t)||t.points[a]>=5)).join("")+"</div></div>",r+=Yd(t,i).map(([o,a],c)=>'<div class="row"><b class="'+(c<t.star?"gold":"sub")+'">'+(c+1)+" \u661F\u3000"+o+(c<t.star?"\u3000\u2713":"\u3000\u672A\u89E3\u9501")+"</b><p>"+a+"</p></div>").join(""),r+='<p class="sub">\u6BCF\u573A\u80DC\u4ED7\u4E3B\u526F\u5C06\u5404\u5F97 1 \u679A\u4E13\u5C5E\u5934\u50CF\uFF0C\u5168\u519B\u53E6\u5F97 1 \u679A\u901A\u7528\u5934\u50CF\u548C 1 \u628A\u94DC\u94A5\u5319\u3002\u5347\u661F\u4F18\u5148\u6D88\u8017\u4E13\u5C5E\u5934\u50CF\u3002</p><div class="spread row wrap">'+q("altar","\u796D\u575B\u5F00\u7BB1")+q("promote:"+n,t.star===5?"\u5DF2\u89C9\u9192":"\u5347\u661F \xB7 "+s+" \u679A\u5934\u50CF","primary",t.star===5)+"</div>",dn("rank",i[0]+" \xB7 \u661F\u9636",r,"hero:"+n)}var Af=6,Ah=[[15,22,1],[21,52,7],[84,22,3],[61,22,5],[18,82,6],[39,22,8],[50,52,0],[79,52,9],[50,82,4],[82,82,2]];function bs(n=Af){Af=n;let e=ue,t=Na(e,n),i=e.lv[n],s=Ah.map(([,,l],h)=>{let[u,d]=Ah[e.plan[h]];return'<button style="left:'+u+"%;top:"+d+'%" data-a="district:'+h+'" class="plot '+(n===h?"selected":"")+'"><canvas width="240" height="240"></canvas><span>'+Si[h]+" Lv."+e.lv[h]+"</span></button>"}).join(""),r='<div class="spread"><h3>'+Si[n]+"</h3><em>Lv."+i+"</em></div><p>"+df[n]+"</p>";r+='<div class="upgrade">'+(i<5?Zt(xh(e,n)):"")+q("build:"+n,t||"\u5347\u7EA7","primary",!!t)+"</div>",e.work&&(r+='<div class="row"><b id="working">'+Si[e.work.j]+" \xB7 "+Math.ceil(e.work.left)+" \u79D2</b><p>"+q("assist",e.work.help?"\u5DF2\u63F4\u5EFA":e.villages?"\u8BF7\u6C42\u63F4\u5EFA \u2212"+(2+e.lv[9]*2)+" \u79D2":"\u62DC\u8BBF\u6751\u5E84\u89E3\u9501\u63F4\u5EFA","blue",e.work.help||!e.villages)+"</p></div>"),n===7&&(r+="<p>\u5B66\u8D39 "+po(e)+" \u91D1\u5E01 \xB7 \u5B66\u8BC6 "+e.realm.lore+"</p>"+q("realm:0","\u7814\u4E60\u79D1\u6280","blue")),n===8&&(r+="<p>\u4F24\u5175 "+xs(e)+" / "+ih(e)+"\u3000"+Zt(sh(e))+"</p><p>"+e.wounded.map((l,h)=>As[h]+" "+l).join(" \xB7 ")+"</p>"+q("treat","\u6CBB\u7597\u5168\u90E8","blue",!xs(e))),n===9&&(r+="<p>\u5DF2\u7ED3\u76DF "+e.villages+" \u6751 \xB7 \u63F4\u5EFA \u2212"+(2+e.lv[9]*2)+" \u79D2</p>"+q("bag","\u9886\u53D6\u63F4\u52A9","blue")),n===0&&(r+="<small>\u5E02\u653F\u5385 \xB7 \u51B3\u5B9A\u57CE\u5185\u5EFA\u7B51\u7B49\u7EA7\u4E0A\u9650</small>"),n===1&&(r+="<p>\u63A2\u7D22\u5175 "+e.scouts+" / "+hr(e)+"\u3000"+Zt(ya)+"</p>"+q("train","\u5F81\u5175")+q("reconbuy","\u62DB\u52DF\u63A2\u7D22\u5175","blue",e.scouts>=hr(e))),n===5&&(r+=q("altar","\u8FDB\u5165\u53EC\u5524\u796D\u575B","blue")),n===0&&(r+="<p>\u51FA\u5F81 "+La(e)+" \u961F \xB7 \u57FA\u7840\u5E26\u5175 "+Ei(e,Rt)+" \u4EBA</p>"+q("realm:0","\u65F6\u4EE3\u79D1\u6280","blue")),n===4&&(r+="<p>\u5B88\u519B "+Math.ceil(e.wall)+" / "+wf(e)+"</p>"+Wa(e.wall,wf(e))),[2,3,6].includes(n)&&(r+="<p>\u5168\u57CE\u6BCF\u79D2\u4EA7\u51FA</p>"+Pa(e).map((l,h)=>Cs(h)+Number(l.toFixed(2))).join("\u3000")),Yt("city",'<section class="sheet citySheet"><header><h2>\u82CD\u7A79\u57CE</h2><div>'+q("altar","\u53EC\u5524\u796D\u575B")+q("close","\u51FA\u57CE","blue")+'</div></header><div class="purse">'+Zt(e.res.map(Math.floor))+'</div><div class="districts"><div class="avenue">'+s+"</div><aside><small>"+qe[Rt][1]+"\u3000/\u3000"+qi[e.realm.age]+"</small>"+r+'<div class="rule"></div>'+q("explore","\u63A2\u7D22\u5175")+q("bag","\u5BB6\u56ED\u4E0E\u76DF\u7EA6")+q("relocate",Ms!=null?"\u70B9\u51FB\u5EFA\u7B51\u4EA4\u6362 \xB7 \u53D6\u6D88":"\u8C03\u6574\u5E03\u5C40")+q("lookcity","\u4E3B\u57CE\u5916\u89C2")+"</aside></div></section>");let o=Hn.querySelector(".avenue"),a=-1e3,c=l=>{o.isConnected&&(l-a>105&&(a=l,o.querySelectorAll("canvas").forEach((h,u)=>{let d=h.getContext("2d");if(d.clearRect(0,0,240,240),!$c(d,At,{type:Ah[u][2]},l/1e3,120,218,207,78,u===n?Math.sin(l*6e-4)*.38:0,1,null,u===6?Math.max(e.realm.age,Math.floor((e.lv[6]-1)/2)):0)){let f=Rs[6].width/3,g=Ah[u][2];d.drawImage(Rs[6],g%3*f,Math.floor(g/3)*f,f,f,0,0,240,240)}})),requestAnimationFrame(c))};requestAnimationFrame(c)}function Dg(){let n=ue,e=n.heroes.slice(10).filter(i=>i.open).length,t='<div class="realmHead"><div class="spread"><h3>\u4E07\u7075\u53EC\u5524\u3000Lv.'+n.lv[5]+"</h3><b>"+e+" / 20</b></div><p>"+Zt(n.res.map(Math.floor))+"</p></div>";t+='<div class="row spread wrap"><span>\u94DC\u94A5\u5319 '+n.keys+"\u3000\u901A\u7528\u5934\u50CF "+n.seals+"</span>"+q("chest","\u5F00\u5B9D\u7BB1 \xB7 1 \u94A5\u5319","blue",n.keys<1)+'</div><p class="sub">\u5B9D\u7BB1\u8D60\u9001 4 \u679A\u901A\u7528\u5934\u50CF\u548C\u4E00\u4EF6\u9053\u5177\u3002\u6536\u96C6 10 \u679A\u5934\u50CF\u53EF\u5728\u65B0\u4E3B\u5C06\u8BE6\u60C5\u4E2D\u53EC\u5524\u3002\u80DC\u5229\u548C\u63A2\u7D22\u6D1E\u7A9F\u53EF\u83B7\u5F97\u94A5\u5319\u3002</p>',t+='<div class="row spread wrap"><div><b>\u968F\u673A\u53EC\u5524</b><p>\u4ECE\u672A\u83B7\u5F97\u7684\u4E3B\u5C06\u4E2D\u7B49\u6982\u7387\u62BD\u53D6\uFF0C\u5FC5\u5F97\u65B0\u4E3B\u5C06\u3002</p>'+Zt(ho(n,!0))+"</div>"+q("summon:-1",e===20?"\u5DF2\u96C6\u9F50":"\u53EC\u5524\u4E00\u6B21","primary",e===20)+"</div>",t+='<div class="row spread wrap"><span>\u6307\u5B9A\u53EC\u5524\u3000'+Zt(ho(n,!1))+"</span>"+q("district:5","\u5347\u7EA7\u796D\u575B")+'</div><div class="altarGrid">';for(let[i,s]of qe.slice(10).entries()){let r=i+10;t+='<div class="summonCard" style="--tint:'+s[8]+'">'+q("hero:"+r,Ga(r,53)+"<span><b>"+s[0]+"</b><small>"+s[1]+"</small></span>")+"<h3>"+s[3]+"</h3><p>"+s[5]+"</p>"+q(n.heroes[r].open?"hero:"+r:"summon:"+r,n.heroes[r].open?"\u5DF2\u83B7\u5F97 \xB7 \u517B\u6210":"\u6307\u5B9A\u53EC\u5524",n.heroes[r].open?"":"blue")+"</div>"}dn("altar","\u53EC\u5524\u796D\u575B",t+"</div>")}function Lf(){let n=ue,e='<div class="realmHead"><h3>\u63A2\u7D22\u5175\u3000'+(n.scouts-n.expeditions.length)+" / "+n.scouts+" \u7A7A\u95F2</h3><p>\u5DF2\u63A2\u7D22 "+Mo(n.seen*4)+" \u683C\u3000\xB7\u3000\u89C6\u91CE\u534A\u5F84 "+xa(n)+" \u683C</p></div>";e+='<p class="row">\u70B9\u8FF7\u96FE\u6D3E\u9063\uFF0C\u6216\u4ECE\u4E3B\u57CE\u5411\u516B\u65B9\u63A2\u7D22\u3002\u6CBF\u9014\u8FF7\u96FE\u6C38\u4E45\u6E05\u9664\uFF0C\u62B5\u8FBE\u540E\u63A2\u7D22\u5175\u81EA\u52A8\u5F52\u961F\u3002\u5347\u7EA7\u8BAE\u4E8B\u5385\u6269\u5927\u89C6\u91CE\uFF0C\u5347\u7EA7\u5175\u8425\u53EF\u589E\u52DF\u63A2\u7D22\u5175\u3002</p><div class="compass">';for(let[t,i]of["\u897F\u5317","\u5317","\u4E1C\u5317","\u897F","\u4E3B\u57CE","\u4E1C","\u897F\u5357","\u5357","\u4E1C\u5357"].entries())e+=q(t===4?"returnCity":"direction:"+t,i,t===4?"":"blue");e+='</div><div class="row spread wrap">'+q("centerScout","\u5411\u5DE8\u949F\u65B9\u5411\u63A2\u7D22")+q("district:1","\u5175\u8425 \xB7 \u62DB\u52DF")+"</div>",n.expeditions.forEach((t,i)=>e+='<div class="row spread">\u76EE\u6807 '+t.tx+", "+t.ty+" \xB7 "+Math.ceil(t.end-n.time)+" \u79D2"+q("followScout:"+i,"\u8FFD\u8E2A")+"</div>"),dn("explore","\u8FF7\u96FE\u63A2\u7D22",e)}function Mf(n){let e=Hd(ue,n);if(e)return Ae(e);Yt(""),Qe=null,wt(),xt(),Ge.jump(n,window.innerWidth<650?16:24),Ae("\u63A2\u7D22\u5175\u5DF2\u51FA\u53D1\uFF0C\u6CBF\u9014\u63ED\u5F00\u8FF7\u96FE\u3002"+(Ji?"\u70B9 \u25B6 \u7EE7\u7EED\u3002":""))}function Ng(){let n=ue,e='<div class="spread wrap"><div>'+Zt(n.res.map(Math.floor))+"</div>"+q("district:1","\u5175\u8425\u5EFA\u8BBE")+'</div><div class="row spread wrap"><b>\u63A2\u7D22\u5175 '+n.scouts+" / "+hr(n)+"</b>"+Zt(ya)+q("reconbuy","\u62DB\u52DF\u63A2\u7D22\u5175","blue",n.scouts>=hr(n))+"</div>";e+='<p class="gold">'+qe[n.f][1]+"\u3000\xB7\u3000"+qe[n.f][7]+'</p><p class="sub">\u91CD\u536B\u514B\u7A81\u9A91\uFF0C\u7A81\u9A91\u514B\u5C04\u624B\uFF0C\u5C04\u624B\u514B\u91CD\u536B\u3002\u514B\u5236\u4F24\u5BB3 +35%\uFF0C\u88AB\u514B\u5236\u4F24\u5BB3 \u221218%\u3002</p>',es[n.f].forEach((t,i)=>{e+='<div class="row"><div class="spread">'+Pf(Rt,i)+'<div class="grow"><h3>'+t.name+"\u3000<small>"+As[i]+"</small></h3><p>\u653B\u51FB "+t.a+" \xB7 \u9632\u5FA1 "+t.d+" \xB7 \u901F\u5EA6 "+t.v+"\u3000<em>"+_h[t.trait]+"</em></p></div><b>\u9884\u5907 "+n.troops[i]+'</b></div><div class="spread">'+Zt(vh(n,i))+q("buy:"+i,"\u5F81\u52DF 50 \u4EBA","blue")+"</div></div>"}),e+='<p class="sub">\u56DE\u57CE\u540E\u5E78\u5B58\u58EB\u5175\u4F1A\u5F52\u961F\u3002\u518D\u6B21\u51FA\u5F81\u65F6\uFF0C\u7CFB\u7EDF\u81EA\u52A8\u8865\u5230\u5F53\u524D\u5E26\u5175\u4E0A\u9650\u3002</p>',dn("train","\u5F81\u5175\u6240",e)}function S1(){dn("heroes","\u7EDF\u5E05\u6BBF\u5802",'<div class="spread row"><b>\u7EDF\u5E05 '+ue.heroes.filter(n=>n.open).length+" / 30</b>"+q("altar","\u53EC\u5524\u796D\u575B \xB7 20 \u4F4D\u65B0\u5C06","primary")+"</div>"+Wg(!1)+'<div class="rule"></div><p>\u25C6 \u5DF2\u62DB\u52DF\u3000\xB7\u3000\u70B9\u9009\u7EDF\u5E05\u67E5\u770B 3D \u6A21\u578B\u4E0E\u6280\u80FD</p><p class="sub">\u6218\u5229\u54C1\u548C\u8F89\u6676\u796D\u575B\u53EF\u63D0\u4F9B\u62DB\u52DF\u8D44\u6E90\u3002\u5DF2\u62DB\u52DF\u7684\u5404\u65CF\u7EDF\u5E05\u90FD\u7387\u9886\u672C\u9635\u8425\u5175\u79CD\u3002</p>')}function yo(n){Ki=n;let e=ue.heroes[n],t=e.drill||0,i=qe[n],s=yh(e),r=["\u767B\u573A","\u884C\u519B","\u65BD\u6CD5","\u664B\u5347"].map((h,u)=>q("line:"+u,h)).join(""),o=["\u5F85\u673A","\u884C\u519B","\u653B\u51FB",ph[n]].map((h,u)=>q("anim:"+u,h,Pn&&Ha===u?"chosen":"")).join(""),a='<div class="growinfo"><div class="spread"><b>\u5386\u6218 '+e.rank+" \u9636</b><small>\u6218\u529F "+e.kills+"\u3000\xB7\u3000\u5E26\u5175 "+Ei(ue,n)+"</small></div>"+Wa(e.rank===10?3:e.kills%3,3)+'<p class="sub">\u6BCF\u80DC 3 \u573A\u5347\u4E00\u9636\uFF0C\u5E26\u5175\u589E\u52A0 5 \u4EBA\u3002\u6700\u9AD8\u5341\u9636\u3002</p></div>';a+='<div class="growinfo"><div class="spread"><b>\u8BAD\u7EC3 '+t+" / 5</b>"+q("drill:"+n,t===5?"\u5DF2\u6EE1\u7EA7":"\u5F3A\u5316\u8BAD\u7EC3","blue",t===5)+"</div><p>\u4F24\u5BB3 +"+6*t+"%\u3000\u51CF\u4F24 "+t*2.5+"%\u3000\u79FB\u901F +"+4.5*t+'%</p><p class="sub">\u6BCF\u7EA7\u589E\u52A0 6% \u4F24\u5BB3\u30012.5% \u51CF\u4F24\u548C 4.5% \u79FB\u901F\u3002</p>'+(t===5?"":Zt(s))+"</div>";let c=e.open?a+'<div class="spread wrap">'+q("rank:"+n,Qc[ur(n)]+" \xB7 "+e.star+" \u661F \xB7 \u5347\u661F\u4E0E\u5929\u8D4B","blue")+q("lead:"+n,ni(ue,e)?"\u6B63\u5728\u62C5\u4EFB\u526F\u5C06":"\u9009\u4E3A\u51FA\u5F81\u7EDF\u5E05","primary",ni(ue,e))+"</div>":n>=10?'<div class="growinfo">\u6307\u5B9A\u53EC\u5524\u3000'+Zt(ho(ue,!1))+"</div>"+q("summon:"+n,"\u6307\u5B9A\u53EC\u5524","primary")+q("unlock:"+n,"\u5934\u50CF\u53EC\u5524 \xB7 "+ue.seals+" / 10","blue",ue.seals<10):'<div class="growinfo">\u62DB\u52DF\u6240\u9700\u3000'+Zt(Fa(ue))+"</div>"+q("hire:"+n,"\u62DB\u52DF\u7EDF\u5E05","primary"),l='<div class="training"><div class="display">'+Vg(n).replace('class="fullart"','class="fullart" data-a="enlarge" title="\u67E5\u770B\u6574\u5F20\u539F\u56FE"')+'<div class="previewbar">'+(n<10?q("painting","\u7ACB\u7ED8",Pn?"":"chosen"):"")+o+'</div></div><div class="dossier" style="--tone:'+i[8]+'"><div class="spread"><h2>'+i[0]+'</h2><span class="chip">'+i[1]+'</span></div><div class="voicebar"><b>\u8BED\u97F3</b>'+r+'</div><p class="quote" id="line">\u201C'+At.lines[n].lines[Lh]+'\u201D</p><div class="growinfo"><h3>'+i[3]+"</h3><p>"+(e.star<2?"\u4E8C\u661F\u89E3\u9501":"\u88AB\u52A8")+"\u3000"+i[4]+"</p><p>\u4E3B\u52A8\u3000"+i[5]+" \u51B7\u5374 18 \u79D2\u3002</p></div>"+c+"<small>\u62D6\u52A8\u65CB\u8F6C\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\u3002\u70B9\u300C\u8FD1\u770B\u300D\u67E5\u770B\u88C5\u5907\u3002</small></div></div>";Yt("hero",'<section class="sheet trainingSheet"><header><h2>\u7EDF\u5E05\u517B\u6210</h2><div class="flex">'+q("prev","\u2039")+q("next","\u203A")+(n>=10?q("altar","\u796D\u575B"):"")+q("heroes","\u540D\u518C")+q("close","\xD7","close")+"</div></header>"+l+"</section>"),Gg(n)}function w1(){dn("atlas","\u5927\u9646\u5168\u5883",'<canvas id="bigmap" width="720" height="720"></canvas><div class="spread wrap"><small>\u70B9\u5730\u56FE\u8DF3\u8F6C\u3000\xB7\u3000\u84DD\u4E3A\u6211\u65B9\uFF0C\u7EA2\u4E3A\u654C\u57CE\uFF0C\u91D1\u4E3A\u5DE8\u949F</small>'+q("objective","\u5929\u7A79\u5DE8\u949F","primary")+"</div>"),Ge.overview(tt("bigmap").getContext("2d"),ue,720),tt("bigmap").onclick=n=>Yg(n,tt("bigmap"))}function T1(){let n=ue.heroes[rt];dn("scout","\u641C\u5BFB\u76EE\u6807","<p>\u4EC5\u641C\u5BFB\u5DF2\u63A2\u7D22\u8303\u56F4\u5185\u7684\u76EE\u6807\u3002"+q("explore","\u6D3E\u63A2\u7D22\u5175","blue")+'</p><div class="rule"></div><p>\u91CE\u654C\u7B49\u7EA7</p><div class="minirow row">'+Array.from({length:9},(e,t)=>q("find:m"+t,t?"Lv."+t:"\u4E0D\u9650")).join("")+'</div><p>\u8D44\u6E90\u4E0E\u636E\u70B9</p><div class="minirow row">'+[3,4,5,8,10,11,12,13,6,7,2,1].map(e=>q("find:s"+e,gh[e])).join("")+'</div><p>\u8DC3\u8FC1\u81F3\u5730\u533A</p><div class="minirow row">'+mh.map((e,t)=>q("region:"+t,e)).join("")+'</div><p class="sub">\u5750\u6807 '+Math.round(n.x)+" , "+Math.round(n.y)+"\u3000\u3000\u91CE\u654C\u6BCF 24 \u79D2\u6309\u533A\u57DF\u8865\u5145\u3002\u8D44\u6E90\u70B9\u91C7\u7A7A\u540E 105 \u79D2\u6062\u590D\u3002</p>")}function Rf(n){let e=ue.heroes[rt],t=1/0,i=null;for(let s of ue.nodes){if(!Ut(ue,s)||s.own||s.refill||!(n[0]==="m"?s.kind==="mob"&&(+n[1]==0||+n[1]===s.lv):s.kind==="site"&&s.type===+n.slice(1)))continue;let r=Ti(s,e);r<t&&(t=r,i=s)}i?Ss(i):(Lf(),Ae("\u5DF2\u63A2\u7D22\u8303\u56F4\u5185\u6CA1\u6709\u76EE\u6807\uFF0C\u8BF7\u6D3E\u63A2\u7D22\u5175\u5F00\u8DEF"))}function bf(){dn("help","\u8FDC\u5F81\u624B\u518C",'<div class="bodycopy"><h3>\u7B2C\u4E00\u4ED7</h3><p>\u70B9\u51FB\u8FF7\u96FE\u6D3E\u63A2\u7D22\u5175\uFF0C\u6216\u70B9\u5DE6\u4FA7\u63A2\u7D22\u5175\u9009\u62E9\u65B9\u5411\u3002\u70B9\u300C\u641C\u5BFB\u300D\u627E\u5DF2\u53D1\u73B0\u7684 1 \u7EA7\u91CE\u654C\uFF0C\u9009\u62E9\u7EDF\u5E05\u548C\u5175\u79CD\u51FA\u5F81\u3002\u4EA4\u6218\u65F6\u70B9\u53F3\u8FB9\u53D1\u4EAE\u7684\u6280\u80FD\u952E\u3002\u70B9\u53F3\u4FA7\u961F\u4F0D\uFF0C\u9009\u300C\u81EA\u7531\u6539\u9053\u300D\u518D\u70B9\u5730\u56FE\uFF0C\u6216\u7528\u53F3\u952E\u4E0B\u4EE4\u3002\u4E24\u961F\u4ECE\u4E0D\u540C\u65B9\u5411\u5305\u56F4\u540C\u4E00\u76EE\u6807\uFF0C\u5939\u89D2\u5927\u4E8E\u7EA6 105\xB0 \u65F6\u666E\u653B\u63D0\u9AD8 25%\u3002\u6218\u5229\u54C1\u76F4\u63A5\u5165\u5E93\uFF0C\u6218\u62A5\u53EF\u67E5\u660E\u7EC6\u3002</p><h3>\u53D1\u5C55</h3><p>\u653B\u6253\u91CE\u654C\u6216\u91C7\u96C6\u519C\u5E84\u3001\u6797\u573A\u3001\u91C7\u77F3\u573A\u548C\u8F89\u6676\u796D\u575B\u3002\u4E3B\u57CE\u5185\u5347\u7EA7\u6267\u653F\u4E2D\u5FC3\u53EF\u63D0\u9AD8\u8BAE\u4E8B\u5385\u7B49\u7EA7\u4E0A\u9650\uFF0C\u53EC\u5524\u796D\u575B\u53EF\u83B7\u5F97\u4E8C\u5341\u4F4D\u65B0\u4E3B\u5C06\u3002\u62DC\u8BBF\u6751\u5E84\u540E\u53EF\u8BF7\u6C42\u63F4\u5EFA\u3002\u5B66\u9662\u7814\u4E60\u79D1\u6280\uFF0C\u533B\u9662\u6CBB\u7597\u4F24\u5175\u3002\u5347\u7EA7\u8BAE\u4E8B\u5385\u589E\u52A0\u5E26\u5175\u4E0A\u9650\u4E0E\u51FA\u5F81\u961F\u5217\uFF0C\u5175\u8425\u63D0\u9AD8\u653B\u9632\u3002\u653B\u57CE\u8F66\u5BF9\u636E\u70B9\u5F3A\u52BF\uFF0C\u91CE\u6218\u8106\u5F31\uFF0C\u8F7D\u8D27\u91CF\u6700\u9AD8\u3002\u5F81\u5175\u540E\u8981\u53EC\u56DE\u90E8\u961F\uFF0C\u91CD\u65B0\u51FA\u5F81\u624D\u4F1A\u8865\u5458\u3002\u9009\u4E2D\u91CE\u5916\u7A7A\u5730\u53EF\u5EFA\u54E8\u6240\uFF0C42 \u683C\u5185\u884C\u519B\u63D0\u901F 42%\u3002</p><h3>\u738B\u56FD\u8BAE\u4E8B\u5385</h3><p>\u5DE6\u4E0A\u300C\u738B\u56FD\u300D\u4E2D\u6D3E\u9063\u65A5\u5019\uFF0C\u8FD4\u56DE\u5730\u56FE\u7B49\u5F85\u8C03\u67E5\u3002\u9009\u62E9\u62A5\u544A\u5956\u52B1\uFF0C\u7814\u4E60\u79D1\u6280\uFF0C\u5B8C\u6210\u8FDC\u5F81\u4EFB\u52A1\u3002\u91C7\u7A7A\u4EA7\u5730\u53EF\u5EFA\u91C7\u9091\uFF0C\u6301\u7EED\u83B7\u5F97\u8D44\u6E90\u3002\u63D0\u5347\u8BAE\u4E8B\u5385\u5E76\u5360\u5854\u53EF\u63A8\u8FDB\u65F6\u4EE3\u3002</p><h3>\u8FD1\u666F\u89C2\u5BDF</h3><p>\u70B9\u51FB\u5EFA\u7B51\uFF0C\u9009\u300C\u8FD1\u770B 3D\u300D\u548C\u300C\u65CB\u8F6C\u300D\u67E5\u770B\u7EC6\u8282\uFF0C\u4E5F\u53EF\u5728\u8FD1\u666F\u5DE6\u53F3\u62D6\u52A8\u5EFA\u7B51\uFF0C\u300C\u4FEF\u77B0\u300D\u9000\u56DE\u6218\u7565\u89C6\u89D2\u3002\u8FDB\u5165\u7EDF\u5E05\u517B\u6210\u540E\u53EF\u62D6\u52A8\u65CB\u8F6C\uFF0C\u6216\u70B9\u300C\u7ACB\u7ED8\u300D\u5BF9\u6BD4\u539F\u753B\u3002</p><h3>\u53CC\u5CAD\u4F1A\u6218</h3><p>\u4ECE\u300C\u5BB6\u56ED\u4E0E\u76DF\u7EA6\u300D\u53C2\u52A0\u72EC\u7ACB\u7684\u8054\u76DF\u6218\u3002\u70B9\u5730\u56FE\u81EA\u7531\u6539\u9053\uFF0C\u5148\u5360\u5723\u575B\u518D\u7ACB\u65D7\u3002\u9635\u4EA1\u540E\u4F1A\u5728\u8981\u585E\u91CD\u6574\u3002</p><h3>\u4E89\u593A\u5DE8\u949F</h3><p>\u5148\u540E\u5360\u9886\u4E24\u5EA7\u70FD\u706B\u5854\uFF0C\u96C6\u7ED3\u591A\u652F\u961F\u4F0D\u593A\u53D6\u5730\u56FE\u4E2D\u592E\u7684\u5929\u7A79\u5DE8\u949F\u3002\u9996\u6B21\u51FA\u5F81\u540E\uFF0C\u8D64\u6F6E\u519B\u4F1A\u5B9A\u671F\u5411\u4E3B\u57CE\u8FDB\u653B\u3002\u5B88\u519B\u8017\u5C3D\u5373\u544A\u5931\u8D25\u3002\u593A\u949F\u540E\u53EF\u7EE7\u7EED\u81EA\u7531\u53D1\u5C55\u3002</p><h3>\u64CD\u4F5C</h3><p>\u62D6\u52A8\u5730\u56FE\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\u3002\u53F3\u4E0B\u89D2\u5C0F\u5730\u56FE\u70B9\u6309\u8DF3\u8F6C\uFF0C\u2302 \u56DE\u5230\u4E3B\u57CE\u3002\u7A7A\u683C\u6682\u505C\uFF0CEsc \u8FD4\u56DE\u3002\u6253\u5F00\u5168\u5C4F\u83DC\u5355\u4F1A\u6682\u505C\u8FDC\u5F81\uFF0C\u57CE\u5185\u65BD\u5DE5\u548C\u72EC\u7ACB\u4F1A\u6218\u5404\u81EA\u8BA1\u65F6\u3002\u8FDB\u5EA6\u5B58\u4E8E\u672C\u6D4F\u89C8\u5668\uFF0C\u6362\u8BBE\u5907\u9700\u5BFC\u51FA\u5B58\u6863\u3002</p></div><div class="rule"></div><div class="minirow">'+q("bag","\u5BB6\u56ED\u4E0E\u76DF\u7EA6")+q("auto",ue.auto?"\u81EA\u52A8\u65BD\u6CD5 \xB7 \u5F00":"\u81EA\u52A8\u65BD\u6CD5 \xB7 \u5173","blue")+q("mute",ws?"\u8BED\u97F3 \xB7 \u5173":"\u8BED\u97F3 \xB7 \u5F00")+q("save","\u4FDD\u5B58")+q("export","\u5BFC\u51FA\u5B58\u6863")+q("import","\u5BFC\u5165\u5B58\u6863")+q("restart","\u91CD\u65B0\u9009\u9635\u8425","red")+"</div>")}var In=[],E1=n=>n.nodes.filter(e=>e.worked&&Qi(e));function Ug(n=0){let e=ue,t=e.realm,i=t.scout,s=mo(e),r='<div class="realmHead"><small>\u738B\u56FD\u7EAA\u4E8B\u3000 /\u3000'+qe[Rt][1]+'</small><div class="spread"><h2>'+qi[t.age]+"</h2><b>\u2727 \u5B66\u8BC6 "+t.lore+"</b></div><p>\u8BAE\u4E8B\u5385 "+e.lv[0]+" \u7EA7\u3000\xB7\u3000\u70FD\u706B\u5854 "+e.towers+" \u5EA7\u3000\xB7\u3000\u91C7\u9091 "+t.convoys.length+" / "+ch(e)+"</p></div>";if(r+='<div class="tabs">'+["\u65F6\u4EE3\u79D1\u6280","\u65A5\u5019\u63A2\u9669","\u91C7\u9091","\u8FDC\u5F81\u4EFB\u52A1"].map((o,a)=>q("realm:"+a,o,n===a?"chosen":"")).join("")+"</div>",!n)t.age<2&&(r+='<div class="spread wrap row"><div><p>'+ah(e)+"</p>"+Zt(oh(e))+"</div>"+q("era","\u8FDB\u5165"+qi[t.age+1],"blue")+"</div>"),r+='<div class="tree">'+["\u6C11\u751F","\u63A2\u7D22","\u519B\u5907"].map((o,a)=>{let c="<div><h3>"+o+"</h3>";for(let l=a;l<9;l+=3){let h=Ht(e,l),u=rh(e,l);c+=q("study:"+l,"<small>"+qi[Math.floor(l/3)]+"</small><b>"+dr[l][0]+"</b><span>"+dr[l][1]+"</span><em>"+(h?"\u2713 \u5DF2\u638C\u63E1":u||"\u2727 "+Sa(l)+" \xB7 "+po(e)+" \u91D1\u5E01")+"</em>",h?"known":u?"locked":"",!!u)}return c+"</div>"}).join("")+"</div><small>\u7531\u4E0A\u5F80\u4E0B\u7814\u4E60\u540C\u4E00\u5217\u3002\u65A5\u5019\u8C03\u67E5\u3001\u4EFB\u52A1\u548C\u91C7\u7A7A\u8D44\u6E90\u70B9\u53EF\u5F97\u5B66\u8BC6\uFF0C\u51FB\u8D25\u636E\u70B9\u5F97 2 \u70B9\uFF0C\u91CE\u654C\u5F97 1 \u70B9\u3002</small>";else if(n===1){if(i){let[o,a,,,c,l]=rn[i.i];i.end<=e.time?r+='<div class="report"><h3>'+o+" \xB7 \u8C03\u67E5\u62A5\u544A</h3><p>"+a+'</p><div class="flex wrap">'+q("discover:0",c+" \xB7 \u5B66\u8BC6 +"+(Ht(e,4)?8:6),"primary")+q("discover:1",l+" \xB7 \u5B66\u8BC6 +"+(Ht(e,4)?5:3),"blue")+"</div><small>\u9009\u62E9\u300C"+l+"\u300D\u8FD8\u53EF\u83B7\u5F97\u56DB\u7C7B\u9884\u5907\u5175\u5404 35 \u4EBA\u3001\u8F89\u6676 15\u3002</small></div>":r+='<div class="row"><div class="spread"><b>'+o+" \xB7 "+Math.ceil(i.end-e.time)+" \u79D2\u540E\u62B5\u8FBE</b>"+q("track","\u8FFD\u8E2A\u65A5\u5019")+"</div>"+Wa(e.time-i.start,i.end-i.start)+"<small>\u8FD4\u56DE\u5730\u56FE\u540E\u7EE7\u7EED\u8BA1\u65F6\uFF0C\u65A5\u5019\u4E0D\u5360\u884C\u519B\u961F\u5217\u3002</small></div>"}else r+='<p class="sub">'+(t.surveyed.length===7?"\u4E03\u5904\u9057\u8FF9\u90FD\u5DF2\u5B8C\u6210\u8C03\u67E5\u3002":"\u6D3E\u51FA\u72EC\u7ACB\u65A5\u5019\u3002\u62B5\u8FBE\u9057\u8FF9\u540E\uFF0C\u4ECE\u8C03\u67E5\u62A5\u544A\u4E2D\u9009\u62E9\u5B66\u8BC6\u6216\u63F4\u519B\u3002")+"</p>";r+=rn.map(([o,,a,c],l)=>{let h=t.surveyed.includes(l);return'<div class="spread row"><div><h3>'+o+"</h3><small>"+If[Va(a,c)]+"\u3000\xB7\u3000"+a+", "+c+"</small></div>"+q("survey:"+l,h?"\u5DF2\u8C03\u67E5":i?.i===l?"\u5DF2\u6D3E\u9063":"\u6D3E\u9063 \xB7 "+lh(e,l)+" \u79D2","blue",h||!!i)+"</div>"}).join("")}else if(n===2){r+='<p>\u9996\u6B21\u91C7\u7A7A\u8D44\u6E90\u70B9\u540E\u53EF\u5728\u8FD9\u91CC\u5EFA\u7ACB\u91C7\u9091\u3002\u91C7\u9091\u80FD\u6301\u7EED\u4EA7\u51FA\uFF0C\u8D44\u6E90\u6062\u590D\u540E\u4ECD\u53EF\u6D3E\u5175\u91C7\u96C6\u3002\u6BCF\u63A8\u8FDB\u4E00\u4E2A\u65F6\u4EE3\uFF0C\u91C7\u9091\u4E0A\u9650\u589E\u52A0\u4E24\u5904\u3002</p><div class="spread row"><span>\u5EFA\u8BBE\u8D39\u7528\u3000'+Zt(hh)+"</span>"+q("scout","\u641C\u5BFB\u8D44\u6E90","blue")+"</div>";let o=E1(e);o.length||(r+='<p class="row">\u5C1A\u672A\u91C7\u7A7A\u4EFB\u4F55\u8D44\u6E90\u70B9\uFF0C\u5148\u8BD5\u8BD5\u9644\u8FD1\u7684\u98CE\u8F66\u519C\u5E84\u3002</p>');for(let a of o){let c=fr(a.type),l=t.convoys.includes(a.id);r+='<div class="row spread wrap"><div><b>'+bo(a)+" \xB7 "+a.x+", "+a.y+"</b><p>"+Cf[c]+" +"+Ta(e,c)+"/\u79D2\u3000"+(l?"\u5DF2\u5EFA\u7ACB":"\u53EF\u5EFA\u8BBE")+'</p></div><div class="flex">'+q("visit:"+a.id,"\u5B9A\u4F4D")+q((l?"abandon:":"deed:")+a.id,l?"\u64A4\u9500":"\u5EFA\u91C7\u9091",l?"":"blue")+"</div></div>"}}else r+=s.map(([o,a,c,l,h,u],d)=>{let f=t.claimed.includes(d),g=c>=l;return'<div class="spread row"><div><h3>'+o+"\u3000<small>"+Math.min(c,l)+" / "+l+"</small></h3><p>"+a+"</p><small>\u2727 "+h+" \u5B66\u8BC6\u3000"+Cs(3)+" "+u+" \u8F89\u6676</small></div>"+q("claim:"+d,f?"\u5DF2\u9886\u53D6":g?"\u9886\u53D6":"\u8FDB\u884C\u4E2D","",!g||f)+"</div>"}).join("");dn("kingdom","\u738B\u56FD\u8BAE\u4E8B\u5385",r)}function Sf(n=!1){let e=ue,t=Qe,i=e.heroes.filter(o=>o.open&&!o.rest&&!ni(e,o)&&["home","idle"].includes(o.mode));if(n){In=[];let o=[...e.troops],a=i.sort((c,l)=>+(l.i===rt)-+(c.i===rt));for(let c of a){if(In.length===2)break;let l=c.mode==="idle"?c.job:[(t.role+2)%3,t.role,(t.role+1)%3].sort((h,u)=>Math.min(Ei(e,c.i),o[u])-Math.min(Ei(e,c.i),o[h]))[0];c.mode==="home"&&(o[l]-=Math.min(o[l],Ei(e,c.i))),In.push([c.i,l])}}let s="<h3>"+bo(t)+"\u3000\xB7\u3000"+As[t.role]+" "+Math.ceil(t.hp)+'</h3><p class="sub">\u4ECE\u5F85\u547D\u548C\u9A7B\u624E\u7684\u7EDF\u5E05\u4E2D\u9009\u51FA\u81F3\u5C11\u4E24\u4EBA\u3002\u5168\u5458\u62B5\u8FBE\u540E\u5171\u540C\u4EA4\u6218\uFF0C\u6BCF\u591A\u4E00\u961F\uFF0C\u96C6\u7ED3\u4E2D\u7684\u6BCF\u961F\u4F24\u5BB3\u589E\u52A0 10%\u3002</p>',r=Mh(e,t,In,!0);for(let o of i){let a=In.find(l=>l[0]===o.i),c=Array.isArray(r)&&r.find(l=>l.i===o.i);s+='<div class="row"><div class="spread"><div class="flex">'+Ga(o.i,40)+"<b>"+qe[o.i][0]+" \xB7 "+So[o.mode]+"</b>"+(c?"\u3000"+Math.ceil(c.n)+" \u4EBA":"")+"</div>"+q("join:"+o.i,a?"\u79FB\u51FA":"\u52A0\u5165",a?"":"blue")+"</div>",a&&(s+='<div class="tabs">'+es[Rt].map((l,h)=>q("assign:"+o.i+"-"+h,As[h]+((h-t.role+3)%3===2?" \u2191":"")+" "+(o.mode==="home"?e.troops[h]:l.name),h===a[1]?"chosen":"",o.mode==="idle"&&o.job!==h)).join("")+"</div>"),s+="</div>"}s+='<div class="row">'+(Array.isArray(r)?'<b class="gold">\u96C6\u7ED3 '+r.length+" \u961F\u3000\xB7\u3000"+r.reduce((o,a)=>o+Math.ceil(a.n),0)+" \u4EBA\u3000\xB7\u3000\u4F24\u5BB3 +"+10*(r.length-1)+"%</b>":'<b class="danger">'+(i.length<2?"\u8FD8\u9700\u62DB\u52DF\u7EDF\u5E05\uFF0C\u6216\u7B49\u5916\u51FA\u961F\u4F0D\u9A7B\u624E\u3001\u56DE\u57CE\u3002":r)+"</b>")+'</div><div class="spread wrap">'+q("heroes","\u62DB\u52DF\u7EDF\u5E05")+q("deploy","\u5355\u961F\u51FA\u5F81")+q("march","\u96C6\u7ED3\u51FA\u53D1","primary",!Array.isArray(r))+"</div>",dn("rally","\u96C6\u7ED3\u51FA\u5F81",s)}function A1(){if(ue.lost){Xg();return}if(ue.nodes.some(n=>n.kind==="raid")){Ss(ue.nodes.find(n=>n.kind==="raid"));return}ue.kills?ue.towers<2?Rf("s6"):Ss(ue.nodes[1]):Rf("m1")}function Xg(){let n=ue;Dh=!0,dn("end",n.lost?"\u4E3B\u57CE\u9677\u843D":"\u5DE8\u949F\u91CD\u9E23","<h3>"+qe[n.f][1]+"</h3><p>\u8FDC\u5F81 "+Nh(n.time)+"\u3000\xB7\u3000\u80DC\u5229 "+n.kills+" \u573A\u3000\xB7\u3000\u5360\u9886\u70FD\u706B\u5854 "+n.towers+' \u5EA7</p><div class="rule"></div><div class="minirow">'+q("restart","\u5F00\u542F\u65B0\u8FDC\u5F81","primary")+q("logs","\u67E5\u770B\u6218\u62A5")+(n.lost?"":q("close","\u7EE7\u7EED\u81EA\u7531\u63A2\u7D22","blue"))+"</div>")}function vo(){let n=ue,e=Pa(n),t=n.nodes.find(u=>u.kind==="raid");tt("wealth").innerHTML=n.res.map((u,d)=>"<div><b>"+Cs(d)+(u>=1e4?(u/1e4).toFixed(1)+"\u4E07":Mo(u))+"</b><small>"+Cf[d]+" +"+ +e[d].toFixed(2)+"/\u79D2</small></div>").join("");let i=tt("lord");(i.dataset.status!==n.f+"-"+n.lv.join()||!i.children.length)&&(i.innerHTML=Ga(n.f,49)+"<span><b>"+qe[n.f][1]+"</b><br><small>\u4E3B\u57CE Lv."+n.lv[0]+"\u3000\xB7\u3000\u7BA1\u7406\u57CE\u5E02</small></span>",Ef(i),i.dataset.status=n.f+"-"+n.lv.join()),tt("pause").textContent=Ji?"\u25B6":"\u2161",tt("speed").textContent=gr+"\xD7",tt("task").innerHTML=(n.lost?'<b class="danger">\u4E3B\u57CE\u5931\u5B88 \xB7 \u91CD\u65B0\u8FDC\u5F81</b>':t?'<b class="danger">\u8D64\u6F6E\u519B\u6765\u88AD\u3000\u203A</b><p>\u70B9\u6B64\u524D\u5F80\u622A\u51FB \xB7 \u5B88\u519B '+Math.ceil(n.wall)+"</p>":n.won?'<b class="gold">\u5DE8\u949F\u91CD\u9E23 \xB7 \u81EA\u7531\u63A2\u7D22</b>':'<b class="gold">\u25C6 '+(n.kills?n.towers<2?"\u593A\u53D6\u70FD\u706B\u5854\u3000"+n.towers+" / 2":"\u593A\u53D6\u5929\u7A79\u5DE8\u949F":"\u9996\u6218 \xB7 \u8BA8\u4F10\u91CE\u654C")+"\u3000\u203A</b><p>"+(n.kills?n.towers<2?"\u6BCF\u5EA7\u5854\u6BCF\u79D2\u4EA7\u51FA 0.22 \u8F89\u6676":"\u96C6\u7ED3\u591A\u961F\uFF0C\u653B\u5360\u5927\u9646\u4E2D\u5FC3":"\u70B9\u6B64\u9501\u5B9A\u9644\u8FD1\u7684 1 \u7EA7\u91CE\u654C")+"</p>")+(n.started&&!n.won&&!n.lost&&!t?"<small>\u8D64\u6F6E\u6765\u88AD\u3000"+Nh(Math.ceil(n.raidAt-n.time))+"\u3000\u5B88\u519B "+Math.ceil(n.wall)+"</small>":"");let s=tt("realm"),r=n.realm,o=r.scout,a=mo(n).filter((u,d)=>u[2]>=u[3]&&!r.claimed.includes(d)).length;s.innerHTML="<b>\u738B\u56FD \xB7 "+qi[r.age]+"\u3000\u203A</b><small>"+(o?o.end>n.time?"\u65A5\u5019 "+Math.ceil(o.end-n.time)+" \u79D2":"\u2727 \u8C03\u67E5\u62A5\u544A":a?a+" \u9879\u4EFB\u52A1\u53EF\u9886\u5956":"\u65F6\u4EE3\u79D1\u6280 \xB7 \u65A5\u5019\u63A2\u9669")+"</small>",s.dataset.a=o&&n.time>=o.end?"realm:1":a?"realm:3":"realm:0",tt("recon").innerHTML="\u63A2\u7D22\u5175\u3000"+(n.scouts-n.expeditions.length)+" / "+n.scouts+(n.expeditions.length?" \xB7 "+Math.ceil(n.expeditions[0].end-n.time)+" \u79D2":"\u3000\u203A");let c=tt("orders"),l="";for(let u of n.heroes)if(u.mode!=="home"){let d=qe[u.i],f=Og(n,u),g=u.rest?"\u4F11\u6574 "+Math.ceil(u.rest)+"s":So[u.mode]+(u.mode==="move"&&f?" "+Math.ceil(Ti(u,f)/Aa(n,u))+"s":"");Oa(n,u)&&(g="\u5939\u51FB +25%"),l+=q("follow:"+u.i,Ga(u.i,37)+"<span><b>"+d[0]+" "+(u.mode==="home"?"":Math.ceil(u.n))+"</b><small>"+g+" \u203A</small></span>",u.i===rt?"active":""),u.mode==="fight"&&(l+=q("cast:"+u.i,(u.cd>0?Math.ceil(u.cd)+"s\u3000":"\u2726 ")+d[3],u.cd>0?"":"ready",u.cd>0))}c.dataset.state!==l&&(c.innerHTML=l,c.dataset.state=l,Ef(c));let h=Ge.cam;tt("pos").textContent=(Ut(n,h)?If[Va(h.x,h.y)]:"\u8FF7\u96FE")+" "+Math.round(h.x)+","+Math.round(h.y),Qe?.id&&(!n.nodes.includes(Qe)||!Ut(n,Qe))&&(Qe=null,wt()),Qe&&ji.dataset.fog!==String(Ut(n,Qe))&&wt(),Qe&&ji.dataset.mode!==[Qe.mode,Qe.own,!!Qe.refill].join()&&wt(),tt("pinlive")&&(tt("pinlive").innerHTML=qg(Qe))}function qg(n){if(!n)return"";if(n.kind==="hero"){let e=Og(ue,n);return(n.deputy!=null?"<p>\u526F\u5C06 \xB7 "+qe[n.deputy][0]+"</p>":"")+(n.cargo?"<p>\u8F7D\u8D27 "+Cs(n.goods)+Math.round(n.cargo)+" \xB7 \u56DE\u57CE\u5165\u5E93</p>":"")+"<p>"+So[n.mode]+"\u3000"+es[Rt][n.job].name+"\u3000"+Math.ceil(n.n)+" / "+Ei(ue,n.i)+"</p>"+Wa(n.n,Ei(ue,n.i))+(e&&n.mode!=="idle"?'<p class="sub">'+bo(e)+"\u3000"+(n.mode==="fight"?"\u654C\u65B9\u5269\u4F59 "+Math.ceil(e.hp):n.mode==="gather"?"\u4F59\u91CF "+Math.ceil(e.stock):Math.ceil(Ti(n,e))+" \u683C")+"</p>":"")}return n.kind==="site"&&[11,12].includes(n.type)?"<p>"+(n.visited?"\u672C\u6B21\u8FDC\u5F81\u5DF2\u63A2\u8BBF":n.type===11?"\u7ED3\u76DF\u83B7\u5F97\u7269\u8D44\u63F4\u52A9\u4E0E\u901A\u7528\u5934\u50CF":"\u641C\u7D22\u6D1E\u7A9F\u83B7\u5F97\u94A5\u5319\u548C\u5B66\u8BC6")+"</p>":Qi(n)?"<p>"+(ue.realm.convoys.includes(n.id)?"\u91C7\u9091 \xB7 \u6301\u7EED\u751F\u4EA7\u3000":"")+(n.refill?Math.ceil(n.refill-ue.time)+" \u79D2\u540E\u6062\u590D":"\u5269\u4F59 "+Cs(fr(n.type))+Math.ceil(n.stock))+"</p>":n.own?'<p class="ice">\u5DF2\u5360\u9886'+([2,9,13].includes(n.type)?" \xB7 18 \u683C\u5185\u91C7\u96C6 +35%":"")+"</p>":n.id?"<p>\u5175\u529B "+Math.max(0,Math.ceil(n.hp))+" / "+n.max+"\u3000\xB7\u3000"+As[n.role]+"</p>"+Wa(n.hp,n.max):""}function wt(){let n=Qe;if(!n){ji.innerHTML="";return}if(ji.dataset.fog=String(Ut(ue,n)),n.kind!=="hero"&&!Ut(ue,n)){ji.dataset.mode=[n.mode,n.own,!!n.refill].join(),ji.innerHTML='<div class="spread"><h3>\u672A\u77E5\u533A\u57DF\u3000'+Math.round(n.x)+" , "+Math.round(n.y)+"</h3>"+q("unpin","\xD7","close")+'</div><p>\u6D3E\u9063\u63A2\u7D22\u5175\u6CBF\u8DEF\u5F00\u96FE\uFF0C\u53D1\u73B0\u654C\u519B\u548C\u8D44\u6E90\u70B9\u3002</p><div class="spread row">'+q("explore","\u63A2\u7D22\u7BA1\u7406")+q("dispatch","\u6D3E\u9063\u63A2\u7D22\u5175","primary")+"</div>";return}let e=ue.heroes[rt],t=n.kind==="hero",i=Va(n.x,n.y),s='<div class="spread"><h3>'+(t?qe[n.i][0]:bo(n))+(n.lv&&!n.own?"\u3000Lv."+n.lv:"")+"</h3>"+q("unpin","\xD7","close")+"</div><small>"+Math.round(n.x)+" , "+Math.round(n.y)+"\u3000 \xB7\u3000"+If[i]+"\u3000\u884C\u519B "+Math.round(100*v1[i])+'%</small><div id="pinlive">'+qg(n)+"</div>";n.kind==="site"&&(s+='<div class="lot">'+q("sitezoom","\u8FD1\u770B 3D")+q("turn","\u65CB\u8F6C")+q("sitefar","\u4FEF\u77B0")+"</div>"),t?s+='<div class="flex wrap" style="margin-top:10px">'+q("hero:"+n.i,"\u7EDF\u5E05\u517B\u6210")+q("scout","\u641C\u5BFB\u76EE\u6807","blue")+(n.mode==="home"?q("train","\u5F81\u5175"):q("redirect:"+n.i,"\u81EA\u7531\u6539\u9053","blue")+q("return:"+n.i,"\u53EC\u56DE","primary"))+"</div>":n.kind==="site"&&[11,12].includes(n.type)?s+=n.visited?q("bag","\u5BB6\u56ED\u4E0E\u76DF\u7EA6"):q("visitLand",n.type===11?"\u62DC\u8BBF\u6751\u5E84":"\u63A2\u7D22\u6D1E\u7A9F","primary"):n.id===1?s+='<div class="flex">'+q("city","\u8FDB\u5165\u57CE\u5185","primary")+q("train","\u5F81\u5175")+q("homeAll","\u5168\u519B\u53EC\u56DE")+"</div>":(n.kind==="site"&&n.type===13&&(s+="<small>\u5360\u9886\u540E\u6BCF\u79D2\u591A\u4EA7 0.25 \u8F89\u6676\uFF0C\u591A\u4E2A\u5723\u575B\u4E0D\u53E0\u52A0\u3002</small>"),n.id&&!n.own&&!Qi(n)&&(s+='<div class="sub" style="margin:8px 0">\u80DC\u5229\u6240\u5F97\u3000'+Zt(Fg(ue,n,e))+"</div>"),n.kind==="ground"&&(s+="<small>\u6D3E\u5175\u9A7B\u624E\u540E\u53EF\u7528 250 \u6728\u6750\u3001120 \u77F3\u6599\u5EFA\u8BBE\u54E8\u6240\uFF0C42 \u683C\u5185\u884C\u519B\u52A0\u901F 42%\uFF0C18 \u683C\u5185\u91C7\u96C6\u52A0\u901F 35%\u3002</small>"),s+='<div class="spread wrap" style="margin-top:9px"><div class="grow">'+qe[rt][0]+" \xB7 "+Math.round(Ti(n,e))+" \u683C</div>"+(n.kind==="ground"?q("fort","\u5EFA\u54E8\u6240"):Qi(n)&&n.worked?q("realm:2","\u91C7\u9091"):n.id&&!n.own&&!Qi(n)?q("rally","\u96C6\u7ED3"):"")+q("deploy",n.refill?"\u5C1A\u672A\u6062\u590D":Qi(n)?"\u6D3E\u5175\u91C7\u96C6":n.own||!n.id?"\u524D\u5F80\u9A7B\u624E":"\u51FA\u5F81","primary",!!n.refill)+"</div>"),ji.innerHTML=s,ji.dataset.mode=[n.mode,n.own,!!n.refill].join()}function Rh(){let n=ue,e=Qe,t=n.heroes[rt],i=es[Rt][vn];if(!e)return;let s=e.id&&!Qi(e)&&!e.own,r='<div class="spread wrap"><b class="gold">'+bo(e)+"\u3000"+(s?"\u654C\u519B "+Math.ceil(e.hp)+" \xB7 "+As[e.role]:"")+"</b><small>\u884C\u519B "+Mo(Ti(t,e))+" \u683C\u3000/\u3000\u51FA\u5F81 "+n.heroes.filter(l=>l.mode!=="home").length+" / "+La(n)+'</small></div><div class="rule"></div><div class="flex wrap">'+n.heroes.filter(l=>l.open&&!ni(n,l)).map(l=>q("commander:"+l.i,qe[l.i][0]+" \xB7 "+So[l.mode],l.i===rt?"chosen":"")).join("")+q("heroes","\uFF0B \u62DB\u52DF")+"</div>",o=t.mode==="home"?za:t.deputy;t.mode==="home"&&(r+='<div class="flex wrap row"><b>\u526F\u5C06</b>'+q("vice:-1","\u4E0D\u643A\u5E26",o==null?"chosen":"")+n.heroes.filter(l=>l!==t&&va(n,l)).map(l=>q("vice:"+l.i,qe[l.i][0],o===l.i?"chosen":"")).join("")+"</div>"),o!=null&&(r+='<p class="ice">\u526F\u5C06 '+qe[o][0]+" \xB7 "+qe[o][3]+"\u3000\u4EA4\u6218 1.6 \u79D2\u540E\u81EA\u52A8\u65BD\u6CD5\uFF0C\u51B7\u5374 18 \u79D2\u3002</p>"),r+='<div class="choices">'+es[Rt].map((l,h)=>q("unit:"+h,Pf(Rt,h)+'<span class="gold">'+As[h]+(s?h===3?e.kind==="site"?" \xB7 \u7834\u57CE":" \xB7 \u53D7\u514B":(h-e.role+3)%3===2?" \xB7 \u514B\u5236":h===e.role?"":" \xB7 \u53D7\u514B":"")+"</span><b>"+l.name+"</b><small>\u653B "+l.a+"\u3000\u9632 "+l.d+"\u3000\u901F "+l.v+"</small><small>"+_h[l.trait]+"</small><small>\u9884\u5907 "+n.troops[h]+"</small>",vn===h?"active":"",t.mode!=="home"&&t.job!==h)).join("")+"</div>";let a=t.mode==="home"?Math.min(Ei(n,rt),n.troops[vn]):t.n,c={...t,n:a,job:vn};if(r+="<p><b>"+qe[rt][0]+"\u3000\xB7\u3000"+i.name+" \xD7 "+Math.ceil(a)+"</b>\u3000"+(t.mode!=="home"?"\u56DE\u57CE\u53EF\u6362\u5175\u8865\u5458":"\u5E26\u5175\u4E0A\u9650 "+Ei(n,rt))+'</p><p class="sub">'+qe[rt][4]+"\u3000\xB7\u3000"+qe[rt][3]+"\u3000"+qe[rt][5]+"</p>",Qi(e)&&(r+='<p class="ice">\u8D1F\u91CD '+Ma(c)+" \xB7 \u88C5\u6EE1\u6216\u91C7\u7A7A\u540E\u81EA\u52A8\u56DE\u57CE\u5165\u5E93\uFF0C\u8F89\u6676\u6BCF\u9897\u91CD 5\u3002</p>"),s){let l=bh(n,c,e),h=Sh(n,c,e);r+='<div class="row"><p>\u9884\u8BA1\u6BCF\u79D2\u8F93\u51FA <em>'+l.toFixed(1)+'</em>\u3000\u6BCF\u79D2\u635F\u5175\u7EA6 <span class="danger">'+h.toFixed(1)+"</span></p><p>\u6218\u5229\u54C1\u3000"+Zt(Fg(n,e,c))+"</p><small>\u4EC5\u4F30\u7B97\u5F53\u524D\u961F\u4F0D\u9996\u79D2\u653B\u9632\uFF0C\u4EA4\u6218\u65F6\u53EF\u70B9\u6280\u80FD\uFF0C\u4E5F\u53EF\u518D\u6D3E\u90E8\u961F\u652F\u63F4\u3002</small></div>"}r+='<div class="spread wrap" style="margin-top:12px">'+q("train","\u5F81\u5175")+(s?q("rally","\u96C6\u7ED3\u51FA\u5F81","blue"):"")+q("send",t.rest?"\u4F11\u6574 "+Math.ceil(t.rest)+" \u79D2":"\u786E\u8BA4\u51FA\u5F81","primary")+"</div>",dn("deploy","\u51FA\u5F81\u7F16\u961F",r)}function Ss(n){if(n.kind!=="hero"&&!Ut(ue,n)){Lf(),Ae("\u76EE\u6807\u5728\u8FF7\u96FE\u4E2D\uFF0C\u8BF7\u6D3E\u63A2\u7D22\u5175\u5148\u884C");return}Yt(""),Qe=n,Ge.angle=0,Ge.jump(n,Ph(Ge.cam.z,window.innerWidth<650?21:30,40)),n.kind==="hero"&&(rt=n.i,vn=n.job),wt(),vo()}function Yg(n,e){let t=e.getBoundingClientRect();Yt(""),Qe=null,wt(),Ge.jump({x:(n.clientX-t.left)/t.width*1024,y:(n.clientY-t.top)/t.height*1024},Math.max(Ge.cam.z,16))}function Zg(n){if(!n||!Number.isInteger(n.f)||!es[n.f]||!Xd(n)||n.nodes?.[0]?.id!==1||n.nodes[1]?.type!==1||![4,5].includes(n.res?.length)||![3,4].includes(n.troops?.length)||!Array.isArray(n.logs))return!1;let e=!0;return JSON.stringify(n,(t,i)=>((typeof i=="string"&&/[<>&"']/.test(i)||["__proto__","constructor","prototype"].includes(t))&&(e=!1),i)),e&&ef(n)&&n.heroes.every((t,i)=>t.i===i&&es[n.f][t.job]&&Object.hasOwn(So,t.mode)&&isFinite(t.x)&&isFinite(t.y))&&n.nodes.every(t=>["site","mob","raid"].includes(t.kind)&&Number.isInteger(t.type)&&Number.isFinite(t.x)&&Number.isFinite(t.y))&&[...n.lv,...n.res,...n.troops,n.time].every(Number.isFinite)}function $i(n){let[e,t]=n.split(":"),i=+t,s=ue,r=s?.heroes[rt],o=Qe;switch(["in","out","speed","pause"].includes(e)||(_r=null),e){case"select":Rt=i,Ih(),zn(i,0);break;case"swap":Pn=!Pn,on==="hero"?yo(Ki):Ih();break;case"start":if(Es&&!confirm("\u5F00\u59CB\u65B0\u8FDC\u5F81\u5C06\u66FF\u6362\u5F53\u524D\u5B58\u6863\u3002\u786E\u5B9A\u5F00\u59CB\uFF1F"))return;yf(gf(Rt)),zn(Rt,0),Ae("\u8D8A\u8FC7\u957F\u5CAD\uFF0C\u6211\u4EEC\u7EC8\u4E8E\u6709\u4E86\u5BB6\u56ED\u3002\u5411\u4E1C\u6D3E\u63A2\u7D22\u5175\u5BFB\u627E\u76DF\u53CB\u3002",5200);break;case"continue":Es&&yf(Es);break;case"close":Yt(""),wt();break;case"bag":Lg();break;case"consume":case"purchase":case"aid":{if(e==="purchase"){if(!An(s,[0,0,0,uo[i][2]]))return Ae("\u8F89\u6676\u4E0D\u8DB3");s.bag[i]++}else{let a=e==="aid"?jd(s,i):Zd(s,i);if(a)return Ae(a);s.wall=Math.min(s.wall,wf(s))}xt(),Lg(),Ae(e==="aid"?"\u76DF\u53CB\u63F4\u52A9\u5DF2\u62B5\u8FBE":e==="purchase"?"\u5DF2\u653E\u5165\u884C\u56CA":"\u5DF2\u4F7F\u7528"+uo[i][0]);break}case"visitLand":{let a=Kd(s,o);yn(s,a),xt(),wt(),Ae(a);break}case"chest":{if(!s.keys)return;let a=Math.floor(Math.random()*5);s.keys--,s.seals+=4,s.bag[a]++,xt(),Dg(),Ae("\u83B7\u5F97 4 \u679A\u901A\u7528\u5934\u50CF\u548C"+uo[a][0]);break}case"unlock":if(s.seals<10||s.heroes[i].open)return;s.seals-=10,s.heroes[i].open=!0,xt(),$i("hero:"+i),Ae("\u5934\u50CF\u53EC\u5524\u6210\u529F \xB7 "+qe[i][0]);break;case"arena":xt(),xf(dn,Ge,Rs);break;case"talent":{let[a,c]=t.split("-").map(Number);Jd(s.heroes[a],c)&&(xt(),vf(a));break}case"rank":vf(i);break;case"promote":{let a=qd(s,s.heroes[i]);if(a)return Ae(a);xt(),vf(i),zn(i,3),Ae(qe[i][0]+" \xB7 "+s.heroes[i].star+" \u661F");break}case"relocate":Ms=Ms==null?Af:null,bs();break;case"city":Ms=null,bs(6);break;case"district":if(Ms!=null&&on==="city"){let a=s.plan;[a[Ms],a[i]]=[a[i],a[Ms]],xt()}Ms=null,bs(i);break;case"train":Ng(!0);break;case"altar":Dg();break;case"summon":{let a=Wd(s,i,An);if(typeof a=="string")return Ae(a);yn(s,"\u53EC\u5524\u6210\u529F \xB7 "+qe[a.i][0]),xt(),$i("hero:"+a.i),Ae("\u53EC\u5524\u6210\u529F \xB7 "+qe[a.i][0]);break}case"reconbuy":if(s.scouts>=hr(s))return Ae("\u5347\u7EA7\u5175\u8425\u4EE5\u63D0\u9AD8\u4E0A\u9650");if(!An(s,ya))return Ae("\u62DB\u52DF\u8D44\u6E90\u4E0D\u8DB3");s.scouts++,xt(),bs(1),Ae("\u63A2\u7D22\u5175\u5DF2\u5230\u5C97");break;case"explore":Lf();break;case"returnCity":Yt(""),$i("home");break;case"dispatch":Mf(o);break;case"direction":{let a=i%3-1,c=Math.floor(i/3)-1,l=8,h=d=>({x:ka.x+a*d,y:ka.y+c*d});for(;l<470&&Ut(s,h(l));)l+=4;let u=h(l+13);u.x=Ph(u.x,0,1023),u.y=Ph(u.y,0,1023),Mf(u);break}case"centerScout":Mf(y1);break;case"followScout":Yt(""),Qe=null,wt(),Ge.jump(s.expeditions[i],24);break;case"buy":An(s,vh(s,i))?(s.troops[i]+=50,Ae(es[Rt][i].name+" +50"),Ng(!0)):Ae("\u8D44\u6E90\u4E0D\u8DB3\uFF0C\u53EF\u91C7\u96C6\u6216\u8BA8\u4F10\u91CE\u654C");break;case"assist":Ae(pf(s)||"\u6751\u5E84\u5DE5\u5320\u5DF2\u62B5\u8FBE"),xt(),bs();break;case"treat":Qd(s,An)?(xt(),bs(8),Ae("\u4F24\u5175\u5DF2\u56DE\u5230\u9884\u5907\u961F")):Ae("\u6CBB\u7597\u8D44\u6E90\u4E0D\u8DB3");break;case"build":if(Na(s,i))return;ff(s,i)?(bs(i),Ae(Si[i]+"\u5F00\u59CB\u65BD\u5DE5")):Ae("\u8D44\u6E90\u4E0D\u8DB3\uFF0C\u5148\u91C7\u96C6\u6216\u8BA8\u4F10");break;case"restart":xt(),Pn=!1,Ih();break;case"home":Ge.jump(ka,window.innerWidth<650?21:32),Qe=null,wt();break;case"unpin":_r=null,Qe=null,wt();break;case"heroes":Pn=!1,S1();break;case"hero":Pn=!0,Tf=!1,Ha=0,Lh=0,yo(i),zn(i,0);break;case"prev":case"next":$i("hero:"+(Ki+(e==="next"?1:29))%30);break;case"enlarge":{let[a]=kg[Ki];Yt("enlarge",'<div style="width:97vw;text-align:center"><img id="lineupArt" alt="\u7EDF\u5E05\u539F\u753B" style="max-width:100%;max-height:80dvh;display:block;margin:auto auto 12px">'+q("painting","\u8FD4\u56DE\u517B\u6210\u9875")+"</div>"),tt("lineupArt").src=Rs[a].src;break}case"head":case"whole":on==="hero"&&(Tf=e==="head"),hg(e==="head");break;case"painting":Pn=!1,Ha=0,yo(Ki);break;case"anim":Ha=i,Pn=!0,yo(Ki),i===3?zn(Ki,2):i===1&&zn(Ki,1);break;case"line":zn(Ki,i,!0);break;case"mute":ws=!ws,s.muted=ws,ws&&Ts.pause(),bf(),xt();break;case"drill":{let a=s.heroes[i];if(!a.open||a.drill>=5)return;if(!An(s,yh(a)))return Ae("\u8BAD\u7EC3\u8D44\u6E90\u4E0D\u8DB3\uFF0C\u5148\u8BA8\u4F10\u91CE\u654C\u6216\u91C7\u96C6\u8F89\u6676");a.drill=(a.drill||0)+1,Lh=3,yo(i),zn(i,3),xt(),Ae(qe[i][0]+" \u8BAD\u7EC3\u63D0\u5347\u81F3 "+a.drill+" \u7EA7");break}case"hire":i<10&&!s.heroes[i].open&&An(s,Fa(s))?(s.heroes[i].open=!0,yo(i),Ae(qe[i][0]+" \u5DF2\u52A0\u5165"),zn(i,0)):Ae("\u62DB\u52DF\u8D44\u6E90\u4E0D\u8DB3");break;case"lead":if(ni(s,s.heroes[i]))return Ae("\u8BE5\u7EDF\u5E05\u6B63\u5728\u62C5\u4EFB\u526F\u5C06");rt=i,vn=s.heroes[i].job,Yt(""),!o||o.kind==="hero"?Ss(s.heroes[i]):wt();break;case"follow":rt=i,Ss(s.heroes[i]);break;case"cast":Ra(s,s.heroes[i],Hg);break;case"vice":za=i<0?null:i,Rh();break;case"deploy":za=null,vn=r.mode==="home"&&o.id&&!o.own&&!Qi(o)?(o.role+2)%3:r.job,Rh();break;case"commander":za=null,rt=i,vn=s.heroes[i].mode==="home"?vn:s.heroes[i].job,Rh();break;case"unit":vn=i,Rh();break;case"send":{let a=bi(s,r,o,vn,r.mode==="home"?za:null);if(a){Ae(a);return}Yt(""),Qe=null,wt(),zn(rt,1),Ae(qe[rt][0]+" \u5DF2\u51FA\u53D1\u3002"+(Ji?"\u5F53\u524D\u5DF2\u6682\u505C\uFF0C\u70B9 \u25B6 \u7EE7\u7EED\u3002":"\u4EA4\u6218\u65F6\u70B9\u53F3\u4FA7\u6280\u80FD\u952E\u3002"));break}case"redirect":_r=i,Qe=null,wt(),Ae("\u70B9\u9009\u65B0\u76EE\u7684\u5730\u6216\u654C\u519B \xB7 Esc \u53D6\u6D88");break;case"return":bi(s,s.heroes[i],s.nodes[0]),Qe=null,wt(),Ae("\u5DF2\u4E0B\u8FBE\u56DE\u57CE\u6307\u4EE4");break;case"homeAll":s.heroes.filter(a=>a.mode!=="home").forEach(a=>bi(s,a,s.nodes[0])),Ae("\u6240\u6709\u91CE\u5916\u961F\u4F0D\u8FD4\u56DE\u4E3B\u57CE");break;case"fort":if(Va(o.x,o.y)===6||s.nodes.some(a=>Ti(o,a)<3))return Ae("\u8BF7\u9009\u6D45\u6C34\u4EE5\u5916\u3001\u8DDD\u5176\u4ED6\u76EE\u6807 3 \u683C\u4EE5\u4E0A\u7684\u7A7A\u5730");if(!s.heroes.some(a=>a.mode==="idle"&&Ti(o,a)<2))return Ae("\u5148\u6D3E\u4E00\u961F\u9A7B\u624E\u5728\u6B64\u5730\uFF0C\u5EFA\u9020\u9700 250 \u6728\u6750\u3001120 \u77F3\u6599");if(!An(s,[0,250,120,0]))return Ae("\u9700 250 \u6728\u6750\u3001120 \u77F3\u6599");Object.assign(o,{id:++s.uid,kind:"site",type:9,lv:1,own:!0,role:0,hp:500,max:500}),s.nodes.push(o),wt(),Ae("\u54E8\u6240\u5DF2\u5EFA\u6210");break;case"pause":Ji=!Ji,Ae(Ji?"\u5DF2\u6682\u505C \xB7 \u4ECD\u53EF\u4E0B\u8FBE\u6307\u4EE4":"\u7EE7\u7EED\u8FDC\u5F81");break;case"speed":gr=gr===1?2:gr===2?5:1;break;case"lookcity":Ss(s.nodes[0]),$i("sitezoom");break;case"sitezoom":case"sitefar":case"turn":{let a=e!=="sitefar",c=a?100:18;e==="turn"?Ge.angle+=Math.PI/4:Ge.angle=0;let l=(window.innerHeight-ji.getBoundingClientRect().height-(window.innerWidth<=1150?90:22)+110)/2;Ge.jump({x:o.x,y:o.y-(l+(a?Math.min(window.innerHeight*.093,92):5)-Ge.h/2)/c},c);break}case"out":Ge.zoom(.74);break;case"in":Ge.zoom(1.35);break;case"help":bf();break;case"auto":s.auto=!s.auto,bf();break;case"realm":Ug(i||0);break;case"survey":case"study":case"era":case"discover":case"claim":case"deed":case"abandon":{let a=s.realm;if(e==="abandon"&&!confirm("\u64A4\u9500\u8FD9\u5904\u91C7\u9091\u5C06\u5931\u53BB\u6301\u7EED\u4EA7\u51FA\uFF0C\u5EFA\u8BBE\u8D39\u7528\u4E0D\u9000\u8FD8\u3002\u786E\u5B9A\u64A4\u9500\uFF1F"))return;let c=s.nodes.find(f=>f.id===i),l={survey:()=>[sf(s,i),1,"\u65A5\u5019\u51FA\u53D1\uFF0C\u62B5\u8FBE\u540E\u53EF\u67E5\u770B\u8C03\u67E5\u62A5\u544A"],discover:()=>[rf(s,i),1,i?"\u63F4\u519B\u62B5\u8FBE\uFF0C\u83B7\u5F97\u5B66\u8BC6\u4E0E\u8F89\u6676":"\u5E26\u56DE\u9057\u8FF9\u4E2D\u7684\u5B66\u8BC6"],study:()=>[tf(s,i),0,"\u7814\u4E60\u5B8C\u6210 \xB7 "+dr[i]?.[0]],era:()=>[nf(s,An),0,"\u8FC8\u5165"+qi[a.age]],claim:()=>[af(s,i),3,"\u4EFB\u52A1\u5B8C\u6210 \xB7 "+mo(s)[i][0]],deed:()=>[of(s,c,An),2,"\u91C7\u9091\u5DF2\u5EFA\u7ACB\uFF0C\u6301\u7EED\u4EA7\u51FA"+Cf[fr(c.type)]],abandon:()=>(a.convoys=a.convoys.filter(f=>f!==i),["",2,"\u5DF2\u64A4\u9500\u91C7\u9091"])},[h,u,d]=l[e]();if(h)return Ae(h);if(yn(s,d),xt(),Ae(d),e==="survey")Yt(""),Qe=null,wt(),Ge.jump(ka,window.innerWidth<650?21:30);else{let f=Hn.firstChild?.scrollTop||0;Ug(u),Hn.firstChild.scrollTop=f}break}case"track":Yt(""),Qe=null,wt(),Ge.jump(go(s),20);break;case"visit":Ss(s.nodes.find(a=>a.id===i));break;case"rally":Sf(!0);break;case"join":{In.some(a=>a[0]===i)?In=In.filter(a=>a[0]!==i):In.push([i,s.heroes[i].mode==="idle"?s.heroes[i].job:(o.role+2)%3]),Sf();break}case"assign":{let[a,c]=t.split("-").map(Number);In.find(l=>l[0]===a)[1]=c,Sf();break}case"march":{let a=Mh(s,o,In);if(a)return Ae(a);rt=In[0][0],vn=In[0][1],zn(rt,1),Yt(""),Qe=null,wt(),xt(),Ae("\u96C6\u7ED3\u4EE4\u5DF2\u4E0B\u8FBE\uFF0C\u90E8\u961F\u5230\u9F50\u540E\u5C55\u5F00\u8FDB\u653B\u3002"+(Ji?"\u8BF7\u70B9 \u25B6 \u7EE7\u7EED\u3002":""));break}case"task":A1();break;case"logs":dn("logs","\u8FDC\u5F81\u6218\u62A5",'<p class="gold">\u80DC\u5229 '+s.kills+" \u573A\u3000\xB7\u3000\u91C7\u96C6 "+Mo(s.harvest)+"\u3000\xB7\u3000\u5C40\u5185\u65F6\u95F4 "+Nh(s.time)+"</p>"+s.logs.map(([a,c])=>'<p class="row"><small>'+Nh(a)+"</small>\u3000"+c+"</p>").join(""));break;case"atlas":w1();break;case"objective":Ss(s.nodes[1]);break;case"scout":T1();break;case"find":Rf(t);break;case"region":{let[a,c]=[[491,601],[397,402],[483,112],[654,491],[113,733],[910,631],[465,557]][i];e:for(let l=0;l<160;l++)for(let h=-l;h<=l;h++)for(let u of[-l,l])if(Va(a+h,c+u)===i){a+=h,c+=u;break e}Yt(""),Ge.jump({x:a,y:c},25),Qe=null,wt();break}case"save":Ae(xt()?"\u5DF2\u4FDD\u5B58\u5230\u672C\u673A":"\u65E0\u6CD5\u5199\u5165\u672C\u673A\uFF0C\u8BF7\u5BFC\u51FA\u5B58\u6863");break;case"export":{let a=document.createElement("a");a.download="\u6C89\u949F\u7EAA\u5143-"+Math.floor(s.time)+".json",a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),5e3);break}case"import":{let a=document.createElement("input");a.type="file",a.accept=".json",a.onchange=async()=>{try{if(!a.files.length)return;let c=JSON.parse(await a.files[0].text());if(!Zg(c))throw Error();confirm("\u5BFC\u5165\u8BE5\u5B58\u6863\u5E76\u66FF\u6362\u5F53\u524D\u8FDB\u5EA6\uFF1F")&&yf(c)}catch{Ae("\u65E0\u6CD5\u8BFB\u53D6\u5B58\u6863\uFF0C\u8BF7\u9009\u7528\u6E38\u620F\u5BFC\u51FA\u7684 JSON \u6587\u4EF6")}},a.click();break}}ue&&on!=="welcome"&&(vo(),on&&["build","buy","hire","auto"].includes(e)&&xt())}function R1(){tt("nav").innerHTML=["city","train","heroes","scout","atlas","logs"].map((r,o)=>q(r,'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+M1[o]+'"/></svg>'+["\u4E3B\u57CE","\u5F81\u5175","\u7EDF\u5E05","\u641C\u5BFB","\u5168\u5883","\u6218\u62A5"][o])).join(""),document.addEventListener("click",r=>{let o=r.target.closest("[data-a]");o&&!o.disabled?$i(o.dataset.a):r.target===Hn&&on!=="welcome"&&$i("close")}),document.addEventListener("keydown",r=>{on==="welcome"||!ue||r.target.tagName==="INPUT"||(r.key==="Escape"&&$i(on?"close":"unpin"),!on&&r.code==="Space"&&(r.preventDefault(),$i("pause")))}),window.addEventListener("resize",()=>Ge.resize()),window.addEventListener("pagehide",xt),document.addEventListener("visibilitychange",()=>{Ch=0,document.hidden&&xt()}),tt("mini").onclick=r=>Yg(r,tt("mini"));let n=tt("field"),e=new Map,t=!1,i,s=!1;n.oncontextmenu=r=>r.preventDefault(),n.onwheel=r=>{r.preventDefault(),Ge.zoom(Math.exp(-r.deltaY*.0017),r.clientX,r.clientY)},n.onpointerdown=r=>{n.setPointerCapture(r.pointerId),e.set(r.pointerId,{x:r.clientX,y:r.clientY}),i={x:r.clientX,y:r.clientY},t=e.size>1,s=!t&&Ge.cam.z>=60&&Qe?.kind==="site"&&Ge.pick(i.x,i.y)===Qe},n.onpointermove=r=>{let o=e.get(r.pointerId);if(!o)return;let a={x:r.clientX,y:r.clientY};if(e.size===2){let c=[...e.values()].find(l=>l!==o);Ge.zoom(Ti(a,c)/Math.max(1,Ti(o,c)),(a.x+c.x)/2,(a.y+c.y)/2)}else{if(Ti(a,i)>5&&(t=!0),t&&s){Ge.angle+=(a.x-o.x)*.014,e.set(r.pointerId,a);return}t&&(Ge.cam.x-=(a.x-o.x)/Ge.cam.z,Ge.cam.y-=(a.y-o.y)/Ge.cam.z,Ge.constrain())}e.set(r.pointerId,a)},n.onpointercancel=r=>e.delete(r.pointerId),n.onpointerup=r=>{if(e.delete(r.pointerId),t)return;let o=Ge.pick(r.clientX,r.clientY);if(_r!=null||r.button===2){let a=ue.heroes[_r??rt];if(_r=null,a.mode==="home"||o.kind==="hero")return Ae("\u8BF7\u9009\u62E9\u51FA\u5F81\u90E8\u961F\u548C\u6709\u6548\u76EE\u7684\u5730");let c=bi(ue,a,o);if(c)return Ae(c);Qe=null,rt=a.i,wt(),vo(),Ae(qe[a.i][0]+" \u5DF2\u6539\u9053 \xB7 "+bo(o));return}if(Ge.cam.z<10&&Ut(ue,o)){Ge.jump(o,22);return}o.kind==="hero"&&(rt=o.i,vn=o.job),Qe!==o&&(Ge.angle=0),Qe=o,wt(),vo()}}function Kg(n){let e=Ch?Math.min(.25,(n-Ch)/1e3):0;if(Ch=n,ue&&on==="city"&&ue.work){let t=Ua(ue,e*gr);t?(xt(),bs(),Ae(t)):tt("working")&&(tt("working").textContent=Si[ue.work.j]+" \xB7 "+Math.ceil(ue.work.left)+" \u79D2")}if(ue&&!on){if(!Ji){for(let t=e*gr;t>1e-6;t-=.1)_f(ue,Math.min(.1,t),Hg);(!Dh&&ue.won||ue.lost&&!Dh)&&Xg()}n-Cg>29&&(Ge.draw(ue,Qe,rt,n),Cg=n),n-Ig>220&&(vo(),Ig=n),n-Pg>7e3&&(xt(),Pg=n)}requestAnimationFrame(Kg)}async function C1(){let n=0;Rs=await Promise.all(At.pic.map(async e=>{let t=new Image;return t.src=At.web?e:"data:image/png;base64,"+e,await t.decode(),At.web&&(Hn.firstElementChild.textContent="\u6C89\u949F\u7EAA\u5143\u3000\xB7\u3000\u6B63\u5728\u5C55\u5F00\u5730\u56FE\u3000"+ ++n+" / "+At.pic.length),t}));for(let[e,t]of[["landscape",3],["hall",9]]){let i=At.web?At.pic[t]:URL.createObjectURL(new Blob([Uint8Array.from(atob(At.pic[t]),s=>s.charCodeAt(0))],{type:"image/png"}));document.documentElement.style.setProperty("--"+e,"url("+i+")")}Ge=new Eh(tt("field"),tt("mini"),Rs,At),R1();try{let e=JSON.parse(localStorage.getItem(Bg));Zg(e)&&(Es=e)}catch{}Es&&(Rt=Es.f),Ih(),requestAnimationFrame(Kg)}C1().catch(n=>{if(Hn.textContent="\u8F7D\u5165\u5931\u8D25\u3000"+n.message,At.web){let e=document.createElement("button");e.textContent="\u91CD\u65B0\u8F7D\u5165",e.onclick=()=>location.reload(),Hn.append(e)}console.error(n)});})();
