const answers = {
    "main-text0": ["likes","play","goes","watch","study","sleeps","speak","rains","works","cooks","read","washes","like","visit","teaches","leaves","dances","drives","need","live"],
    "main-text1": ["Does she like tea?","Do they live in London?","Does he play the guitar?","Do you work here?","Do we study English?","Does the dog eat bones?","Does he watch TV?","Do you read books?","Does she sing well?","Do they go to school?","Does he drink milk?","Do you like pizza?","Does it rain a lot?","Does she teach math?","Do they play tennis?","Do we visit friends?","Does he drive a car?","Do I need help?","Do you know him?","Does she work in a shop?"],
    "main-text2": ["doesn't like","don't play","doesn't read","don't watch","don't go","doesn't work","doesn't drink","doesn't rain","don't speak","don't live","don't like","doesn't cook","don't study","doesn't drive","don't help","don't visit","doesn't teach","doesn't eat","doesn't snow","don't need"]


}
window.checkExercise = function(className){
  const elements = document.querySelectorAll(`.${className} select, .${className} input`);
  elements.forEach((el,i)=>{
    if((el.value || el.value.trim()) === answers[className][i]){
      el.style.backgroundColor = "#008000";
      el.style.color = "#fff";
    } else {
      el.style.backgroundColor = "#ff0000";
      el.style.color = "#fff";
    }
  });
};