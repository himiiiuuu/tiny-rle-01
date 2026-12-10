var{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,F=require('fs'),f=F.readdirSync(I)+'',s=F.readFileSync(I+'/'+f)+''
F.writeFileSync(O+'/'+f.slice(0,-2)+'out',s.replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
