const BASE_URL = "https://striveschool-api.herokuapp.com/api/product"
const AUTH_TOKEN = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YTYyNGVkMzIxMDU5ZjAwMTVlMjNhMGUiLCJpYXQiOjE3ODQ5NjcwODIsImV4cCI6MTc4NjE3NjY4Mn0.GbB4aMmeg27BA8XQ8p2l5vAmvgOk_t6MB7_lnIpqtZ4"
let param = new URLSearchParams(window.location.search)
let id = param.get("id")

const showMessage = (msg, type = "success") => {
  let container = document.querySelector("#alert-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "alert-container";
    container.className = "mt-3 mb-3";
    document.querySelector("form").prepend(container);
  }
  container.innerHTML = `<div class="alert alert-${type}">${msg}</div>`;
  setTimeout(() => { container.innerHTML = "" }, 3000);
}

const loadTable = async () => {
  try {
    const res = await fetch(BASE_URL, {
      headers: { authorization: AUTH_TOKEN },
    });
    
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Errore ${res.status}: ${errorText}`);
    }

    const products = await res.json();
    const tbody = document.querySelector("#products-tbody");
    tbody.innerHTML = ""; 
    
    products.forEach((prod, index) => {
      tbody.innerHTML += `
        <tr>
          <th scope="row" class="align-middle">${index + 1}</th>
          <td class="align-middle">
            <img src="${prod.imageUrl}" alt="${prod.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;" onerror="this.src='https://via.placeholder.com/50'">
          </td>
          <td class="align-middle">${prod.name}</td>
          <td class="align-middle">${prod.brand}</td>
          <td class="align-middle">${prod.price} €</td>
          <td class="align-middle text-center">
            <a href="backoffice.html?id=${prod._id}" class="btn btn-sm btn-outline-secondary mr-2" title="Modifica">
              <i class="bi bi-pencil-square"></i>
            </a>
            <button type="button" class="btn btn-sm btn-outline-danger" title="Elimina" onclick="deleteFromTable('${prod._id}')">
              <i class="bi bi-trash3"></i>
            </button>
          </td>
        </tr>
      `;
    });
  } catch (error) {
    console.error("Errore nel caricamento della tabella:", error);
  }
}

window.onload = async () => {
  loadTable(); 

  if (id) {
    try {
      const res = await fetch(BASE_URL + "/" + id, {
        headers: { authorization: AUTH_TOKEN },
      })
      const product = await res.json()
      document.querySelector("#name").value = product.name
      document.querySelector("#description").value = product.description
      document.querySelector("#imageUrl").value = product.imageUrl
      document.querySelector("#brand").value = product.brand
      document.querySelector("#price").value = product.price
      
      document.querySelector(".btn-success").style.display = "none"
      document.querySelector(".btn-secondary").style.display = "inline-block"
      document.querySelector(".btn-danger").style.display = "inline-block"
    } catch (error) {
      console.error("Errore nel recupero dati", error);
    }
  } else {
    document.querySelector(".btn-secondary").style.display = "none"
    document.querySelector(".btn-danger").style.display = "none"
    document.querySelector(".btn-success").style.display = "inline-block"
  }
}

const getProductData = () => {
  return {
    name: document.querySelector("#name").value,
    description: document.querySelector("#description").value,
    brand: document.querySelector("#brand").value,
    imageUrl: document.querySelector("#imageUrl").value,
    price: parseFloat(document.querySelector("#price").value), 
  }
}

const createNew = async () => {
  const product = getProductData();
  
  if (!product.name || !product.description || !product.brand || !product.imageUrl || isNaN(product.price)) {
    showMessage("Attenzione: Compila tutti i campi correttamente!", "warning");
    return; 
  }

  try {
    let res = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: AUTH_TOKEN,
      },
      body: JSON.stringify(product),
    })
    
    if (res.ok) {
      showMessage("Prodotto creato con successo!", "success");
      document.querySelector("form").reset(); 
      loadTable(); 
    } else {
      const errorText = await res.text();
      showMessage(`Errore dal server: ${errorText}`, "danger");
    }
  } catch (error) {
    showMessage("Errore di rete.", "danger");
  }
}

// CORRETTO: Modifica il prodotto usando l'ID presente nell'URL
const editProduct = async () => {
  if (!id) {
    showMessage("Errore: Nessun ID prodotto specificato per la modifica.", "danger");
    return;
  }

  const product = getProductData();
  try {
    let res = await fetch(BASE_URL + "/" + id, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
        authorization: AUTH_TOKEN,
      },
      body: JSON.stringify(product),
    })
    
    if (res.ok) {
      showMessage("Prodotto modificato con successo!", "success");
      loadTable();
    } else {
      const errorText = await res.text();
      showMessage(`Errore durante la modifica: ${errorText}`, "danger");
    }
  } catch (error) {
    showMessage("Errore di rete.", "danger");
  }
}

// CORRETTO: Elimina il prodotto dal bottone principale "Elimina" in alto
const deleteProduct = async () => {
  if (!id) return;
  
  const confirmDelete = confirm("Sei sicuro di voler eliminare questo prodotto?")
  if (confirmDelete) {
    try {
      let res = await fetch(BASE_URL + "/" + id, {
        method: "DELETE",
        headers: { authorization: AUTH_TOKEN },
      })
      
      if (res.ok) {
        showMessage("Prodotto eliminato con successo!", "success");
        document.querySelector("form").reset();
        
        document.querySelector(".btn-success").style.display = "inline-block";
        document.querySelector(".btn-danger").style.display = "none";
        document.querySelector(".btn-secondary").style.display = "none";
        
        window.history.pushState({}, document.title, window.location.pathname);
        id = null;
        loadTable();
      } else {
        const errorText = await res.text();
        showMessage(`Errore durante l'eliminazione: ${errorText}`, "danger");
      }
    } catch (error) {
      showMessage("Errore di rete.", "danger");
    }
  }
}

// CORRETTO: Elimina il prodotto direttamente cliccando sul cestino nella tabella
const deleteFromTable = async (productId) => {
  const confirmDelete = confirm("Sei sicuro di voler eliminare questo prodotto?");
  if (confirmDelete) {
    try {
      let res = await fetch(BASE_URL + "/" + productId, {
        method: "DELETE",
        headers: { authorization: AUTH_TOKEN },
      })
      
      if (res.ok) {
        showMessage("Prodotto eliminato con successo!", "success");
        
        // Se stavamo modificando proprio questo prodotto nel form, puliamo il form e ripristiniamo lo stato di creazione
        if (id === productId) {
          document.querySelector("form").reset();
          document.querySelector(".btn-success").style.display = "inline-block";
          document.querySelector(".btn-danger").style.display = "none";
          document.querySelector(".btn-secondary").style.display = "none";
          window.history.pushState({}, document.title, window.location.pathname);
          id = null;
        }
        
        loadTable();
      } else {
        const errorText = await res.text();
        showMessage(`Errore durante l'eliminazione: ${errorText}`, "danger");
      }
    } catch (error) {
      showMessage("Errore di rete.", "danger");
    }
  }
}