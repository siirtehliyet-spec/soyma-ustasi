# Oyundaki kisi gorselleri acik depoda okunamasin diye sifreli durur; derleme sirasinda acilir.
import os,sys,io,tarfile
from cryptography.hazmat.primitives import serialization as S,hashes as H
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
def an(z):return HKDF(H.SHA256(),32,None,b'berber-yuz').derive(z)
if sys.argv[1]=='kapat':
    acik=S.load_der_public_key(bytes.fromhex(sys.argv[2]));e=ec.generate_private_key(ec.SECP256R1());b=io.BytesIO()
    with tarfile.open(fileobj=b,mode='w') as t:
        for m in('m2','m3','m4'):t.add(sys.argv[3]+'/'+m,'foto/'+m)
    n=os.urandom(12);p=e.public_key().public_bytes(S.Encoding.X962,S.PublicFormat.UncompressedPoint)
    open(sys.argv[4],'wb').write(p+n+AESGCM(an(e.exchange(ec.ECDH(),acik))).encrypt(n,b.getvalue(),None))
else:
    d=open(sys.argv[2],'rb').read();k=S.load_pem_private_key(open(os.environ['K'],'rb').read(),None)
    x=AESGCM(an(k.exchange(ec.ECDH(),ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(),d[:65])))).decrypt(d[65:77],d[77:],None)
    tarfile.open(fileobj=io.BytesIO(x)).extractall(sys.argv[3],filter='data');print('gorseller acildi')
