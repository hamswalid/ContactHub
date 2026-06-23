// form data
var nameInput = document.getElementById("name")
var phoneInput = document.getElementById("phone")
var emailInput = document.getElementById("email")
var addressInput = document.getElementById("address")
var groupInput = document.getElementById("group")
var notesInput = document.getElementById("notes")
var favorite = document.getElementById("favorite")
var emergency = document.getElementById("emergency")


var imageInput = document.getElementById("image");   //input

var previewImage = document.getElementById("previewImage");   //image
var defaultIcon = document.getElementById("defaultIcon");   //icon


var searchInput = document.getElementById("search")


var contactList = []



if (localStorage.getItem("contacts") != null) {
    contactList = JSON.parse(localStorage.getItem("contacts"));
    displayContact();
    displayFavorite();
    displayEmergency();
}



function addContact() {


    if (!validation(nameInput, "msgName")) {
        Swal.fire({
            icon: "error",
            title: "Invalid Name",
            text: "Name should contain only letters and spaces (2-50 characters)."
        });
        return;
    }

    if (!validation(phoneInput, "msgPhone")) {
        Swal.fire({
            icon: "error",
            title: "Invalid Phone",
            text: "Please enter a valid Egyptian phone number."
        });
        return;
    }

    if (!validation(emailInput, "msgEmail")) {
        Swal.fire({
            icon: "error",
            title: "Invalid Email",
            text: "Please enter a valid email address."
        });
        return;
    }

    var contact = {

        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        email: emailInput.value.trim(),
        address: addressInput.value.trim(),
        group: groupInput.value.trim(),
        notes: notesInput.value.trim(),
        favorite: favorite.checked,
        emergency: emergency.checked,
        image: imageInput.files[0] ? `/Images/${imageInput.files[0].name}` : `./Images/phone-book-contacts.svg`
    };

    contactList.push(contact);


    localStorage.setItem("contacts", JSON.stringify(contactList));

    clear()
    displayContact()
    displayFavorite();
    displayEmergency();


    var modal = bootstrap.Modal.getInstance(document.getElementById('exampleModal'));
    modal.hide();



    // alert
    Swal.fire({
        icon: "success",
        title: "Added!",
        text: "Contact has been added successfully.",
        showConfirmButton: false,
        timer: 1500
    });

}



function clear() {

    nameInput.value = "";
    phoneInput.value = "";
    emailInput.value = "";
    addressInput.value = "";
    groupInput.value = "";
    notesInput.value = "";
    favorite.checked = "";
    emergency.checked = "";
    imageInput.value = "";


    nameInput.classList.remove("is-valid", "is-invalid")
    phoneInput.classList.remove("is-valid", "is-invalid")
    emailInput.classList.remove("is-valid", "is-invalid")
}



function displayContact() {


    var cartona = ""


    if (contactList.length === 0) {
        document.getElementById("bgContact").classList.remove("d-none");
        document.getElementById("rowData").innerHTML = "";
        return;
    }


    document.getElementById("bgContact").classList.add("d-none");



    for (var i = 0; i < contactList.length; i++) {

        cartona += getCartona(i)

    }


    document.getElementById("rowData").innerHTML = cartona;

    totalContactsCount()
    favoriteContactsCount()
    emergencyContactsCount()
}



function getCartona(i) {

    return `<div class="col-sm-12 col-md-6">

      <div class="card cards rounded-4">
        <div class="p-3">
          <div class="d-flex gap-3">

           <div class="nextImage position-relative">
                <img class="w-100 rounded-2" src="${contactList[i].image}" alt="${contactList[i].name}">

                <span
                  class="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-warning border border-light ${contactList[i].favorite ? "" : "d-none"}">
                  <i class="fa-solid fa-star text-white"></i>
                </span>

                <span
                  class="position-absolute top-100 start-100 translate-middle badge rounded-circle bg-danger border border-light ${contactList[i].emergency ? "" : "d-none"}">
                  <i class="fa-solid fa-heart-pulse text-white"></i>
                </span>
              </div>

            <div>
              <h6> ${contactList[i].name}</h6>
              <p class="d-flex align-items-center gap-2"><i
                  class="fa-solid fa-phone text-primary bg-primary bg-opacity-10 p-2 rounded-2 iThree"></i><span
                  class="text-secondary num"> ${contactList[i].phone}</span>
              </p>
            </div>

          </div>

          <p class="d-flex align-items-center gap-2 mt-0 mb-1"><i
              class="fa-solid fa-envelope p-2 rounded-2 iOne"></i><span class="text-secondary">
              ${contactList[i].email}</span></p>
          <p class="d-flex align-items-center gap-2 mt-0"><i
              class="fa-solid fa-location-dot text-success bg-success bg-opacity-10 p-2 rounded-2 iTow"></i><span
              class="text-secondary"> ${contactList[i].address}</span>
          </p>
          <span class="badge text-bg-warning bg-opacity-10 p-2"> ${contactList[i].group}</span>

        </div>


        <div class="card-footer d-flex justify-content-between align-items-center">

          <div class="d-flex">
            <i class="fa-solid fa-phone m-2 text-success bg-success bg-opacity-10 p-2 rounded-2"></i>
            <i class="fa-solid fa-envelope m-2 p-2 rounded-2"></i>
          </div>


          <div class="d-flex flex-nowrap">

            ${contactList[i].favorite
            ? `<i onclick="toggleFavorite(${i})" class="fa-solid fa-star m-2 text-warning bg-warning bg-opacity-10 p-2 rounded-2"></i>`
            : `<i onclick="toggleFavorite(${i})" class="fa-regular fa-star m-2 text-secondary p-2 rounded-2"></i>`}

            
            
            ${contactList[i].emergency
            ? `<i onclick="toggleEmergency(${i})" class="fa-solid fa-heart-pulse m-2 text-danger bg-danger bg-opacity-10 p-2 rounded-2"></i>`
            : `<i onclick="toggleEmergency(${i})" class="fa-regular fa-heart m-2 text-secondary p-2 rounded-2"></i>`}


            <i onclick="setContact(${i})" class="fa-solid fa-pen m-2 text-secondary p-2 rounded-2"></i>
            <i onclick="deleteContact(${i})" class="fa-solid fa-trash m-2 text-secondary p-2 rounded-2"></i>
          </div>

        </div>

      </div>
    </div>

            `


}



function search() {

    var term = searchInput.value;


    var cartona = ""

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].name.toLowerCase().includes(term.toLowerCase())) {

            cartona += getCartona(i)


        }

    }
    document.getElementById("rowData").innerHTML = cartona;
}




function deleteContact(i) {

    Swal.fire({
        title: "Delete Contact?",
        text: `Are you sure you want to delete ${contactList[i].name}? This action cannot be undone. `,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#dc3545",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel"

    }).then((result) => {

        if (result.isConfirmed) {



            contactList.splice(i, 1)

            localStorage.setItem("contacts", JSON.stringify(contactList))

            displayContact();
            displayFavorite();
            displayEmergency();
            totalContactsCount();

            Swal.fire({
                icon: "success",
                title: "Deleted!",
                text: "Contact has been deleted.",
                timer: 1500,
                showConfirmButton: false
            });
        }

    });
}




function toggleFavorite(i) {

    contactList[i].favorite = !contactList[i].favorite;

    localStorage.setItem("contacts", JSON.stringify(contactList));

    displayContact();
    favoriteContactsCount();
    displayFavorite();


}

function toggleEmergency(i) {

    contactList[i].emergency = !contactList[i].emergency;

    localStorage.setItem("contacts", JSON.stringify(contactList));

    displayContact();
    emergencyContactsCount()
    displayEmergency();

}





var currentIndex = null;

function setContact(i) {

    currentIndex = i;

    nameInput.value = contactList[i].name;
    phoneInput.value = contactList[i].phone;
    emailInput.value = contactList[i].email;
    addressInput.value = contactList[i].address;
    groupInput.value = contactList[i].group;
    notesInput.value = contactList[i].notes;
    favorite.checked = contactList[i].favorite;
    emergency.checked = contactList[i].emergency;




    btnAdd.classList.add("d-none")
    btnUpdate.classList.remove("d-none")


    var modal = new bootstrap.Modal(document.getElementById('exampleModal'));
    modal.show();


}


function updateContact() {

    contactList[currentIndex] = {

        name: nameInput.value,
        phone: phoneInput.value,
        email: emailInput.value,
        address: addressInput.value,
        group: groupInput.value,
        notes: notesInput.value,
        favorite: favorite.checked,
        emergency: emergency.checked,
        image: imageInput.files[0] ? `/Images/${imageInput.files[0].name}` : `./Images/phone-book-contacts.svg`


    }



    localStorage.setItem("contacts", JSON.stringify(contactList));


    displayContact()
    displayFavorite();
    displayEmergency();
    clear()


    var modal = bootstrap.Modal.getInstance(document.getElementById('exampleModal'));
    modal.hide();


    // alert
    Swal.fire({
        position: "center",
        icon: "success",
        title: "Updated!",
        text: "Contact has been updated successfully.",
        showConfirmButton: false,
        timer: 1500
    });




    btnAdd.classList.remove("d-none")
    btnUpdate.classList.add("d-none")

    currentIndex = null;

}






function totalContactsCount() {

    totalDiv.innerHTML = contactList.length
    totalSpan.innerHTML = contactList.length

}


function favoriteContactsCount() {

    favoritesDiv.innerHTML = contactList.filter(contact => contact.favorite).length;

}


function emergencyContactsCount() {

    emergencyDiv.innerHTML = contactList.filter(contact => contact.emergency).length;

}





function displayFavorite() {

    var cartona = "";
    var count = 0;

    for (var i = 0; i < contactList.length; i++) {

        if (contactList[i].favorite) {

            count++;

            cartona += `
                <div class="favorite d-flex flex-row align-items-center justify-content-between p-2 bg-secondary bg-opacity-10 rounded-3 m-3">
                <div class="d-flex gap-3">
                    <div class="image">
                        <img class="w-100 rounded-2" src="./Images/phone-book-contacts.svg" alt="${contactList[i].name}">
                    </div>

                    <div>
                        <h6 class="m-0">${contactList[i].name}</h6>
                        <p class="d-flex align-items-center gap-2 m-0">
                            <span class="text-secondary">${contactList[i].phone}</span>
                        </p>
                    </div>
                    </div>
                    <div>
                        <i class="fa-solid fa-phone text-success bg-success bg-opacity-10 p-2 rounded-2"></i>
                    </div>

                </div>
            `;
        }
    }

    document.getElementById("favoriteData").innerHTML = cartona;


    if (count > 0) {
        document.getElementById("noFavorites").classList.add("d-none");
    } else {
        document.getElementById("noFavorites").classList.remove("d-none");
    }
}


function displayEmergency() {

    var cartona = "";
    var count = 0;

    for (var i = 0; i < contactList.length; i++) {

        if (contactList[i].emergency) {

            count++;

            cartona += `
                <div class="emergency d-flex flex-row align-items-center justify-content-between p-2 bg-secondary bg-opacity-10 rounded-3 m-3">
                <div class="d-flex gap-3">
                    <div class="image">
                        <img class="w-100 rounded-2" src="./Images/phone-book-contacts.svg" alt="${contactList[i].name}">
                    </div>

                    <div>
                        <h6 class="m-0">${contactList[i].name}</h6>
                        <p class="d-flex align-items-center gap-2 m-0">
                            <span class="text-secondary">${contactList[i].phone}</span>
                        </p>
                    </div>

                    </div>

                    <div>
                        <i class="fa-solid fa-phone text-danger bg-danger bg-opacity-10 p-2 rounded-2"></i>
                    </div>

                </div>
            `;
        }
    }

    document.getElementById("emergencyData").innerHTML = cartona;


    if (count > 0) {
        document.getElementById("noEmergency").classList.add("d-none");
    } else {
        document.getElementById("noEmergency").classList.remove("d-none");
    }
}





var imageData = "";

imageInput.addEventListener("change", function () {

    var file = this.files[0];

    if (file) {

        var reader = new FileReader();

        reader.onload = function (e) {

            imageData = e.target.result;

            previewImage.src = imageData;
            previewImage.classList.remove("d-none");
            defaultIcon.classList.add("d-none");
        };

        reader.readAsDataURL(file);
    }
});






// validation
function validation(element, msgId) {


    var regex = {

        name: /^[A-Za-z\s]{2,50}$/,
        phone: /^(010|011|012|015)[0-9]{8}$/,
        email: /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/
    }



    var text = element.value
    var msg = document.getElementById(msgId)


    if (regex[element.id].test(text.trim())) {

        element.classList.remove("is-invalid")
        msg.classList.add("d-none")

        return true

    } else {

        element.classList.add("is-invalid")
        msg.classList.remove("d-none")

        return false

    }



}
