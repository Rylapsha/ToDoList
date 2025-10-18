const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const daftar = document.getElementById("daftar");
const errorMessage = document.getElementById("errorMessage");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    const itemForm = input.value.trim();
    
    if (itemForm === "") {
        errorMessage.textContent = "Field tidak boleh kosong";
        input.classList.add("invalid");
        return;
    }
    errorMessage.textContent= "";
    input.classList.remove("invalid");

    const li = document.createElement("li");
    li.textContent = itemForm;
    daftar.append(li);

    input.value = "";
});
