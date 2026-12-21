'use client';
import {useState} from 'react';
export default function QueueSimulation(){
 const [waiting,setWaiting]=useState([101,102]);
 const [current,setCurrent]=useState<number|null>(null);
 const [done,setDone]=useState<number[]>([]);
 const [next,setNext]=useState(103);
 return <section className="inner-section simulator"><h2>Try the queue workflow</h2><p>Illustrative simulation with synthetic tokens. This is not connected to the live clinic or a test of database concurrency.</p><div className="queue-grid"><div><span>Now serving</span><strong>{current??'—'}</strong></div><div><span>Waiting</span><strong>{waiting.length}</strong></div><div><span>Completed</span><strong>{done.length}</strong></div></div><p aria-live="polite">Waiting tokens: {waiting.join(', ')||'None'}</p><div className="filter-row"><button onClick={()=>{setWaiting([...waiting,next]);setNext(next+1)}}>Register</button><button disabled={current!==null||!waiting.length} onClick={()=>{setCurrent(waiting[0]);setWaiting(waiting.slice(1))}}>Call next</button><button disabled={current===null} onClick={()=>{if(current!==null){setDone([...done,current]);setCurrent(null)}}}>Complete</button><button onClick={()=>{setWaiting([101,102]);setCurrent(null);setDone([]);setNext(103)}}>Reset</button></div></section>
}
