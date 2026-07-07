const products=[
    {
        id:1,
        name:"Airpad",
        image:"https://www.google.com/imgres?q=airpad%20image&imgurl=https%3A%2F%2Fshopeselam.com%2Fwp-content%2Fuploads%2F2024%2F11%2Fairpods-600x600.png&imgrefurl=https%3A%2F%2Fshopeselam.com%2Fproduct%2Fairpad%2F&docid=jlFazlAYlMURQM&tbnid=vaBT77kQ0Q2HUM&vet=12ahUKEwj9vee79KSVAxWFSEEAHYg4KacQnPAOegQIHRAB..i&w=600&h=600&hcb=2&ved=2ahUKEwj9vee79KSVAxWFSEEAHYg4KacQnPAOegQIHRAB",
        price: 3000,
        description:"" 
},
    {
        id: 2,
        name: "Smart Watch",
        image: "https://www.google.com/imgres?q=smart%20watch%20image&imgurl=https%3A%2F%2Fi5.walmartimages.com%2Fseo%2FSmart-Watch-Bluetooth-Call-Compatible-with-Ios-and-Android-Mens-Womens-Watch-Waterproof-Smart-Watches-Black_1def9c0e-9d53-4e18-90ec-c6a92325919c.f5f311999da4e0f27d5728656cee2dcb.jpeg&imgrefurl=https%3A%2F%2Fwww.ubuy.et%2Fen%2Fproduct%2FFH2TTKY0W-smart-watch-1-83-full-touch-screen-smart-watch-for-android-ios-phones-with-heart-rate-blood-oxygen-monitor-100-sport-modes-voice%3Fsrsltid%3DAfmBOorZg2kj77keu2D4VqkwJwgz78bnHCXIPUGEdD9lX2npHClXdQ5S&docid=2PB6lLT93EPL2M&tbnid=MapkhrPd1bMyQM&vet=12ahUKEwiNwdH986SVAxUNWUEAHcEfMjYQnPAOegQIFxAB..i&w=1600&h=1600&hcb=2&ved=2ahUKEwiNwdH986SVAxUNWUEAHcEfMjYQnPAOegQIFxAB",
        price: 1500,
        description: ""
    },
    {
        id: 3,
        name: "Labtop",
        image: "https://www.google.com/imgres?q=laptop%20image&imgurl=https%3A%2F%2Fcdn.mos.cms.futurecdn.net%2FGw3Se82bvppoJsHc4rCVsQ.jpg&imgrefurl=https%3A%2F%2Fwww.laptopmag.com%2Freviews%2Fbest-laptop&docid=JNzqt3JeL-mS3M&tbnid=QRxPCaky7xNJNM&vet=12ahUKEwi73bbb86SVAxUeUEEAHcw2H6gQnPAOegQIcxAB..i&w=2000&h=1125&hcb=2&ved=2ahUKEwi73bbb86SVAxUeUEEAHcw2H6gQnPAOegQIcxAB",
        price: 50000,
        description: ""
    },
    {
        id: 4,
        name: "Wireless Earphone",
        image: "https://www.apple.com/shop/product/mqtp3ll/a/beats-studio-pro-wireless-headphones-black",
        price: 1500,
        description: ""
    },
    {
        id: 5,
        name: "Connector",
        image: "https://www.google.com/imgres?q=connector%20image&imgurl=https%3A%2F%2Fwww.senko.com%2Fwp-content%2Fuploads%2F2021%2F09%2FStandard-Connector-231-e1660244999838-600x333.png&imgrefurl=https%3A%2F%2Fwww.senko.com%2Fproduct%2Fsc-standard-connector%2F&docid=iaVi0BwPjIt68M&tbnid=NWNEWiToB6BTcM&vet=12ahUKEwiBjtKR9KSVAxW4dUEAHUYcKsUQnPAOegQIGRAB..i&w=600&h=333&hcb=2&ved=2ahUKEwiBjtKR9KSVAxW4dUEAHUYcKsUQnPAOegQIGRAB",
        price:700,
        description: ""
    },
    {
        id: 6,
        name: "Macbook",
        image: "https://www.google.com/imgres?q=connector%20image&imgurl=https%3A%2F%2Fwww.senko.com%2Fwp-content%2Fuploads%2F2021%2F09%2FStandard-Connector-231-e1660244999838-600x333.png&imgrefurl=https%3A%2F%2Fwww.senko.com%2Fproduct%2Fsc-standard-connector%2F&docid=iaVi0BwPjIt68M&tbnid=NWNEWiToB6BTcM&vet=12ahUKEwiBjtKR9KSVAxW4dUEAHUYcKsUQnPAOegQIGRAB..i&w=600&h=333&hcb=2&ved=2ahUKEwiBjtKR9KSVAxW4dUEAHUYcKsUQnPAOegQIGRAB",
        price: 70000,
        description: ""
    },
    {
        id: 7,
        name: "Machinary",
        image: "https://www.google.com/imgres?q=connector%20image&imgurl=https%3A%2F%2Fwww.senko.com%2Fwp-content%2Fuploads%2F2021%2F09%2FStandard-Connector-231-e1660244999838-600x333.png&imgrefurl=https%3A%2F%2Fwww.senko.com%2Fproduct%2Fsc-standard-connector%2F&docid=iaVi0BwPjIt68M&tbnid=NWNEWiToB6BTcM&vet=12ahUKEwiBjtKR9KSVAxW4dUEAHUYcKsUQnPAOegQIGRAB..i&w=600&h=333&hcb=2&ved=2ahUKEwiBjtKR9KSVAxW4dUEAHUYcKsUQnPAOegQIGRAB",
        price: 100000,
        description: ""
    },
    {
        id: 8,
        name: "Hard Disk",
        image: "https://www.google.com/imgres?q=connector%20image&imgurl=https%3A%2F%2Fwww.senko.com%2Fwp-content%2Fuploads%2F2021%2F09%2FStandard-Connector-231-e1660244999838-600x333.png&imgrefurl=https%3A%2F%2Fwww.senko.com%2Fproduct%2Fsc-standard-connector%2F&docid=iaVi0BwPjIt68M&tbnid=NWNEWiToB6BTcM&vet=12ahUKEwiBjtKR9KSVAxW4dUEAHUYcKsUQnPAOegQIGRAB..i&w=600&h=333&hcb=2&ved=2ahUKEwiBjtKR9KSVAxW4dUEAHUYcKsUQnPAOegQIGRAB",
        price: 22000,
        description: ""
    },
]
export function getProduct(){
    return products;
}
 export function getProductById(id){
    return products.find((product)=> product.id === parseInt(id)) 
 }