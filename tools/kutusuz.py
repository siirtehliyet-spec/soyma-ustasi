import re
s=open('project.yml').read();s=re.sub(r'(?m)^  \w+Kutu:\n(?:    .*\n)+','',s);assert 'Kutu:' not in s;open('project.yml','w').write(s)
