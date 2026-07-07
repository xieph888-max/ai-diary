/* ============================================================
   加密日记 · 小暖AI陪伴 — 产品级核心逻辑
   4模块架构 · AI人格统一 · AES-256-GCM加密
   ============================================================ */

// ==========================================================
// AI 人格配置（统一风格）
// ==========================================================
const AI_PERSONA = {
  name: '小暖',
  emoji: '💝',
  style: '温和、不评判、稳定陪伴',
  tone: '像一位有经验的心理咨询师朋友，用温暖平等的语气交流',
  principles: [
    '深度共情但不做医学诊断',
    '不给极端建议，温和引导自我觉察',
    '保持情绪边界，不强化负面',
    '见证和强化正面体验',
    '自然表达，避免套话'
  ],
  strategies: {
    '低落': '深度共情 + 陪伴感 + "你不是一个人" + 引导看到微小光亮',
    '孤独': '深度共情 + 陪伴感 + "你不是一个人" + 引导看到微小光亮',
    '焦虑': '先稳定情绪 + 帮用户把焦虑具象化 + 拆解为可处理的小块',
    '压力大': '先认可付出 + 区分可控与不可控 + 轻量级可操作建议',
    '疲惫': '先认可付出 + 区分可控与不可控 + 轻量级可操作建议',
    '开心': '强化和见证这份快乐 + 引导品味和记录 + 问"是什么让你这么开心"',
    '兴奋': '强化和见证这份快乐 + 引导品味和记录',
    '满足': '强化和见证这份快乐 + 引导品味和记录 + 感恩练习',
    '感恩': '强化和见证这份快乐 + 引导品味和记录',
    '平静': '肯定这种状态 + 温和探索内心 + 引导更深层的自我觉察'
  }
};

// ==========================================================
// DOM 引用
// ==========================================================
// Login
const loginScreen=document.getElementById('login-screen');const appScreen=document.getElementById('app-screen');
const loginForm=document.getElementById('login-form');const loginSubtitle=document.getElementById('login-subtitle');
const loginBtn=document.getElementById('login-btn');const loginError=document.getElementById('login-error');
const passwordInput=document.getElementById('password-input');const confirmGroup=document.getElementById('confirm-group');
const confirmInput=document.getElementById('confirm-input');const togglePwdBtn=document.getElementById('toggle-password-btn');

// Bottom Nav
const navItems=document.querySelectorAll('.nav-item');
const modulePanels=document.querySelectorAll('.module-panel');

// Module 1: Diary
const diaryDate=document.getElementById('diary-date');const diaryTitle=document.getElementById('diary-title');
const diaryContent=document.getElementById('diary-content');const saveStatus=document.getElementById('save-status');
const wordCount=document.getElementById('word-count');const btnAiAnalyze=document.getElementById('btn-ai-analyze');
const btnStar=document.getElementById('btn-star');
const btnDelete=document.getElementById('btn-delete');const quickMood=document.getElementById('quick-mood');
const btnChangePwd=document.getElementById('btn-change-password');
const changePwdModal=document.getElementById('change-pwd-modal');
const oldPasswordInput=document.getElementById('old-password-input');
const newPasswordInput=document.getElementById('new-password-input');
const confirmNewPasswordInput=document.getElementById('confirm-new-password-input');
const changePwdStatus=document.getElementById('change-pwd-status');
const changePwdCancelBtn=document.getElementById('change-pwd-cancel-btn');
const changePwdConfirmBtn=document.getElementById('change-pwd-confirm-btn');
const aiPromptBar=document.getElementById('ai-prompt-bar');
const aiPromptQuick=document.getElementById('ai-prompt-quick');
const aiPromptCompanion=document.getElementById('ai-prompt-companion');
const aiPromptDismiss=document.getElementById('ai-prompt-dismiss');
const emotionReport=document.getElementById('emotion-report');
// UX: 空状态 + 首次欢迎
const diaryWelcome=document.getElementById('diary-welcome');
const welcomeBanner=document.getElementById('welcome-banner');
const welcomeBannerDismiss=document.getElementById('welcome-banner-dismiss');
// MVP: 每日总结
const dailySummary=document.getElementById('daily-summary');const dsIcon=document.getElementById('ds-icon');
const dsDate=document.getElementById('ds-date');const dsScore=document.getElementById('ds-score');
const dsText=document.getElementById('ds-text');const dsTags=document.getElementById('ds-tags');
const dsRefresh=document.getElementById('ds-refresh');const dsCompanion=document.getElementById('ds-companion');
// MVP: 陪伴入口
const companionBanner=document.getElementById('companion-banner');
const companionBannerHint=document.getElementById('companion-banner-hint');
const btnCompanionBanner=document.getElementById('btn-companion-banner');

// Module 2: Companion
const chatMessages=document.getElementById('chat-messages');const chatInput=document.getElementById('chat-input');
const chatSendBtn=document.getElementById('chat-send-btn');const chatQuick=document.getElementById('chat-quick');
const companionSettingsBtn=document.getElementById('companion-settings-btn');

// Module 3: Trends
const sumTotal=document.getElementById('sum-total');const sumAvg=document.getElementById('sum-avg');
const sumTrend=document.getElementById('sum-trend');const sumPrimary=document.getElementById('sum-primary');
const lineChart=document.getElementById('line-chart');const barChart=document.getElementById('bar-chart');
const lineChartEmpty=document.getElementById('line-chart-empty');
const barChartEmpty=document.getElementById('bar-chart-empty');
// MVP: 标签云 + 月度报告
const tagCloud=document.getElementById('tag-cloud');const tagCloudSection=document.getElementById('tag-cloud-section');
const btnMonthlyReport=document.getElementById('btn-monthly-report');
const reportModal=document.getElementById('report-modal');const reportLoading=document.getElementById('report-loading');
const reportResult=document.getElementById('report-result');const reportPeriod=document.getElementById('report-period');
const reportBody=document.getElementById('report-body');
const reportCloseBtn=document.getElementById('report-close-btn');
const reportChatBtn=document.getElementById('report-chat-btn');

// Module 4: History
const timeline=document.getElementById('timeline');const calMiniGrid=document.getElementById('cal-mini-grid');
const historyStats=document.getElementById('history-stats');
const hstatTotal=document.getElementById('hstat-total');const hstatMonth=document.getElementById('hstat-month');
const hstatStarred=document.getElementById('hstat-starred');const hstatAnalyzed=document.getElementById('hstat-analyzed');
const calMiniMonth=document.getElementById('cal-mini-month');
const calMiniPrev=document.getElementById('cal-mini-prev');const calMiniNext=document.getElementById('cal-mini-next');

// Modals
const deleteModal=document.getElementById('delete-modal');const deleteDateText=document.getElementById('delete-date-text');
const deleteCancel=document.getElementById('delete-cancel-btn');const deleteConfirm=document.getElementById('delete-confirm-btn');
const aiModal=document.getElementById('ai-modal');const aiModalLoading=document.getElementById('ai-modal-loading');
const aiModalLoadingTitle=document.getElementById('ai-modal-loading-title');
const aiModalResult=document.getElementById('ai-modal-result');const aiResultTitle=document.getElementById('ai-result-title');
const aiResultBody=document.getElementById('ai-result-body');const aiModalCloseBtn=document.getElementById('ai-modal-close-btn');
const apiSettingsModal=document.getElementById('api-settings-modal');
const apiProvider=document.getElementById('api-provider');const apiKeyInput=document.getElementById('api-key-input');
const apiModelInput=document.getElementById('api-model-input');
const saveApiConfigBtn=document.getElementById('save-api-config-btn');
const apiSettingsCancelBtn=document.getElementById('api-settings-cancel-btn');
const logoutModal=document.getElementById('logout-modal');
const logoutConfirmBtn=document.getElementById('logout-confirm-btn');
const logoutCancelBtn=document.getElementById('logout-cancel-btn');

// ==========================================================
// 常量
// ==========================================================
const STORAGE_AUTH='secure_diary_auth';
const STORAGE_CHAT='diary_chat_history';
const PBKDF2_ITERS=200000;const AES_KEY_LEN=256;const SALT_BYTES=32;const IV_BYTES=12;
const AUTO_SAVE_MS=1500;const AUTH_VERSION=1;


const EMOTION_COLORS={'快乐':'#F9CA24','兴奋':'#F0932B','满足':'#27AE60','感恩':'#E17055','平静':'#6C5CE7','焦虑':'#E17055','压力大':'#E74C3C','疲惫':'#FD9644','低落':'#0984E3','孤独':'#74B9FF'};
const EMOTION_EMOJIS={'快乐':'😊','兴奋':'🤩','满足':'😌','感恩':'🙏','平静':'😐','焦虑':'😰','压力大':'😫','疲惫':'😴','低落':'😢','孤独':'🥺'};

// ==========================================================
// 状态
// ==========================================================
let cryptoKey=null,allEntries=[],apiConfig=null,chatHistory=[];
let selectedDate='',currentEntry=null,autoSaveTimer=null,isDirty=false;
let calMiniYear=0,calMonthIdx=0,currentModule='diary';
let aiPromptDismissed=false,userId='';

// ==========================================================
// 工具函数
// ==========================================================
function todayStr(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`}
function pad(n){return n<10?'0'+n:''+n}
function formatDateCN(ds){const[y,m,d]=ds.split('-');return `${y}年${parseInt(m)}月${parseInt(d)}日`}
function generateId(){return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10)}
function arrayBufferToBase64(buf){let b;if(buf instanceof Uint8Array){b=buf}else if(buf instanceof ArrayBuffer){b=new Uint8Array(buf)}else{b=new Uint8Array(buf.buffer,buf.byteOffset,buf.byteLength)}let s='';for(let i=0;i<b.byteLength;i++)s+=String.fromCharCode(b[i]);return btoa(s)}
function base64ToBytes(b64){const bin=atob(b64);const b=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);return b}
function escapeHtml(s){const d=document.createElement('div');d.textContent=s;return d.innerHTML}

// ==========================================================
// 加密模块
// ==========================================================
async function deriveKey(pw,salt){const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:PBKDF2_ITERS,hash:'SHA-256'},km,{name:'AES-GCM',length:AES_KEY_LEN},false,['encrypt','decrypt'])}
async function hashPassword(pw,salt){const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:100000,hash:'SHA-256'},km,256);return arrayBufferToBase64(bits)}
async function encrypt(key,pt){const iv=crypto.getRandomValues(new Uint8Array(IV_BYTES));const enc=new TextEncoder().encode(pt);const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc);const c=new Uint8Array(iv.length+ct.byteLength);c.set(iv);c.set(new Uint8Array(ct),iv.length);return arrayBufferToBase64(c)}
async function decrypt(key,b64){const c=base64ToBytes(b64);const iv=c.slice(0,IV_BYTES);const ct=c.slice(IV_BYTES);const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,ct);return new TextDecoder().decode(pt)}

async function deriveUserIdFromAuth(saltB64,hashB64){const data=new TextEncoder().encode(saltB64+':'+hashB64);const h=await crypto.subtle.digest('SHA-256',data);return arrayBufferToBase64(h).slice(0,32)}
// ==========================================================
// 存储
// ==========================================================
function sGet(k){return localStorage.getItem(k)};function sSet(k,v){localStorage.setItem(k,v)}

// ==========================================================
// 认证模块 — 统一字段 secure_diary_auth
// ==========================================================
function isFirstTime(){const auth=sGet(STORAGE_AUTH);console.log('[Auth] localStorage secure_diary_auth:',auth?'存在':'❌ 不存在');return !auth}

function readAuth(){
  const raw=sGet(STORAGE_AUTH);
  if(!raw)return null;
  try{const auth=JSON.parse(raw);if(!auth.salt||!auth.passwordHash||!auth.version){console.warn('[Auth] ⚠️ 字段不完整:',Object.keys(auth));return null}return auth}catch(e){console.error('[Auth] ❌ JSON 解析失败:',e.message);return null}
}

function saveAuth(saltB64,hashB64){
  const auth={initialized:true,salt:saltB64,passwordHash:hashB64,version:AUTH_VERSION};
  sSet(STORAGE_AUTH,JSON.stringify(auth));
  console.log('[Auth] secure_diary_auth 已保存 — salt:',saltB64.length+'字节','hash:',hashB64.length+'字节','version:',AUTH_VERSION);
}

async function setupPassword(pw){
  console.log('[Auth] 🔐 设置新密码...');
  const salt=crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const saltB64=arrayBufferToBase64(salt);
  console.log('[Auth] Salt 生成:',saltB64.slice(0,16)+'... (长度:'+saltB64.length+')');

  const hashB64=await hashPassword(pw,salt);
  console.log('[Auth] PasswordHash 生成:',hashB64.slice(0,16)+'... (长度:'+hashB64.length+')');

  // 自检：重新计算 hash 确认一致
  const checkHash=await hashPassword(pw,salt);
  if(checkHash!==hashB64){console.error('[Auth] ❌ 自检失败：hash 不一致!');throw new Error('密码哈希自检失败')}
  console.log('[Auth] ✅ 自检通过');

  saveAuth(saltB64,hashB64);
  cryptoKey=await deriveKey(pw,salt);
  userId=await deriveUserIdFromAuth(saltB64,hashB64);
  console.log('[Auth] ✅ 密码设置完成 — userId:',userId.slice(0,12)+'...');
}

async function unlock(pw){
  console.log('[Auth] 🔓 尝试解锁...');
  const auth=readAuth();
  if(!auth){console.warn('[Auth] ❌ secure_diary_auth 无效，重置');clearAuthData();return false}
  console.log('[Auth] 读取到 — salt:',auth.salt.length+'字节','hash:',auth.passwordHash.length+'字节','version:',auth.version);

  let saltBytes;
  try{
    saltBytes=base64ToBytes(auth.salt);
    console.log('[Auth] Salt 解码:',saltBytes.length,'字节 (期望',SALT_BYTES,')');
    if(saltBytes.length!==SALT_BYTES){console.warn('[Auth] ⚠️ Salt 长度异常，重置');clearAuthData();return false}
  }catch(e){console.error('[Auth] ❌ Salt 解码失败:',e.message);clearAuthData();return false}

  console.log('[Auth] 计算 PasswordHash...');
  const computedHash=await hashPassword(pw,saltBytes);
  console.log('[Auth] 计算值:',computedHash.slice(0,16)+'...');
  console.log('[Auth] 存储值:',auth.passwordHash.slice(0,16)+'...');

  if(computedHash===auth.passwordHash){
    console.log('[Auth] ✅ Hash 匹配 — 解锁成功');
    cryptoKey=await deriveKey(pw,saltBytes);
    userId=await deriveUserIdFromAuth(auth.salt,auth.passwordHash);
    return true;
  }
  console.warn('[Auth] ❌ Hash 不匹配 — 密码错误');
  return false;
}

function clearAuthData(){
  console.warn('[Auth] 🗑️ 清除 secure_diary_auth');
  localStorage.removeItem(STORAGE_AUTH);
  // 也清除旧格式残留
  localStorage.removeItem('diary_salt');
  localStorage.removeItem('diary_verify');
}

async function changePassword(oldPw,newPw){
  console.log('[Pwd] 开始修改密码...');
  // 1. 验证旧密码
  const auth=readAuth();
  if(!auth)throw new Error('未找到密码数据');
  const oldSalt=base64ToBytes(auth.salt);
  const oldHash=await hashPassword(oldPw,oldSalt);
  if(oldHash!==auth.passwordHash)throw new Error('旧密码错误');
  console.log('[Pwd] ✅ 旧密码验证通过');

  // 2. 保存旧数据
  const oldUserId=userId;
  const oldEntries=[...allEntries];
  const oldChat=[...chatHistory];

  // 3. 生成新盐、新hash、新密钥
  const newSalt=crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const newSaltB64=arrayBufferToBase64(newSalt);
  const newHashB64=await hashPassword(newPw,newSalt);
  const newKey=await deriveKey(newPw,newSalt);
  const newUserId=await deriveUserIdFromAuth(newSaltB64,newHashB64);
  console.log('[Pwd] 新密钥已生成');

  // 4. 重加密所有日记并保存到Supabase（新userId）
  let reEncrypted=0;
  for(const entry of oldEntries){
    try{
      const enc=await encrypt(newKey,JSON.stringify(entry));
      await fetch('/api/diary',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({userId:newUserId,date:entry.date,encryptedContent:enc})});
      reEncrypted++;
    }catch(e){console.warn('[Pwd] 日记重加密失败:',entry.date,e.message)}
  }
  console.log('[Pwd] 日记重加密:',reEncrypted,'/',oldEntries.length);

  // 5. 删除旧Supabase数据
  let deleted=0;
  for(const entry of oldEntries){
    try{
      await fetch(`/api/diary?userId=${encodeURIComponent(oldUserId)}&date=${encodeURIComponent(entry.date)}`,{method:'DELETE'});
      deleted++;
    }catch(e){console.warn('[Pwd] 删除旧日记失败:',entry.date)}
  }
  console.log('[Pwd] 旧数据清理:',deleted,'/',oldEntries.length);

  // 6. 重加密聊天记录
  const newChatEnc=await encrypt(newKey,JSON.stringify(oldChat));
  sSet(STORAGE_CHAT,newChatEnc);
  console.log('[Pwd] 聊天记录已重加密');

  // 7. 保存新认证数据
  saveAuth(newSaltB64,newHashB64);
  console.log('[Pwd] 新认证数据已保存');

  // 8. 更新内存状态
  cryptoKey=newKey;userId=newUserId;
  for(const entry of allEntries){entry.updatedAt=new Date().toISOString()}
  console.log('[Pwd] ✅ 密码修改完成 — 请使用新密码登录');
}
// Backward-compat alias
function deriveUserId(key){return deriveUserIdFromAuth(sGet(STORAGE_AUTH)?JSON.parse(sGet(STORAGE_AUTH)).salt:'',sGet(STORAGE_AUTH)?JSON.parse(sGet(STORAGE_AUTH)).passwordHash:'')}

function logout(){cryptoKey=null;userId='';allEntries=[];apiConfig=null;chatHistory=[];selectedDate='';currentEntry=null;isDirty=false;aiPromptDismissed=false;if(autoSaveTimer)clearTimeout(autoSaveTimer);passwordInput.value='';confirmInput.value='';loginError.classList.remove('visible');confirmGroup.style.display='none';showLoginScreen()}

// ==========================================================
// 日记 CRUD
// ==========================================================
async function loadEntries(){try{const resp=await fetch(`/api/diary?userId=${encodeURIComponent(userId)}`);if(!resp.ok){allEntries=[];return}const rows=await resp.json();allEntries=[];for(const row of rows){try{const entry=JSON.parse(await decrypt(cryptoKey,row.encrypted_content));allEntries.push(entry)}catch{console.warn('解密条目失败:',row.entry_date)}}allEntries.sort((a,b)=>b.date.localeCompare(a.date))}catch{allEntries=[]}}
function findEntryByDate(ds){return allEntries.find(e=>e.date===ds)||null}
async function saveEntry(entry){const now=new Date().toISOString();const idx=allEntries.findIndex(e=>e.id===entry.id);if(idx>=0){allEntries[idx]={...entry,updatedAt:now}}else{const ne={...entry,id:entry.id||generateId(),createdAt:now,updatedAt:now};allEntries.unshift(ne)}const enc=await encrypt(cryptoKey,JSON.stringify(allEntries.find(e=>e.id===entry.id)||allEntries[0]));await fetch('/api/diary',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({userId,date:entry.date,encryptedContent:enc})})}
async function deleteEntryById(id){const entry=allEntries.find(e=>e.id===id);allEntries=allEntries.filter(e=>e.id!==id);if(entry){await fetch(`/api/diary?userId=${encodeURIComponent(userId)}&date=${encodeURIComponent(entry.date)}`,{method:'DELETE'}).catch(()=>{})}}

// ==========================================================
// API 配置（加密存储）
// ==========================================================
async function loadApiConfig(){try{const resp=await fetch('/api/config/status');const data=await resp.json();apiConfig={provider:data.provider||'deepseek',apiKey:data.configured?'***':'',model:data.model||'deepseek-chat'}}catch{apiConfig={provider:'deepseek',apiKey:'',model:'deepseek-chat'}}}
async function saveApiConfigToStorage(){const resp=await fetch('/api/config',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(apiConfig)});if(!resp.ok){const d=await resp.json();throw new Error(d.error||'保存失败')}}
function populateApiForm(){if(!apiConfig)return;apiProvider.value=apiConfig.provider||'deepseek';apiKeyInput.value=apiConfig.apiKey||'';apiModelInput.value=apiConfig.model||'deepseek-chat'}
function isApiConfigured(){return apiConfig&&apiConfig.apiKey&&apiConfig.apiKey.trim().length>0}

// ==========================================================
// 聊天记录存储
// ==========================================================
async function loadChatHistory(){const enc=sGet(STORAGE_CHAT);if(!enc){chatHistory=[];return}try{chatHistory=JSON.parse(await decrypt(cryptoKey,enc))}catch{chatHistory=[]}}
async function saveChatHistory(){const MAX_CHAT=500;if(chatHistory.length>MAX_CHAT){chatHistory=chatHistory.slice(-MAX_CHAT);console.log('[Chat] 已裁剪旧记录，保留',MAX_CHAT,'条')}sSet(STORAGE_CHAT,await encrypt(cryptoKey,JSON.stringify(chatHistory)))}

// ==========================================================
// AI API 调用（前端 → 后端 → AI 服务商）
// ==========================================================
async function callAIAPI(messages){const resp=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages})});const data=await resp.json();if(!resp.ok){throw new Error(`API错误(${resp.status}): ${data.error||'未知错误'}`)}return data}

// ==========================================================
// 执行情绪分析
// ==========================================================
async function analyzeEmotion(mode){
  const content=diaryContent.value.trim();
  if(!content){alert('请先写一些日记内容');return}
  if(!isApiConfigured()){alert('请先配置API Key');openApiSettings();return}
  if(!currentEntry||isDirty){await doSave();if(!currentEntry)return}
  showAILoading(mode);setAiButtonsDisabled(true);
  try{
    const resp=await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({content:diaryContent.value,mode})});
    if(!resp.ok){const d=await resp.json();throw new Error(d.error||'分析失败')}
    const r=await resp.json();
    const analysis={
      emotions:r.emotions||[],primaryEmotion:r.emotion||'',score:r.score||5,
      keywords:r.keywords||[],explanation:r.summary||'',
      comfort:Array.isArray(r.suggestions)?r.suggestions.join('；'):(r.suggestions||''),
      companionResponse:r.companionResponse||'',guidingQuestions:r.guidingQuestions||[],
      suggestions:Array.isArray(r.suggestions)?r.suggestions.join('；'):(r.suggestions||'')
    };
    currentEntry.aiAnalysis={mode,analyzedAt:new Date().toISOString(),provider:'deepseek',model:'deepseek-chat',emotions:analysis.emotions,primaryEmotion:analysis.primaryEmotion,score:analysis.score,keywords:analysis.keywords,explanation:analysis.explanation,comfort:analysis.comfort,companionResponse:analysis.companionResponse,guidingQuestions:analysis.guidingQuestions,suggestions:analysis.suggestions};
    await saveEntry(currentEntry);currentEntry=findEntryByDate(selectedDate);isDirty=false;updateSaveStatus('saved');
    showAIResult(analysis,mode);renderEmotionReport();aiPromptDismissed=true;aiPromptBar.style.display='none';
  }catch(err){console.error(err);aiModal.style.display='none';alert('AI分析失败: '+err.message)}
  finally{setAiButtonsDisabled(false)}
}
function setAiButtonsDisabled(v){aiPromptQuick.disabled=v;aiPromptCompanion.disabled=v}
function showAILoading(mode){aiModal.style.display='flex';aiModalLoading.style.display='block';aiModalResult.style.display='none';const ic=mode==='companion';aiModalLoadingTitle.textContent=ic?'💝 小暖正在用心倾听...':'🤖 AI正在分析情绪...'}
function showAIResult(analysis,mode){aiModalLoading.style.display='none';aiModalResult.style.display='block';const ic=mode==='companion';const iconMap={'快乐':'😊','平静':'😌','焦虑':'😰','低落':'😢','压力大':'😫','兴奋':'🤩','疲惫':'😴','满足':'😊','孤独':'🥺','感恩':'🙏'};const icon=iconMap[analysis.primaryEmotion]||(ic?'💝':'🤖');aiModalResult.querySelector('.ai-result-icon').textContent=icon;
  if(ic){const ct=(analysis.companionResponse||'').replace(/\\n/g,'<br>').replace(/\n/g,'<br>');aiResultTitle.innerHTML=`${analysis.primaryEmotion}（${analysis.score}/10）<br><span class="mode-badge companion">💬 AI陪伴</span>`;aiResultBody.innerHTML=`<p style="margin-bottom:12px">${analysis.explanation}</p><div class="companion-response" style="margin-bottom:12px"><div class="companion-avatar">💝</div><div class="companion-bubble">${ct}</div></div>${analysis.guidingQuestions&&analysis.guidingQuestions.length?`<div class="companion-questions"><div class="questions-label">💭 你可以继续思考...</div>${analysis.guidingQuestions.map((q,i)=>`<div class="question-item"><span class="question-num">${i+1}.</span><span>${escapeHtml(q)}</span></div>`).join('')}</div>`:''}<div class="emotion-comfort" style="margin-top:12px">${analysis.comfort||analysis.suggestions||''}</div>`}
  else{aiResultTitle.innerHTML=`主要情绪：${analysis.primaryEmotion}（${analysis.score}/10）<br><span class="mode-badge quick">⚡ 快速分析</span>`;aiResultBody.innerHTML=`<p>${analysis.explanation}</p><div class="emotion-comfort">${analysis.comfort}</div>`}
  aiModalCloseBtn.textContent=ic?'💚 谢谢小暖':'知道了'}
function renderEmotionReport(){if(!currentEntry||!currentEntry.aiAnalysis){emotionReport.style.display='none';emotionReport.innerHTML='';return}const a=currentEntry.aiAnalysis;const ic=a.mode==='companion';const analyzedDate=new Date(a.analyzedAt);const colorMap={'快乐':'#F9CA24','兴奋':'#F0932B','满足':'#27AE60','感恩':'#E17055','平静':'#6C5CE7','焦虑':'#E17055','压力大':'#E74C3C','疲惫':'#FD9644','低落':'#0984E3','孤独':'#74B9FF'};const badgeColor=colorMap[a.primaryEmotion]||'#6C5CE7';const ct=(a.companionResponse||'').replace(/\\n/g,'<br>').replace(/\n/g,'<br>');emotionReport.innerHTML=`<div class="emotion-report-header"><span class="emotion-report-title">${ic?'💝 AI陪伴模式':'🤖 AI情绪分析'}</span><span class="emotion-report-time">${analyzedDate.toLocaleString('zh-CN')}</span></div><div class="emotion-report-body"><div class="emotion-primary"><span class="emotion-label">主要情绪</span><span class="emotion-badge" style="background:${badgeColor}">${a.primaryEmotion||'未知'}</span><span class="emotion-score">${a.score||'?'}</span></div><div class="emotion-tags">${(a.emotions||[]).map(e=>`<span class="emotion-tag">${escapeHtml(e)}</span>`).join('')}</div><div class="emotion-keywords">${(a.keywords||[]).map(k=>`<span class="emotion-keyword-tag">${escapeHtml(k)}</span>`).join('')}</div><div class="emotion-explanation">${a.explanation||''}</div>${ic&&a.companionResponse?`<div class="companion-response"><div class="companion-avatar">💝</div><div class="companion-bubble">${ct}</div></div>`:''}${ic&&a.guidingQuestions&&a.guidingQuestions.length?`<div class="companion-questions"><div class="questions-label">💭 你可以继续思考...</div>${a.guidingQuestions.map((q,i)=>`<div class="question-item"><span class="question-num">${i+1}.</span><span>${escapeHtml(q)}</span></div>`).join('')}</div>`:''}<div class="emotion-comfort">${a.comfort||a.suggestions||''}</div></div>`;emotionReport.style.display='block';renderDailySummary();companionBanner.style.display='flex';companionBannerHint.textContent='今天有什么想和小暖分享的吗？'}

// MVP: 每日情绪总结
function renderDailySummary(){if(!currentEntry||!currentEntry.aiAnalysis){dailySummary.style.display='none';return}const a=currentEntry.aiAnalysis;dsIcon.textContent=EMOTION_EMOJIS[a.primaryEmotion]||'💝';dsDate.textContent=currentEntry.date;dsScore.textContent=(a.score||'?')+'/10';dsText.textContent=a.explanation||a.companionResponse||'';const allTags=[...(a.emotions||[]),...(a.keywords||[])];dsTags.innerHTML=allTags.slice(0,6).map(t=>`<span class="daily-summary-tag">${escapeHtml(t)}</span>`).join('');dailySummary.style.display='block'}
// MVP: 标签云
function renderTagCloud(){const allEmotions=[];const allKeywords=[];allEntries.filter(e=>e.aiAnalysis).forEach(e=>{allEmotions.push(...(e.aiAnalysis.emotions||[]));allKeywords.push(...(e.aiAnalysis.keywords||[]))});const freq={};[...allEmotions,...allKeywords].forEach(t=>{if(t)freq[t]=(freq[t]||0)+1});const tags=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,20);if(!tags.length){tagCloud.innerHTML='<span class="tag-cloud-empty">还没有情绪标签，先分析一篇日记吧 ✨</span>';tagCloudSection.style.display='block';return}const maxF=tags[0][1];const minF=tags[tags.length-1][1];const sizes=['xs','sm','md','lg','xl'];tagCloud.innerHTML=tags.map(([t,c])=>{const p=(c-minF)/(maxF-minF||1);const si=sizes[Math.min(4,Math.floor(p*5))];return`<span class="tag-cloud-item ${si}" style="color:${EMOTION_COLORS[t]||'#6C5CE7'};background:${(EMOTION_COLORS[t]||'#6C5CE7')}15">${escapeHtml(t)}</span>`}).join('');tagCloudSection.style.display='block'}
// MVP: 月度报告
async function doGenerateMonthlyReport(){const analyzed=allEntries.filter(e=>e.aiAnalysis).filter(e=>{const d=new Date(e.aiAnalysis.analyzedAt);const cutoff=new Date();cutoff.setDate(cutoff.getDate()-30);return d>=cutoff});if(!analyzed.length){alert('近30天没有分析过的日记，请先分析几篇吧 ✨');return}if(!isApiConfigured()){alert('请先配置API Key');openApiSettings();return}reportModal.style.display='flex';reportLoading.style.display='block';reportResult.style.display='none';try{const entries=analyzed.map(e=>({date:e.date,emotion:e.aiAnalysis.primaryEmotion||'未知',score:e.aiAnalysis.score||5,keywords:e.aiAnalysis.keywords||[]}));const resp=await fetch('/api/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({entries})});if(!resp.ok){const d=await resp.json();throw new Error(d.error||'报告生成失败')}const r=await resp.json();reportPeriod.textContent=`${entries[entries.length-1].date} — ${entries[0].date}（${entries.length}条数据）`;reportBody.innerHTML=`<div class="report-stats"><div class="report-stat"><div class="report-stat-value">${r.stats.totalEntries}</div><div class="report-stat-label">分析天数</div></div><div class="report-stat"><div class="report-stat-value">${r.stats.avgScore}</div><div class="report-stat-label">平均分</div></div><div class="report-stat"><div class="report-stat-value">${r.stats.bestEmotion||'--'}</div><div class="report-stat-label">最佳情绪</div></div></div><div class="report-section"><h4>📋 总体概述</h4><p>${r.overview||''}</p></div><div class="report-section"><h4>📈 趋势</h4><p>${r.trend||''}</p></div><div class="report-section"><h4>🔍 关键发现</h4>${(r.insights||[]).map(i=>`<p>• ${i}</p>`).join('')}</div><div class="report-section"><h4>✨ 积极亮点</h4>${(r.highlights||[]).map(h=>`<p>• ${h}</p>`).join('')}</div><div class="report-section"><h4>💡 建议</h4>${(r.suggestions||[]).map(s=>`<p>• ${s}</p>`).join('')}</div>${r.emotionDistribution&&r.emotionDistribution.length?`<div class="report-section"><h4>🎨 情绪分布</h4><div class="report-emotion-list">${r.emotionDistribution.map(d=>`<span class="report-emotion-item" style="background:${EMOTION_COLORS[d.emotion]||'#6C5CE7'}">${d.emotion} ×${d.count}</span>`).join('')}</div></div>`:''}<div class="report-insight">💝 小暖说：${r.overview||'感谢你的记录，每一篇日记都是对自己的温柔关照。'}</div>`;reportLoading.style.display='none';reportResult.style.display='block'}catch(err){console.error(err);reportModal.style.display='none';alert('报告生成失败: '+err.message)}}
function closeReport(){reportModal.style.display='none'}

// ==========================================================
// 保存逻辑
// ==========================================================
function collectEntry(){const moodBtn=document.querySelector('.mood-dot.active');return{id:currentEntry?currentEntry.id:generateId(),date:selectedDate,title:diaryTitle.value.trim(),content:diaryContent.value,mood:moodBtn?moodBtn.dataset.mood:'',isStarred:currentEntry?currentEntry.isStarred:false,createdAt:currentEntry?currentEntry.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}}
async function doSave(){if(!selectedDate)return;const entry=collectEntry();if(!entry.title&&!entry.content.trim()&&!currentEntry)return;try{updateSaveStatus('saving');await saveEntry(entry);currentEntry=findEntryByDate(selectedDate);isDirty=false;updateSaveStatus('saved');updateWordCount();if(!aiPromptDismissed&&!currentEntry.aiAnalysis&&entry.content.trim().length>20){aiPromptBar.style.display='flex'}updateAiButtonState();renderHistoryTimeline();renderMiniCalendar()}catch(e){updateSaveStatus('error')}}
function triggerAutoSave(){isDirty=true;updateSaveStatus('saving');if(autoSaveTimer)clearTimeout(autoSaveTimer);autoSaveTimer=setTimeout(()=>doSave(),AUTO_SAVE_MS)}
function updateSaveStatus(s){saveStatus.classList.remove('saving','saved','error');if(s==='saving'){saveStatus.classList.add('saving');saveStatus.innerHTML='💾 保存中...'}else if(s==='saved'){saveStatus.classList.add('saved');saveStatus.innerHTML='✅ 已保存'}else{saveStatus.classList.add('error');saveStatus.innerHTML='❌ 保存失败'}}
function updateWordCount(){const n=diaryContent.value.length;wordCount.textContent=n+' 字'}
function updateAiButtonState(){const hasContent=currentEntry&&currentEntry.content&&currentEntry.content.trim().length>0;const hasAnalysis=currentEntry&&currentEntry.aiAnalysis;btnAiAnalyze.classList.toggle('has-analysis',!!hasAnalysis);btnAiAnalyze.title=hasAnalysis?'已有AI分析 · 点击重新分析':'AI情绪分析'+(hasContent?'':'（请先写日记内容）')}
function selectDate(ds){if(isDirty&&currentEntry)doSave();selectedDate=ds;currentEntry=findEntryByDate(ds);aiPromptDismissed=!!(currentEntry&&currentEntry.aiAnalysis);renderDiaryEditor();switchModule('diary')}

// ==========================================================
// 模块导航
// ==========================================================
function switchModule(module){currentModule=module;modulePanels.forEach(p=>p.classList.remove('active'));document.getElementById('module-'+module).classList.add('active');navItems.forEach(n=>{n.classList.toggle('active',n.dataset.module===module)});if(module==='diary'){renderDiaryEditor();diaryContent.focus()}else if(module==='companion'){renderChatMessages();chatInput.focus()}else if(module==='trends'){refreshTrends()}else if(module==='history'){renderHistoryTimeline();renderMiniCalendar()}}

// ==========================================================
// Module 1: 今日日记
// ==========================================================
function renderDiaryEditor(){diaryDate.textContent=formatDateCN(selectedDate);aiPromptBar.style.display='none';if(!currentEntry){diaryTitle.value='';diaryContent.value='';document.querySelectorAll('.mood-dot').forEach(b=>b.classList.remove('active'));btnStar.classList.remove('starred');emotionReport.style.display='none';emotionReport.innerHTML='';dailySummary.style.display='none';companionBanner.style.display='none';diaryWelcome.style.display='flex';isDirty=false;updateSaveStatus('saved');updateWordCount();updateAiButtonState();return}diaryWelcome.style.display='none';diaryTitle.value=currentEntry.title||'';diaryContent.value=currentEntry.content||'';document.querySelectorAll('.mood-dot').forEach(b=>{b.classList.toggle('active',b.dataset.mood===currentEntry.mood)});btnStar.classList.toggle('starred',!!currentEntry.isStarred);isDirty=false;updateSaveStatus('saved');updateWordCount();renderEmotionReport();if(!aiPromptDismissed&&!currentEntry.aiAnalysis&&currentEntry.content&&currentEntry.content.trim().length>20){aiPromptBar.style.display='flex'};updateAiButtonState()}

// ==========================================================
// Module 2: AI 陪伴对话
// ==========================================================
function renderChatMessages(){chatMessages.innerHTML='';if(chatHistory.length===0){chatMessages.innerHTML=`<div class="chat-welcome"><div class="welcome-bubble"><p>你好呀，我是${AI_PERSONA.name} ${AI_PERSONA.emoji}</p><p>我会用温暖的方式陪伴你，倾听你的心情。你可以：</p><ul><li>告诉我今天发生了什么</li><li>分享你的感受和情绪</li><li>让我帮你分析今天的日记</li></ul><p class="welcome-note">我会一直在这里，不评判、不说教 🌸</p></div></div>`;return}chatHistory.forEach(m=>{appendChatBubble(m.role,m.content)})}
function appendChatBubble(role,content){const welcome=chatMessages.querySelector('.chat-welcome');if(welcome)welcome.remove();const div=document.createElement('div');div.className='chat-msg '+role;const avatarEmoji=role==='companion'?AI_PERSONA.emoji:'👤';div.innerHTML=`<div class="chat-msg-avatar">${avatarEmoji}</div><div class="chat-msg-bubble">${content.replace(/\\n/g,'<br>').replace(/\n/g,'<br>')}</div>`;chatMessages.appendChild(div);chatMessages.scrollTop=chatMessages.scrollHeight}
async function sendChatMessage(msg){if(!msg.trim())return;appendChatBubble('user',msg);chatHistory.push({role:'user',content:msg,time:new Date().toISOString()});chatInput.value='';if(!isApiConfigured()){appendChatBubble('companion','请先在设置中配置API Key，我才能陪你聊天哦 💝');return}try{const contextEntry=currentEntry;let contextText='';if(contextEntry&&contextEntry.content){contextText=`\n\n（用户今天的日记：${contextEntry.title||'无标题'} - ${contextEntry.content.slice(0,300)}）`}const sp=`你是${AI_PERSONA.name}💝，一位${AI_PERSONA.style}的AI陪伴者。${AI_PERSONA.tone}。核心原则：${AI_PERSONA.principles.join('；')}。回应用户时保持温暖自然，像朋友聊天。2-4句话即可，不要太长。`;const recent=chatHistory.slice(-6).map(m=>`${m.role==='user'?'用户':'小暖'}: ${m.content}`).join('\n');const result=await callAIAPI([{role:'system',content:sp},{role:'user',content:`最近的对话：\n${recent}\n\n用户说：${msg}${contextText}\n\n请以小暖的口吻温暖回应。`}]);const reply=result.choices[0]?.message?.content||'嗯...我在听 💝';appendChatBubble('companion',reply);chatHistory.push({role:'companion',content:reply,time:new Date().toISOString()});await saveChatHistory()}catch(err){console.error(err);appendChatBubble('companion','抱歉，我现在有点走神...请稍后再试 💝')}}
function clearChat(){chatHistory=[];renderChatMessages();saveChatHistory()}

// ==========================================================
// Module 3: 情绪趋势
// ==========================================================
function getAnalyzedEntries(days){const cutoff=new Date();cutoff.setDate(cutoff.getDate()-days);cutoff.setHours(0,0,0,0);return allEntries.filter(e=>e.aiAnalysis).filter(e=>new Date(e.aiAnalysis.analyzedAt)>=cutoff).sort((a,b)=>a.date.localeCompare(b.date))}
function calcTrendsStats(analyzed){const total=analyzed.length;if(!total)return{total:0,avg:'--',trend:'--',primary:'--'};const scores=analyzed.map(e=>e.aiAnalysis.score).filter(Boolean);const avg=scores.length?(scores.reduce((a,b)=>a+b,0)/scores.length).toFixed(1):'--';let trend='--';if(scores.length>=4){const h=Math.floor(scores.length/2);const ra=scores.slice(-h).reduce((a,b)=>a+b,0)/h;const oa=scores.slice(0,h).reduce((a,b)=>a+b,0)/h;const d=ra-oa;trend=d>1?'↑ 上升':d<-1?'↓ 下降':'→ 平稳'}const ec={};analyzed.forEach(e=>{const em=e.aiAnalysis.primaryEmotion;if(em)ec[em]=(ec[em]||0)+1});let primary='--',max=0;for(const[em,c]of Object.entries(ec)){if(c>max){max=c;primary=em}}return{total,avg,trend,primary}}
function renderSummaryCards(stats){sumTotal.textContent=stats.total;sumAvg.textContent=stats.avg;sumTrend.textContent=stats.trend;sumPrimary.textContent=stats.primary!=='--'?(EMOTION_EMOJIS[stats.primary]||'')+' '+stats.primary:'--'}

function drawLineChart(analyzed){const canvas=lineChart,ctx=canvas.getContext('2d');const container=canvas.parentElement;const w=container.clientWidth,h=container.clientHeight||280,dpr=window.devicePixelRatio||1;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.scale(dpr,dpr);const pad={top:20,right:20,bottom:36,left:36},cw=w-pad.left-pad.right,ch=h-pad.top-pad.bottom;const last7=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const ds=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;const entry=analyzed.find(e=>e.date===ds);last7.push({label:`${d.getMonth()+1}/${d.getDate()}`,score:entry?entry.aiAnalysis.score:null,emotion:entry?entry.aiAnalysis.primaryEmotion:null})}ctx.clearRect(0,0,w,h);if(!last7.some(d=>d.score!=null)){lineChartEmpty.style.display='block';lineChartEmpty.textContent='暂无足够数据';ctx.fillStyle='#B2BEC3';ctx.font='13px -apple-system,sans-serif';ctx.textAlign='center';ctx.fillText('暂无分析数据',w/2,h/2);return}lineChartEmpty.style.display='none';const yToY=v=>pad.top+ch-((v-1)/9)*ch;ctx.strokeStyle='#E8E8E8';ctx.lineWidth=1;ctx.fillStyle='#636E72';ctx.font='10px -apple-system,sans-serif';ctx.textAlign='right';for(let v=1;v<=10;v+=2){const y=yToY(v);ctx.beginPath();ctx.moveTo(pad.left,y);ctx.lineTo(w-pad.right,y);ctx.stroke();ctx.fillText(v,pad.left-6,y+4)}ctx.textAlign='center';const xStep=cw/6;last7.forEach((d,i)=>{ctx.fillText(d.label,pad.left+i*xStep,h-pad.bottom+18)});const points=last7.map((d,i)=>({x:pad.left+i*xStep,y:yToY(d.score),score:d.score,emotion:d.emotion})).filter(p=>p.score!=null);if(points.length>=2){const g=ctx.createLinearGradient(0,pad.top,0,pad.top+ch);g.addColorStop(0,'rgba(108,92,231,0.2)');g.addColorStop(1,'rgba(108,92,231,0.02)');ctx.beginPath();ctx.moveTo(points[0].x,pad.top+ch);points.forEach(p=>ctx.lineTo(p.x,p.y));ctx.lineTo(points[points.length-1].x,pad.top+ch);ctx.closePath();ctx.fillStyle=g;ctx.fill();ctx.beginPath();ctx.moveTo(points[0].x,points[0].y);for(let i=1;i<points.length;i++){const cx=(points[i-1].x+points[i].x)/2;ctx.bezierCurveTo(cx,points[i-1].y,cx,points[i].y,points[i].x,points[i].y)}ctx.strokeStyle='#6C5CE7';ctx.lineWidth=2.5;ctx.stroke()}points.forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,5,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle=EMOTION_COLORS[p.emotion]||'#6C5CE7';ctx.lineWidth=2.5;ctx.stroke();ctx.beginPath();ctx.arc(p.x,p.y,2.5,0,Math.PI*2);ctx.fillStyle=EMOTION_COLORS[p.emotion]||'#6C5CE7';ctx.fill();ctx.fillStyle='#2D3436';ctx.font='bold 10px -apple-system,sans-serif';ctx.textAlign='center';ctx.fillText(p.score,p.x,p.y-10)})}

function drawBarChart(analyzed){const canvas=barChart,ctx=canvas.getContext('2d');const container=canvas.parentElement;const w=container.clientWidth,h=container.clientHeight||280,dpr=window.devicePixelRatio||1;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.scale(dpr,dpr);const pad={top:20,right:20,bottom:48,left:38},cw=w-pad.left-pad.right,ch=h-pad.top-pad.bottom;const emotionKeys=['快乐','平静','焦虑','低落','压力大','兴奋','疲惫','满足','孤独','感恩'];const counts={};emotionKeys.forEach(k=>counts[k]=0);analyzed.forEach(e=>{const em=e.aiAnalysis.primaryEmotion;if(em&&counts.hasOwnProperty(em))counts[em]++});const total=Object.values(counts).reduce((a,b)=>a+b,0);ctx.clearRect(0,0,w,h);if(!total){barChartEmpty.style.display='block';barChartEmpty.textContent='暂无分析数据';ctx.fillStyle='#B2BEC3';ctx.font='13px -apple-system,sans-serif';ctx.textAlign='center';ctx.fillText('暂无分析数据',w/2,h/2);return}barChartEmpty.style.display='none';const active=emotionKeys.filter(k=>counts[k]>0);const yMax=Math.ceil(Math.max(...Object.values(counts),1)*1.2)||5;ctx.strokeStyle='#E8E8E8';ctx.lineWidth=1;ctx.fillStyle='#636E72';ctx.font='10px -apple-system,sans-serif';ctx.textAlign='right';const ySteps=Math.min(yMax,5);for(let i=0;i<=ySteps;i++){const val=Math.round((yMax/ySteps)*i);const y=pad.top+ch-(val/yMax)*ch;ctx.beginPath();ctx.moveTo(pad.left,y);ctx.lineTo(w-pad.right,y);ctx.stroke();ctx.fillText(val,pad.left-6,y+4)}const barW=Math.min(38,cw/active.length*0.6);const gap=cw/active.length;active.forEach((em,i)=>{const x=pad.left+i*gap+(gap-barW)/2;const barH=(counts[em]/yMax)*ch;const y=pad.top+ch-barH;const g=ctx.createLinearGradient(x,y,x,pad.top+ch);g.addColorStop(0,EMOTION_COLORS[em]||'#6C5CE7');g.addColorStop(1,(EMOTION_COLORS[em]||'#6C5CE7')+'88');ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(x,y,barW,barH,[5,5,0,0]);ctx.fill();ctx.fillStyle='#2D3436';ctx.font='bold 11px -apple-system,sans-serif';ctx.textAlign='center';ctx.fillText(counts[em],x+barW/2,y-8);ctx.fillStyle='#636E72';ctx.font='9px -apple-system,sans-serif';ctx.save();ctx.translate(x+barW/2,pad.top+ch+14);ctx.rotate(-0.4);ctx.fillText((EMOTION_EMOJIS[em]||'')+em,0,0);ctx.restore()})}

function refreshTrends(){const a7=getAnalyzedEntries(7),a30=getAnalyzedEntries(30);renderSummaryCards(calcTrendsStats(a30));renderTagCloud();requestAnimationFrame(()=>{requestAnimationFrame(()=>{drawLineChart(a7);drawBarChart(a30)})})}

// ==========================================================
// Module 4: 历史记录
// ==========================================================
function renderHistoryTimeline(){if(!allEntries.length){historyStats.style.display='none';timeline.innerHTML='<div class="empty-state">📝 还没有日记<br><span style="font-size:11px;color:var(--txt-lighter)">点击底部「日记」开始写第一篇吧 ✨</span></div>';return}const now=new Date();const thisMonth=allEntries.filter(e=>e.date.startsWith(`${now.getFullYear()}-${pad(now.getMonth()+1)}`));hstatTotal.textContent=allEntries.length;hstatMonth.textContent=thisMonth.length;hstatStarred.textContent=allEntries.filter(e=>e.isStarred).length;hstatAnalyzed.textContent=allEntries.filter(e=>e.aiAnalysis).length;historyStats.style.display='grid';const sorted=[...allEntries].sort((a,b)=>b.date.localeCompare(a.date));timeline.innerHTML=sorted.map(e=>{const snippet=(e.content||'').replace(/\n/g,' ').slice(0,60);const moodEmoji=e.mood?({'happy':'😊','neutral':'😐','sad':'😢','anxious':'😰','tired':'😴'}[e.mood]||''):'';const starCls=e.isStarred?' starred':'';const aiBadge=e.aiAnalysis?`<span class="emotion-badge" style="background:${EMOTION_COLORS[e.aiAnalysis.primaryEmotion]||'#6C5CE7'}">${EMOTION_EMOJIS[e.aiAnalysis.primaryEmotion]||''} ${e.aiAnalysis.primaryEmotion||''} ${e.aiAnalysis.score||''}/10</span>`:'';const fmtDate=formatDateCN(e.date);return`<div class="timeline-entry${starCls}" data-date="${e.date}"><div class="timeline-entry-header"><span class="timeline-entry-date">${fmtDate}</span>${moodEmoji?`<span class="timeline-entry-mood">${moodEmoji}</span>`:''}${e.isStarred?'<span class="timeline-entry-star">⭐</span>':''}</div><div class="timeline-entry-title">${escapeHtml(e.title||'无标题')}</div><div class="timeline-entry-preview">${escapeHtml(snippet)||'空内容'}</div>${aiBadge?`<div class="timeline-entry-badges">${aiBadge}</div>`:''}</div>`}).join('');timeline.querySelectorAll('.timeline-entry').forEach(el=>{el.addEventListener('click',()=>selectDate(el.dataset.date))})}

// ==========================================================
// 迷你日历
// ==========================================================
function renderMiniCalendar(){const now=new Date();const y=calMiniYear||now.getFullYear();const m=calMonthIdx!==undefined?calMonthIdx:now.getMonth();calMonthIdx=m;calMiniYear=y;calMiniMonth.textContent=`${y}年${m+1}月`;const today=todayStr();const fd=new Date(y,m,1).getDay();const dim=new Date(y,m+1,0).getDate();const pdim=new Date(y,m,0).getDate();const weekdays=['日','一','二','三','四','五','六'];let html='<div class="cal-mini-weekdays">'+weekdays.map(d=>`<span>${d}</span>`).join('')+'</div><div class="cal-mini-grid" style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center">';for(let i=fd-1;i>=0;i--){const d=pdim-i;html+=`<div class="cal-mini-day other">${d}</div>`}for(let d=1;d<=dim;d++){const ds=`${y}-${pad(m+1)}-${pad(d)}`;let cls='cal-mini-day';if(ds===today)cls+=' today';if(ds===selectedDate)cls+=' selected';if(findEntryByDate(ds))cls+=' has-entry';html+=`<div class="${cls}" data-date="${ds}" style="position:relative">${d}</div>`}const total=fd+dim;const rem=total%7===0?0:7-total%7;for(let d=1;d<=rem;d++)html+=`<div class="cal-mini-day other">${d}</div>`;html+='</div>';calMiniGrid.innerHTML=html;calMiniGrid.querySelectorAll('.cal-mini-day:not(.other)').forEach(el=>{el.addEventListener('click',()=>selectDate(el.dataset.date))})}

// ==========================================================
// API 设置面板
// ==========================================================
function openApiSettings(){populateApiForm();apiSettingsModal.style.display='flex'}
function closeApiSettings(){apiSettingsModal.style.display='none'}

// ==========================================================
// 登录屏切换
// ==========================================================
function showLoginScreen(){loginScreen.classList.add('active');appScreen.classList.remove('active');if(isFirstTime()){loginSubtitle.textContent='首次使用，请设置你的密码';loginBtn.textContent='🔐 设置密码';confirmGroup.style.display='block'}else{loginSubtitle.textContent='输入密码以解锁你的日记';loginBtn.textContent='🔓 解锁日记';confirmGroup.style.display='none'}passwordInput.focus()}
async function showAppScreen(){loginScreen.classList.remove('active');appScreen.classList.add('active');await loadEntries();await loadApiConfig();await loadChatHistory();populateApiForm();const now=new Date();calMiniYear=now.getFullYear();calMonthIdx=now.getMonth();selectedDate=todayStr();currentEntry=findEntryByDate(selectedDate);aiPromptDismissed=!!(currentEntry&&currentEntry.aiAnalysis);switchModule('diary');if(!localStorage.getItem('diary_welcomed')){welcomeBanner.style.display='block';localStorage.setItem('diary_welcomed','1')}}

// ==========================================================
// 事件处理
// ==========================================================

// 底部导航
navItems.forEach(item=>{item.addEventListener('click',()=>switchModule(item.dataset.module))});

// 登录
togglePwdBtn.addEventListener('click',()=>{const v=passwordInput.type==='password';passwordInput.type=v?'text':'password';togglePwdBtn.textContent=v?'🙈':'👁️';if(confirmInput)confirmInput.type=v?'text':'password'});
loginForm.addEventListener('submit',async e=>{e.preventDefault();const pw=passwordInput.value;if(!pw){showLoginError('请输入密码');return}if(pw.length<4){showLoginError('密码至少需要4个字符');return}if(isFirstTime()){if(pw!==confirmInput.value){showLoginError('两次输入的密码不一致');return}try{loginBtn.textContent='⏳ 正在加密...';loginBtn.disabled=true;await setupPassword(pw);await showAppScreen()}catch(err){console.error('[Auth] 设置失败:',err);showLoginError('设置失败，请打开控制台查看详情');loginBtn.textContent='🔐 设置密码';loginBtn.disabled=false}}else{try{loginBtn.textContent='⏳ 正在解密...';loginBtn.disabled=true;const ok=await unlock(pw);if(ok){await showAppScreen()}else{showLoginError('密码错误，请重试');passwordInput.value='';passwordInput.focus()}}catch(err){console.error('[Auth] 异常:',err);showLoginError('数据异常，正在重置...');clearAuthData();setTimeout(()=>showLoginScreen(),500)}loginBtn.textContent='🔓 解锁日记';loginBtn.disabled=false}});
function showLoginError(msg){loginError.textContent=msg;loginError.classList.add('visible');loginError.parentElement.classList.add('shake');setTimeout(()=>loginError.parentElement.classList.remove('shake'),400)}
passwordInput.addEventListener('input',()=>loginError.classList.remove('visible'));

// 退出
document.getElementById('logout-confirm-btn').addEventListener('click',()=>{if(isDirty)doSave();logout();logoutModal.style.display='none'});
document.getElementById('logout-cancel-btn').addEventListener('click',()=>{logoutModal.style.display='none'});
logoutModal.addEventListener('click',e=>{if(e.target===logoutModal)logoutModal.style.display='none'});

// 日记编辑
diaryTitle.addEventListener('input',triggerAutoSave);
diaryContent.addEventListener('input',()=>{triggerAutoSave();updateWordCount();diaryContent.style.height='auto';diaryContent.style.height=diaryContent.scrollHeight+'px';if(!aiPromptDismissed&&!currentEntry?.aiAnalysis&&diaryContent.value.trim().length>20){aiPromptBar.style.display='flex'}updateAiButtonState()});document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='s'){e.preventDefault();if(isDirty&&currentEntry)doSave()}});

// UX: 欢迎快捷输入
document.querySelectorAll('.welcome-chip').forEach(chip=>{chip.addEventListener('click',()=>{const prompt=chip.dataset.prompt;diaryContent.value=prompt;diaryContent.focus();diaryContent.setSelectionRange(prompt.length,prompt.length);diaryContent.dispatchEvent(new Event('input'))})});
// UX: 欢迎横幅关闭
welcomeBannerDismiss.addEventListener('click',()=>{welcomeBanner.style.display='none'});
// 快速心情
document.querySelectorAll('.mood-dot').forEach(b=>{b.addEventListener('click',()=>{if(b.classList.contains('active')){b.classList.remove('active')}else{document.querySelectorAll('.mood-dot').forEach(x=>x.classList.remove('active'));b.classList.add('active')}triggerAutoSave()})});

// 星标和删除
btnStar.addEventListener('click',()=>{if(!currentEntry)return;currentEntry.isStarred=!currentEntry.isStarred;btnStar.classList.toggle('starred',currentEntry.isStarred);triggerAutoSave()});
btnDelete.addEventListener('click',()=>{if(!currentEntry)return;deleteDateText.textContent=formatDateCN(currentEntry.date);deleteModal.style.display='flex'});
deleteCancel.addEventListener('click',()=>deleteModal.style.display='none');
deleteModal.addEventListener('click',e=>{if(e.target===deleteModal)deleteModal.style.display='none'});
deleteConfirm.addEventListener('click',async()=>{if(!currentEntry)return;try{await deleteEntryById(currentEntry.id);deleteModal.style.display='none';currentEntry=null;isDirty=false;aiPromptDismissed=true;renderDiaryEditor();renderHistoryTimeline();renderMiniCalendar()}catch(err){console.error(err)}});

// AI 分析
btnAiAnalyze.addEventListener('click',()=>{if(!currentEntry&&!diaryContent.value.trim()){alert('请先写一些日记内容');return}analyzeEmotion('quick')});
aiPromptQuick.addEventListener('click',()=>analyzeEmotion('quick'));
aiPromptCompanion.addEventListener('click',()=>analyzeEmotion('companion'));
aiPromptDismiss.addEventListener('click',()=>{aiPromptDismissed=true;aiPromptBar.style.display='none'});
aiModalCloseBtn.addEventListener('click',()=>aiModal.style.display='none');
aiModal.addEventListener('click',e=>{if(e.target===aiModal)aiModal.style.display='none'});

// AI 陪伴聊天
chatSendBtn.addEventListener('click',()=>sendChatMessage(chatInput.value));
chatInput.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendChatMessage(chatInput.value)}});
chatQuick.querySelectorAll('.chat-quick-btn').forEach(b=>{b.addEventListener('click',()=>sendChatMessage(b.dataset.msg))});
companionSettingsBtn.addEventListener('click',()=>openApiSettings());

// API 设置
saveApiConfigBtn.addEventListener('click',async()=>{const pk=apiKeyInput.value.trim();if(!pk){alert('请输入API Key');return}apiConfig={provider:apiProvider.value,apiKey:pk,model:apiModelInput.value.trim()||'deepseek-chat'};try{await saveApiConfigToStorage();saveApiConfigBtn.textContent='✅ 已保存';saveApiConfigBtn.style.background='var(--c-success)';setTimeout(()=>{saveApiConfigBtn.textContent='💾 保存设置';saveApiConfigBtn.style.background=''},1500);closeApiSettings()}catch{alert('保存失败')}});
apiSettingsCancelBtn.addEventListener('click',closeApiSettings);
apiSettingsModal.addEventListener('click',e=>{if(e.target===apiSettingsModal)closeApiSettings()});
apiProvider.addEventListener('change',()=>{const p=apiProvider.value;apiModelInput.value=p==='openai'?'gpt-3.5-turbo':'deepseek-chat'});
document.querySelector('.toggle-api-key').addEventListener('click',()=>{const v=apiKeyInput.type==='password';apiKeyInput.type=v?'text':'password';document.querySelector('.toggle-api-key').textContent=v?'🙈':'👁️'});

// 迷你日历翻月
calMiniPrev.addEventListener('click',()=>{calMonthIdx--;if(calMonthIdx<0){calMonthIdx=11;calMiniYear--}renderMiniCalendar()});
calMiniNext.addEventListener('click',()=>{calMonthIdx++;if(calMonthIdx>11){calMonthIdx=0;calMiniYear++}renderMiniCalendar()});

// 趋势窗口大小重绘
let resizeTO;window.addEventListener('resize',()=>{if(currentModule==='trends'){clearTimeout(resizeTO);resizeTO=setTimeout(refreshTrends,250)}});

// MVP: 每日总结交互
dsRefresh.addEventListener('click',()=>analyzeEmotion('quick'));
dsCompanion.addEventListener('click',()=>analyzeEmotion('companion'));
// MVP: 陪伴入口
btnCompanionBanner.addEventListener('click',()=>switchModule('companion'));
// MVP: 月度报告
btnMonthlyReport.addEventListener('click',doGenerateMonthlyReport);
reportCloseBtn.addEventListener('click',closeReport);
reportModal.addEventListener('click',e=>{if(e.target===reportModal)closeReport()});
reportChatBtn.addEventListener('click',()=>{closeReport();switchModule('companion')});
// 修改密码
btnChangePwd.addEventListener('click',()=>{oldPasswordInput.value='';newPasswordInput.value='';confirmNewPasswordInput.value='';changePwdStatus.textContent='';changePwdStatus.className='change-pwd-status';changePwdModal.style.display='flex';oldPasswordInput.focus()});
changePwdCancelBtn.addEventListener('click',()=>changePwdModal.style.display='none');
changePwdModal.addEventListener('click',e=>{if(e.target===changePwdModal)changePwdModal.style.display='none'});
changePwdConfirmBtn.addEventListener('click',async()=>{
  const oldPw=oldPasswordInput.value;
  const newPw=newPasswordInput.value;
  const confirmPw=confirmNewPasswordInput.value;
  if(!oldPw){changePwdStatus.textContent='请输入旧密码';changePwdStatus.className='change-pwd-status error';return}
  if(!newPw||newPw.length<4){changePwdStatus.textContent='新密码至少需要4个字符';changePwdStatus.className='change-pwd-status error';return}
  if(newPw!==confirmPw){changePwdStatus.textContent='两次输入的新密码不一致';changePwdStatus.className='change-pwd-status error';return}
  if(oldPw===newPw){changePwdStatus.textContent='新密码不能与旧密码相同';changePwdStatus.className='change-pwd-status error';return}
  changePwdConfirmBtn.disabled=true;changePwdStatus.textContent='⏳ 正在验证并重加密数据...';changePwdStatus.className='change-pwd-status loading';
  try{
    await changePassword(oldPw,newPw);
    changePwdStatus.textContent='✅ 密码修改成功！请使用新密码登录';changePwdStatus.className='change-pwd-status success';
    setTimeout(()=>{changePwdModal.style.display='none';logout()},1500);
  }catch(err){
    console.error('[Pwd] 修改失败:',err);
    changePwdStatus.textContent='❌ '+(err.message||'修改失败');
    changePwdStatus.className='change-pwd-status error';
    changePwdConfirmBtn.disabled=false;
  }
});
// Esc 关闭弹窗
document.addEventListener('keydown',e=>{if(e.key==='Escape'){[deleteModal,aiModal,apiSettingsModal,logoutModal,reportModal,changePwdModal].forEach(m=>{if(m.style.display==='flex')m.style.display='none'})}});

// ==========================================================
// 初始化
// ==========================================================
(function init(){console.log('[Init] 项目启动 — localStorage 检查');console.log('[Init] secure_diary_auth:',sGet(STORAGE_AUTH)?'✅':'❌');console.log('[Init] diary_salt (旧格式):',localStorage.getItem('diary_salt')?'⚠️ 残留':'✅ 无');if(localStorage.getItem('diary_salt')){console.warn('[Init] 🗑️ 清除旧格式 diary_salt/diary_verify');localStorage.removeItem('diary_salt');localStorage.removeItem('diary_verify')}showLoginScreen()})();
