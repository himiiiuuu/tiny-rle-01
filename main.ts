var F=require('fs'),f=F.readdirSync('/input')[0],s=F.readFileSync('/input/'+f)+''
F.writeFileSync('/output/'+f.slice(0,-2)+'out',s.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
