let menu = [
    {
        title: "Iced Strawberry Matcha",
        price: "Rs. 800",
        imgName: "card1.jpg"
    },
    {
        title: "Iced Matcha Latte",
        price: "Rs. 770",
        imgName: "card2.webp"
    },
    {
        title: "IcedTiramisuMatcha",
        price: "Rs. 890",
        imgName: "card2.webp"
    },
    {
        title: "Matcha Creme Frappe",
        price: "Rs. 670",
        imgName: "card2.webp"
    } ,
    {
        title: "New Item",
        price: "Rs. 670",
        imgName: "card2.webp"
    } 
]
// console.log(menu)
// console.log(menu[0])
// console.log(menu[1].title)
for(let i in menu){
    document.getElementById("menurow").innerHTML += `<div class="col">
          <div class="card">
            <img src="./images/${menu[i].imgName}" class="card-img-top" alt="..." />
            <div class="card-body">
              <h4 class="card-title">${menu[i].title}</h4>
              <p class="card-text">
                This is a longer card with supporting text below as a natural
                lead-in to additional content. This content is a little bit
                longer.
              </p>
              <p class="card-text fg-danger">
               ${menu[i].price}
              </p>
            </div>
          </div>
        </div>`
}
