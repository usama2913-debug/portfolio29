const words=["Hello","-","I`m","Ushama,","a","frontened","devopler"];
let i=0;
function typeWord()
{
const textani=document.getElementById("textani");
textani.textContent += " " + words[i];
i++;

 if (i < words.length) {
    setTimeout(typeWord, 1000);
  }else {
    setTimeout(() => {
      textani.textContent = " "; 
      i = 0;                    
 setTimeout(typeWord, 2000); 
    }, 1500);
}
}
typeWord();
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.querySelector('nav');

  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
    document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
      nav.classList.remove('active');
    }
  });


