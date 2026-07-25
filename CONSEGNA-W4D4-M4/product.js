const BASE_URL = "https://striveschool-api.herokuapp.com/api/product"
const AUTH_TOKEN = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YTYyNGVkMzIxMDU5ZjAwMTVlMjNhMGUiLCJpYXQiOjE3ODQ5NjcwODIsImV4cCI6MTc4NjE3NjY4Mn0.GbB4aMmeg27BA8XQ8p2l5vAmvgOk_t6MB7_lnIpqtZ4"

window.onload = async () => {
  const param = new URLSearchParams(window.location.search)
  const id = param.get("id")

  if (id) {
    try {
      const res = await fetch(BASE_URL + id, {
        headers: { authorization: AUTH_TOKEN },
      })
      const product = await res.json()
      
      const container = document.querySelector("#product-container")
      container.innerHTML = `
        <div class="row">
          <div class="col-md-6">
            <img src="${product.imageUrl}" alt="${product.name}" class="img-fluid rounded shadow-sm">
          </div>
          <div class="col-md-6 d-flex flex-column justify-content-center">
            <h2 class="mb-3">${product.name}</h2>
            <h4 class="text-muted">${product.brand}</h4>
            <p class="mt-3 lead">${product.description}</p>
            <h3 class="mt-4 font-weight-bold">${product.price} €</h3>
            <div class="mt-4">
               <a href="./backoffice.html?id=${product._id}" class="btn btn-warning">Modifica nel Backoffice</a>
            </div>
          </div>
        </div>
      `
    } catch (error) {
      console.error("Errore nel recupero del prodotto", error)
    }
  } else {
    document.querySelector("#product-container").innerHTML = `<h1>Prodotto non trovato</h1>`
  }
}