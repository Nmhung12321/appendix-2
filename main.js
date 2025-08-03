const app = Vue.createApp({
data() {
    return {
      selectedVariant: 0,
        Style:{
            color: 'red',
            fontSize: '14px'
        },
        cart:0,
        isActive: true,
        product: 'Socks',
        details: ['50% cotton', '30% wool', '20% polyester'],
        variants: [
          { 
            id: 2234, 
            color: 'green', 
            image: './images/socks_green.jpg',
            quantity: 10
          },
          { 
            id: 2235, 
            color: 'blue', 
            image: './images/socks_blue.jpg',
            quantity: 0
          },

        ]   

    }
},
methods: {
  addToCart() {
    this.cart +=1
  },
    updateVariant(index) {
      this.selectedVariant = index;
    },
    
},
computed: {
  title() {
    return this.product + ' ' + this.variants[this.selectedVariant].color;
  },
  image() {
    return this.variants[this.selectedVariant].image;
  },
  inStock() {
    console.log(this.variants[this.selectedVariant].quantity);
    return this.variants[this.selectedVariant].quantity;
  }
}
})
