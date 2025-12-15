const productBox = document.getElementById('product')
const btnButton = document.getElementById('btn')
const cartList = document.getElementById('cartList')


btnButton.addEventListener('click', ()=>{
    if(productBox.value ===""){
        alert("please write something...")
    }else{
        let li = document.createElement('li')
        li.textContent = productBox.value
        cartList.appendChild(li)
        
        let span = document.createElement('span')
        span.textContent = '\u00d7'
        li.appendChild(span)
    }
    productBox.value = ''
})


cartList.addEventListener('click', (e) =>{
    if(e.target.tagName ==="SPAN"){
        e.target.parentElement.remove()
    }
})
