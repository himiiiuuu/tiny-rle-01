q=require('fs'),z=q.readdirSync('/input')[0]
q.writeFileSync('/output/'+z.slice(0,-2)+'out',(q.readFileSync('/input/'+z)+'').replace(/^.*\n|(.)\1*/g,(x,y)=>y?x.length+y:''))
