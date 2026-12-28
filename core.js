(function(root){
'use strict';
const subjects=['ja','math','physics','chemistry'];
const sections=['japanese','math','science'];
function fresh(){return {version:1,language:'zh',goals:{ja:120,math:120,physics:60,chemistry:60},targets:{japanese:330,math:170,science:170},sessions:[],exams:[]}}
function dateKey(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function validDate(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false; const d=new Date(v+'T12:00:00');return !isNaN(d)&&dateKey(d)===v}
function validNumber(v,max){return Number.isInteger(v)&&v>=0&&v<=max}
function validId(v){return typeof v==='string'&&v.length>0&&v.length<=100}
function validate(s){return !!s&&s.version===1&&['zh','ja'].includes(s.language)&&subjects.every(k=>validNumber(s.goals?.[k],1440))&&sections.every(k=>validNumber(s.targets?.[k],1000))&&Array.isArray(s.sessions)&&s.sessions.every(x=>x&&validId(x.id)&&validDate(x.date)&&subjects.includes(x.subject)&&validNumber(x.minutes,1440)&&x.minutes>0)&&Array.isArray(s.exams)&&s.exams.every(x=>x&&validId(x.id)&&validDate(x.date)&&sections.every(k=>validNumber(x[k],1000)))&&new Set([...s.sessions,...s.exams].map(x=>x.id)).size===s.sessions.length+s.exams.length}
function weekDates(now=new Date()){return Array.from({length:7},(_,i)=>{const d=new Date(now);d.setDate(d.getDate()-6+i);return dateKey(d)})}
function summarize(s,now=new Date()){const days=weekDates(now),start=days[0],today=days[6];const week=s.sessions.filter(x=>x.date>=start&&x.date<=today);const totals=Object.fromEntries(subjects.map(k=>[k,week.filter(x=>x.subject===k).reduce((a,x)=>a+x.minutes,0)]));return {days,totals,daily:days.map(date=>week.filter(x=>x.date===date).reduce((a,x)=>a+x.minutes,0)),total:week.reduce((a,x)=>a+x.minutes,0),active:new Set(week.map(x=>x.date)).size,today:Object.fromEntries(subjects.map(k=>[k,week.filter(x=>x.date===today&&x.subject===k).reduce((a,x)=>a+x.minutes,0)]))}}
function latestExam(s){return [...s.exams].sort((a,b)=>b.date.localeCompare(a.date)||s.exams.indexOf(b)-s.exams.indexOf(a))[0]}
const api={subjects,sections,fresh,dateKey,validDate,validate,weekDates,summarize,latestExam};if(typeof module!=='undefined')module.exports=api;else root.EJU=api;
})(globalThis);
