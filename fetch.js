let productDisplay = document.getElementById('productDisplay');

fetch('https://fakestoreapi.com/products')
    .then(respone => respone.json())
    .then(data => {
        console.log(data);
        
        data.forEach(product => {

            productDisplay.innerHTML +=`
                <div class="col-lg-3 col-md-4 col-6 bg-white  p-3">
                    <div class="card-header  shadow h-100 ">
                        <img src="${product.image}" alt=""
                            class="card-img-top p-3"
                            style="height: 180px; object-fit: contain;">

                        <div class="card-body text-center">
                            <h6>
                                ${product.title.substring(0, 40)}
                            </h6>
                            <p class="text-danger fw-bold">
                                ${product.price}
                            </p>
                            
                            <p style="font-size: 12px;">
                                ${product.description.substring(0, 60)}...
                            </p>
                        </div>
                        <div class="card-footer text-center bg-white mb-3">
                            <button class="btn btn-primary btn-sm">
                            Add to Cart
                            </button>
                        </div>   
                    </div>
                     
                </div>
            `;
        });
    })

    .catch(error => {
        console.log(error);
        
    });