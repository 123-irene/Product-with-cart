

document.querySelectorAll('.product-container').forEach(card=>{
    const firstButton = card.querySelector('.first-button')
    const secondButton =card.querySelector('.second-button')
const image = card.querySelector('.product-image')


firstButton.addEventListener('click',()=>{
    image.classList.add('focus')
   firstButton.classList.add('hidden')
   secondButton.style.display = "block"

})
secondButton.addEventListener('click',()=>{
   image.classList.remove('focus')  
   secondButton.style.display ="none"
     firstButton.classList.remove('hidden')
    

})

 
})
function change(){
   let firstBox = document.querySelector('.card')
let secondBox =document.querySelector('.box') 
secondBox.style.display ="block"
firstBox.style.display = "none" 
}
  

let increase = document.querySelectorAll('.increment-icon')

 let cartItems= []
increase.forEach(btn=>{
    btn.addEventListener('click',(e)=>{
e.stopPropagation();
change()
const description= btn.dataset.description
const price= Number(btn.dataset.price)
const id = Number(btn.dataset.id)

const qtySpan = btn.previousElementSibling
let qty =Number(qtySpan.textContent)
qty++
qtySpan.textContent=qty
const existingItem= cartItems.find(
    item=>item.description ===description
)
if(existingItem){
    existingItem.qty++;
}
else{
    cartItems.push({
        description,
        price,
        qty:1
       
    })
}


renderCart()

})

    })


 let decrease = document.querySelectorAll('.decrement-icon')
cartItems=[]
decrease.forEach(dec=>{
    dec.addEventListener('click',(e)=>{
        e.stopPropagation();
        const id =Number(dec.dataset.id)
        const description = dec.dataset.description
        const price = Number(dec.dataset.price)
    const qtySpan = dec.nextElementSibling
    let qty = Number(qtySpan.textContent)  
    if(qty===1)return
   qty--
    qtySpan.textContent = qty
const existingItem= cartItems.find(

    item=>item.description ===description
)
if(existingItem){
    existingItem.qty--
}

   renderCart()


    })
})
function removeItem(){
    const remove = document.querySelectorAll('.remove-icon')
    remove.forEach(rem=>{
        rem.addEventListener('click',()=>{
           const id =Number(remove.dataset.id) 
            console.log(id)
        })
    })

}
function renderCart(){
    let cart = document.querySelector('.second-box')
 
cart.innerHTML =`   <p class="add-quantity">Your cart (${calculatedQuantity()}) </p>
   ${ cartItems.map(item=>`

        <div class="add-product">
            <p class="add-name">${item.description}</p>
            <p class="add-info">${item.qty}x <span class="original-price">@$${item.price.toFixed(2)}</span><span class="calculated-price">$${(item.price*item.qty).toFixed(2)}</span> <img class="remove-icon" data-id="${id}"  src="/Product with cart/images/icon-remove-item.svg" alt=""></p>
             </div>
              <hr>`).join('')
            }

              <p class="total-order">Order Total <span class="total-price">$${calculatedPrice().toFixed(2)}</span></p>
              <p class="delivery"><img class="carbon-image"  src="/Product with cart/images/icon-carbon-neutral.svg" alt="">This is a <span class="neutral">carbon neutral</span> delivery</p>
              <button class="confirm-button">Confirm Order</button>
             
       `
}

function calculatedPrice(){
return cartItems.reduce((total,item)=>{
   return total + item.price*item.qty;
},0)
 
}    

function calculatedQuantity(){
    return cartItems.reduce((sum,item)=>{
return sum+item.qty
    },0)

}




