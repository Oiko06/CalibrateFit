const assert=require('node:assert/strict')
const code=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script id="math">')[1].split('</script>')[0]
const run=name=>require('node:vm').runInNewContext(code+';'+name)
const fit=run('fit')
const a=fit('X,Y\n0,1\n1,3\n2,5')
assert.equal(a.m,2);assert.equal(a.b,1);assert.equal(a.r2,1)
assert.equal(fit('1;3\n2;2\n3;1').m,-1)
assert.equal(fit('1 2\n2 2\n3 2').r2,null)
assert.throws(()=>fit('1,2\n1,3\n1,4'))
assert.throws(()=>fit('1,2\n2,\n3,4'))
assert.ok(Math.abs(fit('0 1\n1 2\n2 1').sd-Math.sqrt(2/3))<1e-10)
// Compare the entire fitted table, including predictions and residuals.
const eu=fit('\uFEFFX;Y\r\n -0,5 ; 0,25\r\n0;1,25\r\n1,5;4,25\r\n')
const standard=fit('X,Y\n-0.5,0.25\n0,1.25\n1.5,4.25')
assert.deepEqual(Array.from(eu.rows, row=>Array.from(row)),Array.from(standard.rows, row=>Array.from(row)))
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12)
near(eu.m,2)
near(eu.b,1.25)
near(fit('x\u037ey\n0\u037e1,0\n,5\u037e2\n1,5e+0\u037e4').m,2)
near(fit('X,Y\n0;1,0\n1;3,0\n2;5,0').m,2)
assert.equal(fit('0.5;2\n1;3\n1.5;4').m,2)
assert.equal(fit('0\t1\n1\t3\n2\t5').m,2)
for(const bad of ['1,5;', ';4,0', '1,2;3;4', '1,2,3;4', '1.2,3;4', '1,;4', '1,5;1,2e999', '1,5']){
 assert.throws(()=>fit('X;Y\n0;1,0\n'+bad+'\n2;5,0'),/Invalid pair on line 3/)
}
assert.throws(()=>fit('0,5,2,0\n1,3\n2,5'),/Invalid pair on line 1/)
// Compare the linear-time calculation with independent refits.
assert.equal(a.validation.rmse,0)
assert.equal(fit('0,1\n0,2\n1,4').validation,null)
const triangle=fit('0,1\n1,2\n2,1')
near(triangle.validation.rmse,Math.sqrt(3))
for(const pairs of [
 [[0,2],[1,4],[2,8],[3,7],[4,10]],
 [[-3,1],[-3,2],[0,2],[0,5],[2,7],[8,9]],
 [[0,5],[1,5],[2,5],[3,5]]
]){
 const from=items=>fit(items.map(pair=>pair.join(',')).join('\n'))
 const {rmse,worst}=from(pairs).validation
 const errors=pairs.map(([x,y],i)=>y-from(pairs.filter((_,j)=>i!==j)).predict(x))
 near(rmse,Math.hypot(...errors)/Math.sqrt(pairs.length))
 near(Math.abs(worst.error),Math.max(...errors.map(Math.abs)))
 near(worst.y-worst.predicted,worst.error)
}
const large=Array.from({length:10000},(_,i)=>i+';'+(2*i+1)).join('\n')
near(fit(large).validation.rmse,0)
console.log('Checks passed')
