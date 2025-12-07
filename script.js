const quiz = [
{
q: 'Si reagon në një situatë të re dhe të panjohur?',
a: [
{ text: 'Shkoj dhe provoj, mësoj nga gabimet', type: 'Explorer' },
{ text: 'Analizoj rrethanat dhe bëj plan', type: 'Thinker' },
{ text: 'Kërkoj mbështetje dhe diskutim me të tjerët', type: 'Social' },
{ text: 'Organizoj dhe marr vendime të shpejta', type: 'Leader' }
]
},
{
q: 'Çfarë të motivon më shumë?',
a: [
{ text: 'Kënaqësia e zbulimit dhe ndryshimit', type: 'Explorer' },
{ text: 'Kënaqësia e zgjidhjes së problemeve', type: 'Thinker' },
{ text: 'Ndjenja e lidhjes me të tjerët', type: 'Social' },
{ text: 'Arritjet dhe ndikimi te të tjerët', type: 'Leader' }
]
},
{
q: 'Si do të kalonit fundjavën ideale?',
a: [
{ text: 'Në një udhëtim të vogël ose aventurë', type: 'Explorer' },
{ text: 'Lexoj dhe mësoj diçka të re', type: 'Thinker' },
{ text: 'Me miqtë dhe familjen', type: 'Social' },
{ text: 'Duke koordinuar një aktivitet ose projekt', type: 'Leader' }
]
},
{
q: 'Në punë, çfarë roli preferon të kesh?',
a: [
{ text: 'Roli që të lejon të krijosh dhe eksperimento', type: 'Explorer' },
{ text: 'Roli që kërkon fokus dhe analizë', type: 'Thinker' },
{ text: 'Roli me komunikim dhe bashkëpunim', type: 'Social' },
{ text: 'Roli me përgjegjësi dhe drejtim', type: 'Leader' }
]
}
];


const quizForm = document.getElementById('quizForm');
const resultBox = document.getElementById('resultBox');
const resultTitle = document.getElementById('resultTitle');
const resultText = document.getElementById('resultText');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const copyBtn = document.getElementById('copyBtn');
const shareBtn = document.getElementById('shareBtn');
let current = 0;


function renderQuestion(index){ /* funksioni i renderimit */ }
function collectAnswers(){ /* mbledh përgjigjet */ }
function calcResult(answers){ /* llogarit rezultatin */ }
function showResult(type,answers){ /* shfaq rezultatin */ }
prevBtn.addEventListener('click',()=>{if(current>0){current--;renderQuestion(current);}});
nextBtn.addEventListener('click',()=>{/* logjika për pyetjen tjetër dhe rezultat */});
restartBtn.addEventListener('click',()=>{/* rifillo quiz */});
copyBtn.addEventListener('click',()=>{/* kopjo rezultatin */});
shareBtn.addEventListener('click',()=>{/* ndaje rezultatin */});
renderQuestion(0);