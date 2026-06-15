const converterDinheiro = document.querySelector("#converter")
const selectMoedas = document.querySelector("#moedasParaConverter")//slect

function converterMoney() {
    const inputValue = document.querySelector("#valor").value
    const valorEmReal = document.querySelector("#valor-a-converter") //valor em real
    const valorMoedas = document.querySelector("#valor-convertido") //valor em moedas para converter

    console.log(selectMoedas.value)

    const dolarToday = 5.2
    const euroToday = 6.2
    const libraToday = 7.2

    if (selectMoedas.value == "dolar") {
        valorMoedas.innerHTML = new Intl.NumberFormat("en-US",
            {
                style: "currency",
                currency: "USD"
            }).format(inputValue / dolarToday)
    }

    if (selectMoedas.value == "euro") {
        valorMoedas.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputValue / euroToday)
    }
    if(selectMoedas.value == "libra"){
        valorMoedas.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(inputValue / libraToday)
    }

    valorEmReal.innerHTML = new Intl.NumberFormat("pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }).format(inputValue)


}
function trocarMoeadas() {
    const imgMoedas = document.querySelector("#imgMoedas")

    const nomeMoeda = document.querySelector("#nomeEmbaixo")

    if (selectMoedas.value == "dolar") {
        nomeMoeda.innerHTML = "Dólar Americano"
        imgMoedas.src = "./assets/estados-unidos (1) 1.png"
    }
    if (selectMoedas.value == "euro") {
        nomeMoeda.innerHTML = "Euro"
        imgMoedas.src = "./assets/Euro.png"
    }
    if (selectMoedas.value == "libra") {
        nomeMoeda.innerHTML = "Libra"
        imgMoedas.src = "./assets/libra.png"
    }
    converterMoney()
}


selectMoedas.addEventListener("change", trocarMoeadas)
converterDinheiro.addEventListener("click", converterMoney)

