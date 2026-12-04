function subtrairNumeros(){
nsc = Number(document.getElementById("nsc").value)
atu = Number(document.getElementById("atu").value)
idade = atu - nsc
document.getElementById('msg').innerText = 'vc tem'+idade+".-"
}