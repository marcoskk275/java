
function boasVindas(){
    nome = document.getElementById('nome').value
   // alert('Boas-vindas '+nome+'.')
    document.getElementById('msg').innerText = 'Boas-vindas '+nome+'.'
}

function somarNumeros(){
    n1 = Number(document.getElementById('n1').value)
    n2 = Number(document.getElementById('n2').value)
    soma = n1 + n2 
    alert('A soma ficou '+soma)
}