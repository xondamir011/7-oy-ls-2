fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {
    renderNav()
    renderList(data)
    totalPrice(data)
  })

let saveProduct = JSON.parse(localStorage.getItem('infoUser')) || []

let wrapper = document.getElementById('wrapper')
let nav = document.getElementById('nav')

function renderList(item) {
  item.forEach(element => {
    let div = document.createElement('div')
    div.innerHTML = `
      <div class="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img class="w-[45%]" src="${element.image}" alt="Shoes" />
        </figure>
        <div class="card-body">
          <h2 class="card-title">${element.title}</h2>
          <p>${element.description}</p>
          <p>$ ${element.price}</p>
          <div class="card-actions justify-end">
            <button class="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    `

    wrapper.append(div)

    let btnBuy = div.querySelector('button')
    btnBuy.addEventListener('click', () => {
      saveProduct.push(element)
      localStorage.setItem('infoUser', JSON.stringify(saveProduct))
      renderCart()  
    })
  })
}

function renderNav() {
  nav.innerHTML = `
    <div class="navbar bg-base-100 shadow-sm mb-8">
      <div class="flex-1">
        <a class="btn btn-ghost text-xl">Terabithia</a>
      </div>
      <div class="flex-none">
        <div class="dropdown dropdown-end">
          <div tabindex="0" role="button" class="btn btn-ghost btn-circle">
            <div class="indicator">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" 
                   viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                 d="M3 3h2l.4 2M7 13h10l4-8H5.4
                    M7 13L5.4 5M7 13l-2.293 2.293
                    c-.63.63-.184 1.707.707 1.707H17
                    m0 0a2 2 0 100 4 2 2 0 000-4
                    m-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span id="cartCount" class="badge badge-sm indicator-item">${saveProduct.length}</span>
            </div>
          </div>
          <div tabindex="0"
            class="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow">
            <div class="card-body">
              <span class="text-lg font-bold">Cart</span>
              <span class="text-info">Subtotal: $999</span>
              <div id="cardView"></div>
            </div>
          </div>
        </div>
        <div class="dropdown dropdown-end">
          <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
            <div class="w-10 rounded-full">
              <img alt="Tailwind CSS Navbar component"
                   src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
            </div>
          </div>
          <ul tabindex="0"
              class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li><a class="justify-between">Profile <span class="badge">New</span></a></li>
            <li><a>Settings</a></li>
            <li><a>Logout</a></li>
          </ul>
        </div>
      </div>
    </div>
  `
  renderCart()
}

function renderCart() {
  let cardView = document.getElementById('cardView')
  let cartCount = document.getElementById('cartCount')

  if (!cardView || !cartCount) return

  cardView.innerHTML = ""


  let totalPrice = 0


  saveProduct.forEach(prod => {
    let div = document.createElement('div')
    div.innerHTML = `
      <div class="flex gap-2 items-center">
        <img src="${prod.image}" alt="" class="w-10 h-10"/>
        <div>
          <h2 class="text-sm font-bold">${prod.title}</h2>
          <p class="text-xs">$${prod.price}</p>
        </div>
      </div>
    `
    cardView.append(div)


  })



  cartCount.innerText = saveProduct.length
}
