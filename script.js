const number1= document.querySelector('.number1')
const number2= document.querySelector('.number2')
const oper= document.querySelector('.oper')
const resbut= document.querySelector('.resbut')
const res= document.querySelector('.res')
resbut.addEventListener('click', () => {
    if(number1.value.trim() && number2.value.trim() && oper.value.trim()){
        const numValue1= Number(number1.value.trim())
        const numValue2= Number(number2.value.trim())
        if(oper.value.trim() == '➕'){
            res.textContent= numValue1 + numValue2
        }
        if(oper.value.trim() == '➖'){
            res.textContent= numValue1 - numValue2
        }
        if(oper.value.trim() == '✖️'){
            res.textContent= numValue1 * numValue2
        }
        if(oper.value.trim() == '➗'){
            res.textContent= numValue1 / numValue2
        }
        if(oper.value.trim() == '^'){
            res.textContent= numValue1 ** numValue2
        }

    }
})
