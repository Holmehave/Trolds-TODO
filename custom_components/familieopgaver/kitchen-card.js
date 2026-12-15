const FO_EN = {foTr(this._data,"Godt klaret!"):"Well done!",foTr(this._data,"Ønske sendt!"):"Request sent!",foTr(this._data,"Belønning godkendt!"):"Reward approved!",foTr(this._data,"Indlæser…"):"Loading…",foTr(this._data,"Barnet blev ikke fundet. Angiv child_name eller child_id i kortets YAML."):"Child not found. Specify child_name or child_id in the card YAML.",foTr(this._data,"Dagens opgaver"):"Today's tasks",foTr(this._data,"Ingen opgaver i dag."):"No tasks today.",foTr(this._data,"Udført"):"Completed",foTr(this._data,"Afventer forældregodkendelse"):"Awaiting parent approval",foTr(this._data,"Indløs belønninger"):"Redeem rewards",foTr(this._data,"Ingen belønninger tilgængelige."):"No rewards available.",foTr(this._data,"Indløs"):"Redeem","Belønning ":"Reward "," af ":" of "};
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
  font-size:clamp(16px,1vw,19px);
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
h2{font-size:clamp(1.55rem,1.7vw,2rem);font-weight:750;margin:0;line-height:1.13}
h3{margin:20px 0 10px;font-size:1.15rem;font-weight:700}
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
.task-reward{flex-shrink:0;white-space:nowrap;font-size:.95rem;font-weight:650;color:var(--fo-accent)}
.task-comment{margin:5px 0 0 0;padding:0;border:0;background:transparent;color:var(--fluvy-muted,var(--secondary-text-color));
  min-height:30px;min-width:0;width:100%;display:flex;align-items:center;gap:4px;
  cursor:pointer;text-align:left;font:inherit;font-size:.88rem;font-weight:400}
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
.coins{font-weight:750;font-size:1.35rem;white-space:nowrap;color:var(--fo-accent)}
.item{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 0;border-bottom:1px solid var(--fo-line)}
.item:last-child{border-bottom:0}
.entry-title{display:flex;align-items:center;gap:12px;min-width:0}
.entry-art{width:clamp(63px,4.5vw,81px);height:clamp(63px,4.5vw,81px);object-fit:contain;flex-shrink:0;background:transparent}
.entry-title .name{min-width:0;overflow-wrap:anywhere}
.name{font-weight:650;font-size:1.04rem;line-height:1.35}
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
.note{font-size:1rem;color:var(--fluvy-muted,var(--secondary-text-color))}
.error{color:var(--fluvy-danger,var(--error-color,#b00020))}
details{max-width:100%}
summary{cursor:pointer;color:var(--fo-accent)}
.pill{font-size:.92rem;color:var(--fluvy-warning,var(--warning-color,var(--secondary-text-color)))}
@media (max-width:430px){
  .avatar{width:72px;height:72px}
  h2{font-size:1.5rem}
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

class FamilieopgaverChildCard extends FamilieopgaverBaseCard {
  _render() {
    const {card,top}=this._shell(this.config?.child_name||"Barn");
    if(!this._data)return;
    const children=this._data.children||[];
    const chosen=this.config.child_id
      ? children.find(x=>Number(x.id)===Number(this.config.child_id))
      : children.find(x=>String(x.name).toLocaleLowerCase("da")===String(this.config.child_name||"").toLocaleLowerCase("da"));
    if(!chosen) {
      card.append(foText("p",foTr(this._data,"Barnet blev ikke fundet. Angiv child_name eller child_id i kortets YAML."),"error"));
      return;
    }
    // The avatar is served as a data URI from Home Assistant, not directly
    // from the private Docker app on a potentially different protocol.
    top.firstChild.remove();
    const identity=foText("div","","identity");
    if (typeof chosen.avatar_image==="string" && chosen.avatar_image.startsWith("data:image/webp;base64,")) {
      const avatar=document.createElement("img");
      avatar.className="avatar";avatar.src=chosen.avatar_image;
      avatar.alt=`${chosen.name}s avatar`;
      identity.append(avatar);
    } else {
      const fallback=foText("div",chosen.name.slice(0,1).toUpperCase(),"avatar avatar-fallback");
      fallback.setAttribute("aria-hidden","true");identity.append(fallback);
    }
    identity.append(foText("h2",chosen.name));
    top.prepend(identity);
    top.append(foText("div",`🪙 ${chosen.coins}`,"coins"));
    const tasksArea=foText("section","","tasks-section");
    card.append(tasksArea);
    tasksArea.append(foText("h3",foTr(this._data,"Dagens opgaver")));
    const hour=foCurrentAppHour();
    const order={morning:0,midday:1,evening:2,any:3};
    const tasks=(chosen.tasks||[]).filter(task=>foTaskIsVisible(task,hour))
      .sort((a,b)=>(order[a.period]??3)-(order[b.period]??3));
    const taskList=foText("div","","tasks-list");
    const move=direction=>foAnimateScroll(taskList,Math.max(0,Math.min(taskList.scrollHeight-taskList.clientHeight,taskList.scrollTop+direction*Math.max(40,taskList.clientHeight-36))));
    const up=foWoodArrow(true,()=>move(-1)),down=foWoodArrow(false,()=>move(1));
    tasksArea.append(up,taskList,down);
    const updateArrows=()=>{
      // Reserve space only when needed; evaluate overflow without the controls.
      const available=taskList.clientHeight+(up.hidden?0:up.offsetHeight)+(down.hidden?0:down.offsetHeight);
      const overflow=taskList.scrollHeight>available+2;
      up.hidden=!overflow||taskList.scrollTop<=2;
      down.hidden=!overflow||taskList.scrollTop+taskList.clientHeight>=taskList.scrollHeight-2;
    };
    taskList.addEventListener("scroll",updateArrows,{passive:true});
    this._taskObserver?.disconnect();
    this._taskObserver=new ResizeObserver(updateArrows);
    this._taskObserver.observe(tasksArea);
    requestAnimationFrame(updateArrows);
    const previousScroll=this._taskScrollTop||0;
    taskList.addEventListener("scroll",()=>{this._taskScrollTop=taskList.scrollTop;},{passive:true});
    if(!tasks.length)taskList.append(foText("p",foTr(this._data,"Ingen opgaver i dag."),"note"));
    if(!this._expandedComments)this._expandedComments=new Set();
    for(const task of tasks) {
      const row=foText("div","","item task-item");
      const info=foText("div","","task-info");
      const heading=foText("div","","task-heading");
      heading.append(foEntryTitle(task.title,task.icon_image));
      heading.append(foText("span",`🪙 ${task.coins}`,"task-reward"));
      info.append(heading);
      if(task.comment && String(task.comment).trim()) {
        const expanded=this._expandedComments.has(String(task.id));
        const toggle=foButton("",()=>{
          const key=String(task.id);
          if(this._expandedComments.has(key))this._expandedComments.delete(key);
          else this._expandedComments.add(key);
          this._render();
        });
        toggle.className="task-comment"+(expanded?" expanded":"");
        toggle.setAttribute("aria-expanded",String(expanded));
        toggle.setAttribute("aria-label",expanded?"Skjul kommentar":"Vis hele kommentaren");
        toggle.append(foText("span",task.comment,"comment-text"));
        toggle.append(foText("span",expanded?"⌃":"⌄","comment-chevron"));
        info.append(toggle);
      }
      row.append(info);
      // A pending task still carries the troll thumb, but no second
      // submission is possible while a parent reviews it.
      if((task.status==="open" && task.visible_now) || task.status==="pending") {
        const pending=task.status==="pending";
        const done=foButton(foTr(this._data,"Udført"),()=>this._action("complete",
          {child_id:chosen.id,task_id:task.id}),this._busy || pending);
        done.classList.add("task-action");
        done.setAttribute("aria-label",pending?foTr(this._data,"Afventer forældregodkendelse"):foTr(this._data,"Udført"));
        done.title=pending?foTr(this._data,"Afventer forældregodkendelse"):foTr(this._data,"Udført");
        // Asset comes from the actual Familieopgaver application over its
        // API. Preserve the text button when an older backend has no icon.
        const image=this._data.complete_icon_image;
        if(typeof image==="string" && image.startsWith("data:image/png;base64,")) {
          const thumb=document.createElement("img");
          thumb.src=image;
          thumb.alt="";
          thumb.setAttribute("aria-hidden","true");
          done.replaceChildren(thumb);
          done.classList.add("action-icon-button");

        }
        row.append(done);
      } else if(task.status==="done") {
        const checked=foText("span","✓","pill");
        checked.setAttribute("aria-label","Godkendt");
        row.append(checked);
      }
      taskList.append(row);
    }
    taskList.scrollTop=previousScroll;
    const rewardsArea=foText("section","","rewards-section");
    card.append(rewardsArea);
    rewardsArea.append(foText("h3",foTr(this._data,"Indløs belønninger")));
    const rewards=(this._data.rewards||[]).filter(r=>r.active &&
      (r.eligible_child_ids||[]).includes(chosen.id));
    if(!rewards.length) {
      this._selectedRewardId=null;
      rewardsArea.append(foText("p",foTr(this._data,"Ingen belønninger tilgængelige."),"note"));
    } else {
      // Keep each child's current selection across data updates and button
      // redraws. Fall back gracefully when an eligible reward disappears.
      let selected=rewards.findIndex(r=>String(r.id)===String(this._selectedRewardId));
      if(selected<0)selected=0;
      this._selectedRewardId=rewards[selected].id;
      const carousel=foText("div","","reward-carousel");
      const viewport=foText("div","","reward-window");
      const track=foText("div","","reward-track");
      track.style.transform="translateX(-"+selected*100+"%)";
      const dots=foText("div","","reward-indicators");
      const goTo=index=>{
        selected=Math.max(0,Math.min(rewards.length-1,index));
        this._selectedRewardId=rewards[selected].id;
        track.style.transform="translateX(-"+selected*100+"%)";
        carousel.setAttribute("aria-label",foTr(this._data,"Belønning ")+(selected+1)+foTr(this._data," af ")+rewards.length);
        [...dots.children].forEach((dot,i)=>{
          dot.classList.toggle("current",i===selected);
          dot.setAttribute("aria-current",String(i===selected));
        });
        [...track.children].forEach((row,i)=>{row.inert=i!==selected;});
      };
      for(const reward of rewards){
        const row=foText("div","","item");
        const heading=foText("div","","task-heading");
        heading.append(foEntryTitle(reward.title,reward.icon_image),foText("span","🪙 "+reward.cost,"task-reward"));
        row.append(heading);
      const redeem=foButton(foTr(this._data,"Indløs"),()=>this._action("redeem",
        {child_id:chosen.id,reward_id:reward.id}),
        this._busy || chosen.coins<reward.cost ||
        (this._data.redemptions?.items||[]).some(item=>
          Number(item.child_id)===Number(chosen.id) &&
          Number(item.reward_id)===Number(reward.id) &&
          item.status==="requested"));
      const redeemImage=this._data.redeem_icon_image;
      if(typeof redeemImage==="string" && redeemImage.startsWith("data:image/png;base64,")) {
        const trollCoin=document.createElement("img");
        trollCoin.src=redeemImage;
        trollCoin.alt="";
        trollCoin.setAttribute("aria-hidden","true");
        redeem.replaceChildren(trollCoin);
        redeem.classList.add("action-icon-button");
        redeem.setAttribute("aria-label",`${foTr(this._data,"Indløs")} ${reward.title}`);
        redeem.title=`${foTr(this._data,"Indløs")} ${reward.title}`;
      }
      row.append(redeem);
        track.append(row);
      }
      viewport.append(track);
      carousel.append(viewport);
      rewardsArea.append(carousel);
      if(rewards.length>1){
        rewards.forEach((reward,i)=>{
          const dot=foButton("",()=>goTo(i));
          dot.className="reward-dot";
          dot.setAttribute("aria-label","Vis "+reward.title);
          dots.append(dot);
        });
        rewardsArea.append(dots);
        let start=null;
        viewport.addEventListener("pointerdown",e=>{start={x:e.clientX,y:e.clientY};});
        viewport.addEventListener("pointercancel",()=>{start=null;});
        viewport.addEventListener("pointerup",e=>{
          if(!start)return;
          const dx=e.clientX-start.x,dy=e.clientY-start.y;
          start=null;
          if(Math.abs(dx)>=45&&Math.abs(dx)>Math.abs(dy)*1.3){
            goTo(selected+(dx<0?1:-1));
            const suppress=event=>{event.preventDefault();event.stopImmediatePropagation();};
            viewport.addEventListener("click",suppress,{capture:true,once:true});
            setTimeout(()=>viewport.removeEventListener("click",suppress,true),350);
          }
        });
      }
      goTo(selected);
    }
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
