let arr = [];
let delay = 300; // default slow speed

function updateSpeed() {
    delay = document.getElementById("speedControl").value;
}

function beep() {
    const a = new AudioContext();
    const osc = a.createOscillator();
    osc.frequency.value = 400;
    osc.connect(a.destination);
    osc.start();
    osc.stop(a.currentTime + 0.05);
}

function generateArray() {
    arr = [];
    for (let i = 0; i < 8; i++) arr.push(Math.floor(Math.random() * 50) + 10);
    displayBars();
}

function sleep(ms) { return new Promise(res => setTimeout(res, ms)); }

function displayBars(high = []) {
    const c = document.getElementById("bars-container");
    c.innerHTML = "";
    arr.forEach((v,i)=>{
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = v*5+"px";
        bar.textContent = v;
        bar.style.background = high.includes(i) ? "orange" : "#3b4cca";
        c.appendChild(bar);
    });
}

// Bubble Sort
async function bubbleSort(){
    for(let i=0;i<arr.length;i++){
        for(let j=0;j<arr.length-i-1;j++){
            displayBars([j,j+1]); beep();
            await sleep(delay);
            if(arr[j] > arr[j+1]) [arr[j],arr[j+1]]=[arr[j+1],arr[j]];
        }
    }
    displayBars();
}

// Selection Sort
async function selectionSort(){
    for(let i=0;i<arr.length;i++){
        let min=i;
        for(let j=i+1;j<arr.length;j++){
            displayBars([min,j]); beep();
            await sleep(delay);
            if(arr[j]<arr[min]) min=j;
        }
        [arr[i],arr[min]]=[arr[min],arr[i]];
    }
    displayBars();
}

// Insertion Sort
async function insertionSort(){
    for(let i=1;i<arr.length;i++){
        let key = arr[i], j=i-1;
        while(j>=0 && arr[j]>key){
            displayBars([j,j+1]); beep();
            await sleep(delay);
            arr[j+1]=arr[j]; j--;
        }
        arr[j+1]=key;
    }
    displayBars();
}

// Quick Sort
async function quickSort(l,r){
    if(l>=r) return;
    let p = arr[r], i=l-1;
    for(let j=l;j<r;j++){
        displayBars([j,r]); beep();
        await sleep(delay);
        if(arr[j]<p){i++; [arr[i],arr[j]]=[arr[j],arr[i]];}
    }
    [arr[i+1],arr[r]]=[arr[r],arr[i+1]];
    let pi=i+1;
    await quickSort(l,pi-1);
    await quickSort(pi+1,r);
    displayBars();
}
function quickSortWrapper(){ quickSort(0,arr.length-1); }

// Merge Sort
async function mergeSort(l,r){
    if(l>=r) return;
    let m = Math.floor((l+r)/2);
    await mergeSort(l,m);
    await mergeSort(m+1,r);
    
    let L=arr.slice(l,m+1), R=arr.slice(m+1,r+1);
    let i=0,j=0,k=l;
    while(i<L.length && j<R.length){
        displayBars([k]); beep();
        await sleep(delay);
        arr[k++] = L[i]<R[j] ? L[i++] : R[j++];
    }
    while(i<L.length) arr[k++] = L[i++];
    while(j<R.length) arr[k++] = R[j++];
    displayBars();
}
function mergeSortWrapper(){ mergeSort(0,arr.length-1); }

// Algorithm Explanation Text
const explanations = {
    bubble: "Bubble Sort compares each pair and swaps if needed.\nSlow but simple.",
    selection: "Selection Sort finds minimum each time & places it.\nBetter than bubble but still O(n²).",
    insertion: "Insertion Sort inserts elements in sorted part.\nFast for nearly sorted data.",
    quick: "Quick Sort picks pivot & partitions array.\nVery fast on average: O(n log n).",
    merge: "Merge Sort divides & merges sorted halves.\nStable & always O(n log n)."
};

function showExplanation(type){
    document.getElementById("explainText").textContent = explanations[type];
    document.getElementById("explainBox").style.display = "block";
}

function hideExplanation(){
    document.getElementById("explainBox").style.display = "none";
}

generateArray();
