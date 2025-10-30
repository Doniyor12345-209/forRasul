let name = prompt('введите имя')


let word = prompt("введите букву")


if (name.includes(word)){
  alert(`Здравствуйте, ${name},в вашем имени есть буква ${word}`)
}else{
  alert(`Здравствуйте, ${name},в вашем имени нет буквы ${word}`)
}


if (name.includes(word)) {
    console.log(`Здравствуйте, ${name} В вашем имени есть ${word}`);
    
    
}else{
    console.log(`Здравствуйте, ${name} В вашем имени нет буквы ${word}`);
    
}


console.log(word.toUpperCase());
