const createElements = (arr) =>{
  const htmlElements = arr.map((el)=> `<span class="btn" >${el}</span>`);
  return (htmlElements.join(" "));
};


function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const loadLevel = () =>{
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(response => response.json())
    .then(json => displayLesson(json.data))
}

const removeActive=()=>{
  const allBtn = document.querySelectorAll(".all-btn");
  allBtn.forEach(btns => btns.classList.remove('active') );
};

const manageSpinner = (status)=>{
  if(status==true){
    document.getElementById('spinner').classList.remove('hidden');
    document.getElementById('word-container').classList.add('hidden');
  }
  else{
     document.getElementById('word-container').classList.remove('hidden');
    document.getElementById('spinner').classList.add('hidden');
  }
}

const loadLevelWord = (id) =>{
  manageSpinner(true);
    const url =` https://openapi.programming-hero.com/api/level/${id}`
    // console.log(url)
    fetch(url)
    .then(res =>  res.json())
    .then(data => {
      removeActive();
      const clicknBtn = document.getElementById(`lesson-btn-${id}`);
      // console.log(lessonBtn);
      clicknBtn.classList.add('active');
      displayLevelWord(data.data);
      

    })
} 

const loadWordDwtails=async (id)=>{
  const url = `https://openapi.programming-hero.com/api/word/${id}`
 const  res =await fetch(url);
 const details = await res.json();
 displayDetails(details.data)
}

const displayDetails=(word)=>{
   console.log(word);
const detailsBox = document.getElementById('details-box');
detailsBox.innerHTML=`
 <div class="space-y-6">
    <h1 class="text-4xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h1>
    <h3 class="text-xl font-bold">meaning</h3>
    <p>${word.meaning}</p>
    <h3 class="text-xl font-bold">example</h3>
    <p>${word.sentence}.</p>
    <h3  class="text-xl font-bold">সমার্থক শব্দ গুলো</h3>
   <div class="items-center">
   <div>${createElements(word.synonyms)}</div>
   </div>
  </div>
`;
document.getElementById('my_modal_5').showModal();
}
 
// {word: 'Eager', meaning: 'আগ্রহী', pronunciation: 'ইগার', level: 1, sentence: 'The kids were eager to open their gifts.', …}


const displayLevelWord=(words)=>{
  const wordContainer = document.getElementById('word-container');
   wordContainer.innerHTML="";
   if(words.length==0){
     wordContainer.innerHTML=` <div class="text-center col-span-full py-10 space-y-6 font-bangla">
    <img class="items-center mx-auto" src="./assets/alert-error.png" alt="">
    <p class="text-gray-500  text-center font-medium">
    এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
    <p class="text-center font-bold text-3xl">
    নেক্সট Lesson এ যান</p>
  </div>`;
  manageSpinner(false);
   }

  words.forEach(word =>{
    // console.log(word);
    const card = document.createElement('div');
    card.innerHTML=`
    <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
    <h3 class="text-2xl font-bold">${word.word? word.word: 'no word founded'}</h3>
    <p class="font-semibold">Meaning /Pronounciation</p>
    <div class="text-2xl font-medium font-bangla">"${word.meaning ? word.meaning : 'no meaning founded'}/ ${word.pronunciation ? word.pronunciation :'no pronounciation founded'}"</div>
    <div  class="flex justify-between items-center">
        <button onclick="loadWordDwtails(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF70]"><i class="fa-solid fa-circle-info"></i></button>
        <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF70]"><i class="fa-solid fa-volume-high"></i></button>
    
    </div>
   
   </div>
    `
    wordContainer.append(card);
    manageSpinner(false);
  })
}

const displayLesson = (lessons) => {
//   1.get the container and empty

   const levelContainer = document.getElementById('level-container')
   levelContainer.innerHTML="";
//   2. get in every lesson 
for(let lesson of lessons){

    //   3. create element 
    const divBtn = document.createElement('div');
    divBtn.innerHTML=`
     <button id="lesson-btn-${lesson.level_no}"
      onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary all-btn">
              <i class="fa-brands fa-leanpub"></i> Lesson - ${lesson.level_no}
            </button>
    `

    //   4. append in container
      levelContainer.appendChild(divBtn);
   
}
}

loadLevel()

document.getElementById('btn-search').addEventListener(('click'), ()=>{
  removeActive();
 const input = document.getElementById('input-search');
 const searchValue = input.value.trim().toLowerCase();
 console.log(searchValue);

 fetch("https://openapi.programming-hero.com/api/words/all")
 .then(res => res.json())
 .then(data => {
  const allWords = data.data;
  console.log(allWords);
  const filterWords = allWords.filter((word)=> word.word.toLowerCase().includes(searchValue));

  displayLevelWord(filterWords);
 });
});