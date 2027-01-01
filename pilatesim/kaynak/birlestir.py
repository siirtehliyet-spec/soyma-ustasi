import re
s=open('/tmp/mainw/pilatesim/web/index.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:80],s.count(a));s=s.replace(a,b)
i=s.index('<style>')+7;j=s.index('</style>');s=s[:i]+'\n'+open('yeni.css').read()+s[j:]
s=re.sub(r'<link href="https://fonts.googleapis[^>]*>\n','',s)
s=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="description" content="Pilates stüdyona katıl, dersini ayırt, ders hakkını takip et.">',s)
s=s.replace('content="#F7F5FB"','content="#F6F5FB"').replace('href="icon-512.png"><meta name="apple','href="apple-touch-icon.png"><meta name="apple')
a=s.index('/* ================== MÜŞTERİ UYGULAMASI');b=s.index('/* ================== GENEL');la=s.index('function lgAct(v){');lb=s.index('function renderCust(){')
s=s[:a]+open('yeni.js').read().replace('/*LGACT*/',s[la:lb])+s[b:]
# api islemleri
r("if(r.msg)toast(r.msg);if(after)after(r);","if(r.msg)toast(r.msg);if(after)after(r);",1)
r("for(const k of ['studios','classes','books','packs','mem','pays','reqs','users'])","for(const k of ['studios','classes','books','packs','mem','pays','reqs','users','ads','kasa','rreqs','team','coachpay','anns','sys','hak','proinc','msgs'])")
r("if(v=g('data-rejreq'))return act('rejreq',{req:v}),1;","""if(v=g('data-rejreq'))return act('rejreq',{req:v}),1;
  if(v=g('data-att')){const [b,x]=v.split(':'),k=D.books.find(y=>y.id===b);k.att=+x;rosterModal(k.cls);api('/api/act',{type:'att',data:{book:b,v:+x}}).catch(e=>toast(e.message));return 1}
  if(v=g('data-addb'))return act('addbook',{cls:v,user:val('adU')},()=>setTimeout(()=>rosterModal(v),350)),1;
  if(v=g('data-delpay2'))return act('delpay',{pay:v}),1;
  if(v=g('data-delpack2'))return act('delpack',{pack:v}),1;
  if(v=g('data-link')){const z=$('lkS');if(z&&!z.checked)return toast('Önce aradığını işaretle'),1;return act('linkreq',{req:v,user:val('lkU'),sure:z?1:0}),1}
  if(v=g('data-edcgo'))return act('editcls',{cls:v,name:val('eN'),coach:val('eC'),time:val('eT'),cap:+val('eK')}),1;
  if(v=g('data-edmgo'))return act('editmem',{mem:v,left:+val('xL'),end:val('xE')}),1;
  if(v=g('data-owngo'))return act('setowner',{studio:v,email:val('oM')}),1;
  if(g('data-logoutall'))return api('/api/auth/logout',{all:1}).then(()=>{cikis();toast('Bütün cihazlardan çıkıldı')}).catch(e=>toast(e.message)),1;
  if(v=g('data-togad'))return act('togad',{ad:v}),1;
  if(v=g('data-delad'))return act('delad',{ad:v}),1;
  if(g('data-savead'))return act('savead',{firm:val('rF'),title:val('rT'),body:val('rB'),url:val('rU'),btn:val('rN'),until:val('rE'),city:val('rC'),tone:val('rR')}),1;
  if(v=g('data-adc')){api('/api/act',{type:'adclick',data:{id:v}}).catch(()=>{});return 0}""")
r("const ru=D.ui.reqUser;D.ui.reqUser=null;return act('savemem',{studio:D.ui.sStudio,","const ru=D.ui.reqUser;return act('savemem',{user:D.ui.renU||undefined,studio:D.ui.sStudio,")
r("if(g('data-newmem')){D.ui.reqUser=null;return memModal(),1}","if(g('data-newmem')){D.ui.reqUser=null;return memModal(),1}\n  if(v=g('data-renew')){D.ui.reqUser=null;return memModal(v),1}")
r("repeat:$('cR').checked}),1;","repeat:$('cR').checked}),1;")
r("const [sid,plan]=v.split(':');return act('setplan',{studio:sid,plan}),1","const [sid,plan,months]=v.split(':');return act('setplan',{studio:sid,plan,months:+months||0}),1")
r("if(v=g('data-join'))return act('join',{studio:v}),1;","if(g('data-join'))return act('join',{code:val('jK')},()=>{D.ui.jk='';D.ui.cTab='home';save()}),1;\n  if(g('data-newcode'))return act('newcode',{studio:D.ui.sStudio}),1;")
r("if(v=g('data-join')){D.reqs=D.reqs||[];D.reqs.push({id:uid(),user:ME,studio:v,","if(g('data-newcode')){st(D.ui.sStudio).code=uid().toUpperCase().replace(/[^A-Z2-9]/g,'').padEnd(6,'K').slice(0,6);close_();toast('Yeni kod hazır');return save()}\n  if(g('data-join')){const z=D.studios.find(x=>x.code===$('jK').value.trim().toUpperCase()&&x.status==='approved');if(!z)return toast('Bu kodla stüdyo bulunamadı. Demo kodu: NEFES4');v=z.id;if(D.mem.some(m=>m.user===ME&&m.studio===v))return toast('Bu stüdyonun zaten üyesisin');D.reqs=D.reqs||[];if(D.reqs.some(x=>x.user===ME&&x.studio===v))return toast('İsteğin zaten stüdyoda');D.reqs.push({id:uid(),user:ME,studio:v,")
r("{id:s1,name:'Denge Pilates',","{id:s1,code:'DENGE7',name:'Denge Pilates',");r("{id:s2,name:'Nefes Reformer Studio',","{id:s2,code:'NEFES4',name:'Nefes Reformer Studio',");r("{id:s3,name:","{id:s3,code:'CORE28',name:")
r("  if(API){const p=location.pathname.slice(","  if(API){const k=(location.search.match(/[?&]k=([A-Za-z0-9]{6})/)||[])[1];if(k){D.ui.jk=k.toUpperCase();D.ui.cTab='find'}}\n  if(API){const p=location.pathname.slice(")
r("if(g('data-savepay'))return act('savepay',{studio:D.ui.sStudio,user:val('pU'),amt:+val('pA'),type:val('pT')}),1;","""if(g('data-savepay')){const u=val('pU'),a=para(val('pA')),t=val('pT'),k=debt(u,D.ui.sStudio)-a;if(!a)return toast('Tutar gir'),1;return act('savepay',{studio:D.ui.sStudio,user:u,amt:a,type:t,date:val('pD')},()=>odemeOk(u,a,t,k)),1}
  if(v=g('data-ksave'))return act('savekasa',kasaGonder(v)),1;
  if(v=g('data-kokgo'))return act('okkasa',{id:v,amt:para(val('oA')),type:val('oT')}),1;
  if(v=g('data-kdelgo'))return act('delkasa',{id:v}),1;""")
r("paid:+val('mPaid')||0,","paid:para(val('mPaid')),payType:val('mPT'),")
r("price:+val('kP')","price:para(val('kP'))");r("price:+$('kP').value","price:para($('kP').value)")
r("const a=+$('pA').value;if(!(a>0))return toast('Tutar gir');D.pays.push({id:uid(),user:$('pU').value,studio:D.ui.sStudio,amt:a,type:$('pT').value,date:ds(today())});close_();toast('Ödeme kaydedildi · üyenin uygulamasında güncellendi');return save()","const a=para($('pA').value),u=$('pU').value,t=$('pT').value,d=$('pD').value;if(!a)return toast('Tutar gir');if(!d||d>ds(today()))return toast('Ödeme tarihi ileri olamaz');D.pays.push({id:uid(),user:u,studio:D.ui.sStudio,amt:a,type:t,date:d});save();return odemeOk(u,a,t,debt(u,D.ui.sStudio))")
r("const pd=+$('mPaid').value;","const pd=para($('mPaid').value);");r("amt:pd,type:'Nakit',","amt:pd,type:$('mPT').value,")
r("setToken('');D.ui.auth=null;D.ui.lg={step:'start'};D.ui.cTab='home';render();return 1}","cikis();return 1}")
r("{close_();setToken('');D.ui.auth=null;D.ui.lg={step:'start'};toast('Hesabın silindi');render()}","{close_();cikis();toast('Hesabın silindi')}")
r("function setToken(t){","// Çıkışta bir önceki kişinin hiçbir bilgisi telefonda kalmaz\nfunction cikis(){setToken('');for(const k of ['studios','classes','books','packs','mem','pays','reqs','users','ads','kasa','rreqs','team','coachpay','anns','sys','hak','proinc','msgs'])D[k]=[];D.meInfo=null;D.unread=0;const pf=D.ui.pf;D.ui={auth:null,lg:{step:'start'},cTab:'home',sTab:'today',aTab:'apps',day:null,role:viewOf()==='admin'?'admin':'cust',pf};close_();save()}\nfunction setToken(t){")
r("if(r.status===401&&!path.startsWith('/api/auth')){setToken('');D.ui.auth=null;render()}","if(r.status===401&&!path.startsWith('/api/auth')&&TOKEN)cikis();")
r("D.ui.auth=j.me.needsProfile?null:j.me.via;\n","D.ui.auth=j.me.needsProfile?null:j.me.via;try{localStorage.setItem('pil_yol',j.me.via)}catch(e){}\n")
r("Bu işlem geri alınamaz.","Bu işlem geri alınamaz.${(D.meInfo&&(D.meInfo.staff||[]).length)?' <b>Stüdyo panelin de sahipsiz kalır.</b>':''}")
r("payType:val('mPT'),reqUser:ru||undefined}),1}","payType:val('mPT'),ayri:D.ui.ayri?1:0,reqUser:ru||undefined}),1}")
r("  catch(e){toast(e.message)}\n}\nconst val=","  catch(e){if(type==='savemem'&&/Ayrı bir kişiyse/.test(e.message)&&$('mA')){$('mA').innerHTML=`<div class=\"demo\" style=\"text-align:left\">${esc(e.message)}<label class=\"row\" style=\"margin-top:8px\"><input type=\"checkbox\" onchange=\"D.ui.ayri=this.checked\">Ayrı kişi, aynı telefonu kullanıyorlar</label></div>`;return}toast(e.message)}\n}\nconst val=")
r("const N=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.SocialLogin;\n      let r;","const N=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.SignInWithApple;\n      let r;")
r("const x=await N.login({provider:'apple',options:{scopes:['email','name']}});r={identityToken:x.result.idToken,authorizationCode:x.result.authorizationCode,givenName:x.result.profile&&x.result.profile.givenName,familyName:x.result.profile&&x.result.profile.familyName}","const x=(await N.authorize({clientId:'com.hozancelepkolu.pilatesim',redirectURI:window.PILATESIM_API+'/',scopes:'email name'})).response;r={identityToken:x.identityToken,authorizationCode:x.authorizationCode,givenName:x.givenName,familyName:x.familyName}")
r("api('/api/config').then(c=>{CONF=c})","api('/api/config').then(c=>{CONF=c;if(!D.ui.auth&&!(D.ui.lg&&D.ui.lg.step!=='start'))render()})");r("/popup_closed|cancel/i","/popup_closed|cancel|1001|1000/i")
r("  $('app').innerHTML=D.ui.role==='cust'?","  if(API&&TOKEN&&!YUK&&!(D.ui.lg&&D.ui.lg.step==='profile')){$('app').className='wrap';$('app').innerHTML=bekleEkran();return}\n  $('app').innerHTML=D.ui.role==='cust'?")
r("}catch(e){toast(e.message)}\n  LOADING=false;save();","YUK=1;YHATA=''}catch(e){YHATA=e.message;if(YUK)toast(e.message)}\n  LOADING=false;save();")
r("return act('book',{cls:v}),1;","return act('book',{cls:v},()=>pushKur(1)),1;")
r("if(g('data-notifs')){api(","if(g('data-notifs')){pushKur(1);api(")
r("body:body?JSON.stringify(body):undefined});","body:body?JSON.stringify(body):undefined}).catch(()=>{throw new Error('İnternet bağlantısı yok, tekrar dene')});")
r("if(v=g('data-st')){D.ui.sTab=v;save();loadState();return 1}","if(v=g('data-st')){D.ui.sTab=v;save();loadState();if(v==='bil')pushKur(1);return 1}")
r("""<div class="mut">${esc(L.mail)} adresine gönderdik. Kod 10 dakika geçerli.</div>""","""<div class="mut">${L.code&&API?'Bu bir örnek hesap, kod aşağıda.':esc(L.mail)+' adresine gönderdik. Kod 10 dakika geçerli.'}</div>""")
r("Test modu, e-posta gitmiyor. Kod: <b>","${API?'Örnek hesap kodu':'Demo, e-posta gitmiyor. Kod'}: <b>")
r("L.step='code';toast('Kod gönderildi, e-postanı kontrol et')","L.step='code';if(!L.code)toast('Kod gönderildi, e-postanı kontrol et')")
# giris ekrani: uye / studyo ayri
r("Stüdyona katıl, dersini ayırt,<br>ders hakkını takip et.</div>","${sg?'Stüdyo sahipleri ve çalışanlar için.<br>Stüdyon kayıtlı değilse girişten sonra ekle.':'Stüdyona katıl, dersini ayırt,<br>ders hakkını takip et.'}</div>")
r('text-align:center">Pilatesim</h1>','text-align:center">${sg?"Stüdyo paneli":"Pilatesim"}</h1>')
r("const L=D.ui.lg||{step:'start'},pf=D.ui.pf;","const L=D.ui.lg||{step:'start'},pf=D.ui.pf,sg=API&&D.ui.role==='studio';")
r("""<div class="mut sm2" style="text-align:center;margin-top:auto">Şifre gerekmez.<br>""","""${API?`<button class="btn sec" style="margin-top:auto" data-lg="${sg?'uyeye':'studyoya'}">${sg?'Üye girişine dön':'Stüdyo paneli girişi'}</button>`:''}<div class="mut sm2" style="text-align:center${API?'':';margin-top:auto'}">Şifre gerekmez.<br>""")
r("""${ic.mail} E-posta ile devam et</button>""","""${ic.mail} E-posta ile devam et</button>${API?'<button class="lnk" data-lg="ornek">Örnek hesapla gez</button>':''}""")
r("""${apple||google?'<div class="or">veya</div>':''}<button class="sso mail" data-lg="mail">""","""${apple||google?'<div class="or">veya</div>':''}<button class="sso mail" data-lg="mail"${API&&CONF.mail===false&&apple?' hidden':''}>""")
r("  if(L.step==='mail')return `<div class=\"lg\">","""  if(L.step==='ornek')return `<div class="lg"><h1 class="hd">Örnek hesap</h1><div class="mut">Uygulamayı kayıt olmadan gez. Buradaki stüdyo ve bilgiler örnektir.</div><button class="btn" data-lg="ornek-uye">Üye olarak gez</button><button class="btn" data-lg="ornek-studyo">Stüdyo olarak gez</button><button class="btn sec" data-lg="back">Geri</button></div>`;
  if(L.step==='mail')return `<div class="lg">""")
r("    if(v==='mail'){L.step='mail';return render()}\n    if(v==='back'){L.step=L.step==='code'","""    if(v==='mail'||v==='ornek'){L.step=v;return render()}
    if(v==='studyoya'||v==='uyeye'){D.ui.role=D.ui.roleOv=v==='studyoya'?'studio':'cust';L.step='start';return save()}
    if(/^ornek-(uye|studyo)$/.test(v)){const m=v+'@pilatesim.test',s=await api('/api/auth/email/start',{email:m}),j=await api('/api/auth/email/verify',{email:m,code:s.demoCode||''});D.ui.role=D.ui.roleOv=v==='ornek-studyo'?'studio':'cust';return done(j)}
    if(v==='back'){L.step=L.step==='code'""")
# ortak tiklamalar
r("  if(v=g('data-lg'))return lgAct(v);","""  if(v=g('data-lg'))return lgAct(v);
  if(v=g('data-mt')){D.ui.mT=v;return save()}
  if(v=g('data-wk')){D.ui.wk=+v;return save()}
  if(v=g('data-panel')){D.ui.role=v==='1'?'studio':'cust';D.ui.roleOv=D.ui.role;close_();save();if(API)loadState();scrollTo(0,0);return}
  if(v=g('data-memb'))return membModal(v);
  if(v=g('data-csv'))return csv(v);
  if((v=g('data-kmo'))!=null&&v!==''&&v!==false){D.ui.kMo=Math.min(0,+v);return save()}
  if(v=g('data-kf')){D.ui.kF=v;return save()}
  if(v=g('data-knew'))return kasaModal(v);
  if(v=g('data-kok'))return kasaOk(v);
  if(v=g('data-kdel')){const k=D.kasa.find(x=>x.id===v);return sor('Kaydı sil?',esc(k.note||k.cat)+', '+tl(k.amt)+'. Kasa toplamı buna göre değişir.'+(k.rep&&!k.paid?' Aylık tekrar da durur.':''),`<button class="btn red" data-kdelgo="${v}">Evet, sil</button>`)}
  if(g('data-remq'))return remModal();
  if(g('data-codeq'))return sor('Kodu yenile?','Eski kod çalışmaz olur. Mevcut üyelerin etkilenmez.','<button class="btn" data-newcode="1">Evet, yenile</button>');
  if(v=g('data-proq'))return proModal(v);
  if(g('data-newad'))return adModal();
  if(v=g('data-delq'))return sor('Dersi iptal et?','Kayıtlı üyelerin hakkı geri verilir ve bildirim gider.',`<button class="btn red" data-delcls="${v}">Evet, iptal et</button>`);
  if(v=g('data-delpay'))return sor('Ödeme kaydını sil?','Üyenin borcu bu tutar kadar artar.',`<button class="btn red" data-${API?'delpay2':'dpay'}="${v}">Evet, sil</button>`);
  if(v=g('data-delpack'))return sor('Paketi kaldır?','Yeni üyelere tanımlanamaz. Mevcut üyelerin paketi devam eder.',`<button class="btn red" data-${API?'delpack2':'dpack'}="${v}">Evet, kaldır</button>`);
  if(v=g('data-linkm'))return linkModal(v);
  if(v=g('data-edc'))return clsEdit(v);
  if(v=g('data-edm'))return memEdit(v);
  if(v=g('data-ownq'))return ownModal(v);
  if(!API){const kNext=k=>{const [y,m]=k.date.split('-').map(Number),n=new Date(y,m,Math.min(k.rep,new Date(y,m+1,0).getDate()));D.kasa.push({...k,id:uid(),paid:0,date:ds(n)})};
   if(v=g('data-ksave')){const k=kasaGonder(v);if(!k.amt)return toast('Tutar gir');if(k.paid&&k.date>ds(today()))return toast(v==='in'?'Gelir tarihi ileri olamaz':'İleri tarihli gider için Ödendi işaretini kaldır');k.id=uid();if(k.rep)k.rep=+k.date.slice(8);D.kasa.push(k);if(k.rep&&k.paid)kNext(k);close_();toast(v==='in'?'Gelir kasaya yazıldı':k.paid?'Gider kasaya yazıldı':'Ödenecekler listesine eklendi');return save()}
   if(v=g('data-kokgo')){const k=D.kasa.find(x=>x.id===v),o={...k};k.amt=para($('oA').value)||k.amt;k.type=$('oT').value;k.paid=1;k.date=ds(today());if(k.rep)kNext({...k,date:o.date});close_();toast('Ödendi olarak işaretlendi');return save()}
   if(v=g('data-kdelgo')){D.kasa=D.kasa.filter(x=>x.id!==v);close_();toast('Kayıt silindi');return save()}
   const wl=e.target.closest('a[href^="https://wa.me"],a[href^="tel:"]');if(wl){e.preventDefault();const m=decodeURIComponent((wl.href.split('?text=')[1]||''));return toast(m?'WhatsApp mesajı: '+m:'Örnek numara')}
   if(v=g('data-att')){const [b,x]=v.split(':'),k=D.books.find(y=>y.id===b);k.att=+x;save();return rosterModal(k.cls)}
   if(v=g('data-addb')){const u=$('adU').value,c=D.classes.find(x=>x.id===v);memOf(u,c.studio).left--;D.books.push({id:uid(),cls:v,user:u,status:'ok'});save();toast('Üye derse eklendi');return rosterModal(v)}
   if(v=g('data-dpay')){D.pays=D.pays.filter(p=>p.id!==v);close_();toast('Ödeme kaydı silindi');return save()}
   if(v=g('data-dpack')){D.packs=D.packs.filter(p=>p.id!==v);close_();return save()}
   if(v=g('data-edcgo')){const c=D.classes.find(x=>x.id===v),k=+$('eK').value;if(!(k>=booked(c).length&&k<=60&&k>0))return toast('Kayıtlı üye sayısından az olamaz');c.name=$('eN').value||c.name;c.coach=$('eC').value;c.time=$('eT').value;c.cap=k;close_();toast('Ders güncellendi');return save()}
   if(v=g('data-edmgo')){const m=D.mem.find(x=>x.id===v),l=+$('xL').value;if(!(l>=0&&l<=300)||!$('xE').value)return toast('Bilgileri kontrol et');m.left=l;m.total=Math.max(m.total,l);m.end=$('xE').value;m.status=m.end>=ds(today())?'active':'expired';close_();toast('Paket güncellendi');return save()}
   if(v=g('data-link')){const z=$('lkS');if(z&&!z.checked)return toast('Önce aradığını işaretle');const q=D.reqs.find(x=>x.id===v),o=$('lkU').value;[D.mem,D.pays,D.books].forEach(L=>L.forEach(x=>{if(x.user===o)x.user=q.user}));D.reqs=D.reqs.filter(x=>x.id!==v);close_();toast('Üye uygulamaya bağlandı');return save()}
   if(v=g('data-renew'))return memModal(v);
   if(v=g('data-setplan')){const [i,p,m]=v.split(':'),s=st(i);if(p==='pro'){const d=s.proUntil?new Date(s.proUntil+'T00:00'):today();d.setMonth(d.getMonth()+ +m);s.proUntil=ds(d)}else s.proUntil='';s.plan=p;s.proReq=0;close_();toast(p==='pro'?'Pro açıldı, üyeleri reklam görmez':'Ücretsiz pakete alındı');return save()}
   if(v=g('data-togad')){const a=D.ads.find(x=>x.id===v);a.active=a.active?0:1;return save()}
   if(v=g('data-delad')){D.ads=D.ads.filter(x=>x.id!==v);return save()}
   if(g('data-savead')){if(!$('rF').value||!$('rT').value)return toast('Firma ve başlık yaz');D.ads.unshift({id:uid(),firm:$('rF').value,title:$('rT').value,body:$('rB').value,url:/^(https:\\/\\/|tel:)/.test($('rU').value)?$('rU').value:'#',btn:$('rN').value,until:$('rE').value,city:$('rC').value,tone:$('rR').value,active:1,views:0,clicks:0});close_();toast('Reklam yayında');return save()}
   if(v=g('data-adc')){D.ads.find(x=>x.id===v).clicks++;if(e.target.closest('a').getAttribute('href')==='#'){e.preventDefault();toast('Örnek reklam')}return}
   if(g('data-notifs'))return modal('<h2 class="hd">Bildirimler</h2><div class="card stack g6"><b>Dersin yaklaşıyor</b><span class="mut">Bugünkü dersine 2 saat kaldı.</span></div><div class="card stack g6"><b>Ödemen kaydedildi</b><span class="mut">Kalan ödemen güncellendi.</span></div><button class="btn sec" onclick="close_()">Kapat</button>');
   if(g('data-delacc'))return sor('Hesabı sil?','Gerçek uygulamada hesabın ve kişisel bilgilerin silinir.','')}""")
r("if(g('data-newmem'))return memModal();\n  if(g('data-savemem')){","if(g('data-newmem'))return memModal();\n  if(g('data-savemem')){")
r("$('mN').value=us(r.user).name;$('mP').value=us(r.user).phone;return}","$('mN').value=us(r.user).name;$('mP').value=us(r.user).phone;return}")
r("toast('Hatırlatma gönderildi (Pro: SMS, ücretsiz: bildirim)');return}","close_();toast('Hatırlatma bildirimi gönderildi');return}")
r("st(D.ui.sStudio).plan='pro';toast('Pro\\'ya geçildi (demo) · üyelerin artık reklam görmez');return save()","st(D.ui.sStudio).proReq=1;toast('İsteğin bize ulaştı, seni arayacağız');return save()")
r("""document.addEventListener('input',e=>{if(e.target.id==='q'){D.ui.q=e.target.value;const p=e.target.selectionStart;render();const q=$('q');q.focus();q.setSelectionRange(p,p)}});""","""document.addEventListener('input',e=>{const k={q:'q',mq:'mq'}[e.target.id];if(k){D.ui[k]=e.target.value;const p=e.target.selectionStart;render();const q=$(k);q.focus();q.setSelectionRange(p,p)}
  if(e.target.id==='pU')$('pA').value=(debt(e.target.value,D.ui.sStudio)||'').toLocaleString('tr-TR');if(e.target.id==='pU'||e.target.id==='pA')kalanTxt();if(e.target.id==='lkU')linkWarn($('lkW').dataset.k)});""")
r("m=memOf(ME,c.studio);if(!m||m.left<1)return toast('Ders hakkın yok');","m=memFor(ME,c);if(!m)return toast('Bu ders için hakkın yok');if(clash(ME,c))return toast('Aynı saatte başka dersin var');")
r("m.left--;D.books.push({id:uid(),cls:v,user:ME,status:'ok'});","m.left--;D.books.push({id:uid(),cls:v,user:ME,mem:m.id,status:'ok'});")
r("memOf(u,c.studio).left--;","memFor(u,c).left--;")
r("if(k.id)","if(k.id)",0)
# cizim: kaydirma yerini koru, panel gecisi, reklam seridi
r("D.ui.role=p.startsWith('/panel')?'studio':p.startsWith('/admin')?'admin':'cust';","D.ui.role=p.startsWith('/panel')?(D.ui.roleOv||'studio'):p.startsWith('/admin')?'admin':(D.ui.roleOv==='studio'?'studio':'cust');")
r("  $('app').innerHTML=D.ui.role","  const os=document.querySelector('.scr'),oy=os?os.scrollTop:0,key=D.ui.role+D.ui.cTab+D.ui.sTab,ow=document.querySelector('.side .nvs'),ox=ow?ow.scrollLeft:0,od=document.querySelector('.days'),dx=od?od.scrollLeft:0;$('app').className='wrap'+(D.ui.role==='cust'?'':' pn');\n  $('app').innerHTML=D.ui.role")
r(":renderAdmin();\n}",":renderAdmin();\n  if(render.k===key){const n=document.querySelector('.scr');if(n)n.scrollTop=oy}{const dn=document.querySelector('.days');if(dn){dn.scrollLeft=dx;const o=dn.querySelector('.on');if(o&&(o.offsetLeft-dn.offsetLeft<dn.scrollLeft||o.offsetLeft-dn.offsetLeft+o.offsetWidth>dn.scrollLeft+dn.clientWidth+2))dn.scrollLeft=o.offsetLeft-dn.offsetLeft}}render.k=key;const nw=document.querySelector('.side .nvs');if(nw){nw.scrollLeft=ox;const on=nw.querySelector('.on');if(on&&(on.offsetLeft+on.offsetWidth>nw.scrollLeft+nw.clientWidth||on.offsetLeft<nw.scrollLeft))nw.scrollLeft=on.offsetLeft-20}\n  nativeBar();pushKur();if(!LOADING)saatGonder();\n}")
# demo ust cubuk
r("Müşteri uygulaması</button>","Üye uygulaması</button>");r("Platform yönetimi (biz)","Yönetim (biz)")
s=re.sub(r'\s*<span class="seg"><button class="pf".*?</span>','',s,flags=re.S);r("Demo verileri sıfırla","Baştan başlat",2)
r("const KEY='pilatesim_v1';","const KEY='pilatesim_v6';")
# demo verisi
r("return {studios,classes,packs,users,mem,pays,books,ui:{role:'cust',cTab:'home'","""const P=[-1,-2,-3,-4,-5].map(k=>{const d=new Date();d.setDate(12);d.setMonth(d.getMonth()+k);return ds(d)});[[P[0],4000,'Kart'],[P[0],5200,'Nakit'],[P[1],7600,'Kart'],[P[2],6100,'Havale'],[P[3],4400,'Nakit'],[P[4],2900,'Nakit']].forEach(([d,a,t],i)=>{pays.push({id:uid(),user:['u4','u7','u8','u7','u4','u8'][i],studio:s1,amt:a,type:t,date:d});mem.push({id:uid(),user:['u4','u7','u8','u7','u4','u8'][i],studio:s1,pack:'p1',left:0,total:8,price:a,end:d,status:'expired'})});
  users.push({id:'u7',name:'Aslı Er',phone:'0535 777 31 06'},{id:'u8',name:'Nur Toprak',phone:'0507 888 62 14'},{id:'u5',name:'Gamze Tekin',phone:'0533 555 10 24'},{id:'u6',name:'Derya Uçar',phone:'0541 666 72 90',app:false});mem.push({id:uid(),user:'u6',studio:s1,pack:'p2',left:12,total:12,price:3000,end:ds(addD(today(),60)),status:'active'});
  const reqs=[{id:uid(),user:'u5',studio:s1,date:ds(today())}];
  [-3,-6,-9].forEach((k,i)=>{const id=uid();classes.push({id,studio:s1,date:ds(addD(today(),k)),time:'18:30',name:['Reformer Başlangıç','Mat Pilates','Reformer Başlangıç'][i],coach:'Ayşe',cap:6});['u_me','u2','u3'].forEach((u,j)=>books.push({id:uid(),cls:id,user:u,status:'ok',att:i===1&&j===1?2:1}))});
  const ads=[{id:'a1',firm:'Örnek Spor',title:'Kaymaz çorapta %15 indirim',body:'Pilatesim üyelerine özel',btn:'İncele',url:'#',tone:'seftali',city:'',until:ds(addD(today(),30)),active:1,views:412,clicks:23},{id:'a2',firm:'Örnek Mutfak',title:'Haftalık sağlıklı menü',body:'Siirt içi teslimat',btn:'Menüye bak',url:'#',tone:'nane',city:'Siirt',until:ds(addD(today(),20)),active:1,views:286,clicks:14}];
  const kasa=[];{const K=(cat,note,amt,type,g,o={})=>kasa.push({id:uid(),studio:s1,dir:'out',cat,note,amt,type,date:g,paid:1,rep:0,...o}),ag=(k,g)=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+k);d.setDate(g);return ds(d)};
   [[-5,1900],[-4,2100],[-3,3300],[-2,3600],[-1,6100]].forEach(([k,a])=>K('Kira','Stüdyo kirası',a,'Havale',ag(k,5)));K('Kasa devri','Açılış bakiyesi',5000,'Nakit',ag(-5,1),{dir:'in'});K('Malzeme','Reformer yayı',1800,'Kart',ag(-1,18));
   const g=n=>{const d=ds(addD(today(),n));return d.slice(0,7)===ds(today()).slice(0,7)?d:ds(today())};K('Faturalar','Elektrik faturası',640,'Havale',g(-4));K('Temizlik','Temizlik malzemesi',380,'Nakit',g(-2));K('Maaş','Deniz, ders ücreti',1500,'Havale',g(-6));K('Ürün satışı','2 kaymaz çorap',300,'Nakit',g(-2),{dir:'in'});K('Günlük ders','Tek ders misafir',450,'Kart',ds(today()),{dir:'in'});
   K('Kira','Stüdyo kirası',2200,'Havale',ds(addD(today(),4)),{paid:0,rep:5});K('Faturalar','İnternet',350,'Kart',ds(addD(today(),-1)),{paid:0,rep:25})}
  const KM={p1:'reformer',p2:'mat',p3:'ozel',p4:'reformer'};packs.forEach(p=>p.kinds=KM[p.id]);mem.forEach(m=>m.kinds=KM[m.pack]);classes.forEach(c=>{c.dur=50;c.series=c.date>=ds(today())?c.studio+c.name+c.time+new Date(c.date+'T00:00').getDay():'';if(c.studio===s1&&c.date>=ds(today())){}});studios.forEach(s=>{s.used=ds(addD(today(),s.id===s1?0:-19));s.books30=s.id===s1?64:3});studios[2].used='';studios[0].phone='0532 000 00 00';
  const ym=k=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+k);return ds(d).slice(0,7)},hak=[[0,'Ayşe',14,5,71],[0,'Burak',11,0,49],[0,'Deniz',12,0,83],[-1,'Ayşe',18,7,96],[-1,'Burak',15,0,70],[-1,'Deniz',16,0,110]].map(x=>({ym:ym(x[0]),coach:x[1],grp:x[2],prv:x[3],head:x[4]})),coachpay=[{name:'Ayşe',grp:300,prv:450,head:0},{name:'Burak',grp:300,prv:450,head:0}],team=[{user:'z1',name:'Burak Şen',email:'burak@ornek.com',role:'coach',coach:'Burak'},{email:'resepsiyon@ornek.com',role:'desk',coach:'',wait:1}];
  const anns=[{id:'n1',studio:s1,title:'Yılbaşında kapalıyız',body:'31 Aralık akşam dersleri yok. 2 Ocak Cumartesi görüşürüz.',date:ds(today()),until:ds(addD(today(),5))}],rreqs=[{id:uid(),user:'u4',studio:s1,pack:'p1',date:ds(today())}],proinc=[{id:uid(),name:'Nefes Reformer Studio',amt:1500,months:6,date:ds(addD(today(),-12))}],sys=[];
  const msgs=[{id:uid(),studio:s1,aud:'all',ref:'',title:'Yılbaşında kapalıyız',body:'31 Aralık akşam dersleri yok.',at:Date.now()-3*36e5,status:'sent',n:4,seen:3},{id:uid(),studio:s1,aud:'ben',ref:'',title:'Reformer bakımı',body:'Servisi ara',at:addD(today(),2).getTime()+10*36e5,status:'wait',n:0}];mem.find(m=>m.user==='u3').end=ds(addD(today(),5));
  return {msgs,noff:[],hak,coachpay,team,anns,rreqs,proinc,sys,kasa,ads,reqs,studios,classes,packs,users,mem,pays,books,ui:{auth:'google',role:'cust',cTab:'home'""")
r("[2,'10:00','Mat Pilates','Deniz',12]","[0,'11:00','Esneme ve Nefes','Deniz',8],[0,'17:00','Reformer Başlangıç','Ayşe',6],[6,'16:00','Esneme ve Nefes','Deniz',8],[6,'18:30','Reformer Başlangıç','Ayşe',6],[6,'20:00','Özel Ders (birebir)','Ayşe',1],[2,'10:00','Mat Pilates','Deniz',12]")
r("name:'Core Pilates & Yoga'","name:'Core Pilates Yoga'")
r("['u2','u3','u4'].slice(0,1+i%3)","['u2','u3','u4'].slice(0,Math.min(c.cap,1+(i*2+1)%4))")
s=s.replace("D=seed();save();toast('Baştan başlatndı')","D=seed();kapali=[];try{localStorage.removeItem('pil_kapali')}catch(e){}save();toast('Demo baştan başladı')");assert 'Demo baştan' in s
open('web/index.html','w').write(s)
d=re.sub(r'<script>window.PILATESIM_BASE.*?</script>\n','',s);import base64,subprocess;subprocess.run(['convert','web/icon-512.png','-resize','256x256','-quality','88','/tmp/IKON.webp'],check=True);k='data:image/webp;base64,'+base64.b64encode(open('/tmp/IKON.webp','rb').read()).decode();d=re.sub(r'<link rel="manifest".*?<meta name="apple-mobile[^>]*>\n','',d).replace('src="icon-512.png"','src="'+k+'"');open('demo.html','w').write(d);print(len(s))
