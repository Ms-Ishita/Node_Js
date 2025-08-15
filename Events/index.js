import EventEmitter  from "events";
// Creating Intance
const customEmitter = new EventEmitter();
//1 on : listen/register for an event
//2 once: listen/register for an event
//3. emit: emit/call an event

customEmitter.once('response', (name,id)=>{
    console.log(`user: ${name} id:${id}`)
})
customEmitter.emit('response', "Ishita", 19);
customEmitter.emit('response', "Smriti", 22);
customEmitter.emit('response', "Arun", 81);

