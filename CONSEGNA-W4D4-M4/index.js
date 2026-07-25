const BASE_URL = "https://striveschool-api.herokuapp.com/api/product"

window.onload = async () => {
  const res = await fetch(BASE_URL, {
    headers: {
      authorization:
        "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YTYyNGVkMzIxMDU5ZjAwMTVlMjNhMGUiLCJpYXQiOjE3ODQ5NjcwODIsImV4cCI6MTc4NjE3NjY4Mn0.GbB4aMmeg27BA8XQ8p2l5vAmvgOk_t6MB7_lnIpqtZ4",
    },
  })
  const products = await res.json()
  const row = document.querySelector("#products")
  
  products.forEach((prod) => {
    row.innerHTML += `
    <div class='col col-3 col-lg-3 col-md-4 col-sm-6 col-sm-12 mb-4'>  
      <div class="card h-100 justify-content-between">
        <img src="${prod.imageUrl}" class="card-img-top" alt="${prod.name}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${prod.name}</h5>
          <p class="card-text">${prod.price} €</p>
          <a href="./product.html?id=${prod._id}" class="btn btn-primary mt-auto">Dettagli</a>
        </div>
      </div> 
    </div>`
  })
}