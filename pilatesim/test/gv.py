from playwright.sync_api import sync_playwright
import json
T=json.load(open('/tmp/gt.json'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);H=[]
    def ac(t,path,w):
        c=b.new_context(viewport={'width':w,'height':800},locale='tr-TR',timezone_id='Europe/Istanbul');c.add_init_script(f"if(!sessionStorage.k){{sessionStorage.k=1;localStorage.setItem('pilatesim_token','{t}')}}");g=c.new_page();g.on('pageerror',lambda e:H.append(str(e)));g.goto('http://127.0.0.1:8796'+path);g.wait_for_timeout(700);return g
    def bak(g,ad):
        g.wait_for_timeout(200)
        if g.evaluate("window.HACK"):H.append('ZARARLI YAZI CALISTI '+ad)
        if g.evaluate("document.documentElement.scrollWidth>innerWidth+1"):H.append('TASMA '+ad)
    for w in(360,1200):
        g=ac(T['own'],'/panel',w);n=0
        for k in('today','prog','members','reqs','pays','bil','team','rep','packs','plan','set'):
            g.click(f'[data-st={k}]');bak(g,f'{k} {w}')
            for sel in('[data-roster]','[data-memb]','[data-paynew]','[data-newmem]','[data-newcls]','[data-newpack]','[data-knew=in]','[data-knew=out]','[data-kok]','[data-remq]','[data-codeq]','[data-kf=bek]','[data-linkm]','[data-kdel]','[data-delpack]','[data-kmo="-1"]','[onclick*=packNewModal]','[onclick*=impModal]','[onclick*=coachModal]','[onclick*=staffModal]','[onclick*=msgModal]','[onclick*=staffDel]','[onclick*=hakOde]'):
                for i in range(min(7 if 'msgModal' in sel else 3,g.locator('.main '+sel).count())):
                    if g.locator('.main '+sel).count()<=i or not g.locator('.main '+sel).nth(i).is_enabled():continue
                    g.locator('.main '+sel).nth(i).click();n+=1;bak(g,f'{k} {sel} {w}')
                    for ic in('[data-edc]','[data-edm]','[onclick*=clsDel]'):
                        if g.locator('.mbox '+ic).count():g.locator('.mbox '+ic).first.click();n+=1;bak(g,ic)
                    g.evaluate('close_()')
        for kim,L in(('hc',('today','prog')),('de',('today','prog','members','reqs'))):
            g=ac(T[kim],'/panel',w)
            print(kim,g.evaluate("[...document.querySelectorAll('[data-st]')].map(x=>x.dataset.st).join()"))
            for k in L:
                g.click(f'[data-st={k}]');bak(g,kim+k)
                if g.locator('.main [data-roster]').count():g.locator('.main [data-roster]').first.click();n+=1;bak(g,kim+' roster');g.evaluate('close_()')
        g=ac(T['e'],'/',w)
        for k in('home','classes','mine','acc'):
            g.click(f'.tabs [data-ct={k}]');n+=1;bak(g,f'uye {k} {w}')
            for sel in('[onclick*=renewModal]','[onclick*=profModal]','.cl[data-cls]'):
                if g.locator('.scr '+sel).count():g.locator('.scr '+sel).first.click();n+=1;bak(g,k+sel);g.evaluate('close_()')
        if w>400:
          g.click('.tabs [data-ct=acc]');g.click('[data-logout]');g.wait_for_timeout(400);ic=g.evaluate("JSON.stringify(D)+JSON.stringify(localStorage)");print('cikista bilgi kalmadi',not('05307777777' in ic or 'pilatesim_token' in ic),'| hatirlatma','e-posta ile girmiştin' in g.inner_text('body').replace('\n',' '))
        g=ac(T['adm'],'/admin',w)
        for k in('apps','studios','ads','money'):g.click(f'[data-at={k}]');n+=1;bak(g,f'admin {k} {w}')
        g.click('[data-at=studios]');g.locator('[data-proq]').first.click();bak(g,'pro');g.locator('[data-ownq]').click();bak(g,'own');g.evaluate('close_()');g.locator('[data-proq]').first.click();g.locator('.mbox button:has-text("durdur")').click();g.wait_for_timeout(200);print('durdur penceresi',g.inner_text('.mbox')[:60].replace('\n',' '));g.locator('.mbox .btn.red').click();g.wait_for_timeout(500);g.locator('[data-proq]').first.click();g.locator('.mbox button:has-text("yeniden")').click();g.wait_for_timeout(500);print(w,'px',n,'ekran/pencere gezildi')
    print('SORUNLAR',sorted(set(H)) or 'yok');b.close()
