const assert=require('node:assert/strict')
const script=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
const elements={policy:{selectedIndex:0,options:['First come','Shortest first','Longest first'].map(value=>({value}))}}
const document={querySelectorAll:()=>[],getElementById:id=>elements[id]??={}}
const app=Function('document',script+';return {compute,$,get:()=>report}')(document)
const set=(id,value)=>app.$(id).value=value
function run(...lines){app.compute(lines);return app.get()}
set('k',2)
let fit=run('0,0','2,0','10,0','12,0')
assert.equal(fit.loss,4)
assert.deepEqual(fit.history.at(-1).centers,[[1,0],[11,0]])
assert.throws(()=>run('1,1','1,1'))
assert.throws(()=>run('200,1','2,2'))
