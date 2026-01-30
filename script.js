function hozzaad() {
    var nev = document.getElementById('beker').value.trim();
    if (nev == "") {
        alert("Nincs megadva név");
        return;
    }
    var select = document.getElementById('tarolo');

   
    for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value == nev) {
            alert("Ez a név már benne van!");
            document.getElementById('beker').value = "";
            return; 
        }
    }

   
    var option = document.createElement('option');
    option.value = nev;
    option.text = nev;
    select.add(option);
    document.getElementById('beker').value = "";
}
