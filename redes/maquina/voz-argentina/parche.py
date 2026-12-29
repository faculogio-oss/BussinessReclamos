# El s3gen v3 no trae dos tablas fijas que el programa calcula al iniciar: se permite que falten solo esas dos
import chatterbox.models.s3gen as s
_o=s.S3Gen.load_state_dict
def _l(self,sd,strict=True,**k):
    r=_o(self,sd,strict=False,**k);falta=set(r.missing_keys)-{'tokenizer._mel_filters','tokenizer.window'}
    if falta or r.unexpected_keys: raise RuntimeError(f'faltan {falta}, sobran {r.unexpected_keys}')
    return r
s.S3Gen.load_state_dict=_l
