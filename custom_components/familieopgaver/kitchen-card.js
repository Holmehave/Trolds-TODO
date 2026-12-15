const FO_EN = {"Godt klaret!":"Well done!","Ønske sendt!":"Request sent!","Belønning godkendt!":"Reward approved!","Indlæser…":"Loading…","Barnet blev ikke fundet. Angiv child_name eller child_id i kortets YAML.":"Child not found. Specify child_name or child_id in the card YAML.","Dagens opgaver":"Today's tasks","Ingen opgaver i dag.":"No tasks today.","Udført":"Completed","Afventer forældregodkendelse":"Awaiting parent approval","Indløs belønninger":"Redeem rewards","Ingen belønninger tilgængelige.":"No rewards available.","Indløs":"Redeem","Belønning ":"Reward "," af ":" of "};
const foTr = (data, text) => data?.language === 'en' ? (FO_EN[text] || text) : text;
/* Familieopgaver child cards: only children act from Home Assistant.
 * Parents review pending chores in the original Familieopgaver app.
 */
const FO_STYLE = `
/* Fluvy's palette, card and state tokens inherit through the shadow root.
   Home Assistant variables are the safe fallback when Fluvy is not selected. */
:host{
  display:block;
  box-sizing:border-box;
  height:100%;
  min-width:0;
  font-size:clamp(14.4px,.96vw,18.4px);
  color:var(--fluvy-text,var(--primary-text-color));
  font-family:var(--paper-font-body1_-_font-family,inherit);
  --fo-surface:var(--fluvy-card,var(--ha-card-background,var(--card-background-color)));
  --fo-line:var(--fluvy-edge,var(--fluvy-border,var(--divider-color)));
  --fo-quiet:var(--fluvy-inset,var(--secondary-background-color,var(--card-background-color)));
  --fo-accent:var(--fluvy-accent,var(--primary-color));
  --fo-accent-fill:var(--fluvy-accent-fill,var(--primary-color));
  --fo-accent-on:var(--fluvy-accent-on-fill,var(--text-primary-color,#fff));
}
ha-card{
  position:relative;
  display:flex;
  flex-direction:column;
  box-sizing:border-box;
  height:100%;
  min-height:0;
  overflow:hidden;
  padding:clamp(14px,1.3vw,24px);
  color:inherit;
  background:var(--fo-surface);
  border:1px solid var(--fo-line);
  border-radius:var(--fluvy-radius-card,var(--ha-card-border-radius,20px));
  box-shadow:var(--ha-card-box-shadow,none);
}
h2{font-size:clamp(22.4px,1.6vw,30.4px);font-weight:750;margin:0;line-height:1.13}
h3{margin:20px 0 10px;font-size:clamp(16.8px,1.12vw,21.6px);font-weight:700}
.identity{display:flex;align-items:center;gap:16px;min-width:0}
.avatar{width:clamp(76px,5.2vw,102px);height:clamp(76px,5.2vw,102px);flex-shrink:0;object-fit:contain;border-radius:50%;background:transparent;border:0}
.avatar-fallback{display:grid;place-items:center;font-size:2rem;font-weight:700;background:var(--fo-quiet);border:1px solid var(--fo-line)}
.top{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:100px;flex-wrap:wrap}
.tasks-section{display:flex;flex-direction:column;flex:1 1 0;min-height:0;overflow:hidden}
.tasks-section h3{flex-shrink:0}
.tasks-list{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;
  scrollbar-width:none;touch-action:pan-y;padding-right:0}
.tasks-list::-webkit-scrollbar{display:none}
.task-nav{flex:none;min-height:36px;height:36px;width:100%;min-width:0;padding:0;border:0;background:transparent;display:grid;place-items:center}
.task-nav[hidden]{display:none}
.task-nav svg{width:44px;height:32px;pointer-events:none}
.task-item{gap:9px;align-items:flex-start}
.task-info{flex:1;min-width:0;overflow-wrap:anywhere}
.task-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}
.task-heading .entry-title{flex:1;min-width:0}
.task-reward{flex-shrink:0;white-space:nowrap;font-size:clamp(14.4px,.96vw,18.4px);font-weight:650;color:var(--fo-accent)}
.task-comment{margin:5px 0 0 0;padding:0;border:0;background:transparent;color:var(--fluvy-muted,var(--secondary-text-color));
  min-height:30px;min-width:0;width:100%;display:flex;align-items:center;gap:4px;
  cursor:pointer;text-align:left;font:inherit;font-size:clamp(12.8px,.84vw,16px);font-weight:400}
.task-comment .comment-text{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.task-comment.expanded .comment-text{overflow:visible;text-overflow:clip;white-space:normal;overflow-wrap:anywhere}
.task-comment .comment-chevron{flex-shrink:0;font-size:1.15rem;line-height:1}
.task-action{margin-top:0}
.task-item .pill{font-size:.8rem;margin-top:8px;white-space:nowrap}

.rewards-section{flex:0 0 auto;min-height:0;margin-top:auto;padding-top:8px}
.rewards-section h3{margin-top:12px}
/* One reward at a time, with swipe and dot navigation. */
.reward-carousel{min-width:0}
.reward-window{min-width:0;touch-action:pan-y;overflow:hidden}
.reward-track{display:flex;transition:transform 800ms cubic-bezier(.45,0,.25,1)}
.reward-track .item{flex:0 0 100%;box-sizing:border-box;min-width:0;border:0;gap:8px;flex-wrap:nowrap}
.reward-track .task-heading{flex:1}
.reward-track .action-icon-button{width:56px;height:56px;min-width:56px;min-height:56px;padding:4px}
.reward-track .action-icon-button img{width:46px;height:46px}
.reward-track button:not(.action-icon-button){min-width:0;padding:8px}
.reward-indicators{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0;min-height:22px;margin-top:3px}
.reward-dot{display:grid;place-items:center;width:24px;height:28px;min-width:24px;min-height:28px;padding:0;border:0;background:transparent}
.reward-dot::after{content:"";width:8px;height:8px;border-radius:50%;background:var(--fo-line)}
.reward-dot.current::after{width:10px;height:10px;background:var(--fo-accent)}
@media(prefers-reduced-motion:reduce){.reward-track{transition:none}}

.item>div:first-child{min-width:0;overflow-wrap:anywhere}
@media(min-width:700px) and (max-width:1450px){.top{align-items:flex-start}.coins{font-size:1.1rem}}
.coins{font-weight:750;font-size:clamp(20px,1.36vw,25.6px);white-space:nowrap;color:var(--fo-accent)}
.item{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 0;border-bottom:1px solid var(--fo-line)}
.item:last-child{border-bottom:0}
.entry-title{display:flex;align-items:center;gap:12px;min-width:0}
.entry-art{width:clamp(63px,4.5vw,81px);height:clamp(63px,4.5vw,81px);object-fit:contain;flex-shrink:0;background:transparent}
.entry-title .name{min-width:0;overflow-wrap:anywhere}
.name{font-weight:650;font-size:clamp(15.2px,1vw,19.2px);line-height:1.3}
.meta{font-size:.94rem;color:var(--fluvy-muted,var(--secondary-text-color));margin-top:5px}
button{
  border:1px solid var(--fluvy-accent-fill-border,var(--fo-accent));
  border-radius:var(--fluvy-radius-control,var(--ha-button-border-radius,12px));
  background:var(--fo-accent-fill);
  color:var(--fo-accent-on);
  min-height:52px;
  min-width:112px;
  padding:10px 15px;
  font:inherit;
  font-weight:600;
  cursor:pointer;
  transition:opacity .15s ease;
}
.action-icon-button{
  min-width:76px;
  min-height:76px;
  width:76px;
  height:76px;
  padding:8px;
  display:grid;
  place-items:center;
  flex-shrink:0;
}
.action-icon-button img{
  display:block;
  width:56px;
  height:56px;
  object-fit:contain;
  pointer-events:none;
}

.celebration-overlay{
  position:absolute;inset:0;z-index:20;display:flex;
  align-items:center;justify-content:center;flex-direction:column;gap:7px;
  pointer-events:none;overflow:hidden;border-radius:inherit;
  background:color-mix(in srgb,var(--fo-surface),transparent 25%);
  animation:fo-celebrate-fade 2.8s ease-out both;
}
.celebration-overlay img{max-width:min(80%,230px);max-height:42%;object-fit:contain;filter:drop-shadow(0 5px 8px #0003);animation:fo-celebrate-pop .6s cubic-bezier(.2,1.4,.4,1) both}
.celebration-overlay.approved img{max-width:min(90%,290px);max-height:55%}
.celebration-overlay strong{font-size:clamp(1.4rem,2vw,2rem);font-weight:800;text-align:center;color:var(--fluvy-text,var(--primary-text-color));text-shadow:0 2px 6px var(--fo-surface)}
.celebration-stars{font-size:2rem;color:#e3aa42;animation:fo-celebrate-pop .75s both}
@keyframes fo-celebrate-pop{from{transform:translateY(25px) scale(.5);opacity:0}to{transform:none;opacity:1}}
@keyframes fo-celebrate-fade{0%,75%{opacity:1}100%{opacity:0}}
@media(prefers-reduced-motion:reduce){
  .celebration-overlay,.celebration-overlay img,.celebration-stars{animation:none}
}
button:focus-visible,summary:focus-visible{
  outline:2px solid var(--fo-accent);
  outline-offset:3px;
}
button:disabled{opacity:.42;cursor:default}
.actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.note{font-size:clamp(14.4px,.96vw,18.4px);color:var(--fluvy-muted,var(--secondary-text-color))}
.error{color:var(--fluvy-danger,var(--error-color,#b00020))}
details{max-width:100%}
summary{cursor:pointer;color:var(--fo-accent)}
.pill{font-size:.92rem;color:var(--fluvy-warning,var(--warning-color,var(--secondary-text-color)))}
@media (max-width:430px){
  .avatar{width:72px;height:72px}
  h2{font-size:20.8px}
  ha-card{padding:16px}
  .item{flex-wrap:wrap}
  .item>button{margin-left:auto}
}
@media (prefers-reduced-motion:reduce){button{transition:none}}
`;
const foWoodArrow=(up,click)=>{
  const button=foButton("",click);
  button.className="task-nav";
  button.hidden=true;
  button.setAttribute("aria-label",up?"Forrige opgaver":"Flere opgaver");
  button.innerHTML='<svg viewBox="0 0 100 90" aria-hidden="true"><g transform="'+(up?'rotate(180 50 45)':'')+'"><path d="M17 29 Q12 25 18 19 Q24 14 31 21 L50 39 L70 21 Q77 15 83 21 Q88 27 82 34 L57 62 Q50 69 43 62 Z" fill="#79583d" stroke="#513d2d" stroke-width="2.5"/><path d="M22 25 L50 51 L78 25" fill="none" stroke="#ad8961" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
  return button;
};
const foAnimateScroll=(el,target)=>{
  const start=el.scrollTop,begin=performance.now();
  const token=el._foScrollToken=(el._foScrollToken||0)+1;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){el.scrollTop=target;return;}
  const frame=now=>{
    if(!el.isConnected||el._foScrollToken!==token)return;
    const t=Math.min(1,(now-begin)/800);
    el.scrollTop=start+(target-start)*(t*t*(3-2*t));
    if(t<1)requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
};
const FO_LABELS = {open:"Ikke udført",pending:"Afventer forælder",done:"Godkendt",planned:"Planlagt"};
// Keep unfinished, expired chores off the child's dashboard without hiding
// completed chores or parent approval requests. Match the app's time slots.
const FO_PERIOD_END_HOURS = {morning:11,midday:16,evening:24,any:24};
const foCurrentAppHour = () => Number(new Intl.DateTimeFormat("en-GB",{
  timeZone:"Europe/Copenhagen",hour:"2-digit",hourCycle:"h23"
}).format(new Date()));
const foTaskIsVisible = (task, hour) => {
  if(task.status!=="open")return false;
  const end=FO_PERIOD_END_HOURS[task.period];
  return end===undefined || hour<end;
};
const foText = (tag, content, cls) => {
  const el=document.createElement(tag); el.textContent=content ?? "";
  if(cls)el.className=cls; return el;
};
const foButton=(label,click,disabled=false)=>{
  const el=foText("button",label);el.type="button";el.disabled=disabled;
  el.addEventListener("click",click);return el;
};
const foEntryTitle=(title,image)=>{
  const row=foText("div","","entry-title");
  if(typeof image==="string" && image.startsWith("data:image/webp;base64,")) {
    const icon=document.createElement("img");
    icon.className="entry-art";
    icon.src=image;
    icon.alt="";
    icon.setAttribute("aria-hidden","true");
    row.append(icon);
  }
  row.append(foText("div",title,"name"));
  return row;
};
class FamilieopgaverBaseCard extends HTMLElement {
  connectedCallback(){this._clockHour=foCurrentAppHour();this._clockTimer=setInterval(()=>{const hour=foCurrentAppHour();if(hour!==this._clockHour){this._clockHour=hour;this._render();}},1000);}
  disconnectedCallback(){clearInterval(this._clockTimer);}
  setConfig(config) {
    this.config=config || {};this._data=null;this._error="";this._busy=false;
    this._lastFetch=0;this._fetching=false;this._render();
  }
  set hass(value) {
    this._hass=value;
    if(!this._fetching && (!this._data || Date.now()-this._lastFetch>12000)) this._refresh();
  }
  async _refresh() {
    if(!this._hass || this._fetching)return;
    this._fetching=true;
    let approved=false;
    try {
      const previous=this._data;
      const updated=await this._hass.connection.sendMessagePromise({
        type:"familieopgaver/data",...(this.config.entry_id?{entry_id:this.config.entry_id}:{})
      });
      // Only celebrate a real transition from parent request to approval,
      // not existing historic redemptions on the dashboard's initial load.
      if(previous && updated) {
        const requested=new Set((previous.redemptions?.items||[])
          .filter(x=>x.status==="requested").map(x=>String(x.id)));
        const chosen=(updated.children||[]).find(x=>
          this.config.child_id ? Number(x.id)===Number(this.config.child_id)
          : String(x.name).toLocaleLowerCase("da")===String(this.config.child_name||"").toLocaleLowerCase("da"));
        approved=Boolean(chosen && (updated.redemptions?.items||[]).some(x=>
          requested.has(String(x.id)) && x.status==="pending" &&
          Number(x.child_id)===Number(chosen.id)));
      }
      this._data=updated;
      this._error="";this._lastFetch=Date.now();
    } catch(e) {this._error="Kunne ikke hente data. Kontrollér Familieopgaver-integrationen.";}
    finally {this._fetching=false;this._render();}
    if(approved)this._showCelebration("approved");
  }
  async _action(action,payload) {
    if(this._busy)return;
    let success=false;
    // Both child actions go straight through the API. Parent approval is
    // handled in the separate Familieopgaver application.
    if(action==="redeem") {
      // Create one idempotent approval-request identifier for this press.
      payload.request_id=crypto.randomUUID().replace(/-/g,"");
    }
    this._busy=true;this._render();
    try {
      await this._hass.connection.sendMessagePromise({
        type:"familieopgaver/action", action,...payload,
        ...(this.config.entry_id?{entry_id:this.config.entry_id}:{})
      });
      this._error="";this._lastFetch=0;
      await this._refresh();
      success=true;
    } catch(e) {this._error="Anmodningen kunne ikke sendes til Familieopgaver. Kontrollér API-forbindelsen.";}
    finally {this._busy=false;this._render();}
    if(success)this._showCelebration(action==="complete"?"complete":"requested");
  }
  _showCelebration(kind) {
    const card=this.shadowRoot?.querySelector("ha-card");
    if(!card)return;
    card.querySelectorAll(".celebration-overlay").forEach(x=>x.remove());
    const overlay=foText("div","","celebration-overlay "+kind);
    const stars=foText("div","✦ ✨ ✦","celebration-stars");
    const picture=this._data?.["celebration_"+kind+"_image"];
    if(typeof picture==="string" && picture.startsWith("data:image/webp;base64,")) {
      const image=document.createElement("img");
      image.src=picture;image.alt="";
      image.setAttribute("aria-hidden","true");
      overlay.append(image);
    }
    const label={complete:foTr(this._data,"Godt klaret!"),requested:foTr(this._data,"Ønske sendt!"),approved:foTr(this._data,"Belønning godkendt!")}[kind];
    if(!label)return;
    overlay.append(stars,foText("strong",label));
    overlay.setAttribute("role","status");
    overlay.setAttribute("aria-live","polite");
    card.append(overlay);
    setTimeout(()=>overlay.remove(),2800);
  }
  _shell(heading) {
    if(!this.shadowRoot)this.attachShadow({mode:"open"});
    this.shadowRoot.replaceChildren();
    const st=document.createElement("style");st.textContent=FO_STYLE;this.shadowRoot.append(st);
    const card=document.createElement("ha-card");this.shadowRoot.append(card);
    const top=foText("div","", "top");
    top.append(foText("h2",heading));card.append(top);
    if(this._error)card.append(foText("p",this._error,"error"));
    if(!this._data)card.append(foText("p",foTr(this._data,"Indlæser…"),"note"));
    return {card,top};
  }
  getCardSize(){return 4;}
}

// Update existing nodes only when their displayed value changes.
const foSetText=(el,value)=>{value=String(value??"");if(el.textContent!==value)el.textContent=value;};
const foAttr=(el,key,value)=>{value=String(value);if(el.getAttribute(key)!==value)el.setAttribute(key,value);};
const foImage=(parent,cls,src,prefix,alt="")=>{
  let img=parent.querySelector("img."+cls);
  if(typeof src!=="string"||!src.startsWith(prefix)){img?.remove();return null;}
  if(!img){img=document.createElement("img");img.className=cls;parent.prepend(img);}
  foAttr(img,"src",src);foAttr(img,"alt",alt);
  return img;
};
const foKeyed=(parent,map,items,create,update)=>{
  const keys=new Set(items.map(x=>String(x.id)));
  for(const [key,node] of map)if(!keys.has(key)){node.remove();map.delete(key);}
  items.forEach((item,index)=>{
    const key=String(item.id);
    let node=map.get(key);
    if(!node){node=create(item);map.set(key,node);}
    update(node,item,index);
    if(parent.children[index]!==node)parent.insertBefore(node,parent.children[index]||null);
  });
};
class FamilieopgaverChildCard extends FamilieopgaverBaseCard {
  _chosen(data=this._data){
    return (data?.children||[]).find(x=>this.config?.child_id
      ? Number(x.id)===Number(this.config.child_id)
      : String(x.name).toLocaleLowerCase("da")===String(this.config?.child_name||"").toLocaleLowerCase("da"));
  }
  _model(data=this._data){
    const c=this._chosen(data);
    const rewards=(data?.rewards||[]).filter(r=>r.active&&(r.eligible_child_ids||[]).includes(c?.id));
    const requested=new Set((data?.redemptions?.items||[]).filter(x=>Number(x.child_id)===Number(c?.id)&&x.status==="requested").map(x=>Number(x.reward_id)));
    const order={morning:0,midday:1,evening:2,any:3};
    return {language:data?.language,child:c?{id:c.id,name:c.name,coins:c.coins,avatar_image:c.avatar_image}:null,
      tasks:(c?.tasks||[]).filter(t=>foTaskIsVisible(t,foCurrentAppHour())).sort((a,b)=>(order[a.period]??3)-(order[b.period]??3)).map(t=>({id:t.id,title:t.title,coins:t.coins,comment:t.comment,icon_image:t.icon_image,visible_now:t.visible_now})),
      rewards:rewards.map(r=>({id:r.id,title:r.title,cost:r.cost,icon_image:r.icon_image,requested:requested.has(Number(r.id))})),
      complete:data?.complete_icon_image,redeem:data?.redeem_icon_image,error:this._error,busy:this._busy,loaded:Boolean(data)};
  }
  _initView(){
    if(!this.shadowRoot)this.attachShadow({mode:"open"});
    const st=foText("style",FO_STYLE),card=document.createElement("ha-card");
    this.shadowRoot.append(st,card);
    const top=foText("div","","top"),identity=foText("div","","identity"),name=foText("h2",""),coins=foText("div","","coins");
    identity.append(name);top.append(identity,coins);
    const error=foText("p","","error"),note=foText("p","","note");
    const tasks=foText("section","","tasks-section"),taskTitle=foText("h3",""),list=foText("div","","tasks-list"),empty=foText("p","","note");
    const move=d=>foAnimateScroll(list,Math.max(0,Math.min(list.scrollHeight-list.clientHeight,list.scrollTop+d*Math.max(40,list.clientHeight-36))));
    const up=foWoodArrow(true,()=>move(-1)),down=foWoodArrow(false,()=>move(1));
    tasks.append(taskTitle,up,list,down);list.append(empty);
    const arrows=()=>{
      const available=list.clientHeight+(up.hidden?0:up.offsetHeight)+(down.hidden?0:down.offsetHeight);
      const overflow=list.scrollHeight>available+2;
      up.hidden=!overflow||list.scrollTop<=2;down.hidden=!overflow||list.scrollTop+list.clientHeight>=list.scrollHeight-2;
    };
    list.addEventListener("scroll",arrows,{passive:true});
    const rewards=foText("section","","rewards-section"),rewardTitle=foText("h3",""),rewardEmpty=foText("p","","note"),carousel=foText("div","","reward-carousel"),viewport=foText("div","","reward-window"),track=foText("div","","reward-track"),dots=foText("div","","reward-indicators");
    viewport.append(track);carousel.append(viewport);rewards.append(rewardTitle,rewardEmpty,carousel,dots);
    card.append(top,error,note,tasks,rewards);
    this._view={card,identity,name,coins,error,note,tasks,taskTitle,list,empty,arrows,rewards,rewardTitle,rewardEmpty,carousel,viewport,track,dots,taskRows:new Map(),rewardRows:new Map(),dotRows:new Map()};
    this._taskObserver=new ResizeObserver(arrows);this._taskObserver.observe(tasks);
    let start=null;
    viewport.addEventListener("pointerdown",e=>{start={x:e.clientX,y:e.clientY};});
    viewport.addEventListener("pointercancel",()=>{start=null;});
    viewport.addEventListener("pointerup",e=>{
      if(!start)return;
      const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;
      if(Math.abs(dx)>=45&&Math.abs(dx)>Math.abs(dy)*1.3){
        this._selectReward(this._selectedIndex+(dx<0?1:-1));
        const suppress=event=>{event.preventDefault();event.stopImmediatePropagation();};
        viewport.addEventListener("click",suppress,{capture:true,once:true});
        setTimeout(()=>viewport.removeEventListener("click",suppress,true),350);
      }
    });
  }
  connectedCallback(){super.connectedCallback();if(this._view)this._taskObserver?.observe(this._view.tasks);}
  disconnectedCallback(){super.disconnectedCallback();this._taskObserver?.disconnect();}
  _selectReward(index){
    const v=this._view,items=this._rewardItems||[];
    this._selectedIndex=Math.max(0,Math.min(items.length-1,index));
    this._selectedRewardId=items[this._selectedIndex]?.id??null;
    const transform="translateX(-"+this._selectedIndex*100+"%)";
    if(v.track.style.transform!==transform)v.track.style.transform=transform;
    foAttr(v.carousel,"aria-label",foTr(this._data,"Belønning ")+(this._selectedIndex+1)+foTr(this._data," af ")+items.length);
    [...v.dots.children].forEach((dot,i)=>{dot.classList.toggle("current",i===this._selectedIndex);foAttr(dot,"aria-current",i===this._selectedIndex);});
    [...v.track.children].forEach((row,i)=>{row.inert=i!==this._selectedIndex;});
  }
  _makeRow(item,reward){
    const row=foText("div","",reward?"item":"item task-item");
    const info=foText("div","","task-info"),heading=foText("div","","task-heading"),entry=foEntryTitle(""),price=foText("span","","task-reward");
    heading.append(entry,price);
    if(reward)row.append(heading);else{info.append(heading);row.append(info);}
    const button=foButton("",()=>{const c=this._chosen();if(c)this._action(reward?"redeem":"complete",reward?{child_id:c.id,reward_id:row._id}:{child_id:c.id,task_id:row._id});});
    if(!reward)button.classList.add("task-action");
    row.append(button);
    let comment=null;
    if(!reward){
      comment=foButton("",()=>{const key=String(row._id);if(this._expandedComments.has(key))this._expandedComments.delete(key);else this._expandedComments.add(key);this._updateComment(row);});
      comment.className="task-comment";comment.append(foText("span","","comment-text"),foText("span","","comment-chevron"));info.append(comment);
    }
    row._parts={entry,price,button,comment};return row;
  }
  _updateComment(row){
    const el=row._parts.comment;if(!el)return;
    const expanded=this._expandedComments.has(String(row._id));
    el.classList.toggle("expanded",expanded);foAttr(el,"aria-expanded",expanded);foAttr(el,"aria-label",expanded?"Skjul kommentar":"Vis hele kommentaren");
    foSetText(el.lastChild,expanded?"⌃":"⌄");
  }
  _updateRow(row,item,reward,m){
    row._id=item.id;
    const {entry,price,button,comment}=row._parts;
    foSetText(entry.querySelector(".name"),item.title);
    const art=foImage(entry,"entry-art",item.icon_image,"data:image/webp;base64,");if(art)foAttr(art,"aria-hidden","true");
    foSetText(price,"🪙 "+(reward?item.cost:item.coins));
    if(comment){comment.style.display=item.comment&&String(item.comment).trim()?"":"none";foSetText(comment.firstChild,item.comment);this._updateComment(row);}
    const label=foTr(this._data,reward?"Indløs":"Udført")+(reward?" "+item.title:"");
    const image=reward?m.redeem:m.complete;
    const icon=foImage(button,"fo-action-art",image,"data:image/png;base64,");
    if(icon){for(const node of [...button.childNodes])if(node!==icon)node.remove();foAttr(icon,"aria-hidden","true");}
    else foSetText(button,foTr(this._data,reward?"Indløs":"Udført"));
    button.classList.toggle("action-icon-button",Boolean(icon));
    foAttr(button,"aria-label",label);foAttr(button,"title",label);
    button.disabled=Boolean(m.busy||(reward&&(m.child.coins<item.cost||item.requested)));
    button.style.display=reward||item.visible_now?"":"none";
  }
  _render(){
    if(!this._view)this._initView();
    const m=this._model(),signature=JSON.stringify(m);
    if(signature===this._viewSignature)return;
    this._viewSignature=signature;
    const v=this._view,c=m.child;
    this._expandedComments??=new Set();
    foSetText(v.error,m.error);v.error.hidden=!m.error;
    foSetText(v.note,!m.loaded?foTr(this._data,"Indlæser…"):foTr(this._data,"Barnet blev ikke fundet. Angiv child_name eller child_id i kortets YAML."));
    v.note.hidden=Boolean(c);v.tasks.style.display=c?"":"none";v.rewards.style.display=c?"":"none";v.coins.hidden=!c;
    foSetText(v.name,c?.name||this.config?.child_name||"Barn");
    const avatar=foImage(v.identity,"avatar",c?.avatar_image,"data:image/webp;base64,",c?c.name+"s avatar":"");
    let fallback=v.identity.querySelector(".avatar-fallback");
    if(c&&!avatar){if(!fallback){fallback=foText("div","","avatar avatar-fallback");v.identity.prepend(fallback);foAttr(fallback,"aria-hidden","true");}foSetText(fallback,c.name.slice(0,1).toUpperCase());}
    else fallback?.remove();
    if(!c)return;
    foSetText(v.coins,"🪙 "+c.coins);
    foSetText(v.taskTitle,foTr(this._data,"Dagens opgaver"));foSetText(v.empty,foTr(this._data,"Ingen opgaver i dag."));
    // Keep the empty message outside the keyed rows so it never shifts their indices.
    if(m.tasks.length && v.empty.parentNode)v.empty.remove();
    const scroll=v.list.scrollTop;
    foKeyed(v.list,v.taskRows,m.tasks,t=>this._makeRow(t,false),(row,t)=>this._updateRow(row,t,false,m));
    if(!m.tasks.length && !v.empty.parentNode)v.list.append(v.empty);
    if(v.list.scrollTop!==scroll)v.list.scrollTop=scroll;
    requestAnimationFrame(v.arrows);
    foSetText(v.rewardTitle,foTr(this._data,"Indløs belønninger"));foSetText(v.rewardEmpty,foTr(this._data,"Ingen belønninger tilgængelige."));
    v.rewardEmpty.hidden=Boolean(m.rewards.length);v.carousel.hidden=!m.rewards.length;v.dots.style.display=m.rewards.length>1?"":"none";
    this._rewardItems=m.rewards;
    foKeyed(v.track,v.rewardRows,m.rewards,t=>this._makeRow(t,true),(row,t)=>this._updateRow(row,t,true,m));
    foKeyed(v.dots,v.dotRows,m.rewards,t=>{const dot=foButton("",()=>this._selectReward(this._rewardItems.findIndex(x=>String(x.id)===String(dot._id))));dot.className="reward-dot";return dot;},(dot,t)=>{dot._id=t.id;foAttr(dot,"aria-label","Vis "+t.title);});
    this._selectReward(Math.max(0,m.rewards.findIndex(x=>String(x.id)===String(this._selectedRewardId))));
  }
}

if(!customElements.get("familieopgaver-child-card"))
  customElements.define("familieopgaver-child-card",FamilieopgaverChildCard);

/* One full-width responsive card owns the four child panels and reuses a
   single backend fetch. The inner cards keep their independent action UI. */
class FamilieopgaverFamilyCard extends HTMLElement {
  connectedCallback(){this._pollTimer=setInterval(()=>this._refresh(),15000);}
  disconnectedCallback(){clearInterval(this._pollTimer);}
  setConfig(config) {
    if(this._children && JSON.stringify(this.config)===JSON.stringify(config||{}))return;
    this.config=config || {};
    this._data=null;this._loading=false;this._lastFetch=0;
    this._children=[];
    this._build();
  }
  _build() {
    if(!this.shadowRoot)this.attachShadow({mode:"open"});
    this.shadowRoot.replaceChildren();
    const st=document.createElement("style");
    st.textContent=`
      :host{display:block;width:100%;min-width:0;box-sizing:border-box}
      .family-grid{
        box-sizing:border-box;
        display:grid;
        grid-template-columns:repeat(4,minmax(0,1fr));
        align-items:stretch;
        gap:clamp(10px,1.1vw,22px);
        width:100%;
        height:calc(100dvh - 16px);
        grid-template-rows:minmax(0,1fr);
        overflow:hidden;
        padding:clamp(6px,0.7vw,12px);
      }
      .family-grid>familieopgaver-child-card{min-width:0;min-height:0;height:100%}
      @media(max-width:1450px){
        .family-grid{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr))}
      }
      @media(max-width:680px){
        .family-grid{grid-template-columns:minmax(0,1fr);grid-template-rows:repeat(4,minmax(0,1fr));padding:4px;gap:8px}
      }
    `;
    this.shadowRoot.append(st);
    const grid=document.createElement("div");grid.className="family-grid";this.shadowRoot.append(grid);
    const names=this.config.children || ["Gloria","Gabriel","Gavin","Garion"];
    for(const name of names) {
      const card=document.createElement("familieopgaver-child-card");
      card.setConfig({child_name:name,...(this.config.entry_id?{entry_id:this.config.entry_id}:{})});
      grid.append(card);this._children.push(card);
    }
  }
  set hass(value) {
    this._hass=value;
    if(!this._loading && (!this._data || Date.now()-this._lastFetch>10000))this._refresh();
  }
  async _refresh() {
    if(!this._hass || this._loading)return;
    this._loading=true;
    try {
      const data=await this._hass.connection.sendMessagePromise({
        type:"familieopgaver/data",...(this.config.entry_id?{entry_id:this.config.entry_id}:{})
      });
      this._data=data;this._lastFetch=Date.now();
      for(const child of this._children) {
        child._hass=this._hass;
        child._data=data;
        child._lastFetch=this._lastFetch;
        child._error="";
        child._render();
      }
    } catch(e) {
      for(const child of this._children){
        child._error="Kunne ikke hente data fra Familieopgaver.";
        child._render();
      }
    } finally {this._loading=false;}
  }
  getCardSize(){return 6;}
}
if(!customElements.get("familieopgaver-family-card"))
  customElements.define("familieopgaver-family-card",FamilieopgaverFamilyCard);

window.customCards=window.customCards||[];
window.customCards.push(
  {type:"familieopgaver-family-card",name:"Trolds TODO – full screen",description:"Responsivt dashboard for alle børn med Fluvy-design."},
  {type:"familieopgaver-child-card",name:"Trolds TODO – child",description:"Avatar, dagens opgaver og belønninger. Godkendelser foretages i Familieopgaver."}
);
