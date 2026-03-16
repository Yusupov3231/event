// let btn = document.querySelector('button')
// let img = document.querySelector('img')

// function mouseIn() {
//     console.log('enter');
// }
// function mouseOut() {
//     console.log('out');
// }

// btn.addEventListener('click', () => {
//     if(img.style.display == 'none'){
//         img.style.display = 'block'
//     }else{
//         img.style.display = 'none'
//     }
// })
// btn.addEventListener('mouseenter', mouseIn)
// btn.addEventListener('mouseleave', mouseOut)


// click, mouseenter, mouseleave, mouseout, mouseover



// img.style.display = 'none'





// ===========================================================
// let btn = document.createElement('button')
// let btn2 = document.createElement('button')

// document.body.append(btn, btn2)
// btn.textContent = 'Bosing'
// btn2.textContent = 'delete'

// btn.addEventListener('click', () => {
//     let h1 = document.createElement('h1')
//     document.body.append(h1)
//     h1.innerHTML = `Assalomu alaykum `
// })
// btn2.addEventListener('click', () => {
//     let texts = document.querySelectorAll('h1')
//     if (texts.length > 0) {
//         texts[0].remove()
//     }

// })

// =======================================
let h1 = document.querySelector('h1')
let decr = document.getElementById('decrement')
let incr = document.getElementById('increment')
let reset = document.getElementById('reset')
let number = 0
incr.addEventListener('click', ()=>{
    number++
    h1.innerHTML = number
})
decr.addEventListener('click', ()=>{
    number--
    h1.innerHTML = number
})
reset.addEventListener('click', ()=>{
    number=0
    h1.innerHTML = number
})
