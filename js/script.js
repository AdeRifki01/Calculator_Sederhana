function tambahDisplay(value){

    document.getElementById('hasil').value += value;
}

function clearDisplay(){

    document.getElementById('hasil').value = '';
}

function hapus(){

    let hasil = document.getElementById('hasil');

    hasil.value = hasil.value.slice(0, -1);
}

function hitung(){

    let hasil = document.getElementById('hasil');

    try{

        hasil.value = eval(hasil.value);

    }catch{

        hasil.value = 'Error';
    }
}