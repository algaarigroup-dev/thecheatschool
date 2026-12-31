"""Encrypts the job board data so only someone with the passcode can read it.
Usage: BOARD_CODE=... python3 publish.py apps.tsv queue.tsv steps.tsv samie.json
apps.tsv : method|title|company|location|salary|salary source|status|reply|next step|link
queue.tsv: company|role|state|note      steps.tsv: when|what|who|why"""
import sys,os,json,base64,datetime
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
def rows(p,n):
    out=[]
    for i,l in enumerate(open(p,encoding='utf8'),1):
        l=l.rstrip('\n')
        if not l.strip(): continue
        f=l.split('|')
        if len(f)!=n: sys.exit(f'{p} line {i}: expected {n} fields, got {len(f)}')
        out.append(f)
    return out
a,q,s=rows(sys.argv[1],10),rows(sys.argv[2],4),rows(sys.argv[3],4)
if len(q)<142 or len([x for x in a if x[6]=='Applied'])<31: sys.exit('Fewer rows than already published. Not publishing.')
now=datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds')
data=json.dumps({'at':now,'apps':a,'queue':q,'steps':s},ensure_ascii=False).encode()
salt,iv=os.urandom(16),os.urandom(12)
key=PBKDF2HMAC(hashes.SHA256(),32,salt,600000).derive(os.environ['BOARD_CODE'].encode())
b=lambda x:base64.b64encode(x).decode()
json.dump({'v':1,'salt':b(salt),'iv':b(iv),'data':b(AESGCM(key).encrypt(iv,data,None))},open(sys.argv[4],'w'))
print('ok',len(a),'applications',len(q),'emails',now)
