const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const context=vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname,'os.js'),'utf8'),context);
const run=(input,algorithm,quantum)=>JSON.parse(JSON.stringify(context.simulateSchedule(input,algorithm,quantum)));
const example=[{id:'A',arrival:0,burst:5,priority:2},{id:'B',arrival:1,burst:3,priority:1},{id:'C',arrival:2,burst:1,priority:3}];

test('FCFS, SJF and priority respect arrivals and are nonpreemptive',()=>{
  assert.deepEqual(run(example,'fcfs').results.map(p=>[p.finish,p.waiting]),[[5,0],[8,4],[9,6]]);
  assert.deepEqual(run(example,'sjf').results.map(p=>[p.finish,p.waiting]),[[5,0],[9,5],[6,3]]);
  assert.deepEqual(run(example,'priority').results.map(p=>p.finish),[5,8,9]);
});
test('SRTF preempts when a shorter remaining job arrives',()=>{
  const result=run(example,'srtf');
  assert.deepEqual(result.segments.map(p=>[p.id,p.start,p.end]),[['A',0,1],['B',1,2],['C',2,3],['B',3,5],['A',5,9]]);
  assert.deepEqual(result.results.map(p=>[p.waiting,p.response]),[[4,0],[1,0],[0,0]]);
  assert.equal(result.averageWaiting,5/3);
});
test('RR queues new arrivals before the preempted process at a quantum boundary',()=>{
  const result=run(example,'rr',2);
  assert.deepEqual(result.segments.map(p=>[p.id,p.start,p.end]),[['A',0,2],['B',2,4],['C',4,5],['A',5,7],['B',7,8],['A',8,9]]);
  assert.deepEqual(result.results.map(p=>[p.finish,p.response]),[[9,0],[8,1],[5,2]]);
});
test('Idle intervals and ties have deterministic semantics',()=>{
  for(const algorithm of ['fcfs','sjf','srtf','rr','priority']) {
    const result=run([{id:'A',arrival:5,burst:2,priority:1}],algorithm,2);
    assert.deepEqual(result.segments,[{id:null,start:0,end:5},{id:'A',start:5,end:7}]);
    assert.equal(result.results[0].waiting,0);
  }
  const tied=[{id:'A',arrival:0,burst:5,priority:1},{id:'B',arrival:2,burst:3,priority:1}];
  assert.deepEqual(run(tied,'srtf').segments.map(p=>p.id),['A','B']);
});
test('Invalid parameters fail instead of creating an endless simulation',()=>{
  assert.throws(()=>run(example,'rr',0));
  assert.throws(()=>run([{...example[0],burst:0}],'fcfs'));
  assert.throws(()=>run([{...example[0],arrival:1.5}],'srtf'));
});
test('Both question banks and OS assessment links are valid',()=>{
  for(const file of ['data.json','os-data.json']) {
    const data=JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8'));
    const ids=new Set(data.lectures.map(l=>l.id));
    assert.equal(ids.size,data.lectures.length);
    for(const l of data.lectures) {
      assert.ok(l.sections.length&&l.terms.length&&l.questions.length);
      for(const q of l.questions) {
        assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
        assert.ok(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<4);
        assert.ok(q.explanation.length>20);
      }
    }
    for(const item of data.assessment||[])assert.ok(ids.has(item.lecture));
  }
});
