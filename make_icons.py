# Generates PNG icons. Run: python3 make_icons.py
from PIL import Image, ImageDraw
RED=(234,67,53,255)
def draw(size, pad):
    S=size*4
    im=Image.new('RGBA',(S,S),(255,255,255,255)); d=ImageDraw.Draw(im)
    w=S*(1-2*pad); h=w*0.72
    x0=(S-w)/2; y0=(S-h)/2; x1=x0+w; y1=y0+h
    r=w*0.06
    d.rounded_rectangle([x0,y0,x1,y1],r,fill=RED)
    t=w*0.12
    d.rectangle([x0+t,y0+t*1.5,x1-t,y1-t],fill=(255,255,255,255))
    # V flap
    mid=((x0+x1)/2, y0+h*0.58)
    d.line([(x0+t*0.5,y0+t*0.6),mid,(x1-t*0.5,y0+t*0.6)],fill=RED,width=int(t*1.25),joint='curve')
    return im.resize((size,size),Image.LANCZOS).convert('RGB')
draw(192,.17).save('icons/icon-192.png')
draw(512,.17).save('icons/icon-512.png')
draw(512,.27).save('icons/maskable-512.png')
draw(180,.2).save('icons/apple-touch-icon.png')
draw(32,.08).save('icons/favicon.png')

# transparent logo for in-app use
def logo(size):
    S=size*4
    im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im)
    w=S*0.9; h=w*0.72; x0=(S-w)/2; y0=(S-h)/2; x1=x0+w; y1=y0+h; t=w*0.12
    d.rounded_rectangle([x0,y0,x1,y1],w*0.06,fill=RED)
    d.rectangle([x0+t,y0+t*1.5,x1-t,y1-t],fill=(0,0,0,0))
    d.line([(x0+t*0.5,y0+t*0.6),((x0+x1)/2,y0+h*0.58),(x1-t*0.5,y0+t*0.6)],fill=RED,width=int(t*1.25),joint='curve')
    return im.resize((size,size),Image.LANCZOS)
logo(96).save('icons/logo.png')
