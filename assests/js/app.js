const cl = console.log;

function fetchproductId(){
    setTimeout(() => {
        let success = Math.random() > .5
        if(success){
            let res = 'ProductId is fetched'
            cl(res)
            fetchproductById()
        }else{
            let err = 'ProductId is fetched failed'
            cl(err)
        }
    }, 600);
}

function fetchproductById(){
    setTimeout(() => {
        let success = Math.random() > .5
        if(success){
            let res = 'ProductById is fetched'
            cl(res)
            fetchDetails()

        }else{
            let err = 'productById is not fetched'
            cl(err)
        }
    }, 600);
}

function fetchDetails(){
    setTimeout(() => {
        let success = Math.random() > .5
        if(success){
            let res = 'productDetails is fetched'
            cl(res)
            swal.fire({
                title: 'productDetails is fetched',
                icon: 'success',
                timer: 3000
            })
        }else{
            let err = 'productDetails is not fetched'
            cl(err)
            swal.fire({
                title:'productDetails is not fetched',
                icon: 'error',
                timer: 3000
            })
        }
    }, 500);
}

fetchproductId()