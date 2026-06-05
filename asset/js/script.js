const products = [
    {
        img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQHhCciJSgUDBcPwxouI4aJrG3La1iXlaPSw&s",
        name: "Mobile",
        Price: 19999


    },
     {
        img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQHhCciJSgUDBcPwxouI4aJrG3La1iXlaPSw&s",
        name: "Headphone",
        Price: 19999


    },
     {
        img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQHhCciJSgUDBcPwxouI4aJrG3La1iXlaPSw&s",
        name: "Led Tv",
        Price: 19999


    }
    
];

const main = document.querySelector(".main");

for (let i = 0; i < products.length; i++) {
    const element = products[i];
    const htmlTemplate = `
    <div class="card" >
        <div class="discount_badge">50% OFF</div>

        <div class="card_img">
            <img src="${element.img}"
                alt="">
        </div>
        <div class="card_content"></div>
            <h3>${element.name}</h3>
            <p>Price : ${element.Price}</p>
            <button class="add-btn">Add</button>
            
        </div>
    </div>
    `
    main.innerHTML += htmlTemplate;
}


const addBtn = document.getElementsByClassName("add-btn");
let cartItems = []

for (let i = 0; i < addBtn.length; i++) {
    addBtn[i].addEventListener("click", () => addButtonClicked(i))

}

function addButtonClicked(index) {
    if (cartItems.includes(index) === true) {
        console.log("product alerady added to cart");
    }
    else {
        cartItems.push(index)
        console.log("product added to cart");
    }

    console.log(cartItems)
    const cartItemCountElement = document.getElementById("cart-items-count");
    cartItemCountElement.innerText = cartItems.length;
    console.log("Click on add button", index)
}
const addButtonClicked2 = (index) => {
    console.log("clicked on index", index)
}


/* Search Functionality */

const searchInput = document.querySelector(".search_box input");

searchInput.addEventListener("keyup", () => {

    const searchValue = searchInput.value.toLowerCase();

    const cards = document.querySelectorAll(".card");

    cards.forEach((card) => {

        const productName = card.querySelector("h3").textContent.toLowerCase();

        if(productName.includes(searchValue)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }

    });

});

/* Add categories Banner*/

const catbanner = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/a225187c35259c3c.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/da065c74b20b6aab.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/084c6bc6f5ce5dbc.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/bb11eb96917561ff.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/a225187c35259c3c.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/a225187c35259c3c.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/a225187c35259c3c.jpg?q=60",
    }
];

const categories = document.querySelector(".categories");
for (let i = 0; i < catbanner.length; i++) {
    const element = catbanner[i];
    const htmlTemplate = `
    <div class = "category_card">
    <img src ="${element.img}"
            
        
        
         
       </div>

        
    
    `
    categories.innerHTML += htmlTemplate;

}

const categoryItem = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/b99ed68e57b027a3.jpg?q=60",
        name : "Decor",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/1f8eb1db3d1d7dc7.jpg?q=60",
        name : "Furniture",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/e5cc3034b24df7d3.jpg?q=60",
        name : "Sofa",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/67ab2153366f77de.jpg?q=60",
        name : "Containers",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/0ef566f0f6b5a82f.jpg?q=60",
        name : "Wallpaper",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/c89c3377c5f19097.jpg?q=60",
        name : "Cookware",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/654859ceadb43052.jpg?q=60",
        name : "Cleaning",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/1c79c92baec6ee54.jpg?q=60",
        name : "Lighting",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/422b05e214bf46c4.jpg?q=60",
        name : "Gardening",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/39ebc600ad309987.jpg?q=60",
        name : "Pooja needs",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/a0ad430f8ab1b3cb.jpg?q=60",
        name : "Bedsheet",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/5daf5d8914badccf.jpg?q=60",
        name : "Mosquit nets",    
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/2aadfdff823840b4.jpg?q=60",
        name : "Drinkware",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/f839aa9ba7160e56.jpg?q=60",
        name : "Bath linen",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/813b8c1f6f1ab1da.jpg?q=60",
        name : "Covers",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/553933394cc8c262.jpg?q=60",
        name : "Hardware",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/51b80e1dd0e52086.jpg?q=60",
        name : "Mat & rugs",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/ab198ff959ea3180.jpg?q=60",
        name : "Dining",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/689279cba0ced30f.jpg?q=60",
        name : "Bathroom",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/196/196/image/49db6695162fc193.jpg?q=60",
        name : "Utilities",
    },
];

const categoryproduct = document.querySelector(".category_list");
for (let i = 0; i < categoryItem.length; i++) {
    const element = categoryItem[i];
    const htmlTemplate = `
    <div class = "category_list">
    <div class = "category_item">
    <img src = "${element.img}" alt="">
    <h4>${element.name}</h4>

    </div>

    </div>
    
    `
    categoryproduct.innerHTML += htmlTemplate;
}

const grab = [
    {
        img : "https://rukminim2.flixcart.com/fk-p-flap/3360/5080/image/d5fc952038e16a4c.jpg?q=60",
    },
    {
        img : "https://rukminim2.flixcart.com/fk-p-flap/3360/5080/image/30816722cb0b5cfe.jpg?q=60",

    },
    {
        img : "https://rukminim2.flixcart.com/fk-p-flap/3360/5080/image/d5fc952038e16a4c.jpg?q=60",
    },
    {
        img : "https://rukminim2.flixcart.com/fk-p-flap/3360/5080/image/a48b7ecedde74f98.jpg?q=60",

    },
    {
        img : "https://rukminim2.flixcart.com/fk-p-flap/3360/5080/image/4c3ddcb8b0312a96.jpg?q=60",

    },
    {
        img : "https://rukminim2.flixcart.com/fk-p-flap/3360/5080/image/4fe7e861b757567c.jpg?q=60",

    },
    {
        img : "https://rukminim2.flixcart.com/fk-p-flap/3360/5080/image/0a4967238b1e590f.jpg?q=60",

    },
    {
        img : "https://rukminim2.flixcart.com/fk-p-flap/3360/5080/image/e317006e523b6291.jpg?q=60",

    },
    {
        img : "https://rukminim2.flixcart.com/fk-p-flap/3360/5080/image/fe952a3aaf852c02.jpg?q=60",

    }
];


const grabproduct = document.querySelector(".grab_slider");

for (let i = 0; i < grab.length; i++) {
 const element = grab[i];
 const htmlTemplate = `
 <div class = "grab_section">
 <div class = "grab_card">
 <img src = "${element.img}" alt="">
 </div>
 <div 
 </div>
 
 `
 grabproduct.innerHTML += htmlTemplate;   
}


const trendproduct = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/700/image/e94872e1cda01ab7.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/700/image/c137d76ccb1c11d5.jpg?q=60",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/700/image/065f084a1ec8b60c.jpg?q=60",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/700/image/22e29dbf02cf47ba.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/700/image/15747fab80866b3c.jpg?q=60",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/700/image/67b1b6cd517b5ca7.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/700/image/7a0fd5673e6ac08d.jpg?q=60",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/700/image/22507b3f56d2f307.jpg?q=60",
    }
];

const trend = document.querySelector(".trend_slider");
for (let i = 0; i < trendproduct.length; i++) {
 const element = trendproduct[i];
 const htmlTemplate = `
 <div class = "trend_product">
 <img src = "${element.img}" alt = "">
 </div>
 `   
 trend.innerHTML += htmlTemplate;
}


const brandproduct = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/01cf5638c9d7d24e.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/9fddbe47404b2533.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/e0cde0763ad69645.png?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/cfb73972bed3e268.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/0874dc8356708c07.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/9ba7fd049252dbb5.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/55999c82c9c46573.jpg?q=60",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/fdd08fa394540627.jpg?q=60",
    }
];


const brand = document.querySelector(".new_card");
for (let i = 0; i < brandproduct.length; i++) {
    const element = brandproduct[i];
    const htmlTemplate = `
    <div class = "brand_product">
    <img src = "${element.img}" alt = "">
    </div>
    `
    brand.innerHTML += htmlTemplate;
}


const budgetproduct = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/ab4236420cdca726.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/5ace8fb98eaf90c1.jpg?q=60",

    }
];


const bud = document.querySelector(".shop_card");
for (let i = 0; i < budgetproduct.length; i++) {
    const element = budgetproduct[i];
    const htmlTemplate = `
    <div class = "shop_product">
    <img src = "${element.img}" alt = "">
    </div>
    `
    bud.innerHTML += htmlTemplate;
}


const savezone = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/760/image/f1d0aa322a1664ea.jpg?q=60",
    }
];


const saving = document.querySelector(".save_card");
for (let i = 0; i < savezone.length; i++) {
    const element = savezone[i];
    const htmlTemplate = `
    <div class = "save_zone">
    <img src = "${element.img}" alt = "">

    </div>
    `
    saving.innerHTML += htmlTemplate;
}

const disc = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/1060/image/0cdbaad49a2ca2aa.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/1060/image/b9515a1b88e19b25.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/1060/image/da0220bbd3f97413.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/1060/image/d74b056429335497.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/1060/image/a702d8b39c3947d3.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/1060/image/f3841f6cee02bc9f.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/1060/image/9c4c65708fbcae8c.jpg?q=60",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/1060/image/9c4c65708fbcae8c.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/1060/image/6228de8a7edd7d40.jpg?q=60",
    }
];

const discproduct = document.querySelector(".disc_card");
for (let i = 0; i < disc.length; i++) {
    const element = disc[i];
    const htmlTemplate = `
    <div class = "disc_img">
    <img src = "${element.img}" alt="">
    </div>
    `
    discproduct.innerHTML += htmlTemplate;
}

const every = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/3de36684d545b40c.jpg?q=60",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/68f743fba385d88d.jpg?q=60",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/66f6fba9549deb8f.jpg?q=60",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/66f6fba9549deb8f.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/d9658ff0a66d08d8.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/456e71b8481b1568.jpg?q=60",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/836b311712cc60d5.jpg?q=60",
    }
];

const everything = document.querySelector(".card_container");
for (let i = 0; i < every.length; i++) {
    const element = every[i];
    const htmlTemplate = `
    <div class = "everything_card">
    <img src = "${element.img}" alt="">

    </div>
    `
    everything.innerHTML += htmlTemplate;
}


const explore = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/7db99163c57fd674.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/c1da8365b0a30874.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/760/1020/image/7b3e7c241101941d.jpg?q=60",
    }
];

const explorecard = document.querySelector(".explore_contain");
for (let i = 0; i < explore.length; i++) {
    const element = explore[i];
    const htmlTemplate = `
    <div class = "explore_card">
    <img src = "${element.img}" alt ="">
    </div>

    `
    explorecard.innerHTML += htmlTemplate;
}

const giftitem = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/1060/image/24fdb168ca716e1f.jpg?q=60",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/700/1060/image/b3b94d0cb8ff05d5.jpg?q=60",
    }
];

const giftproduct = document.querySelector(".gift_celebration");
for (let i = 0; i < giftitem.length; i++) {
    const element = giftitem[i];
    const htmlTemplate = `
    <div class = "gift_card">
    <img src = "${element.img}" alt = "">
    </div>
    `
    giftproduct.innerHTML += htmlTemplate;

}
const homeproduct = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/a9c1096cab923c52.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/6412cca027e983a9.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/7800b4abbcd0757f.jpg?q=60",
    }
];

const homeitem = document.querySelector(".home_container");
for (let i = 0; i < homeproduct.length; i++) {
    const element = homeproduct[i];
    const htmlTemplate = `
    <div class = "home_card">
    <img src = "${element.img}" alt = "">
    </div>
    `
    homeitem.innerHTML += htmlTemplate;
}

const tableproduct = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/af4928280135aeaa.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/2ead9eadc79c223e.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/0a9080fd63e5ec40.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/1d2419a9977e1c90.jpg?q=60",
    }
];


const tableitem = document.querySelector(".table_container");
for (let i = 0; i < tableproduct.length; i++) {
    const element = tableproduct[i];
    const htmlTemplate = `
    <div class = "table_card">
    <img src = "${element.img}" alt = "">
    </div>    
    `
    tableitem.innerHTML += htmlTemplate;
}

const kitchenproduct = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/70b3a5274ef2722c.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/3008a5c6ddee9c65.jpg?q=60",

    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/9b23619bdc887186.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/bf279b009d3bfcf6.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/3da68a73972a99bc.jpg?q=60",
    }
];


const kitchenitem = document.querySelector(".kitchen_container");
for (let i = 0; i < kitchenproduct.length; i++) {
    const element = kitchenproduct[i];
    const htmlTemplate = `
    <div class = "kitchen_card">
    <img src = "${element.img}" alt = "">
    </div>
    `
    kitchenitem.innerHTML += htmlTemplate;
}


const electricalproduct = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/7e99e0dc5b72f180.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/e744add34290d0d6.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/719162424d26d797.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/fe87d6def5d098ed.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/7efb7a3fcc3ba0a8.jpg?q=60",
    }
];

const electricalitem = document.querySelector(".hardware_container");
for ( let i = 0; i < electricalproduct.length; i++) {
    const element = electricalproduct[i];
    const htmlTemplate = `
    <div class = "hardware_card">
    <img src = "${element.img}" alt = "">
    </div>
    `

    electricalitem.innerHTML += htmlTemplate;
}



const furnitureproduct = [
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/9a0d9a1b8b8c7aaf.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/2793fc5a61d6bb85.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/6f748262467fd815.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/9e1b82c941cfbd40.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/d610d9d914046817.jpg?q=60",
    },

    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/86d406bdaba22cea.png?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/d610d9d914046817.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/8f6d1ffa618c8350.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/7a624872d14adb52.jpg?q=60",
    },
    {
        img : "https://rukminim1.flixcart.com/fk-p-flap/3340/5040/image/666190e576644d0e.jpg?q=60",
    }
];

const furnitureitem = document.querySelector(".furniture_container");
for (let i = 0; i < furnitureproduct.length; i++) {
    const element = furnitureproduct[i];
    const htmlTemplate = `
    <div class = "furniture_card">
    <img src = "${element.img}" alt = "">
    </div>   
    `
    furnitureitem.innerHTML += htmlTemplate;
}

const categoryicon = [
  
    {
        img : "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/home-final.svg",
        name : "Home",
    },
    {
        img : "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/tv.svg",
        name : "Applicances",
    },
    {
        img : "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/toy.svg",
        name : "Toys, bat..",
    },
    {
        img : "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/food.svg",
        name : "Food & heal..",
    },
    {
        img : "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/auto-acc.svg",
        name : "Auto Acc..",
    },
    {
        img : "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/auto-new.svg",
        name : "2 Wheel..",
    },
    {
        img : "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/sport.svg",
        name : "Sports &..",
    },
    {
        img : "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/books.svg",
        name : "Books & ..",
    },
    {
        img : "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/furniture.svg",
        name : "Furniture",
    }
];

const categoryi = document.querySelector(".category_section");
for (let i = 0; i < categoryicon.length; i++) {
    const element = categoryicon[i];
    const htmlTemplate = `
    <div class = "category_card1">
    <img src = "${element.img}" alt = "">
    <p>${element.name}</p>

    </div>
    `
    categoryi.innerHTML += htmlTemplate;
}


