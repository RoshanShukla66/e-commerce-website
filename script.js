
// mcollectionen cloth 

async function getproduct(){
    
    let response = await fetch("https://raw.githubusercontent.com/codewithzosh/ecommerce-products-data/master/Men/men_shirt.json")
    let data =await response.json()
    console.log(data);
    

    const store = document.querySelector("#container")


store.innerHTML = data.slice(1,7).map((product) => {
    return  `


    <div class = "bg-black">
    <img src = "${product.imageUrl}"/ alt = "not here"
    class = "object-contain w-full h-80 rounded-lg ">

        <h2 class="text-lg font-bold text-white mt-3 pl-4">
        ${product.brand}
    </h2>

    <h3 class="text-base font-semibold text-gray-200 mt-1 pl-4 ">
        ${product.title}
    </h3>

    <p class="text-sm text-gray-400 mt-2 line-clamp-2 pl-4 ">
        ${product.description}
    </p>

    <h3 class="text-xl font-bold text-white mt-3 pl-4 pb-4  ">
        ₹${product.price}
    </h3>

 <button class="btn w-full bg-black text-white border border-white/50
py-3 rounded-md text-base font-semibold tracking-wider mt-3 mb-4
hover:bg-white/11 hover:text-white transition-all duration-300 cursor-pointer">
    ADD TO CART
</button>

  
    </div>
    `

}).join("")+ `
    <h1 id="women" class="col-span-full text-3xl font-bold text-white text-center py-6 bg-black">
        WOMEN COLLECTION
    </h1>
`

   
}


// women cloth collection

async function getproduct2(){
    
    let response2 = await fetch("https://raw.githubusercontent.com/codewithzosh/ecommerce-products-data/master/Women/women_dress.json")
    let data2 =await response2.json()
    console.log(data2);
    

    const store2 = document.querySelector("#container")



store2.innerHTML += data2.slice(1,7).map((product2) => {
    return  `

    <div class = "bg-black">
    <img src = "${product2.imageUrl}" alt = "not here"
    class = "object-contain w-full h-80 rounded-lg ">

        <h2 class="text-lg font-bold text-white mt-3 pl-4">
        ${product2.brand}
    </h2>

    <h3 class="text-base font-semibold text-gray-200 mt-1 pl-4 line-clamp-1">
        ${product2.title}
    </h3>

    <p class="text-sm text-gray-400 mt-2 line-clamp-3 pl-4">
        ${product2.description}
    </p>

    <h3 class="text-xl font-bold text-white mt-3 pl-4 pb-4  ">
        ₹${product2.price}
    </h3>

     <button class=" btn w-full bg-black text-white border border-white/50
py-3 rounded-md text-base font-semibold tracking-wider mt-3 mb-4
hover:bg-white/11 hover:text-white transition-all duration-300 cursor-pointer">
    ADD TO CART
</button>
    </div>
    `
}).join("")+ `

    <div id= "shoes" class="col-span-full text-3xl font-bold text-white text-center py-6  bg-black">
        SHOES COLLECTION
    </div>
   
` 

   
}


// shoes collection

async function getproduct3(){
    
    let response3 = await fetch("https://sneakers-api-cmkf.onrender.com/")
    let data3 =await response3.json()
    console.log("data3",data3);
    
    const store3 = document.querySelector("#container")

store3.innerHTML += data3.slice(0 , 6).map((product3) => {
    return  `

    <div class = "bg-black">
    <img src = "${product3.image[0]}" alt = "shoes"
    class = "object-contain w-full h-80 rounded-lg ">

         <h2 class="text-lg font-bold text-white mt-3 pl-4">
        ${product3.brand}
    </h2>

        <h2 class="text-lg font-bold text-gray-200 mt-3 pl-4">
        ${product3.name}
    </h2>

    <p class="text-sm text-gray-400 mt-2 line-clamp-2 pl-4">
        ${product3.description}
    </p>

    <h3 class="text-xl font-bold text-white mt-3 pl-4 pb-4  ">
        ₹${product3.price}
    </h3>

     <button class=" btn w-full bg-black text-white border border-white/50
py-3 rounded-md text-base font-semibold tracking-wider mt-3 mb-4
hover:bg-white/11 hover:text-white transition-all duration-300 cursor-pointer">
    ADD TO CART
</button>

  
    </div>
    `

}).join("")+ `
    <h1 id= "watch" class="col-span-full text-3xl font-bold text-white text-center py-6 bg-black">
        WATCH COLLECTION
    </h1>
` 

   
}


// watch collection
async function getproduct4(){
    
    let response4 = await fetch("https://dummyjson.com/products/category/mens-watches")
    let data4 =await response4.json()
    console.log("data4" ,data4);
    
    const store4 = document.querySelector("#container")

store4.innerHTML += data4.products.slice(0,6).map((product4) => {
    return  `

    <div id="contact" class = "bg-black">
    <img src = "${product4.images[0]}" alt = "not here"
    class = "object-contain w-full h-80 rounded-lg ">

        <h2 class="text-lg font-bold text-white mt-3 pl-4">
        ${product4.brand}
    </h2>

    <h3 class="text-base font-semibold text-gray-200 mt-1 pl-4 line-clamp-1">
        ${product4.title}
    </h3>

    <p class="text-sm text-gray-400 mt-2 line-clamp-3 pl-4">
        ${product4.description}
    </p>

    <h3 class="text-xl font-bold text-white mt-3 pl-4 pb-4  ">
        ₹${product4.price}
    </h3>

     <button  class=" btn w-full bg-black text-white border border-white/50
py-3 rounded-md text-base font-semibold tracking-wider mt-3 mb-4
hover:bg-white/11 hover:text-white transition-all duration-300 cursor-pointer">
  
    ADD TO CART
</button>


    </div>
    `


}).join("")

}

async function main(){
    await getproduct();
    await getproduct2();
    await getproduct3();
    await getproduct4();
}
main()


const login = document.querySelector(".login")

login.addEventListener("click", () => {
  window.open("http://127.0.0.1:3000/src/login.html?pscode-livepreview=true", "_blank")
   
})



